// [FIX] Chuẩn hóa an toàn mọi trường mảng/chuỗi để tránh TypeError khi gặp dữ liệu đơn chuỗi
function toSearchChunk(val) {
  if (Array.isArray(val)) return val.join(" ");
  return val == null ? "" : String(val);
}

// Từ điển từ đồng nghĩa y khoa phổ biến tại Việt Nam
const VN_SYNONYM_GROUPS = [
  ["mo mau", "roi loan lipid", "cholesterol", "triglyceride", "ldl"],
  ["tieu duong", "dai thao duong", "duong huyet", "hba1c", "glucose"],
  ["cao huyet ap", "huyet ap cao", "tang huyet ap"],
  ["sxh", "sot xuat huyet", "dengue", "ns1"],
  ["dau bao tu", "dau da day", "viem loet da day", "hp", "h. pylori", "trao nguoc", "gerd", "o nong"],
  ["gut", "gout", "acid uric", "axit uric"],
  ["tai bien", "dot quy", "be-fast", "befast"],
  ["suy than", "benh than man", "egfr", "creatinine"],
  ["tcm", "tay chan mieng"],
  ["gan nhiem mo", "masld", "men gan"],
  ["mat ngu", "kho ngu", "giac ngu", "melatonin"],
  ["cam cum", "cum mua", "sot sieu vi"],
  ["tien dinh", "chong mat", "bppv"],
  ["dau nua dau", "migraine"],
  ["viem gan b", "hbv", "hbsag"],
  ["loang xuong", "dexa", "canxi", "vitamin d"],
  ["thieu mau", "sat", "ferritin", "b12"],
  ["soi than", "soi tiet nieu"],
  ["tuyen giap", "suy giap", "cuong giap", "tsh"],
  ["viem khop", "thoai hoa khop", "dau khop"],
  ["hen suyen", "hen phe quan", "copd"],
  ["di ung", "me day", "phan ve"],
  ["tri", "benh tri", "tao bon"],
  ["bong", "phong", "so cuu bong"]
];

let _searchIndex = null;

function buildSearchIndex() {
  _searchIndex = {
    diseases: DISEASES.map(d => ({
      item: d,
      hay: normalizeText([
        d.name, d.enName, d.icd, d.system,
        toSearchChunk(d.symptoms),
        toSearchChunk(d.pathogenesis),
        toSearchChunk(d.redFlags),
        toSearchChunk(d.management),
        toSearchChunk(d.diagnostics),
        (Array.isArray(d.myths) ? d.myths : []).map(m => `${m.myth || ""} ${m.fact || m.truth || ""}`).join(" "),
        toSearchChunk(d.doctorQuestions),
        toSearchChunk(d.homeMonitoring)
      ].join(" "))
    })),
    nutrients: NUTRIENTS.map(n => ({
      item: n,
      hay: normalizeText([
        n.name, n.enName, n.tier,
        toSearchChunk(n.goals),
        toSearchChunk(n.role),
        toSearchChunk(n.interactions),
        toSearchChunk(n.absorption),
        toSearchChunk(n.deficiency),
        (Array.isArray(n.foods) ? n.foods : []).map(f => f.name || "").join(" ")
      ].join(" "))
    })),
    tips: TIPS.map(t => ({
      item: t,
      hay: normalizeText([
        t.title, t.pillar, t.action, t.mechanism,
        toSearchChunk(t.cautions),
        toSearchChunk(t.emergencyRule),
        toSearchChunk(t.neverDo)
      ].join(" "))
    })),
    drugs: DRUG_INTERACTIONS.map(dr => ({
      item: dr,
      hay: normalizeText([
        dr.name, dr.examples, dr.category, dr.severity,
        dr.summary, toSearchChunk(dr.avoidList), dr.spacingRule, dr.depletionRisk
      ].join(" "))
    })),
    labs: (typeof LAB_TESTS !== "undefined" ? LAB_TESTS : []).map(l => ({
      item: l,
      hay: normalizeText([l.shortName, l.name, l.group, l.refRange, l.highMeaning, l.lowMeaning, l.urgentThreshold].join(" "))
    }))
  };
}

function expandQueryWithSynonyms(rawQuery) {
  const q = normalizeText(rawQuery).trim();
  const terms = [q];
  const expandedAliases = [];

  if (q.length >= 2) {
    VN_SYNONYM_GROUPS.forEach(group => {
      const hit = group.some(alias => q === alias || (alias.length >= 3 && q.includes(alias)) || (q.length >= 3 && alias.includes(q)));
      if (hit) {
        group.forEach(alias => {
          if (!terms.includes(alias)) {
            terms.push(alias);
            expandedAliases.push(alias);
          }
        });
      }
    });
  }
  return { primary: q, terms, expandedAliases };
}

function matchesAnyTerm(hay, terms) {
  return terms.some(t => t && hay.includes(t));
}

// Highlight từ khớp không phân biệt dấu tiếng Việt, chạy an toàn trên TextNode để không bao giờ hỏng HTML
function highlightTextNode(node, normalizedTerms) {
  const text = node.nodeValue;
  if (!text || !text.trim()) return;

  // Xây dựng ánh xạ vị trí từ chuỗi không dấu về chuỗi gốc
  const normChars = [];
  const origIdxMap = [];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const n = normalizeText(ch);
    for (let k = 0; k < n.length; k++) {
      normChars.push(n[k]);
      origIdxMap.push(i);
    }
  }
  const normStr = normChars.join("");
  const ranges = [];

  normalizedTerms.forEach(term => {
    if (!term || term.length < 2) return;
    let pos = 0;
    while ((pos = normStr.indexOf(term, pos)) !== -1) {
      const startOrig = origIdxMap[pos];
      const endOrig = origIdxMap[pos + term.length - 1] + 1;
      ranges.push([startOrig, endOrig]);
      pos += term.length;
    }
  });

  if (ranges.length === 0) return;

  // Gộp các đoạn trùng/gối nhau
  ranges.sort((a, b) => a[0] - b[0]);
  const merged = [ranges[0]];
  for (let i = 1; i < ranges.length; i++) {
    const prev = merged[merged.length - 1];
    if (ranges[i][0] <= prev[1]) {
      prev[1] = Math.max(prev[1], ranges[i][1]);
    } else {
      merged.push(ranges[i]);
    }
  }

  const frag = document.createDocumentFragment();
  let cursor = 0;
  merged.forEach(([start, end]) => {
    if (start > cursor) frag.appendChild(document.createTextNode(text.slice(cursor, start)));
    const mark = document.createElement("mark");
    mark.className = "search-hl";
    mark.textContent = text.slice(start, end);
    frag.appendChild(mark);
    cursor = end;
  });
  if (cursor < text.length) frag.appendChild(document.createTextNode(text.slice(cursor)));
  node.parentNode.replaceChild(frag, node);
}

function applySearchHighlights(container, terms) {
  if (!container || typeof document === "undefined" || !document.createTreeWalker) return;
  const targets = container.querySelectorAll(".row-title, .row-sub");
  const activeTerms = terms.filter(t => t && t.length >= 2);
  if (activeTerms.length === 0) return;

  targets.forEach(el => {
    const walker = document.createTreeWalker(el, 4 /* NodeFilter.SHOW_TEXT */);
    const textNodes = [];
    let current;
    while ((current = walker.nextNode())) {
      textNodes.push(current);
    }
    textNodes.forEach(tn => highlightTextNode(tn, activeTerms));
  });
}

function renderRecentSearchBar(forceShow) {
  const bar = document.getElementById("recentSearchBar");
  if (!bar) return;
  const list = state.recentSearches || [];
  const shouldShow = Boolean(forceShow && list.length > 0 && state.searchQuery.trim().length === 0);
  bar.classList.toggle("visible", shouldShow);
  if (!shouldShow) {
    bar.innerHTML = "";
    return;
  }
  bar.innerHTML = `
    <span class="recent-search-label">Gần đây:</span>
    ${list.map(q => `<button type="button" class="recent-chip" data-recent-query="${escapeHtml(q)}">${escapeHtml(q)}</button>`).join("")}
    <button type="button" class="recent-clear-btn" id="clearRecentSearchBtn">Xóa</button>
  `;
}

function renderSearchResults(rawQuery) {
  if (!_searchIndex) buildSearchIndex();
  const { primary, terms, expandedAliases } = expandQueryWithSynonyms(rawQuery);
  state._lastSearchTerms = terms;

  const dMatches = _searchIndex.diseases.filter(x => matchesAnyTerm(x.hay, terms)).map(x => x.item);
  const nMatches = _searchIndex.nutrients.filter(x => matchesAnyTerm(x.hay, terms)).map(x => x.item);
  const tMatches = _searchIndex.tips.filter(x => matchesAnyTerm(x.hay, terms)).map(x => x.item);
  const drMatches = _searchIndex.drugs.filter(x => matchesAnyTerm(x.hay, terms)).map(x => x.item);
  const labMatches = (_searchIndex.labs || []).filter(x => matchesAnyTerm(x.hay, terms)).map(x => x.item);

  const total = dMatches.length + nMatches.length + drMatches.length + tMatches.length + labMatches.length;
  if (total === 0) {
    return `
      <div class="empty-state">
        ${ICONS.searchEmpty}
        <p class="empty-title">Không tìm thấy kết quả cho "${escapeHtml(rawQuery)}"</p>
        <p class="empty-desc">Thử tìm theo tên quen thuộc (mỡ máu, tiểu đường, đau bao tử, SXH, gút), xét nghiệm (HbA1c, TSH, NS1), sơ cứu (BE-FAST, Oresol, bỏng) hoặc tên thuốc (Warfarin, Metformin).</p>
      </div>
    `;
  }

  // Kiểm tra xem có phải mở rộng từ đồng nghĩa đã giúp tìm thêm kết quả không
  const directCount =
    _searchIndex.diseases.filter(x => x.hay.includes(primary)).length +
    _searchIndex.nutrients.filter(x => x.hay.includes(primary)).length +
    _searchIndex.tips.filter(x => x.hay.includes(primary)).length +
    _searchIndex.drugs.filter(x => x.hay.includes(primary)).length +
    (_searchIndex.labs || []).filter(x => x.hay.includes(primary)).length;

  const synonymBanner = expandedAliases.length > 0 && total > directCount
    ? `<div class="synonym-hint">Đã mở rộng từ đồng nghĩa cho "<strong>${escapeHtml(rawQuery)}</strong>": ${escapeHtml(expandedAliases.slice(0, 4).join(", "))}</div>`
    : "";

  return `
    <div class="section-header">
      <h2 class="section-title">Kết quả tìm kiếm</h2>
      <span class="section-count">${total} mục khớp</span>
    </div>
    ${synonymBanner}
    ${dMatches.length ? `
      <div class="section-header"><h3 class="section-title" style="font-size:15px;">Bệnh lý</h3><span class="section-count">${dMatches.length}</span></div>
      <div class="ios-group">${dMatches.map(renderDiseaseRow).join("")}</div>
    ` : ""}
    ${nMatches.length ? `
      <div class="section-header"><h3 class="section-title" style="font-size:15px;">Dinh dưỡng &amp; Hoạt chất</h3><span class="section-count">${nMatches.length}</span></div>
      <div class="ios-group">${nMatches.map(renderNutrientRow).join("")}</div>
    ` : ""}
    ${drMatches.length ? `
      <div class="section-header"><h3 class="section-title" style="font-size:15px;">Tương tác thuốc &amp; vi chất</h3><span class="section-count">${drMatches.length}</span></div>
      <div class="ios-group">${drMatches.map(renderDrugRow).join("")}</div>
    ` : ""}
    ${labMatches.length ? `
      <div class="section-header"><h3 class="section-title" style="font-size:15px;">Sổ tay Xét nghiệm</h3><span class="section-count">${labMatches.length}</span></div>
      <div class="lab-card-list">${labMatches.map(renderLabRow).join("")}</div>
    ` : ""}
    ${tMatches.length ? `
      <div class="section-header"><h3 class="section-title" style="font-size:15px;">Giao thức thực hành</h3><span class="section-count">${tMatches.length}</span></div>
      <div class="ios-group">${tMatches.map(renderTipRow).join("")}</div>
    ` : ""}
  `;
}
