// Tính năng "Chạm thuật ngữ để hiểu nhanh" (Medical Glossary Tap-to-Explain)
// 100% Vanilla JS offline — duyệt TextNode an toàn bằng TreeWalker, không regex lên HTML.

(function initGlossaryModule() {
  const FORBIDDEN_TAGS = new Set([
    "BUTTON",
    "A",
    "INPUT",
    "SELECT",
    "TEXTAREA",
    "CODE",
    "PRE",
    "SVG",
    "SCRIPT",
    "STYLE",
    "NOSCRIPT",
    "H1",
    "H2",
    "OPTION",
    "LABEL",
    "SUMMARY",
    "MARK"
  ]);

  let _compiledMatcher = null;
  let _glossaryById = null;
  let _activeTriggerEl = null;
  let _isGlossaryOpen = false;
  let _glossaryInitialized = false;

  function escapeRegexLiteral(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Kiểm tra ký tự chữ/số tiếng Việt & Latin không dùng lookbehind (tương thích iOS Safari cũ)
  function isWordChar(ch) {
    if (!ch) return false;
    return /[0-9A-Za-z\u00C0-\u024F\u1E00-\u1EFF_]/.test(ch);
  }

  function buildMatcher() {
    if (_compiledMatcher) return _compiledMatcher;
    const list = typeof MEDICAL_GLOSSARY !== "undefined" && Array.isArray(MEDICAL_GLOSSARY)
      ? MEDICAL_GLOSSARY
      : [];

    _glossaryById = new Map();
    const patternRules = [];
    const literalRules = [];
    const exactLookup = new Map();
    const lowerLookup = new Map();
    const excludeRules = new Map();

    for (let i = 0; i < list.length; i++) {
      const entry = list[i];
      if (!entry || !entry.id) continue;
      _glossaryById.set(entry.id, entry);

      if (entry.excludeBefore || entry.excludeAfter) {
        try {
          excludeRules.set(entry.id, {
            before: entry.excludeBefore ? new RegExp(entry.excludeBefore, "i") : null,
            after: entry.excludeAfter ? new RegExp(entry.excludeAfter, "i") : null
          });
        } catch (e) {}
      }

      if (Array.isArray(entry.patterns)) {
        for (let p = 0; p < entry.patterns.length; p++) {
          const pat = entry.patterns[p];
          if (!pat) continue;
          try {
            patternRules.push({
              id: entry.id,
              source: pat,
              re: new RegExp("^(" + pat + ")$")
            });
          } catch (e) {}
        }
      }

      const forms = [entry.term].concat(Array.isArray(entry.aliases) ? entry.aliases : []);
      for (let f = 0; f < forms.length; f++) {
        const raw = String(forms[f] || "").trim();
        if (!raw) continue;
        literalRules.push({ id: entry.id, text: raw });
        if (!exactLookup.has(raw)) exactLookup.set(raw, entry.id);

        // Cho phép khớp chữ hoa đầu câu và chữ IN HOA cảnh báo với cụm từ dài tiếng Việt (>= 5 ký tự và có chữ thường)
        if (raw.length >= 5 && /[a-z\u00E0-\u1EFF]/.test(raw)) {
          const low = raw.toLowerCase();
          if (!lowerLookup.has(low)) lowerLookup.set(low, entry.id);
          const cap = raw.charAt(0).toUpperCase() + raw.slice(1);
          if (cap !== raw && !exactLookup.has(cap)) {
            literalRules.push({ id: entry.id, text: cap });
            exactLookup.set(cap, entry.id);
          }
          const upper = raw.toUpperCase();
          if (upper !== raw && upper !== cap && !exactLookup.has(upper)) {
            literalRules.push({ id: entry.id, text: upper });
            exactLookup.set(upper, entry.id);
          }
        }
      }
    }

    // Sắp xếp cụm từ dài hơn lên trước để khớp ưu tiên cụm đầy đủ
    const seenLiteral = new Set();
    const dedupLiterals = [];
    literalRules.sort((a, b) => b.text.length - a.text.length);
    for (let i = 0; i < literalRules.length; i++) {
      const key = literalRules[i].text;
      if (seenLiteral.has(key)) continue;
      seenLiteral.add(key);
      dedupLiterals.push(escapeRegexLiteral(key));
    }

    const allSources = patternRules.map(r => r.source).concat(dedupLiterals);
    if (!allSources.length) {
      _compiledMatcher = { regex: null, patternRules, exactLookup, lowerLookup, excludeRules };
      return _compiledMatcher;
    }

    let regex = null;
    try {
      regex = new RegExp(allSources.join("|"), "g");
    } catch (e) {
      regex = null;
    }

    _compiledMatcher = { regex, patternRules, exactLookup, lowerLookup, excludeRules };
    return _compiledMatcher;
  }

  function resolveGlossaryId(matchedText, matcher) {
    if (matcher.exactLookup.has(matchedText)) {
      return matcher.exactLookup.get(matchedText);
    }
    for (let i = 0; i < matcher.patternRules.length; i++) {
      if (matcher.patternRules[i].re.test(matchedText)) {
        return matcher.patternRules[i].id;
      }
    }
    const low = matchedText.toLowerCase();
    if (matcher.lowerLookup.has(low)) {
      return matcher.lowerLookup.get(low);
    }
    return null;
  }

  function isInsideForbiddenNode(node, rootEl) {
    let cur = node && node.parentElement ? node.parentElement : null;
    while (cur && cur !== rootEl) {
      if (FORBIDDEN_TAGS.has(cur.tagName)) return true;
      if (
        cur.classList &&
        (cur.classList.contains("glossary-term") ||
          cur.classList.contains("glossary-sheet") ||
          cur.classList.contains("glossary-backdrop") ||
          cur.classList.contains("no-glossary") ||
          cur.classList.contains("sr-only"))
      ) {
        return true;
      }
      if (
        cur.hasAttribute("data-glossary-skip") ||
        cur.hasAttribute("data-open-type") ||
        cur.hasAttribute("data-pain-zone") ||
        cur.getAttribute("role") === "button" ||
        cur.getAttribute("contenteditable") === "true"
      ) {
        return true;
      }
      cur = cur.parentElement;
    }
    // Kiểm tra chính rootEl nếu rootEl nằm trong phần tử cấm
    if (rootEl && rootEl.tagName && FORBIDDEN_TAGS.has(rootEl.tagName)) return true;
    return false;
  }

  function createGlossaryButton(matchedText, glossaryId, entry) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "glossary-term";
    btn.dataset.glossaryId = glossaryId;
    btn.dataset.glossaryMatched = matchedText;
    btn.setAttribute(
      "aria-label",
      entry && entry.plainTitle
        ? `Giải thích thuật ngữ ${matchedText}: ${entry.plainTitle}`
        : `Giải thích thuật ngữ ${matchedText}`
    );
    btn.textContent = matchedText;
    return btn;
  }

  /**
   * Duyệt TextNode bên trong rootEl bằng TreeWalker và bọc an toàn các thuật ngữ y khoa khớp.
   * Không bao giờ thao tác regex trực tiếp trên chuỗi HTML.
   */
  function annotateGlossaryTerms(rootEl) {
    if (!rootEl || typeof document === "undefined" || !document.createTreeWalker) return 0;
    applyInlineBold(rootEl); // phải chạy trước khi thuật ngữ làm tách TextNode
    const matcher = buildMatcher();
    if (!matcher || !matcher.regex) return 0;

    const textNodes = [];
    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node || !node.nodeValue || node.nodeValue.trim().length < 2) {
          return NodeFilter.FILTER_REJECT;
        }
        if (isInsideForbiddenNode(node, rootEl)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    let current;
    while ((current = walker.nextNode())) {
      textNodes.push(current);
    }

    let wrappedCount = 0;
    const regex = matcher.regex;
    const seenBySection = new Map();
    const SECTION_SELECTOR = ".detail-block, .tldr-card, .caution-box, .red-flag-box, .red-flag-soon-box, .detail-card, .ios-group, .calc-block, .disclaimer-strip";

    for (let i = 0; i < textNodes.length; i++) {
      const textNode = textNodes[i];
      const text = textNode.nodeValue;
      if (!text || !textNode.parentNode) continue;
      const sectionEl = (textNode.parentElement && textNode.parentElement.closest)
        ? (textNode.parentElement.closest(SECTION_SELECTOR) || rootEl)
        : rootEl;
      let sectionSeen = seenBySection.get(sectionEl);
      if (!sectionSeen) {
        sectionSeen = new Set();
        seenBySection.set(sectionEl, sectionSeen);
      }

      regex.lastIndex = 0;
      const matches = [];
      let m;
      while ((m = regex.exec(text)) !== null) {
        const matchedStr = m[0];
        if (!matchedStr) {
          regex.lastIndex++;
          continue;
        }
        const start = m.index;
        const end = start + matchedStr.length;
        const prevCh = start > 0 ? text.charAt(start - 1) : "";
        const nextCh = end < text.length ? text.charAt(end) : "";

        // Kiểm tra ranh giới từ an toàn với dấu câu, dấu ngoặc, gạch chéo và tiếng Việt
        const firstCh = matchedStr.charAt(0);
        const lastCh = matchedStr.charAt(matchedStr.length - 1);
        const leftOk = !isWordChar(firstCh) || !isWordChar(prevCh);
        const rightOk = !isWordChar(lastCh) || !isWordChar(nextCh);

        if (!leftOk || !rightOk) continue;

        const id = resolveGlossaryId(matchedStr, matcher);
        if (!id) continue;

        // Kiểm tra quy tắc loại trừ ngữ cảnh để tránh khớp nhầm từ đa nghĩa (không dùng lookbehind)
        if (matcher.excludeRules && matcher.excludeRules.has(id)) {
          const rule = matcher.excludeRules.get(id);
          const beforeSlice = text.slice(Math.max(0, start - 24), start);
          const afterSlice = text.slice(end, Math.min(text.length, end + 24));
          if ((rule.before && rule.before.test(beforeSlice)) || (rule.after && rule.after.test(afterSlice))) {
            continue;
          }
        }

        if (sectionSeen.has(id)) continue;
        sectionSeen.add(id);
        matches.push({ start, end, text: matchedStr, id });
      }

      if (!matches.length) continue;

      const frag = document.createDocumentFragment();
      let cursor = 0;
      for (let k = 0; k < matches.length; k++) {
        const hit = matches[k];
        if (hit.start < cursor) continue;
        if (hit.start > cursor) {
          frag.appendChild(document.createTextNode(text.slice(cursor, hit.start)));
        }
        const entry = _glossaryById.get(hit.id);
        frag.appendChild(createGlossaryButton(hit.text, hit.id, entry));
        wrappedCount++;
        cursor = hit.end;
      }
      if (cursor < text.length) {
        frag.appendChild(document.createTextNode(text.slice(cursor)));
      }

      textNode.parentNode.replaceChild(frag, textNode);
    }

    return wrappedCount;
  }

  function isSameAsCurrentTopSheet(link) {
    if (!link || typeof state === "undefined" || !Array.isArray(state.detailStack) || !state.detailStack.length) {
      return false;
    }
    const top = state.detailStack[state.detailStack.length - 1];
    return Boolean(top && top.type === link.type && top.id === link.id);
  }

  function canOpenRelatedLink(link) {
    if (!link || !link.type || !link.id) return false;
    if (isSameAsCurrentTopSheet(link)) return false;
    if (typeof resolveDetailEntity === "function") {
      return Boolean(resolveDetailEntity(link.type, link.id));
    }
    return true;
  }

  function openGlossarySheet(glossaryId, matchedText, triggerEl) {
    buildMatcher();
    const entry = _glossaryById ? _glossaryById.get(glossaryId) : null;
    if (!entry) return;

    const backdrop = document.getElementById("glossaryBackdrop");
    const sheet = document.getElementById("glossarySheet");
    const catEl = document.getElementById("glossaryCategory");
    const termBadgeEl = document.getElementById("glossaryTermBadge");
    const titleEl = document.getElementById("glossaryTitle");
    const explainEl = document.getElementById("glossaryExplain");
    const whyEl = document.getElementById("glossaryWhy");
    const relatedBtn = document.getElementById("glossaryRelatedBtn");
    const relatedLabelEl = document.getElementById("glossaryRelatedLabel");

    if (!backdrop || !sheet || !titleEl || !explainEl || !whyEl) return;

    if (_activeTriggerEl && _activeTriggerEl.classList) {
      _activeTriggerEl.classList.remove("is-active");
    }
    _activeTriggerEl = triggerEl || document.activeElement || null;
    if (_activeTriggerEl && _activeTriggerEl.classList) {
      _activeTriggerEl.classList.add("is-active");
    }

    const displayTerm = matchedText || entry.term || "";
    if (catEl) catEl.textContent = entry.category || "Thuật ngữ y khoa";
    if (termBadgeEl) {
      termBadgeEl.textContent = displayTerm;
      termBadgeEl.style.display = displayTerm ? "inline-flex" : "none";
    }
    titleEl.textContent = entry.plainTitle || entry.term || "";
    explainEl.textContent = entry.simpleExplain || "";
    whyEl.textContent = entry.whyMatters || "";

    if (relatedBtn) {
      const link = entry.relatedLink;
      if (canOpenRelatedLink(link)) {
        relatedBtn.hidden = false;
        relatedBtn.dataset.relatedType = link.type;
        relatedBtn.dataset.relatedId = link.id;
        if (relatedLabelEl) {
          relatedLabelEl.textContent = link.label
            ? `Xem chi tiết: ${link.label}`
            : "Xem chi tiết liên quan";
        }
      } else {
        relatedBtn.hidden = true;
        delete relatedBtn.dataset.relatedType;
        delete relatedBtn.dataset.relatedId;
      }
    }

    sheet.style.transition = "";
    sheet.style.transform = "";
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    sheet.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
    sheet.inert = false;
    _isGlossaryOpen = true;
    const mainSheet = document.getElementById("sheetPanel");
    if (mainSheet) mainSheet.inert = true;

    const closeBtn = document.getElementById("glossaryCloseBtn");
    if (closeBtn && typeof closeBtn.focus === "function") {
      closeBtn.focus({ preventScroll: true });
    }
  }

  function closeGlossarySheet(opts) {
    if (!_isGlossaryOpen) return;
    const backdrop = document.getElementById("glossaryBackdrop");
    const sheet = document.getElementById("glossarySheet");

    if (sheet) {
      sheet.style.transition = "";
      sheet.style.transform = "";
      sheet.classList.remove("open");
      sheet.setAttribute("aria-hidden", "true");
      sheet.inert = true;
    }
    if (backdrop) {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
    }

    const restoreEl = _activeTriggerEl;
    if (restoreEl && restoreEl.classList) {
      restoreEl.classList.remove("is-active");
    }
    _activeTriggerEl = null;
    _isGlossaryOpen = false;
    const mainSheet = document.getElementById("sheetPanel");
    if (mainSheet) mainSheet.inert = state.detailStack.length === 0;

    const skipFocus = opts && opts.skipFocusRestore;
    if (!skipFocus && restoreEl && typeof restoreEl.focus === "function" && document.contains(restoreEl)) {
      restoreEl.focus({ preventScroll: true });
    }
  }

  function isGlossarySheetOpen() {
    return _isGlossaryOpen;
  }

  function initGlossarySwipeDismiss() {
    const sheet = document.getElementById("glossarySheet");
    const grabber = document.getElementById("glossaryGrabber");
    if (!sheet || !grabber) return;

    let startY = 0;
    let deltaY = 0;
    let dragging = false;

    const onStart = e => {
      if (!_isGlossaryOpen || !e.touches || e.touches.length !== 1) return;
      dragging = true;
      startY = e.touches[0].clientY;
      deltaY = 0;
      sheet.classList.add("is-dragging");
      sheet.style.transition = "none";
    };

    const onMove = e => {
      if (!dragging || !e.touches || e.touches.length !== 1) return;
      deltaY = e.touches[0].clientY - startY;
      if (deltaY > 0) {
        if (e.cancelable) e.preventDefault();
        sheet.style.transform = `translateY(${deltaY}px)`;
      }
    };

    const onEnd = () => {
      if (!dragging) return;
      dragging = false;
      sheet.classList.remove("is-dragging");
      sheet.style.transition = "";
      if (deltaY > 64) {
        closeGlossarySheet();
      } else {
        sheet.style.transform = "";
      }
    };

    grabber.addEventListener("touchstart", onStart, { passive: true });
    grabber.addEventListener("touchmove", onMove, { passive: false });
    grabber.addEventListener("touchend", onEnd, { passive: true });
    grabber.addEventListener("touchcancel", onEnd, { passive: true });
  }

  function initGlossaryEvents() {
    if (_glossaryInitialized || typeof document === "undefined") return;
    _glossaryInitialized = true;

    // Ủy quyền sự kiện chạm thuật ngữ trên toàn tài liệu (chặn lan truyền để không kích hoạt thẻ cha)
    document.addEventListener("click", e => {
      if (document.documentElement && document.documentElement.getAttribute("data-glossary") === "off") return;
      const termBtn = e.target && e.target.closest ? e.target.closest(".glossary-term") : null;
      if (!termBtn) return;
      e.preventDefault();
      e.stopPropagation();
      const id = termBtn.dataset.glossaryId;
      const matched = termBtn.dataset.glossaryMatched || termBtn.textContent || "";
      if (id) openGlossarySheet(id, matched, termBtn);
    });

    const backdrop = document.getElementById("glossaryBackdrop");
    const closeBtn = document.getElementById("glossaryCloseBtn");
    const dismissBtn = document.getElementById("glossaryDismissBtn");
    const relatedBtn = document.getElementById("glossaryRelatedBtn");

    if (backdrop) backdrop.addEventListener("click", () => closeGlossarySheet());
    if (closeBtn) closeBtn.addEventListener("click", () => closeGlossarySheet());
    if (dismissBtn) dismissBtn.addEventListener("click", () => closeGlossarySheet());

    if (relatedBtn) {
      relatedBtn.addEventListener("click", () => {
        const type = relatedBtn.dataset.relatedType;
        const id = relatedBtn.dataset.relatedId;
        closeGlossarySheet({ skipFocusRestore: true });
        if (type && id && typeof openDetail === "function") {
          openDetail(type, id);
        }
      });
    }

    // Phím Escape ưu tiên đóng Mini Bottom Sheet trước khi đóng Sheet chi tiết phía sau
    document.addEventListener(
      "keydown",
      e => {
        if (!_isGlossaryOpen) return;
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopImmediatePropagation();
          closeGlossarySheet();
          return;
        }
        if (e.key === "Tab" && typeof window.trapFocusInDialog === "function") {
          const sheet = document.getElementById("glossarySheet");
          if (sheet) window.trapFocusInDialog(e, sheet);
        }
      },
      true
    );

    initGlossarySwipeDismiss();
  }

  // Xuất các hàm dùng chung ra phạm vi toàn cục của PWA Vanilla JS
  if (typeof window !== "undefined") {
    window.annotateGlossaryTerms = annotateGlossaryTerms;
    window.openGlossarySheet = openGlossarySheet;
    window.closeGlossarySheet = closeGlossarySheet;
    window.isGlossarySheetOpen = isGlossarySheetOpen;
    window.initGlossaryEvents = initGlossaryEvents;
  }
})();
