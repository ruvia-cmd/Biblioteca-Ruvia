(function () {
  "use strict";

  const REPO_OWNER = "ruvia-cmd";
  const REPO_NAME = "Biblioteca-Ruvia";
  const REPO_BRANCH = "main";
  const AUTH_KEY = "biblioteca_author_auth_v1";
  const DB_NAME = "biblioteca_ruvia_db";
  const DB_VERSION = 1;
  const STORE_DRAFTS = "drafts";

  let dbPromise = null;

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_DRAFTS)) {
          db.createObjectStore(STORE_DRAFTS, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function idbGet(id) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_DRAFTS, "readonly");
      const req = tx.objectStore(STORE_DRAFTS).get(id);
      req.onsuccess = () => resolve(req.result ? req.result.value : null);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbSet(id, value) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_DRAFTS, "readwrite");
      tx.objectStore(STORE_DRAFTS).put({ id, value, updatedAt: Date.now() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function idbDelete(id) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_DRAFTS, "readwrite");
      tx.objectStore(STORE_DRAFTS).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function idbGetAllKeys() {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_DRAFTS, "readonly");
      const req = tx.objectStore(STORE_DRAFTS).getAllKeys();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbClearAll() {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_DRAFTS, "readwrite");
      tx.objectStore(STORE_DRAFTS).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  /* ==================== AUTHOR AUTH ==================== */
  function getAuth() {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.token ? parsed : null;
    } catch {
      return null;
    }
  }

  function isAuthor() {
    return !!getAuth();
  }

  function logoutAuthor() {
    localStorage.removeItem(AUTH_KEY);
  }

  async function ghRequest(path, token, opts) {
    const method = (opts && opts.method ? opts.method : "GET").toUpperCase();
    let fullUrl = `https://api.github.com${path}`;
    if (method === "GET") {
      const sep = fullUrl.includes("?") ? "&" : "?";
      fullUrl += `${sep}_t=${Date.now()}`;
    }
    const res = await fetch(fullUrl, {
      cache: "no-store",
      ...(opts || {}),
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(opts && opts.headers ? opts.headers : {}),
      },
    });
    if (!res.ok) {
      let msg = `GitHub HTTP ${res.status}`;
      try {
        const body = await res.json();
        if (body && body.message) msg = body.message;
      } catch {
        // ignore parse error
      }
      throw new Error(msg);
    }
    return res.json();
  }

  async function loginAuthorWithToken(rawToken) {
    const token = String(rawToken || "").trim();
    if (!token) throw new Error("Informe um token válido do GitHub.");
    const [user, repo] = await Promise.all([
      ghRequest("/user", token),
      ghRequest(`/repos/${REPO_OWNER}/${REPO_NAME}`, token),
    ]);
    if (!repo.permissions || !repo.permissions.push) {
      throw new Error(
        `A conta "${user.login}" não possui permissão de escrita em ${REPO_OWNER}/${REPO_NAME}. Apenas o dono autorizado pode editar.`
      );
    }
    const session = {
      token,
      login: user.login,
      name: user.name || user.login,
      verifiedAt: Date.now(),
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    return session;
  }

  /* ==================== MANIFEST & BOOKS LOADER ==================== */
  async function fetchJsonNoCache(url) {
    const res = await fetch(url, { cache: "no-cache" });
    if (!res.ok) throw new Error(`Falha ao carregar ${url} (${res.status})`);
    return res.json();
  }

  async function fetchTextNoCache(url) {
    const res = await fetch(url, { cache: "no-cache" });
    if (!res.ok) throw new Error(`Falha ao carregar ${url} (${res.status})`);
    return res.text();
  }

  async function loadRemoteManifest() {
    return fetchJsonNoCache(`books/manifest.json?v=${Date.now()}`);
  }

  async function loadManifest() {
    if (isAuthor()) {
      const draft = await idbGet("manifest");
      if (draft) return draft;
    }
    return loadRemoteManifest();
  }

  async function saveManifestDraft(manifest) {
    await idbSet("manifest", manifest);
  }

  async function mapConcurrent(items, limit, worker) {
    const results = new Array(items.length);
    let nextIdx = 0;
    async function runWorker() {
      while (nextIdx < items.length) {
        const cur = nextIdx++;
        results[cur] = await worker(items[cur], cur);
      }
    }
    const count = Math.min(limit, items.length);
    await Promise.all(Array.from({ length: count }, runWorker));
    return results;
  }

  async function loadRemoteBook(slug) {
    const meta = await fetchJsonNoCache(`books/${encodeURIComponent(slug)}/meta.json?v=${Date.now()}`);
    const chMetaList = Array.isArray(meta.chapters) ? meta.chapters : [];
    const chapters = await mapConcurrent(chMetaList, 6, async (ch) => {
      const content = await fetchTextNoCache(
        `books/${encodeURIComponent(slug)}/${encodeURIComponent(ch.file)}?v=${Date.now()}`
      );
      return {
        id: ch.id,
        title: ch.title,
        file: ch.file,
        content,
      };
    });
    return {
      slug: meta.slug || slug,
      title: meta.title,
      subtitle: meta.subtitle || "",
      kicker: meta.kicker || "",
      theme: meta.theme || slug,
      icon: meta.icon || "✦",
      description: meta.description || "",
      chapters,
    };
  }

  async function loadBook(slug) {
    if (isAuthor()) {
      const draft = await idbGet(`book:${slug}`);
      if (draft) return draft;
    }
    return loadRemoteBook(slug);
  }

  async function saveBookDraft(bookData) {
    await idbSet(`book:${bookData.slug}`, bookData);
  }

  async function deleteBookDraft(slug) {
    await idbDelete(`book:${slug}`);
  }

  async function getPendingDraftInfo() {
    if (!isAuthor()) return { count: 0, keys: [] };
    const keys = await idbGetAllKeys();
    return { count: keys.length, keys };
  }

  async function discardAllDrafts() {
    await idbClearAll();
  }

  /* ==================== ATOMIC GITHUB PUBLISHER ==================== */
  async function publishDraftsToGitHub(onProgress) {
    const auth = getAuth();
    if (!auth) throw new Error("Entre no Modo Autor antes de publicar.");
    const token = auth.token;
    const report = typeof onProgress === "function" ? onProgress : () => {};

    const keys = await idbGetAllKeys();
    if (!keys.length) {
      throw new Error("Não há alterações pendentes para publicar.");
    }

    report("Obtendo estado atual do repositório...");
    const refData = await ghRequest(
      `/repos/${REPO_OWNER}/${REPO_NAME}/git/ref/heads/${REPO_BRANCH}`,
      token
    );
    const baseCommitSha = refData.object.sha;
    const baseCommit = await ghRequest(
      `/repos/${REPO_OWNER}/${REPO_NAME}/git/commits/${baseCommitSha}`,
      token
    );
    const baseTreeSha = baseCommit.tree.sha;

    const fullTree = await ghRequest(
      `/repos/${REPO_OWNER}/${REPO_NAME}/git/trees/${baseTreeSha}?recursive=1`,
      token
    );
    const existingBookFiles = new Set(
      (fullTree.tree || [])
        .filter((t) => t.type === "blob" && t.path.startsWith("books/"))
        .map((t) => t.path)
    );

    const hasManifestDraft = keys.includes("manifest");
    const manifest = hasManifestDraft ? await loadManifest() : await loadRemoteManifest();
    const validSlugs = new Set((manifest.books || []).map((b) => b.slug));

    const pendingWrites = [];

    // 1. Updated manifest only when author actually modified library pages/order
    if (hasManifestDraft) {
      pendingWrites.push({
        path: "books/manifest.json",
        content: JSON.stringify(manifest, null, 2) + "\n",
      });
    }

    // 2. Collect files for every drafted book
    const draftedSlugs = keys
      .filter((k) => k.startsWith("book:"))
      .map((k) => k.slice(5));

    for (const slug of draftedSlugs) {
      if (!validSlugs.has(slug)) continue;
      const book = await idbGet(`book:${slug}`);
      if (!book) continue;

      const normalizedChapters = (book.chapters || []).map((ch, idx) => {
        const safeId = ch.id || `cap-${String(idx + 1).padStart(2, "0")}`;
        const fileName = `cap-${String(idx + 1).padStart(2, "0")}-${safeSlug(safeId)}.md`;
        return {
          id: safeId,
          title: ch.title || `Capítulo ${idx + 1}`,
          file: fileName,
          content: ch.content || "",
        };
      });

      const metaJson = {
        slug: book.slug,
        title: book.title,
        subtitle: book.subtitle || "",
        kicker: book.kicker || "",
        theme: book.theme || book.slug,
        icon: book.icon || "✦",
        description: book.description || "",
        chapters: normalizedChapters.map((c) => ({
          id: c.id,
          title: c.title,
          file: c.file,
        })),
      };

      pendingWrites.push({
        path: `books/${slug}/meta.json`,
        content: JSON.stringify(metaJson, null, 2) + "\n",
      });

      const desiredBookPaths = new Set([`books/${slug}/meta.json`]);
      normalizedChapters.forEach((c) => {
        const p = `books/${slug}/${c.file}`;
        desiredBookPaths.add(p);
        pendingWrites.push({ path: p, content: c.content });
      });

      // Remove obsolete chapter files inside this modified book
      existingBookFiles.forEach((oldPath) => {
        if (oldPath.startsWith(`books/${slug}/`) && !desiredBookPaths.has(oldPath)) {
          pendingWrites.push({ path: oldPath, sha: null });
        }
      });
    }

    // 3. Remove deleted books from tree only when manifest was explicitly changed
    if (hasManifestDraft) {
      existingBookFiles.forEach((oldPath) => {
        const m = oldPath.match(/^books\/([^/]+)\//);
        if (m && !validSlugs.has(m[1])) {
          pendingWrites.push({ path: oldPath, sha: null });
        }
      });
    }

    // 4. Upload blobs in batches of 4
    const uploads = pendingWrites.filter((w) => w.content !== undefined);
    const deletions = pendingWrites.filter((w) => w.sha === null);

    report(`Enviando ${uploads.length} arquivo(s) para o GitHub...`);
    const uploadEntries = [];

    await mapConcurrent(uploads, 4, async (item, i) => {
      report(`Enviando arquivo ${i + 1} de ${uploads.length}: ${item.path}`);
      const blob = await ghRequest(
        `/repos/${REPO_OWNER}/${REPO_NAME}/git/blobs`,
        token,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content: item.content, encoding: "utf-8" }),
        }
      );
      uploadEntries.push({
        path: item.path,
        mode: "100644",
        type: "blob",
        sha: blob.sha,
      });
    });

    report("Criando commit na branch main...");
    let latestHeadSha = baseCommitSha;
    let latestTreeSha = baseTreeSha;
    let activeDeletions = deletions;
    let finalCommit = null;

    for (let attempt = 0; attempt < 2; attempt++) {
      if (attempt > 0) {
        report("Sincronizando com atualização recente no GitHub...");
        const freshRef = await ghRequest(
          `/repos/${REPO_OWNER}/${REPO_NAME}/git/ref/heads/${REPO_BRANCH}`,
          token
        );
        latestHeadSha = freshRef.object.sha;
        const freshCommit = await ghRequest(
          `/repos/${REPO_OWNER}/${REPO_NAME}/git/commits/${latestHeadSha}`,
          token
        );
        latestTreeSha = freshCommit.tree.sha;
        const freshTree = await ghRequest(
          `/repos/${REPO_OWNER}/${REPO_NAME}/git/trees/${latestTreeSha}?recursive=1`,
          token
        );
        const freshPaths = new Set((freshTree.tree || []).map((t) => t.path));
        activeDeletions = deletions.filter((d) => freshPaths.has(d.path));
      }

      const treeEntries = uploadEntries.concat(
        activeDeletions.map((d) => ({
          path: d.path,
          mode: "100644",
          type: "blob",
          sha: null,
        }))
      );

      const newTree = await ghRequest(
        `/repos/${REPO_OWNER}/${REPO_NAME}/git/trees`,
        token,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            base_tree: latestTreeSha,
            tree: treeEntries,
          }),
        }
      );

      const newCommit = await ghRequest(
        `/repos/${REPO_OWNER}/${REPO_NAME}/git/commits`,
        token,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: `Atualiza Biblioteca Rúvia (${uploads.length} arquivo(s))`,
            tree: newTree.sha,
            parents: [latestHeadSha],
          }),
        }
      );

      try {
        await ghRequest(
          `/repos/${REPO_OWNER}/${REPO_NAME}/git/refs/heads/${REPO_BRANCH}`,
          token,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sha: newCommit.sha, force: false }),
          }
        );
        finalCommit = newCommit;
        break;
      } catch (err) {
        if (attempt === 0 && /fast forward/i.test(err.message || "")) {
          continue;
        }
        throw err;
      }
    }

    await idbClearAll();
    return {
      commitSha: finalCommit.sha,
      htmlUrl: `https://github.com/${REPO_OWNER}/${REPO_NAME}/commit/${finalCommit.sha}`,
      filesUpdated: uploads.length,
      filesDeleted: deletions.length,
    };
  }

  function safeSlug(input) {
    return String(input || "pagina")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "pagina";
  }

  window.BibliotecaStore = {
    REPO_OWNER,
    REPO_NAME,
    getAuth,
    isAuthor,
    loginAuthorWithToken,
    logoutAuthor,
    loadManifest,
    loadRemoteManifest,
    saveManifestDraft,
    loadBook,
    loadRemoteBook,
    saveBookDraft,
    deleteBookDraft,
    getPendingDraftInfo,
    discardAllDrafts,
    publishDraftsToGitHub,
    safeSlug,
  };
})();
