(function () {
  "use strict";

  const INLINE_RX = /(\*\*\*([^*]+)\*\*\*|\*\*([^*]+)\*\*|__([^_]+)__|~~([^~]+)~~|\*([^*\n]+)\*|_([^_\n]+)_|`([^`]+)`|\[([^\]]+)\]\((https?:\/\/[^\s)]+|#[^\s)]+)\))/g;

  const CALLOUT_LABELS = {
    NOTE: "Nota",
    TIP: "Dica",
    IMPORTANT: "Importante",
    WARNING: "Aviso",
    CAUTION: "Atenção",
  };

  let measureCtx = null;

  function getMeasureCtx() {
    if (!measureCtx) {
      const c = document.createElement("canvas");
      measureCtx = c.getContext("2d");
    }
    return measureCtx;
  }

  function stripMarkdown(text) {
    return String(text || "")
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/(\*\*\*|\*\*|\*|__|_|~~|`)/g, "")
      .replace(/^#{1,6}\s+/gm, "")
      .replace(/^>\s*/gm, "")
      .trim();
  }

  function appendInline(parent, text) {
    const src = String(text || "");
    if (!src) return;
    INLINE_RX.lastIndex = 0;
    let last = 0;
    let match;
    while ((match = INLINE_RX.exec(src)) !== null) {
      if (match.index > last) {
        parent.appendChild(document.createTextNode(src.slice(last, match.index)));
      }
      if (match[2]) {
        const strong = document.createElement("strong");
        const em = document.createElement("em");
        em.textContent = match[2];
        strong.appendChild(em);
        parent.appendChild(strong);
      } else if (match[3] || match[4]) {
        const strong = document.createElement("strong");
        strong.textContent = match[3] || match[4];
        parent.appendChild(strong);
      } else if (match[5]) {
        const del = document.createElement("del");
        del.textContent = match[5];
        parent.appendChild(del);
      } else if (match[6] || match[7]) {
        const em = document.createElement("em");
        em.textContent = match[6] || match[7];
        parent.appendChild(em);
      } else if (match[8]) {
        const code = document.createElement("code");
        code.textContent = match[8];
        parent.appendChild(code);
      } else if (match[9] && match[10]) {
        const a = document.createElement("a");
        a.textContent = match[9];
        a.href = match[10];
        if (/^https?:\/\//i.test(match[10])) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        parent.appendChild(a);
      }
      last = INLINE_RX.lastIndex;
    }
    if (last < src.length) {
      parent.appendChild(document.createTextNode(src.slice(last)));
    }
  }

  function splitTableRow(line) {
    let trimmed = line.trim();
    if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
    if (trimmed.endsWith("|") && !trimmed.endsWith("\\|")) trimmed = trimmed.slice(0, -1);
    const cells = [];
    let cur = "";
    for (let i = 0; i < trimmed.length; i++) {
      const ch = trimmed[i];
      if (ch === "\\" && trimmed[i + 1] === "|") {
        cur += "|";
        i++;
      } else if (ch === "|") {
        cells.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    cells.push(cur.trim());
    return cells;
  }

  function isTableSeparator(line) {
    if (!line || !line.includes("|")) return false;
    const cells = splitTableRow(line);
    if (!cells.length) return false;
    return cells.every((c) => /^:?-{2,}:?$/.test(c.replace(/\s+/g, "")));
  }

  function parseTableAligns(sepLine, colCount) {
    const raw = splitTableRow(sepLine);
    const aligns = [];
    for (let i = 0; i < colCount; i++) {
      const cell = (raw[i] || "").replace(/\s+/g, "");
      if (cell.startsWith(":") && cell.endsWith(":")) aligns.push("center");
      else if (cell.endsWith(":")) aligns.push("right");
      else if (cell.startsWith(":")) aligns.push("left");
      else aligns.push("");
    }
    return aligns;
  }

  function parseMarkdown(markdown, idPrefix) {
    const lines = String(markdown || "").replace(/\r\n?/g, "\n").split("\n");
    const blocks = [];
    const headings = [];
    let idx = 0;

    function nextId() {
      idx += 1;
      return `${idPrefix}-b${idx}`;
    }

    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      // Fenced code block
      const fenceMatch = trimmed.match(/^```(.*)$/);
      if (fenceMatch) {
        const lang = fenceMatch[1].trim();
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          codeLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) i++;
        const text = codeLines.join("\n");
        blocks.push({ id: nextId(), type: "code", lang, text, searchText: text });
        continue;
      }

      // Horizontal rule
      if (/^([-*_])\1{2,}$/.test(trimmed.replace(/\s+/g, ""))) {
        blocks.push({ id: nextId(), type: "hr", searchText: "" });
        i++;
        continue;
      }

      // Heading (# to ######)
      const headingMatch = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const rawText = headingMatch[2].trim();
        const plain = stripMarkdown(rawText);
        const id = nextId();
        blocks.push({ id, type: "heading", level, text: rawText, searchText: plain });
        headings.push({ id, level, text: plain });
        i++;
        continue;
      }

      // Markdown Table
      if (
        line.includes("|") &&
        i + 1 < lines.length &&
        isTableSeparator(lines[i + 1])
      ) {
        const headers = splitTableRow(line);
        const aligns = parseTableAligns(lines[i + 1], headers.length);
        i += 2;
        const rows = [];
        while (i < lines.length) {
          const rLine = lines[i];
          if (!rLine.trim() || !rLine.includes("|")) break;
          const cells = splitTableRow(rLine);
          while (cells.length < headers.length) cells.push("");
          rows.push(cells.slice(0, headers.length));
          i++;
        }
        const searchParts = [headers.map(stripMarkdown).join(" ")];
        rows.forEach((r) => searchParts.push(r.map(stripMarkdown).join(" ")));
        blocks.push({
          id: nextId(),
          type: "table",
          headers,
          aligns,
          rows,
          searchText: searchParts.join(" "),
        });
        continue;
      }

      // Blockquote / Notion Callout
      if (/^\s*>\s?/.test(line)) {
        const qLines = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
          qLines.push(lines[i].replace(/^\s*>\s?/, ""));
          i++;
        }
        const firstLine = qLines[0] || "";
        const calloutMatch = firstLine.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);
        if (calloutMatch) {
          const kind = calloutMatch[1].toUpperCase();
          const label = CALLOUT_LABELS[kind] || kind;
          const bodyLines = [];
          if (calloutMatch[2]) bodyLines.push(calloutMatch[2]);
          if (qLines.length > 1) bodyLines.push(...qLines.slice(1));
          const text = bodyLines.join("\n").trim();
          blocks.push({
            id: nextId(),
            type: "callout",
            kind: kind.toLowerCase(),
            label,
            text,
            searchText: `${label} ${stripMarkdown(text)}`,
          });
        } else {
          const text = qLines.join(" ").trim();
          blocks.push({
            id: nextId(),
            type: "quote",
            text,
            searchText: stripMarkdown(text),
          });
        }
        continue;
      }

      // Unordered or ordered list
      const listMatch = line.match(/^(\s*)([-*+]|\d+\.)\s+(.+)$/);
      if (listMatch) {
        const ordered = /\d+\./.test(listMatch[2]);
        const items = [];
        while (i < lines.length) {
          const lm = lines[i].match(/^(\s*)([-*+]|\d+\.)\s+(.+)$/);
          if (!lm) break;
          const isOrd = /\d+\./.test(lm[2]);
          if (items.length && isOrd !== ordered && lm[1].length === 0) break;
          let itemText = lm[3];
          let checked = null;
          const chk = itemText.match(/^\[( |x|X)\]\s+(.*)$/);
          if (chk) {
            checked = chk[1].toLowerCase() === "x";
            itemText = chk[2];
          }
          items.push({
            indent: lm[1].length,
            text: itemText,
            checked,
          });
          i++;
        }
        blocks.push({
          id: nextId(),
          type: "list",
          ordered,
          items,
          searchText: items.map((it) => stripMarkdown(it.text)).join(" "),
        });
        continue;
      }

      // Paragraph (accumulate until blank line or another block start)
      const pLines = [trimmed];
      i++;
      while (i < lines.length) {
        const nextLine = lines[i];
        const nt = nextLine.trim();
        if (!nt) break;
        if (
          nt.startsWith("```") ||
          /^(#{1,6})\s+/.test(nextLine) ||
          /^\s*>\s?/.test(nextLine) ||
          /^(\s*)([-*+]|\d+\.)\s+/.test(nextLine) ||
          /^([-*_])\1{2,}$/.test(nt.replace(/\s+/g, "")) ||
          (nextLine.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
        ) {
          break;
        }
        pLines.push(nt);
        i++;
      }
      const pText = pLines.join(" ");
      blocks.push({
        id: nextId(),
        type: "paragraph",
        text: pText,
        searchText: stripMarkdown(pText),
      });
    }

    return { blocks, headings };
  }

  function renderBlockElement(block) {
    if (block.type === "heading") {
      const tagLevel = Math.min(Math.max(block.level, 1), 4);
      const el = document.createElement(`h${tagLevel}`);
      el.className = `content-heading heading-level-${tagLevel}`;
      el.id = block.id;
      appendInline(el, block.text);
      return el;
    }

    if (block.type === "hr") {
      const el = document.createElement("hr");
      el.className = "content-hr";
      el.id = block.id;
      return el;
    }

    if (block.type === "code") {
      const pre = document.createElement("pre");
      pre.className = "code-block";
      pre.id = block.id;
      const code = document.createElement("code");
      code.textContent = block.text;
      pre.appendChild(code);
      return pre;
    }

    if (block.type === "quote") {
      const el = document.createElement("blockquote");
      el.className = "content-quote";
      el.id = block.id;
      appendInline(el, block.text);
      return el;
    }

    if (block.type === "callout") {
      const el = document.createElement("aside");
      el.className = `content-callout callout-${block.kind}`;
      el.id = block.id;
      const badge = document.createElement("strong");
      badge.className = "callout-badge";
      badge.textContent = block.label;
      el.appendChild(badge);
      if (block.text) {
        const p = document.createElement("div");
        appendInline(p, block.text);
        el.appendChild(p);
      }
      return el;
    }

    if (block.type === "list") {
      const el = document.createElement(block.ordered ? "ol" : "ul");
      el.className = "content-list";
      el.id = block.id;
      block.items.forEach((item) => {
        const li = document.createElement("li");
        if (item.indent >= 2) {
          li.style.marginLeft = `${Math.min(item.indent, 8) * 8}px`;
        }
        if (item.checked !== null) {
          const box = document.createElement("span");
          box.textContent = item.checked ? "☑ " : "☐ ";
          box.style.marginRight = "4px";
          li.appendChild(box);
        }
        appendInline(li, item.text);
        el.appendChild(li);
      });
      return el;
    }

    if (block.type === "table") {
      return renderTableElement(block);
    }

    const p = document.createElement("p");
    p.className = "content-paragraph";
    p.id = block.id;
    appendInline(p, block.text);
    return p;
  }

  function renderTableElement(block) {
    const wrap = document.createElement("div");
    wrap.className = "table-wrap";
    wrap.id = block.id;

    const table = document.createElement("table");
    table.className = "rules-table";

    const thead = document.createElement("thead");
    const hr = document.createElement("tr");
    block.headers.forEach((hdr, colIdx) => {
      const th = document.createElement("th");
      if (block.aligns[colIdx]) th.style.textAlign = block.aligns[colIdx];
      appendInline(th, hdr);
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    block.rows.forEach((row) => {
      const tr = document.createElement("tr");
      block.headers.forEach((_, colIdx) => {
        const td = document.createElement("td");
        if (block.aligns[colIdx]) td.style.textAlign = block.aligns[colIdx];
        appendInline(td, row[colIdx] || "");
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);

    wrap.appendChild(table);
    return wrap;
  }

  /**
   * Automatically calculates the smallest possible width per column so every
   * cell stays on a single line whenever possible without reducing font size.
   * When total single-line widths exceed container width (e.g. a prose column),
   * compact columns keep their exact 1-line minimum width while long columns wrap cleanly.
   */
  function optimizeTableLayout(table, containerWidth) {
    const wrap = table.parentElement;
    if (!wrap) return;
    const parentBox = wrap.parentElement;
    const availW = containerWidth || (parentBox ? parentBox.clientWidth : wrap.clientWidth) || 880;
    if (availW <= 0) return;

    const headerCells = Array.from(table.querySelectorAll("thead th"));
    const colCount = headerCells.length;
    if (!colCount) return;

    const ctx = getMeasureCtx();
    const firstTd = table.querySelector("tbody td") || headerCells[0];
    const thStyle = window.getComputedStyle(headerCells[0]);
    const tdStyle = window.getComputedStyle(firstTd);

    const thFont = `${thStyle.fontWeight || "700"} ${thStyle.fontSize || "15px"} ${thStyle.fontFamily || "serif"}`;
    const tdFont = `${tdStyle.fontWeight || "400"} ${tdStyle.fontSize || "15px"} ${tdStyle.fontFamily || "serif"}`;
    const cellPad =
      (parseFloat(tdStyle.paddingLeft) || 12) +
      (parseFloat(tdStyle.paddingRight) || 12) +
      8;
    const thPad =
      (parseFloat(thStyle.paddingLeft) || 12) +
      (parseFloat(thStyle.paddingRight) || 12) +
      8;

    const colWidths = new Array(colCount).fill(48);

    ctx.font = thFont;
    headerCells.forEach((th, cIdx) => {
      const txt = (th.textContent || "").trim();
      const w = Math.ceil(ctx.measureText(txt).width + thPad);
      if (w > colWidths[cIdx]) colWidths[cIdx] = w;
    });

    ctx.font = tdFont;
    const rows = table.querySelectorAll("tbody tr");
    rows.forEach((tr) => {
      const cells = tr.children;
      for (let c = 0; c < colCount && c < cells.length; c++) {
        const txt = (cells[c].textContent || "").trim();
        if (!txt) continue;
        const w = Math.ceil(ctx.measureText(txt).width + cellPad);
        if (w > colWidths[c]) colWidths[c] = w;
      }
    });

    // Clear previous sizing classes & colgroup
    table.classList.remove("is-fit-single");
    const oldColGroup = table.querySelector("colgroup");
    if (oldColGroup) oldColGroup.remove();
    table.querySelectorAll("th, td").forEach((cell) => {
      cell.classList.remove("col-fit", "col-wrap");
      cell.style.minWidth = "";
    });

    const totalIntrinsic = colWidths.reduce((a, b) => a + b, 0);
    const colGroup = document.createElement("colgroup");

    if (totalIntrinsic <= availW) {
      // Every column fits on ONE line inside available width: exact minimum size per column
      table.classList.add("is-fit-single");
      table.style.width = `${totalIntrinsic}px`;
      table.style.maxWidth = "none";
      colWidths.forEach((w) => {
        const col = document.createElement("col");
        col.style.width = `${w}px`;
        colGroup.appendChild(col);
      });
      table.prepend(colGroup);
      return;
    }

    // Some column(s) have long text exceeding single-line total width:
    // Lock all short/compact columns on 1 single line at their exact min width,
    // and let the long prose column(s) wrap nicely within the remaining width.
    const sorted = colWidths.map((w, idx) => ({ w, idx })).sort((a, b) => a.w - b.w);
    const minWrapShare = Math.max(190, Math.floor(availW * 0.28));
    const isFit = new Array(colCount).fill(false);
    let usedFitW = 0;
    let remainingCols = colCount;

    for (let s = 0; s < sorted.length; s++) {
      const item = sorted[s];
      const nextRemaining = remainingCols - 1;
      // Leave enough space for remaining wrapping columns so text stays readable
      const budgetLeftForOthers = nextRemaining > 0 ? availW - (usedFitW + item.w) : availW - usedFitW;
      if (
        nextRemaining > 0 &&
        item.w <= Math.floor(availW * 0.42) &&
        budgetLeftForOthers >= nextRemaining * minWrapShare * 0.72
      ) {
        isFit[item.idx] = true;
        usedFitW += item.w;
        remainingCols -= 1;
      }
    }

    const wrapCount = isFit.filter((f) => !f).length;
    const leftoverW = Math.max(220, availW - usedFitW);

    table.style.width = wrapCount > 0 && usedFitW < availW ? "100%" : `${Math.max(availW, totalIntrinsic)}px`;
    table.style.maxWidth = wrapCount > 0 ? "100%" : "none";

    const headerTrCells = table.querySelectorAll("thead th");
    const bodyTrs = table.querySelectorAll("tbody tr");

    for (let c = 0; c < colCount; c++) {
      const col = document.createElement("col");
      if (isFit[c]) {
        col.style.width = `${colWidths[c]}px`;
        col.style.minWidth = `${colWidths[c]}px`;
      } else if (wrapCount === 1 && usedFitW + 180 <= availW) {
        col.style.width = `${leftoverW}px`;
      }
      colGroup.appendChild(col);

      const cls = isFit[c] ? "col-fit" : "col-wrap";
      if (headerTrCells[c]) headerTrCells[c].classList.add(cls);
      bodyTrs.forEach((tr) => {
        if (tr.children[c]) tr.children[c].classList.add(cls);
      });
    }

    table.prepend(colGroup);
  }

  function optimizeAllTables(root) {
    if (!root) return;
    const tables = root.querySelectorAll("table.rules-table");
    tables.forEach((t) => {
      const wrap = t.parentElement;
      const parentBox = wrap && wrap.parentElement;
      const w = (parentBox && parentBox.clientWidth) || (wrap && wrap.clientWidth) || root.clientWidth;
      optimizeTableLayout(t, w);
    });
  }

  /**
   * Splits very large Markdown texts (1,000+ PDF pages) into manageable chapters
   * on `# Heading` boundaries, or by balanced size chunks when `#` headings are absent.
   */
  function splitMarkdownIntoChapters(rawText, fallbackTitle) {
    const clean = String(rawText || "").replace(/\r\n?/g, "\n").trim();
    if (!clean) {
      return [{ id: "cap-01", title: fallbackTitle || "Capítulo 1", content: "" }];
    }

    const lines = clean.split("\n");
    const sections = [];
    let currentTitle = fallbackTitle || "Introdução";
    let currentLines = [];
    let inFence = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.trim().startsWith("```")) {
        inFence = !inFence;
        currentLines.push(line);
        continue;
      }
      if (!inFence) {
        const h1 = line.match(/^#\s+(.+?)\s*#*\s*$/);
        if (h1) {
          const prevBody = currentLines.join("\n").trim();
          if (prevBody) {
            sections.push({ title: currentTitle, content: prevBody });
          }
          currentTitle = stripMarkdown(h1[1].trim()) || `Seção ${sections.length + 1}`;
          currentLines = [line];
          continue;
        }
      }
      currentLines.push(line);
    }

    const lastBody = currentLines.join("\n").trim();
    if (lastBody) {
      sections.push({ title: currentTitle, content: lastBody });
    }

    // If any single section is huge (>140 KB), split cleanly on blank lines / ## headings
    const MAX_CHUNK = 120000;
    const finalChapters = [];
    sections.forEach((sec) => {
      if (sec.content.length <= MAX_CHUNK) {
        finalChapters.push(sec);
        return;
      }
      const sLines = sec.content.split("\n");
      let buf = [];
      let bufLen = 0;
      let part = 1;
      for (let k = 0; k < sLines.length; k++) {
        const ln = sLines[k];
        const isSplitPoint =
          bufLen >= MAX_CHUNK * 0.78 &&
          (ln.trim() === "" || /^##\s+/.test(ln));
        if (isSplitPoint && buf.length) {
          finalChapters.push({
            title: part === 1 ? sec.title : `${sec.title} (Parte ${part})`,
            content: buf.join("\n").trim(),
          });
          part += 1;
          buf = [];
          bufLen = 0;
        }
        buf.push(ln);
        bufLen += ln.length + 1;
      }
      if (buf.length) {
        finalChapters.push({
          title: part === 1 ? sec.title : `${sec.title} (Parte ${part})`,
          content: buf.join("\n").trim(),
        });
      }
    });

    return finalChapters.map((ch, idx) => ({
      id: `cap-${String(idx + 1).padStart(2, "0")}`,
      title: ch.title,
      content: ch.content,
    }));
  }

  window.BibliotecaMD = {
    parseMarkdown,
    renderBlockElement,
    optimizeTableLayout,
    optimizeAllTables,
    splitMarkdownIntoChapters,
    stripMarkdown,
    appendInline,
  };
})();
