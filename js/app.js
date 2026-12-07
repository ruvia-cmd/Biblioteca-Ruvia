(function () {
  "use strict";

  const MD = window.BibliotecaMD;
  const Store = window.BibliotecaStore;

  const THEME_OPTIONS = [
    { id: "livro-base", label: "Livro Base (RPG Medieval · D&D)" },
    { id: "ad-astra", label: "Ad Astra (Ópera Espacial · Edge of Eternities)" },
    { id: "eidos", label: "Eidos (Magia Futurista)" },
    { id: "fading-humans", label: "Fading Humans (Bio-horror · Remnant / TLOU)" },
    { id: "infames-condutores", label: "Infames Condutores (InFamous Second Son)" },
    { id: "quatro-elementos", label: "Os Quatro Elementos (Avatar: TLA)" },
    { id: "phantom-signal", label: "Phantom Signal (Cyberpunk 2077)" },
    { id: "portadores-milagres", label: "Portadores de Milagres (HQs DC / Marvel)" },
    { id: "nova-ruvia", label: "Nova Rúvia (Arcano Moderno)" },
  ];

  const SLASH_COMMANDS = [
    { id: "h1", label: "Título 1 (Capítulo)", hint: "# Título" },
    { id: "h2", label: "Título 2", hint: "## Subtítulo" },
    { id: "h3", label: "Título 3", hint: "### Seção" },
    { id: "h4", label: "Título 4", hint: "#### Tópico" },
    { id: "table", label: "Tabela (Auto-ajustável)", hint: "| Col | Col |" },
    { id: "list", label: "Lista com marcadores", hint: "- Item" },
    { id: "olist", label: "Lista numerada", hint: "1. Item" },
    { id: "quote", label: "Citação", hint: "> Texto" },
    { id: "callout", label: "Caixa de Destaque", hint: "> [!NOTE]" },
    { id: "code", label: "Bloco de Código", hint: "```" },
    { id: "hr", label: "Linha Divisória", hint: "---" },
  ];

  const state = {
    manifest: { books: [] },
    currentSlug: null,
    currentBook: null,
    parsedChapters: [],
    tocItems: [],
    searchIndex: [],
    mountedChapters: new Set(),
    renderToken: 0,
    renderNextIdx: 0,
    jumpTimer: null,
    isEditorMode: false,
    activeChapterIdx: 0,
    searchTimer: null,
    activeMarks: [],
    activeTargetEl: null,
    saveDraftTimer: null,
    previewTimer: null,
    slashOpen: false,
    slashStartPos: -1,
    slashActiveIdx: 0,
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  document.addEventListener("DOMContentLoaded", init);

  async function init() {
    bindGlobalEvents();
    await refreshManifestAndRoute();
    window.addEventListener("popstate", () => {
      syncRouteFromUrl();
    });
  }

  function normalizeForSearch(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("pt-BR");
  }

  function formatSizeEstimate(chars) {
    const pages = Math.max(1, Math.round(chars / 2200));
    if (chars < 1000) return `${chars} caracteres`;
    const kb = Math.round(chars / 1024);
    return `${kb} KB · ~${pages} pág. PDF`;
  }

  function showToast(message) {
    const box = $("#toastBox");
    const item = document.createElement("div");
    item.className = "toast";
    item.textContent = message;
    box.appendChild(item);
    window.setTimeout(() => {
      item.remove();
    }, 3800);
  }

  async function refreshManifestAndRoute() {
    try {
      state.manifest = await Store.loadManifest();
    } catch (err) {
      showToast(`Erro ao carregar biblioteca: ${err.message}`);
      state.manifest = { books: [] };
    }
    await updateAuthorUi();
    await syncRouteFromUrl();
  }

  async function syncRouteFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const page = params.get("page") || params.get("p");
    if (page && (state.manifest.books || []).some((b) => b.slug === page)) {
      await openBook(page, { pushHistory: false });
    } else {
      showLibraryHub({ pushHistory: false });
    }
  }

  function navigateToHome() {
    if (window.location.search) {
      window.history.pushState({}, "", window.location.pathname);
    }
    showLibraryHub({ pushHistory: false });
  }

  function navigateToBook(slug) {
    const url = `?page=${encodeURIComponent(slug)}`;
    window.history.pushState({ slug }, "", url);
    openBook(slug, { pushHistory: false });
  }

  /* ==================== AUTHOR UI & AUTH ==================== */
  async function updateAuthorUi() {
    const auth = Store.getAuth();
    const isAuth = !!auth;
    const authBtn = $("#authorAuthBtn");
    const authIcon = $("#authorAuthIcon");
    const authLabel = $("#authorAuthLabel");
    const hubBar = $("#authorHubBar");
    const bookBar = $("#authorBookBar");

    authBtn.classList.toggle("is-author", isAuth);
    authIcon.textContent = isAuth ? "✎" : "🔒";
    authLabel.textContent = isAuth ? auth.login : "Autor";
    authBtn.title = isAuth
      ? `Logado como ${auth.login} (clique para gerenciar/sair)`
      : "Acesso exclusivo do autor";

    hubBar.hidden = !isAuth;
    bookBar.hidden = !isAuth || !state.currentBook;

    if (!isAuth && state.isEditorMode) {
      state.isEditorMode = false;
    }

    if (isAuth) {
      const pending = await Store.getPendingDraftInfo();
      const summary = $("#authorPendingSummary");
      const pubAllBtn = $("#publishAllBtn");
      const pubBookBtn = $("#bookPublishBtn");
      if (pending.count > 0) {
        summary.textContent = `${pending.count} alteração(ões) em rascunho local (não publicadas)`;
        pubAllBtn.disabled = false;
        pubAllBtn.textContent = `Publicar no Site (${pending.count})`;
        pubBookBtn.disabled = false;
        pubBookBtn.textContent = `Publicar Alterações (${pending.count})`;
      } else {
        summary.textContent = "Tudo sincronizado com o site oficial.";
        pubAllBtn.disabled = true;
        pubAllBtn.textContent = "Publicar no Site";
        pubBookBtn.disabled = true;
        pubBookBtn.textContent = "Publicado";
      }
    }
  }

  /* ==================== LIBRARY HUB ==================== */
  function showLibraryHub() {
    state.renderToken += 1;
    state.currentSlug = null;
    state.currentBook = null;
    state.isEditorMode = false;
    clearActiveHighlight();
    closeTocDrawer();
    clearSearchDropdown();

    document.body.dataset.theme = "hub";
    document.title = "Biblioteca Rúvia";

    $("#libraryView").hidden = false;
    $("#bookView").hidden = true;
    $("#pageCrumb").hidden = true;
    $("#tocButton").hidden = true;
    $("#searchInput").value = "";
    $("#searchClearBtn").hidden = true;
    $("#searchInput").placeholder = "Filtrar livros ou suplementos...";

    renderLibraryCards("");
    updateAuthorUi();
    window.scrollTo({ top: 0 });
  }

  function renderLibraryCards(filterQuery) {
    const grid = $("#libraryGrid");
    const books = state.manifest.books || [];
    const q = normalizeForSearch(filterQuery || "").trim();
    const isAuth = Store.isAuthor();

    const filtered = q
      ? books.filter((b) =>
          normalizeForSearch(`${b.title} ${b.kicker} ${b.subtitle} ${b.description}`).includes(q)
        )
      : books;

    grid.replaceChildren();
    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.style.color = "var(--muted)";
      empty.textContent = "Nenhuma página encontrada com esse filtro.";
      grid.appendChild(empty);
      return;
    }

    filtered.forEach((b) => {
      const card = document.createElement("article");
      card.className = "book-card";
      card.dataset.cardTheme = b.theme || b.slug;

      const top = document.createElement("div");
      const head = document.createElement("div");
      head.className = "book-card-head";

      const metaDiv = document.createElement("div");
      const kicker = document.createElement("p");
      kicker.className = "book-card-kicker";
      kicker.textContent = b.kicker || "Tomo Rúvia RPG";

      const title = document.createElement("h2");
      title.className = "book-card-title";
      title.textContent = b.title;

      metaDiv.append(kicker, title);

      const icon = document.createElement("div");
      icon.className = "book-card-icon";
      icon.textContent = b.icon || "✦";

      head.append(metaDiv, icon);

      const desc = document.createElement("p");
      desc.className = "book-card-desc";
      desc.textContent = b.description || b.subtitle || "";

      top.append(head, desc);

      const foot = document.createElement("div");
      foot.className = "book-card-foot";

      const link = document.createElement("a");
      link.className = "book-card-open";
      link.href = `?page=${encodeURIComponent(b.slug)}`;
      link.textContent = "Abrir página →";
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        navigateToBook(b.slug);
      });

      foot.appendChild(link);

      if (isAuth) {
        const actions = document.createElement("div");
        actions.className = "book-card-author-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn-secondary btn-sm";
        editBtn.textContent = "Editar";
        editBtn.addEventListener("click", async (e) => {
          e.stopPropagation();
          await openBook(b.slug, { startInEditor: true });
        });

        const cfgBtn = document.createElement("button");
        cfgBtn.type = "button";
        cfgBtn.className = "btn-secondary btn-sm";
        cfgBtn.textContent = "⚙";
        cfgBtn.title = "Configurar página e estética";
        cfgBtn.addEventListener("click", async (e) => {
          e.stopPropagation();
          await openBook(b.slug);
          openPageSettingsModal(state.currentBook);
        });

        actions.append(editBtn, cfgBtn);
        foot.appendChild(actions);
      }

      card.append(top, foot);
      grid.appendChild(card);
    });
  }

  /* ==================== BOOK VIEW & PROGRESSIVE READER ==================== */
  async function openBook(slug, opts) {
    const options = opts || {};
    state.renderToken += 1;
    const myToken = state.renderToken;

    clearActiveHighlight();
    closeTocDrawer();
    clearSearchDropdown();

    let book;
    try {
      book = await Store.loadBook(slug);
    } catch (err) {
      showToast(`Erro ao carregar "${slug}": ${err.message}`);
      showLibraryHub();
      return;
    }

    if (myToken !== state.renderToken) return;

    state.currentSlug = slug;
    state.currentBook = book;
    state.activeChapterIdx = 0;
    state.isEditorMode = !!(options.startInEditor && Store.isAuthor());

    document.body.dataset.theme = book.theme || slug;
    document.title = `${book.title} · Biblioteca Rúvia`;

    $("#libraryView").hidden = true;
    $("#bookView").hidden = false;
    $("#pageCrumb").hidden = false;
    $("#tocButton").hidden = false;
    $("#searchInput").value = "";
    $("#searchClearBtn").hidden = true;
    $("#searchInput").placeholder = `Buscar em ${book.title}...`;

    populatePageSwitcher(slug);
    renderBookCover(book);
    rebuildBookIndexAndToc(book);
    updateAuthorUi();
    syncEditorOrReaderMode();

    window.scrollTo({ top: 0 });
  }

  function populatePageSwitcher(activeSlug) {
    const sel = $("#pageSwitcher");
    sel.replaceChildren();
    (state.manifest.books || []).forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b.slug;
      opt.textContent = b.title;
      if (b.slug === activeSlug) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function renderBookCover(book) {
    $("#coverKicker").textContent = book.kicker || "Suplemento · Rúvia RPG";
    $("#coverTitle").textContent = book.title;
    $("#coverSubtitle").textContent = book.subtitle || book.description || "";

    const totalChars = (book.chapters || []).reduce(
      (sum, c) => sum + (c.content ? c.content.length : 0),
      0
    );
    const metaEl = $("#coverMeta");
    metaEl.replaceChildren();

    const s1 = document.createElement("span");
    s1.textContent = `${(book.chapters || []).length} capítulo(s)`;
    const s2 = document.createElement("span");
    s2.textContent = formatSizeEstimate(totalChars);
    metaEl.append(s1, s2);
  }

  function rebuildBookIndexAndToc(book) {
    const chapters = book.chapters || [];
    const parsedChapters = [];
    const tocItems = [];
    const searchIndex = [];

    chapters.forEach((ch, cIdx) => {
      const prefix = `c${cIdx + 1}`;
      const parsed = MD.parseMarkdown(ch.content || "", prefix);
      const chapterAnchor = `chapter-${cIdx + 1}`;
      parsedChapters.push({
        chapterIndex: cIdx,
        chapterId: chapterAnchor,
        title: ch.title || `Capítulo ${cIdx + 1}`,
        blocks: parsed.blocks,
        headings: parsed.headings,
      });

      const tocEntry = {
        chapterIndex: cIdx,
        chapterId: chapterAnchor,
        title: ch.title || `Capítulo ${cIdx + 1}`,
        headings: parsed.headings,
      };
      tocItems.push(tocEntry);

      let lastHeading = ch.title || `Capítulo ${cIdx + 1}`;
      parsed.blocks.forEach((blk) => {
        if (blk.type === "heading") {
          lastHeading = blk.searchText || lastHeading;
        }
        if (blk.searchText) {
          searchIndex.push({
            chapterIndex: cIdx,
            chapterTitle: ch.title || `Capítulo ${cIdx + 1}`,
            headingTitle: lastHeading,
            blockId: blk.id,
            text: blk.searchText,
            norm: normalizeForSearch(blk.searchText),
          });
        }
      });
    });

    state.parsedChapters = parsedChapters;
    state.tocItems = tocItems;
    state.searchIndex = searchIndex;

    $("#tocBookKicker").textContent = book.title;
    renderTocDrawer("");
  }

  function renderTocDrawer(filterText) {
    const container = $("#tocContent");
    const q = normalizeForSearch(filterText || "").trim();
    container.replaceChildren();

    if (!state.tocItems.length) {
      const empty = document.createElement("p");
      empty.style.color = "var(--muted)";
      empty.textContent = "Esta página ainda não possui capítulos ou títulos.";
      container.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    let countShown = 0;

    state.tocItems.forEach((chap) => {
      const chapMatches = !q || normalizeForSearch(chap.title).includes(q);
      const matchingHeadings = q
        ? chap.headings.filter((h) => normalizeForSearch(h.text).includes(q))
        : chap.headings;

      if (!chapMatches && !matchingHeadings.length) return;
      countShown += 1;

      const wrap = document.createElement("div");
      wrap.className = "toc-chapter";

      const chLink = document.createElement("a");
      chLink.className = "toc-link lvl-1";
      chLink.href = `#${chap.chapterId}`;
      chLink.textContent = chap.title;
      chLink.addEventListener("click", (e) => {
        e.preventDefault();
        closeTocDrawer();
        jumpToChapterOrBlock(chap.chapterIndex, chap.chapterId, null);
      });
      wrap.appendChild(chLink);

      const listToShow = chapMatches && !q ? chap.headings : matchingHeadings;
      listToShow.forEach((h) => {
        // Avoid duplicating an H1 that has the exact same text as the chapter header if first
        if (h.level === 1 && normalizeForSearch(h.text) === normalizeForSearch(chap.title)) {
          return;
        }
        const a = document.createElement("a");
        a.className = `toc-link lvl-${Math.min(Math.max(h.level, 1), 4)}`;
        a.href = `#${h.id}`;
        a.textContent = h.text;
        a.addEventListener("click", (e) => {
          e.preventDefault();
          closeTocDrawer();
          jumpToChapterOrBlock(chap.chapterIndex, h.id, null);
        });
        wrap.appendChild(a);
      });

      frag.appendChild(wrap);
    });

    if (!countShown) {
      const none = document.createElement("p");
      none.style.color = "var(--muted)";
      none.textContent = "Nenhum título correspondente encontrado.";
      container.appendChild(none);
      return;
    }

    container.appendChild(frag);
  }

  function createChapterDomSection(pChap) {
    const section = document.createElement("section");
    section.className = "chapter";
    section.id = pChap.chapterId;

    const header = document.createElement("header");
    header.className = "chapter-heading";

    const num = document.createElement("p");
    num.className = "chapter-number";
    num.textContent = `Capítulo ${pChap.chapterIndex + 1}`;

    const h2 = document.createElement("h2");
    h2.className = "chapter-title";
    h2.textContent = pChap.title;

    header.append(num, h2);
    section.appendChild(header);

    const body = document.createElement("div");
    body.className = "chapter-body";

    pChap.blocks.forEach((blk) => {
      body.appendChild(MD.renderBlockElement(blk));
    });

    section.appendChild(body);
    return section;
  }

  function renderReaderProgressive() {
    const token = state.renderToken;
    const container = $("#book");
    const statusEl = $("#readerStatus");
    container.replaceChildren();
    state.mountedChapters.clear();
    state.renderNextIdx = 0;

    if (!state.parsedChapters.length) {
      const empty = document.createElement("p");
      empty.style.color = "var(--muted)";
      empty.textContent = "Esta página ainda está vazia.";
      container.appendChild(empty);
      statusEl.hidden = true;
      return;
    }

    const total = state.parsedChapters.length;

    function mountNextBatch() {
      if (token !== state.renderToken || state.isEditorMode) return;
      const batchStart = performance.now();
      const frag = document.createDocumentFragment();
      const newlyMounted = [];

      while (state.renderNextIdx < total) {
        const curIdx = state.renderNextIdx;
        state.renderNextIdx += 1;
        if (!state.mountedChapters.has(curIdx)) {
          const sec = createChapterDomSection(state.parsedChapters[curIdx]);
          frag.appendChild(sec);
          state.mountedChapters.add(curIdx);
          newlyMounted.push(sec);
        }
        // Mount at least 1 chapter immediately, then yield before >14ms frame budget
        if (newlyMounted.length >= 1 && performance.now() - batchStart > 14) {
          break;
        }
      }

      if (frag.childNodes.length) {
        container.appendChild(frag);
        newlyMounted.forEach((sec) => MD.optimizeAllTables(sec));
      }

      if (state.renderNextIdx < total) {
        statusEl.hidden = false;
        statusEl.textContent = `Renderizando documento extenso (${state.renderNextIdx} de ${total} capítulos carregados)...`;
        window.requestAnimationFrame(mountNextBatch);
      } else {
        statusEl.hidden = true;
      }
    }

    mountNextBatch();
  }

  function ensureChaptersUpTo(targetIndex) {
    const maxIdx = Math.min(targetIndex, state.parsedChapters.length - 1);
    if (maxIdx < 0) return;
    const container = $("#book");
    const frag = document.createDocumentFragment();
    const newlyMounted = [];

    for (let i = 0; i <= maxIdx; i++) {
      if (state.mountedChapters.has(i)) continue;
      const sec = createChapterDomSection(state.parsedChapters[i]);
      frag.appendChild(sec);
      state.mountedChapters.add(i);
      newlyMounted.push(sec);
    }

    if (frag.childNodes.length) {
      // Append or insert strictly before any higher already-mounted chapter
      let insertBeforeEl = null;
      const existingSections = $$("section.chapter", container);
      for (const existing of existingSections) {
        const m = existing.id.match(/^chapter-(\d+)$/);
        if (m && Number(m[1]) - 1 > maxIdx) {
          insertBeforeEl = existing;
          break;
        }
      }
      if (insertBeforeEl) container.insertBefore(frag, insertBeforeEl);
      else container.appendChild(frag);

      newlyMounted.forEach((sec) => MD.optimizeAllTables(sec));
    }

    if (state.renderNextIdx <= maxIdx) {
      state.renderNextIdx = maxIdx + 1;
    }
  }

  /* ==================== JUMP & HIGHLIGHT SEARCH WORD ==================== */
  function clearActiveHighlight() {
    if (state.activeTargetEl) {
      state.activeTargetEl.classList.remove("target");
      state.activeTargetEl = null;
    }
    if (state.activeMarks.length) {
      const parents = new Set();
      state.activeMarks.forEach((mark) => {
        const parent = mark.parentNode;
        if (!parent) return;
        parent.replaceChild(document.createTextNode(mark.textContent || ""), mark);
        parents.add(parent);
      });
      parents.forEach((p) => p.normalize());
      state.activeMarks = [];
    }
  }

  function highlightTermInElement(rootEl, rawQuery) {
    const normQuery = normalizeForSearch(rawQuery).trim();
    if (!normQuery || !rootEl) return null;

    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && node.nodeValue.trim()) {
        textNodes.push(node);
      }
    }

    let firstMark = null;
    textNodes.forEach((tNode) => {
      const orig = tNode.nodeValue;
      // Build index map between normalized string and original string
      const chars = [];
      let norm = "";
      for (let i = 0; i < orig.length; i++) {
        const chNorm = normalizeForSearch(orig[i]);
        for (let j = 0; j < chNorm.length; j++) {
          norm += chNorm[j];
          chars.push(i);
        }
      }

      const ranges = [];
      let searchFrom = 0;
      while (searchFrom < norm.length) {
        const hitIdx = norm.indexOf(normQuery, searchFrom);
        if (hitIdx < 0) break;
        const startOrig = chars[hitIdx];
        const endNormIdx = hitIdx + normQuery.length - 1;
        const endOrig = chars[endNormIdx] + 1;
        ranges.push([startOrig, endOrig]);
        searchFrom = hitIdx + normQuery.length;
      }

      if (!ranges.length) return;

      const frag = document.createDocumentFragment();
      let cursor = 0;
      ranges.forEach(([s, e]) => {
        if (s > cursor) {
          frag.appendChild(document.createTextNode(orig.slice(cursor, s)));
        }
        const mark = document.createElement("mark");
        mark.className = "search-hit";
        mark.textContent = orig.slice(s, e);
        frag.appendChild(mark);
        state.activeMarks.push(mark);
        if (!firstMark) firstMark = mark;
        cursor = e;
      });
      if (cursor < orig.length) {
        frag.appendChild(document.createTextNode(orig.slice(cursor)));
      }
      tNode.parentNode.replaceChild(frag, tNode);
    });

    return firstMark;
  }

  function getHeaderClearance() {
    const topbar = $("#topbar");
    const authorBar = $("#authorBookBar");
    let h = topbar ? topbar.getBoundingClientRect().height : 66;
    if (authorBar && !authorBar.hidden) {
      h += authorBar.getBoundingClientRect().height;
    }
    return Math.ceil(h + 18);
  }

  function computeExactTargetScrollY(scrollTarget, clearance, centerInView) {
    const rect = scrollTarget.getBoundingClientRect();
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    let desiredTop;
    if (centerInView) {
      const centerOffset = Math.max(
        clearance,
        Math.round((window.innerHeight - Math.min(rect.height, window.innerHeight * 0.5)) / 2)
      );
      desiredTop = rect.top + window.scrollY - centerOffset;
    } else {
      desiredTop = rect.top + window.scrollY - clearance;
    }
    return Math.min(maxY, Math.max(0, Math.round(desiredTop)));
  }

  function jumpToChapterOrBlock(chapterIndex, elementId, highlightQuery) {
    if (state.isEditorMode) {
      state.isEditorMode = false;
      syncEditorOrReaderMode();
    }
    window.clearTimeout(state.jumpTimer);
    ensureChaptersUpTo(chapterIndex);
    clearActiveHighlight();

    const targetEl = document.getElementById(elementId);
    if (!targetEl) return;

    targetEl.classList.add("target");
    state.activeTargetEl = targetEl;

    let scrollTarget = targetEl;
    const isCentered = !!highlightQuery;
    if (highlightQuery) {
      const firstMark = highlightTermInElement(targetEl, highlightQuery);
      if (firstMark) scrollTarget = firstMark;
    }

    MD.optimizeAllTables(targetEl.closest(".chapter") || targetEl);

    const clearance = getHeaderClearance();
    const targetY = computeExactTargetScrollY(scrollTarget, clearance, isCentered);
    const distance = Math.abs(targetY - window.scrollY);
    const useInstant = distance > 2200;

    window.scrollTo({
      top: targetY,
      behavior: useInstant ? "instant" : "smooth",
    });

    // Double-check exact landing after layout/smooth scroll finishes
    state.jumpTimer = window.setTimeout(() => {
      if (!document.body.contains(scrollTarget)) return;
      const finalY = computeExactTargetScrollY(scrollTarget, getHeaderClearance(), isCentered);
      if (Math.abs(finalY - window.scrollY) > 6) {
        window.scrollTo({ top: finalY, behavior: "instant" });
      }
    }, useInstant ? 40 : 480);
  }

  /* ==================== IN-PAGE SEARCH ==================== */
  function performSearch(rawQuery) {
    const query = rawQuery.trim();
    const panel = $("#searchResults");

    if (!state.currentBook) {
      renderLibraryCards(query);
      clearSearchDropdown();
      return;
    }

    if (query.length < 2) {
      clearSearchDropdown();
      return;
    }

    const normQuery = normalizeForSearch(query);
    const matches = [];
    const MAX_RESULTS = 60;

    for (let i = 0; i < state.searchIndex.length; i++) {
      const item = state.searchIndex[i];
      if (item.norm.includes(normQuery)) {
        matches.push(item);
        if (matches.length >= MAX_RESULTS) break;
      }
    }

    panel.replaceChildren();
    const metaBar = document.createElement("div");
    metaBar.className = "search-meta-bar";
    metaBar.textContent = matches.length
      ? `${matches.length}${matches.length === MAX_RESULTS ? "+" : ""} ocorrência(s) em "${state.currentBook.title}"`
      : `Nenhum resultado em "${state.currentBook.title}"`;
    panel.appendChild(metaBar);

    if (!matches.length) {
      panel.classList.add("open");
      return;
    }

    const frag = document.createDocumentFragment();
    matches.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "result-item";

      const title = document.createElement("span");
      title.className = "result-title";
      title.textContent =
        m.headingTitle && m.headingTitle !== m.chapterTitle
          ? `${m.chapterTitle} › ${m.headingTitle}`
          : m.chapterTitle;

      const snippet = document.createElement("span");
      snippet.className = "result-snippet";
      appendSnippetWithMark(snippet, m.text, normQuery);

      btn.append(title, snippet);
      btn.addEventListener("click", () => {
        clearSearchDropdown();
        jumpToChapterOrBlock(m.chapterIndex, m.blockId, query);
      });
      frag.appendChild(btn);
    });

    panel.appendChild(frag);
    panel.classList.add("open");
  }

  function appendSnippetWithMark(container, text, normQuery) {
    const normText = normalizeForSearch(text);
    const idx = normText.indexOf(normQuery);
    if (idx < 0) {
      container.textContent = text.slice(0, 150);
      return;
    }
    const start = Math.max(0, idx - 50);
    const end = Math.min(text.length, idx + normQuery.length + 80);
    const slice = text.slice(start, end);
    const relIdx = normalizeForSearch(slice).indexOf(normQuery);

    if (start > 0) container.appendChild(document.createTextNode("..."));
    if (relIdx >= 0) {
      container.appendChild(document.createTextNode(slice.slice(0, relIdx)));
      const mark = document.createElement("mark");
      mark.textContent = slice.slice(relIdx, relIdx + normQuery.length);
      container.appendChild(mark);
      container.appendChild(document.createTextNode(slice.slice(relIdx + normQuery.length)));
    } else {
      container.appendChild(document.createTextNode(slice));
    }
    if (end < text.length) container.appendChild(document.createTextNode("..."));
  }

  function clearSearchDropdown() {
    const panel = $("#searchResults");
    panel.classList.remove("open");
    panel.replaceChildren();
  }

  /* ==================== TOC DRAWER CONTROLS ==================== */
  function openTocDrawer() {
    $("#tocDrawer").classList.add("open");
    $("#tocDrawer").setAttribute("aria-hidden", "false");
    $("#tocButton").setAttribute("aria-expanded", "true");
    $("#tocOverlay").hidden = false;
    $("#tocFilterInput").focus();
  }

  function closeTocDrawer() {
    $("#tocDrawer").classList.remove("open");
    $("#tocDrawer").setAttribute("aria-hidden", "true");
    $("#tocButton").setAttribute("aria-expanded", "false");
    $("#tocOverlay").hidden = true;
  }

  /* ==================== EDITOR NOTION WORKSPACE (AUTHOR ONLY) ==================== */
  function syncEditorOrReaderMode() {
    const isEditor = state.isEditorMode && Store.isAuthor();
    $("#modeReadBtn").classList.toggle("active", !isEditor);
    $("#modeEditBtn").classList.toggle("active", isEditor);
    $("#bookCover").hidden = isEditor;
    $("#readerWorkspace").hidden = isEditor;
    $("#editorView").hidden = !isEditor;

    if (isEditor) {
      renderEditorSidebar();
      loadActiveChapterIntoEditor();
    } else {
      rebuildBookIndexAndToc(state.currentBook);
      renderReaderProgressive();
    }
  }

  function renderEditorSidebar() {
    const list = $("#editorChapterList");
    const chapters = state.currentBook.chapters || [];
    list.replaceChildren();

    const totalChars = chapters.reduce((s, c) => s + (c.content ? c.content.length : 0), 0);
    $("#editorBookStats").textContent = `${chapters.length} cap. · ${formatSizeEstimate(totalChars)}`;

    chapters.forEach((ch, idx) => {
      const li = document.createElement("li");
      li.className = `editor-chap-item${idx === state.activeChapterIdx ? " active" : ""}`;

      const topRow = document.createElement("div");
      topRow.className = "editor-chap-row";

      const name = document.createElement("span");
      name.className = "editor-chap-name";
      name.textContent = `${idx + 1}. ${ch.title || "Sem título"}`;

      const btns = document.createElement("div");
      btns.className = "editor-chap-btns";

      const upBtn = document.createElement("button");
      upBtn.type = "button";
      upBtn.textContent = "↑";
      upBtn.title = "Mover para cima";
      upBtn.disabled = idx === 0;
      upBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        moveChapter(idx, -1);
      });

      const dnBtn = document.createElement("button");
      dnBtn.type = "button";
      dnBtn.textContent = "↓";
      dnBtn.title = "Mover para baixo";
      dnBtn.disabled = idx === chapters.length - 1;
      dnBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        moveChapter(idx, 1);
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.textContent = "×";
      delBtn.title = "Remover capítulo";
      delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        removeChapter(idx);
      });

      btns.append(upBtn, dnBtn, delBtn);
      topRow.append(name, btns);

      const sub = document.createElement("span");
      sub.className = "editor-stats";
      sub.textContent = formatSizeEstimate((ch.content || "").length);

      li.append(topRow, sub);
      li.addEventListener("click", () => {
        state.activeChapterIdx = idx;
        renderEditorSidebar();
        loadActiveChapterIntoEditor();
      });

      list.appendChild(li);
    });
  }

  function loadActiveChapterIntoEditor() {
    const chapters = state.currentBook.chapters || [];
    if (!chapters.length) {
      chapters.push({ id: "cap-01", title: "Capítulo 1", file: "cap-01.md", content: "" });
      state.activeChapterIdx = 0;
    }
    if (state.activeChapterIdx >= chapters.length) {
      state.activeChapterIdx = chapters.length - 1;
    }
    const ch = chapters[state.activeChapterIdx];
    $("#chapterTitleInput").value = ch.title || "";
    $("#chapterTextarea").value = ch.content || "";
    updateChapterStatsAndPreview();
  }

  function updateChapterStatsAndPreview() {
    const content = $("#chapterTextarea").value;
    $("#chapterCharCount").textContent = formatSizeEstimate(content.length);
    renderLivePreview(content);
  }

  function renderLivePreview(markdownText) {
    const preview = $("#editorPreview");
    const parsed = MD.parseMarkdown(markdownText || "", "prev");
    preview.replaceChildren();
    if (!parsed.blocks.length) {
      const p = document.createElement("p");
      p.style.color = "var(--muted)";
      p.textContent = "A pré-visualização aparece aqui enquanto você escreve...";
      preview.appendChild(p);
      return;
    }
    const frag = document.createDocumentFragment();
    parsed.blocks.forEach((blk) => frag.appendChild(MD.renderBlockElement(blk)));
    preview.appendChild(frag);
    MD.optimizeAllTables(preview);
  }

  function scheduleDraftSave() {
    if (!state.currentBook || !Store.isAuthor()) return;
    window.clearTimeout(state.saveDraftTimer);
    state.saveDraftTimer = window.setTimeout(async () => {
      await Store.saveBookDraft(state.currentBook);
      await updateAuthorUi();
    }, 240);
  }

  async function addNewChapter() {
    const chapters = state.currentBook.chapters;
    const num = chapters.length + 1;
    const newCh = {
      id: `cap-${String(num).padStart(2, "0")}-${Date.now().toString(36).slice(-4)}`,
      title: `Capítulo ${num}`,
      file: `cap-${String(num).padStart(2, "0")}.md`,
      content: `# Capítulo ${num}\n\nEscreva aqui...\n`,
    };
    chapters.push(newCh);
    state.activeChapterIdx = chapters.length - 1;
    await Store.saveBookDraft(state.currentBook);
    renderEditorSidebar();
    loadActiveChapterIntoEditor();
    await updateAuthorUi();
  }

  async function moveChapter(idx, delta) {
    const chapters = state.currentBook.chapters;
    const target = idx + delta;
    if (target < 0 || target >= chapters.length) return;
    const [moved] = chapters.splice(idx, 1);
    chapters.splice(target, 0, moved);
    if (state.activeChapterIdx === idx) state.activeChapterIdx = target;
    else if (state.activeChapterIdx === target) state.activeChapterIdx = idx;
    await Store.saveBookDraft(state.currentBook);
    renderEditorSidebar();
    await updateAuthorUi();
  }

  async function removeChapter(idx) {
    const chapters = state.currentBook.chapters;
    if (chapters.length <= 1) {
      showToast("A página precisa ter pelo menos 1 capítulo.");
      return;
    }
    if (!window.confirm(`Remover "${chapters[idx].title}"?`)) return;
    chapters.splice(idx, 1);
    if (state.activeChapterIdx >= chapters.length) {
      state.activeChapterIdx = chapters.length - 1;
    }
    await Store.saveBookDraft(state.currentBook);
    renderEditorSidebar();
    loadActiveChapterIntoEditor();
    await updateAuthorUi();
  }

  function insertMarkdownSyntax(action) {
    const ta = $("#chapterTextarea");
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const val = ta.value;
    const selected = val.slice(start, end);

    const snippets = {
      h1: { prefix: "# ", def: "Título do Capítulo" },
      h2: { prefix: "## ", def: "Subtítulo" },
      h3: { prefix: "### ", def: "Seção" },
      h4: { prefix: "#### ", def: "Tópico" },
      list: { prefix: "- ", def: "Item da lista" },
      olist: { prefix: "1. ", def: "Primeiro item" },
      quote: { prefix: "> ", def: "Citação de ambientação" },
      callout: { prefix: "> [!NOTE] ", def: "Destaque de regra importante." },
      hr: { replace: "\n---\n" },
      code: { wrapL: "```\n", wrapR: "\n```", def: "Texto ou fórmula" },
      table: {
        replace:
          "\n| Atributo | Custo | Efeito |\n| :--- | :---: | :--- |\n| Exemplo | 1 PP | Descrição curta na célula |\n\n",
      },
      bold: { wrapL: "**", wrapR: "**", def: "negrito" },
      italic: { wrapL: "*", wrapR: "*", def: "itálico" },
    };

    const spec = snippets[action];
    if (!spec) return;

    let inserted = "";
    let cursorOffset = 0;

    if (spec.replace) {
      inserted = spec.replace;
      cursorOffset = inserted.length;
    } else if (spec.wrapL) {
      const inner = selected || spec.def;
      inserted = `${spec.wrapL}${inner}${spec.wrapR}`;
      cursorOffset = spec.wrapL.length + inner.length;
    } else if (spec.prefix) {
      const lineStart = val.lastIndexOf("\n", start - 1) + 1;
      const needNewline = start > lineStart && !selected ? "\n" : "";
      const inner = selected || spec.def;
      inserted = `${needNewline}${spec.prefix}${inner}`;
      cursorOffset = inserted.length;
    }

    ta.value = val.slice(0, start) + inserted + val.slice(end);
    const nextPos = start + cursorOffset;
    ta.focus();
    ta.setSelectionRange(nextPos, nextPos);
    onTextareaEdited();
  }

  function onTextareaEdited() {
    const ch = state.currentBook.chapters[state.activeChapterIdx];
    ch.content = $("#chapterTextarea").value;
    $("#chapterCharCount").textContent = formatSizeEstimate(ch.content.length);

    window.clearTimeout(state.previewTimer);
    state.previewTimer = window.setTimeout(() => {
      renderLivePreview(ch.content);
      renderEditorSidebar();
    }, 140);

    scheduleDraftSave();
    checkSlashTrigger();
  }

  function checkSlashTrigger() {
    const ta = $("#chapterTextarea");
    const pos = ta.selectionStart;
    const val = ta.value;
    const lineStart = val.lastIndexOf("\n", pos - 1) + 1;
    const linePrefix = val.slice(lineStart, pos);

    if (/^\/[a-z0-9]*$/i.test(linePrefix)) {
      const filter = linePrefix.slice(1).toLowerCase();
      const filtered = SLASH_COMMANDS.filter((c) =>
        `${c.label} ${c.id}`.toLowerCase().includes(filter)
      );
      if (filtered.length) {
        state.slashOpen = true;
        state.slashStartPos = lineStart;
        state.slashActiveIdx = 0;
        renderSlashMenu(filtered);
        return;
      }
    }
    closeSlashMenu();
  }

  function renderSlashMenu(items) {
    const menu = $("#slashMenu");
    menu.replaceChildren();
    menu.hidden = false;
    items.forEach((cmd, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `slash-item${idx === state.slashActiveIdx ? " active" : ""}`;

      const lbl = document.createElement("span");
      lbl.textContent = cmd.label;
      const hint = document.createElement("span");
      hint.className = "slash-hint";
      hint.textContent = cmd.hint;

      btn.append(lbl, hint);
      btn.addEventListener("mousedown", (e) => {
        e.preventDefault();
        applySlashCommand(cmd.id);
      });
      menu.appendChild(btn);
    });
    menu._items = items;
  }

  function applySlashCommand(cmdId) {
    const ta = $("#chapterTextarea");
    const pos = ta.selectionStart;
    const start = state.slashStartPos >= 0 ? state.slashStartPos : pos;
    ta.value = ta.value.slice(0, start) + ta.value.slice(pos);
    ta.setSelectionRange(start, start);
    closeSlashMenu();
    insertMarkdownSyntax(cmdId);
  }

  function closeSlashMenu() {
    state.slashOpen = false;
    state.slashStartPos = -1;
    $("#slashMenu").hidden = true;
  }

  /* ==================== MODALS ==================== */
  function openModal(title, renderFn) {
    $("#modalTitle").textContent = title;
    const body = $("#modalBody");
    body.replaceChildren();
    renderFn(body);
    $("#modalOverlay").hidden = false;
  }

  function closeModal() {
    $("#modalOverlay").hidden = true;
    $("#modalBody").replaceChildren();
  }

  function openAuthModal() {
    const current = Store.getAuth();
    openModal(current ? "Sessão do Autor" : "Entrar como Autor", (body) => {
      if (current) {
        const info = document.createElement("div");
        info.className = "help-box";
        info.innerHTML = `Conectado como <strong>${escapeHtml(current.login)}</strong> com permissão de publicação no repositório <code>${Store.REPO_OWNER}/${Store.REPO_NAME}</code>.`;

        const actions = document.createElement("div");
        actions.className = "modal-actions";

        const discardBtn = document.createElement("button");
        discardBtn.type = "button";
        discardBtn.className = "btn-danger";
        discardBtn.textContent = "Descartar Rascunhos Locais";
        discardBtn.addEventListener("click", async () => {
          if (!window.confirm("Descartar todas as alterações locais ainda não publicadas?")) return;
          await Store.discardAllDrafts();
          closeModal();
          await refreshManifestAndRoute();
          showToast("Rascunhos descartados.");
        });

        const logoutBtn = document.createElement("button");
        logoutBtn.type = "button";
        logoutBtn.className = "btn-secondary";
        logoutBtn.textContent = "Sair do Modo Autor";
        logoutBtn.addEventListener("click", async () => {
          Store.logoutAuthor();
          state.isEditorMode = false;
          closeModal();
          await refreshManifestAndRoute();
          showToast("Saiu do Modo Autor.");
        });

        actions.append(discardBtn, logoutBtn);
        body.append(info, actions);
        return;
      }

      const help = document.createElement("div");
      help.className = "help-box";
      help.innerHTML =
        `Apenas quem possui permissão de escrita em <code>${Store.REPO_OWNER}/${Store.REPO_NAME}</code> pode criar, editar ou publicar páginas.<br><br>` +
        `Cole abaixo um <strong>Personal Access Token</strong> do GitHub (<em>Fine-grained token</em> com acesso <strong>Contents: Read and write</strong> apenas nesse repositório). O token fica salvo somente no seu navegador.`;

      const fg = document.createElement("div");
      fg.className = "field-group";
      const lbl = document.createElement("label");
      lbl.setAttribute("for", "authTokenInput");
      lbl.textContent = "Token do GitHub (PAT)";
      const inp = document.createElement("input");
      inp.id = "authTokenInput";
      inp.type = "password";
      inp.placeholder = "github_pat_... ou ghp_...";
      fg.append(lbl, inp);

      const errEl = document.createElement("p");
      errEl.style.color = "#f87171";
      errEl.style.margin = "0";
      errEl.hidden = true;

      const actions = document.createElement("div");
      actions.className = "modal-actions";

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "btn-secondary";
      cancelBtn.textContent = "Cancelar";
      cancelBtn.addEventListener("click", closeModal);

      const submitBtn = document.createElement("button");
      submitBtn.type = "button";
      submitBtn.className = "btn-accent";
      submitBtn.textContent = "Verificar e Entrar";
      submitBtn.addEventListener("click", async () => {
        submitBtn.disabled = true;
        submitBtn.textContent = "Verificando...";
        errEl.hidden = true;
        try {
          const sess = await Store.loginAuthorWithToken(inp.value);
          closeModal();
          await refreshManifestAndRoute();
          showToast(`Modo Autor desbloqueado (${sess.login})!`);
        } catch (err) {
          errEl.textContent = err.message;
          errEl.hidden = false;
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "Verificar e Entrar";
        }
      });

      actions.append(cancelBtn, submitBtn);
      body.append(help, fg, errEl, actions);
      window.setTimeout(() => inp.focus(), 40);
    });
  }

  function openPageSettingsModal(existingBook) {
    const isNew = !existingBook;
    openModal(isNew ? "Nova Página" : `Configurar "${existingBook.title}"`, (body) => {
      const fTitle = createField("Título da Página", "text", existingBook ? existingBook.title : "");
      const fKicker = createField(
        "Etiqueta / Selo",
        "text",
        existingBook ? existingBook.kicker : "Suplemento · Rúvia RPG"
      );
      const fSubtitle = createField(
        "Subtítulo na Capa",
        "text",
        existingBook ? existingBook.subtitle : ""
      );
      const fIcon = createField("Ícone / Símbolo", "text", existingBook ? existingBook.icon : "✦");

      const themeWrap = document.createElement("div");
      themeWrap.className = "field-group";
      const tLbl = document.createElement("label");
      tLbl.textContent = "Estética Visual (Cores & Fontes)";
      const tSel = document.createElement("select");
      THEME_OPTIONS.forEach((opt) => {
        const o = document.createElement("option");
        o.value = opt.id;
        o.textContent = opt.label;
        if (existingBook && existingBook.theme === opt.id) o.selected = true;
        tSel.appendChild(o);
      });
      themeWrap.append(tLbl, tSel);

      const fDesc = document.createElement("div");
      fDesc.className = "field-group";
      const dLbl = document.createElement("label");
      dLbl.textContent = "Resumo no Cartão da Biblioteca";
      const dTa = document.createElement("textarea");
      dTa.rows = 3;
      dTa.value = existingBook ? existingBook.description : "";
      fDesc.append(dLbl, dTa);

      const row = document.createElement("div");
      row.className = "field-row";
      row.append(fKicker.group, fIcon.group);

      const actions = document.createElement("div");
      actions.className = "modal-actions";

      if (!isNew) {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn-danger";
        delBtn.textContent = "Remover Página";
        delBtn.style.marginRight = "auto";
        delBtn.addEventListener("click", async () => {
          if (!window.confirm(`Excluir permanentemente a página "${existingBook.title}"?`)) return;
          state.manifest.books = (state.manifest.books || []).filter(
            (b) => b.slug !== existingBook.slug
          );
          await Store.saveManifestDraft(state.manifest);
          await Store.deleteBookDraft(existingBook.slug);
          closeModal();
          navigateToHome();
          showToast("Página removida no rascunho. Clique em Publicar para aplicar no site.");
        });
        actions.appendChild(delBtn);
      }

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "btn-secondary";
      cancelBtn.textContent = "Cancelar";
      cancelBtn.addEventListener("click", closeModal);

      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "btn-accent";
      saveBtn.textContent = isNew ? "Criar Página" : "Salvar Alterações";
      saveBtn.addEventListener("click", async () => {
        const title = fTitle.input.value.trim();
        if (!title) {
          showToast("Informe um título para a página.");
          return;
        }
        const meta = {
          slug: isNew ? makeUniqueSlug(title) : existingBook.slug,
          title,
          kicker: fKicker.input.value.trim() || "Rúvia RPG",
          subtitle: fSubtitle.input.value.trim(),
          description: dTa.value.trim(),
          icon: fIcon.input.value.trim() || "✦",
          theme: tSel.value,
        };

        if (isNew) {
          state.manifest.books = state.manifest.books || [];
          state.manifest.books.push(meta);
          const newBook = {
            ...meta,
            chapters: [
              {
                id: "cap-01",
                title: "Capítulo 1 · Introdução",
                file: "cap-01.md",
                content: `# ${title}\n\nEscreva aqui ou importe seu arquivo \`.md\` / \`.txt\`.\n`,
              },
            ],
          };
          await Store.saveManifestDraft(state.manifest);
          await Store.saveBookDraft(newBook);
          closeModal();
          navigateToBook(meta.slug);
          state.isEditorMode = true;
          syncEditorOrReaderMode();
        } else {
          const idx = (state.manifest.books || []).findIndex((b) => b.slug === meta.slug);
          if (idx >= 0) state.manifest.books[idx] = meta;
          Object.assign(existingBook, meta);
          await Store.saveManifestDraft(state.manifest);
          await Store.saveBookDraft(existingBook);
          closeModal();
          document.body.dataset.theme = meta.theme;
          renderBookCover(existingBook);
          populatePageSwitcher(meta.slug);
          await updateAuthorUi();
        }
        showToast("Alterações salvas no rascunho local.");
      });

      actions.append(cancelBtn, saveBtn);
      body.append(fTitle.group, row, fSubtitle.group, themeWrap, fDesc, actions);
    });
  }

  function makeUniqueSlug(title) {
    const base = Store.safeSlug(title);
    const existing = new Set((state.manifest.books || []).map((b) => b.slug));
    if (!existing.has(base)) return base;
    let n = 2;
    while (existing.has(`${base}-${n}`)) n += 1;
    return `${base}-${n}`;
  }

  function openImportModal(defaultSlug) {
    const books = state.manifest.books || [];
    if (!books.length) return;
    openModal("Importar Texto Extenso (.md / .txt)", (body) => {
      const help = document.createElement("div");
      help.className = "help-box";
      help.innerHTML =
        "Ideal para textos gigantes (1.000+ páginas em PDF). Linhas iniciadas com <code># Título</code> serão convertidas automaticamente em capítulos separados para manter a leitura e edição instantâneas.";

      const bookSelWrap = document.createElement("div");
      bookSelWrap.className = "field-group";
      const bLbl = document.createElement("label");
      bLbl.textContent = "Página de destino";
      const bSel = document.createElement("select");
      books.forEach((b) => {
        const o = document.createElement("option");
        o.value = b.slug;
        o.textContent = b.title;
        if (b.slug === defaultSlug) o.selected = true;
        bSel.appendChild(o);
      });
      bookSelWrap.append(bLbl, bSel);

      const modeWrap = document.createElement("div");
      modeWrap.className = "field-group";
      const mLbl = document.createElement("label");
      mLbl.textContent = "Modo de importação";
      const mSel = document.createElement("select");
      mSel.innerHTML =
        '<option value="replace">Substituir todos os capítulos desta página</option>' +
        '<option value="append">Adicionar capítulos ao final da página</option>';
      modeWrap.append(mLbl, mSel);

      const fileWrap = document.createElement("div");
      fileWrap.className = "field-group";
      const fLbl = document.createElement("label");
      fLbl.textContent = "Escolher arquivo .md ou .txt";
      const fInp = document.createElement("input");
      fInp.type = "file";
      fInp.accept = ".md,.txt,.markdown,text/plain,text/markdown";
      fileWrap.append(fLbl, fInp);

      const pasteWrap = document.createElement("div");
      pasteWrap.className = "field-group";
      const pLbl = document.createElement("label");
      pLbl.textContent = "Ou cole o texto diretamente abaixo";
      const pTa = document.createElement("textarea");
      pTa.rows = 7;
      pTa.placeholder = "# Capítulo 1\nConteúdo...\n\n# Capítulo 2\nConteúdo...";
      pasteWrap.append(pLbl, pTa);

      fInp.addEventListener("change", () => {
        const file = fInp.files && fInp.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          pTa.value = String(reader.result || "");
        };
        reader.readAsText(file, "utf-8");
      });

      const actions = document.createElement("div");
      actions.className = "modal-actions";

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "btn-secondary";
      cancelBtn.textContent = "Cancelar";
      cancelBtn.addEventListener("click", closeModal);

      const importBtn = document.createElement("button");
      importBtn.type = "button";
      importBtn.className = "btn-accent";
      importBtn.textContent = "Importar e Dividir Capítulos";
      importBtn.addEventListener("click", async () => {
        const raw = pTa.value.trim();
        if (!raw) {
          showToast("Selecione um arquivo ou cole um texto antes de importar.");
          return;
        }
        importBtn.disabled = true;
        importBtn.textContent = "Processando...";
        try {
          const targetSlug = bSel.value;
          const targetBook =
            state.currentBook && state.currentBook.slug === targetSlug
              ? state.currentBook
              : await Store.loadBook(targetSlug);
          const chapters = MD.splitMarkdownIntoChapters(raw, targetBook.title);
          if (mSel.value === "replace") {
            targetBook.chapters = chapters;
          } else {
            const offset = targetBook.chapters.length;
            chapters.forEach((c, idx) => {
              targetBook.chapters.push({
                ...c,
                id: `cap-${String(offset + idx + 1).padStart(2, "0")}-${Date.now().toString(36).slice(-3)}`,
              });
            });
          }
          await Store.saveBookDraft(targetBook);
          closeModal();
          if (state.currentSlug === targetSlug) {
            state.currentBook = targetBook;
            state.activeChapterIdx = 0;
            renderBookCover(targetBook);
            syncEditorOrReaderMode();
          } else {
            navigateToBook(targetSlug);
          }
          await updateAuthorUi();
          showToast(`${chapters.length} capítulo(s) importado(s) para o rascunho local!`);
        } catch (err) {
          showToast(`Erro na importação: ${err.message}`);
        } finally {
          importBtn.disabled = false;
          importBtn.textContent = "Importar e Dividir Capítulos";
        }
      });

      actions.append(cancelBtn, importBtn);
      body.append(help, bookSelWrap, modeWrap, fileWrap, pasteWrap, actions);
    });
  }

  function openGuideModal() {
    openModal("Guia de Escrita & Marcações (Notion / Markdown)", (body) => {
      const box = document.createElement("div");
      box.className = "help-box";
      box.innerHTML =
        "<strong>Marcações entendidas em tempo real:</strong><br>" +
        "<code># Título 1</code> → Capítulo principal no Sumário<br>" +
        "<code>## Título 2</code> · <code>### Título 3</code> · <code>#### Título 4</code> → Subtítulos no Sumário<br>" +
        "<code>**negrito**</code> · <code>*itálico*</code> · <code>***ambos***</code> · <code>`código/dado`</code><br>" +
        "<code>- item</code> ou <code>1. item</code> → Listas<br>" +
        "<code>&gt; citação</code> ou <code>&gt; [!NOTE] texto</code> → Citações e Caixas de destaque<br>" +
        "<code>| Col 1 | Col 2 |</code> → Tabelas (calculadas para manter o texto das células em 1 linha sem diminuir a fonte)<br>" +
        "<code>/</code> no início da linha dentro do editor → Abre o menu rápido estilo Notion.<br><br>" +
        "<strong>Como lidar com livros de 1.000+ páginas:</strong><br>" +
        "Divida cada livro em capítulos usando a barra lateral ou importe um arquivo <code>.md</code> / <code>.txt</code> completo com <code>#</code> antes dos títulos de capítulo. Quando terminar de editar, clique em <strong>Publicar no Site</strong> para gravar direto no GitHub e atualizar o site oficial.";
      body.appendChild(box);
    });
  }

  async function runPublishFlow() {
    if (!Store.isAuthor()) return;
    openModal("Publicar na Biblioteca Oficial", (body) => {
      const msg = document.createElement("p");
      msg.textContent = "Iniciando publicação...";
      body.appendChild(msg);

      Store.publishDraftsToGitHub((status) => {
        msg.textContent = status;
      })
        .then(async (res) => {
          msg.innerHTML =
            `Publicado com sucesso! <strong>${res.filesUpdated} arquivo(s)</strong> enviado(s) para o GitHub.<br>` +
            `A Vercel atualiza o site público automaticamente em alguns segundos.<br><br>` +
            `<a href="${res.htmlUrl}" target="_blank" rel="noopener noreferrer">Ver commit no GitHub</a>`;
          const closeBtn = document.createElement("button");
          closeBtn.type = "button";
          closeBtn.className = "btn-accent";
          closeBtn.textContent = "Concluir";
          closeBtn.addEventListener("click", closeModal);
          const acts = document.createElement("div");
          acts.className = "modal-actions";
          acts.appendChild(closeBtn);
          body.appendChild(acts);
          await updateAuthorUi();
        })
        .catch((err) => {
          msg.style.color = "#f87171";
          msg.textContent = `Erro ao publicar: ${err.message}`;
        });
    });
  }

  function exportCurrentBookMarkdown() {
    if (!state.currentBook) return;
    const text = (state.currentBook.chapters || [])
      .map((c) => c.content || `# ${c.title}\n`)
      .join("\n\n");
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${state.currentBook.slug}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function createField(labelText, type, initialValue) {
    const group = document.createElement("div");
    group.className = "field-group";
    const lbl = document.createElement("label");
    lbl.textContent = labelText;
    const input = document.createElement("input");
    input.type = type;
    input.value = initialValue || "";
    group.append(lbl, input);
    return { group, input };
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ==================== GLOBAL EVENT BINDINGS ==================== */
  function bindGlobalEvents() {
    $("#brandHomeLink").addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      navigateToHome();
    });

    $("#pageSwitcher").addEventListener("change", (e) => {
      if (e.target.value) navigateToBook(e.target.value);
    });

    const searchInput = $("#searchInput");
    const clearBtn = $("#searchClearBtn");
    searchInput.addEventListener("input", () => {
      clearBtn.hidden = !searchInput.value;
      window.clearTimeout(state.searchTimer);
      state.searchTimer = window.setTimeout(() => {
        performSearch(searchInput.value);
      }, 150);
    });

    searchInput.addEventListener("focus", () => {
      if (state.currentBook && searchInput.value.trim().length >= 2) {
        performSearch(searchInput.value);
      }
    });

    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      clearBtn.hidden = true;
      clearSearchDropdown();
      clearActiveHighlight();
      if (!state.currentBook) renderLibraryCards("");
    });

    document.addEventListener("click", (e) => {
      const box = $("#searchContainer");
      if (!box.contains(e.target)) clearSearchDropdown();
    });

    $("#tocButton").addEventListener("click", openTocDrawer);
    $("#coverTocBtn").addEventListener("click", openTocDrawer);
    $("#tocClose").addEventListener("click", closeTocDrawer);
    $("#tocOverlay").addEventListener("click", closeTocDrawer);
    $("#tocFilterInput").addEventListener("input", (e) => {
      renderTocDrawer(e.target.value);
    });

    $("#startReadingBtn").addEventListener("click", (e) => {
      e.preventDefault();
      const firstChap = document.getElementById("book");
      if (firstChap) firstChap.scrollIntoView({ behavior: "smooth" });
    });

    window.addEventListener(
      "scroll",
      () => {
        $("#backToTop").classList.toggle("visible", window.scrollY > 480);
      },
      { passive: true }
    );
    $("#backToTop").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeTocDrawer();
        clearSearchDropdown();
        closeSlashMenu();
        if (!$("#modalOverlay").hidden) closeModal();
      }
    });

    // Re-optimize tables when viewport resizes
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (state.isEditorMode) MD.optimizeAllTables($("#editorPreview"));
        else if (state.currentBook) MD.optimizeAllTables($("#book"));
      }, 160);
    });

    // Author & Modals
    $("#authorAuthBtn").addEventListener("click", openAuthModal);
    $("#footerAuthorBtn").addEventListener("click", openAuthModal);
    $("#modalCloseBtn").addEventListener("click", closeModal);
    $("#modalOverlay").addEventListener("click", (e) => {
      if (e.target.id === "modalOverlay") closeModal();
    });

    $("#newPageBtn").addEventListener("click", () => openPageSettingsModal(null));
    $("#hubImportBtn").addEventListener("click", () =>
      openImportModal((state.manifest.books[0] && state.manifest.books[0].slug) || "")
    );
    $("#guideBtn").addEventListener("click", openGuideModal);
    $("#publishAllBtn").addEventListener("click", runPublishFlow);

    $("#modeReadBtn").addEventListener("click", () => {
      state.isEditorMode = false;
      syncEditorOrReaderMode();
    });
    $("#modeEditBtn").addEventListener("click", () => {
      state.isEditorMode = true;
      syncEditorOrReaderMode();
    });

    $("#bookSettingsBtn").addEventListener("click", () =>
      openPageSettingsModal(state.currentBook)
    );
    $("#bookImportBtn").addEventListener("click", () =>
      openImportModal(state.currentBook ? state.currentBook.slug : "")
    );
    $("#bookExportBtn").addEventListener("click", exportCurrentBookMarkdown);
    $("#bookGuideBtn").addEventListener("click", openGuideModal);
    $("#bookPublishBtn").addEventListener("click", runPublishFlow);

    // Editor Notion controls
    $("#addChapterBtn").addEventListener("click", addNewChapter);
    $("#chapterTitleInput").addEventListener("input", (e) => {
      const ch = state.currentBook.chapters[state.activeChapterIdx];
      ch.title = e.target.value;
      renderEditorSidebar();
      scheduleDraftSave();
    });

    const ta = $("#chapterTextarea");
    ta.addEventListener("input", onTextareaEdited);
    ta.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        insertMarkdownSyntax("bold");
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "i") {
        e.preventDefault();
        insertMarkdownSyntax("italic");
        return;
      }
      if (!state.slashOpen) return;
      const items = $("#slashMenu")._items || [];
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.slashActiveIdx = (state.slashActiveIdx + 1) % items.length;
        renderSlashMenu(items);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.slashActiveIdx = (state.slashActiveIdx - 1 + items.length) % items.length;
        renderSlashMenu(items);
      } else if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault();
        applySlashCommand(items[state.slashActiveIdx].id);
      }
    });

    $("#editorToolbar").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-md]");
      if (btn) insertMarkdownSyntax(btn.dataset.md);
    });

    const panes = $("#editorPanes");
    const setPaneLayout = (mode) => {
      panes.className = `editor-panes layout-${mode}`;
      $("#splitPaneBtn").classList.toggle("active", mode === "split");
      $("#rawOnlyBtn").classList.toggle("active", mode === "raw");
      $("#previewOnlyBtn").classList.toggle("active", mode === "preview");
      if (mode !== "raw") MD.optimizeAllTables($("#editorPreview"));
    };
    $("#splitPaneBtn").addEventListener("click", () => setPaneLayout("split"));
    $("#rawOnlyBtn").addEventListener("click", () => setPaneLayout("raw"));
    $("#previewOnlyBtn").addEventListener("click", () => setPaneLayout("preview"));
  }
})();
