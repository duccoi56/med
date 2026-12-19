// [FIX] Chuẩn hóa an toàn mọi trường mảng/chuỗi để tránh TypeError khi gặp dữ liệu đơn chuỗi
function toSearchChunk(val) {
  if (Array.isArray(val)) return val.join(" ");
  return val == null ? "" : String(val);
}

// Từ điển từ đồng nghĩa y khoa phổ biến tại Việt Nam
const VN_SYNONYM_GROUPS = [
  ["mo mau", "roi loan lipid", "cholesterol", "triglyceride", "ldl", "apob", "lpa", "lipoprotein a", "non hdl", "mo mau mo rong"],
  ["tieu duong", "dai thao duong", "duong huyet", "hba1c", "glucose"],
  ["cao huyet ap", "huyet ap cao", "tang huyet ap"],
  ["sxh", "sot xuat huyet", "dengue", "ns1"],
  ["dau bao tu", "dau da day", "viem loet da day", "hp", "h. pylori", "trao nguoc", "gerd", "o nong", "ung thu da day"],
  ["gut", "gout", "acid uric", "axit uric"],
  ["acid folic", "axit folic", "vitamin b9", "folate"],
  ["tai bien", "dot quy", "be-fast", "befast"],
  ["suy than", "benh than man", "egfr", "creatinine", "uacr"],
  ["tcm", "tay chan mieng"],
  ["gan nhiem mo", "masld", "men gan", "ast", "alt", "ggt"],
  ["mat ngu", "kho ngu", "giac ngu", "melatonin"],
  ["cam cum", "cum mua", "sot sieu vi"],
  ["tien dinh", "roi loan tien dinh", "chong mat", "bppv", "epley"],
  ["dau nua dau", "migraine"],
  ["viem gan b", "hbv", "hbsag", "anti hbs", "anti hbc", "tenofovir", "entecavir"],
  ["viem gan c", "hcv", "anti hcv"],
  ["loang xuong", "dexa", "canxi", "vitamin d", "25 oh d", "vitamin d 25 oh"],
  ["thieu mau", "sat", "ferritin", "b12", "mcv", "thalassemia", "tan mau bam sinh"],
  ["soi than", "soi tiet nieu"],
  ["soi mat", "soi tui mat", "polyp tui mat"],
  ["tuyen giap", "suy giap", "cuong giap", "tsh", "ft4", "anti tpo", "hashimoto", "basedow"],
  ["viem khop", "thoai hoa khop", "dau khop", "viem khop dang thap", "thap khop"],
  ["dau vai gay", "co vai gay", "thoai hoa cot song co", "dau co"],
  ["hen suyen", "hen phe quan", "copd"],
  ["viem phoi", "viem phoi cong dong", "cap", "phe cau"],
  ["di ung", "me day", "phan ve", "soc phan ve"],
  ["tri", "benh tri", "tao bon", "tao bon man"],
  ["bong", "phong", "so cuu bong"],
  ["u xo tu cung", "nhan xo tu cung", "rong kinh", "cuong kinh"],
  ["tieu buot", "tieu rat", "nhiem trung tieu", "uti", "viem duong tiet nieu"],
  ["khi hu", "huyet trang", "viem am dao", "nam vung kin", "metronidazole"],
  ["hac lao", "lang ben", "nam da", "nam ben", "nam chan"],
  ["zona", "gioi leo", "herpes zoster", "shingrix"],
  ["lao phoi", "thuoc lao", "rifampicin", "isoniazid"],
  ["thuoc dong y", "thuoc nam", "thuoc bac", "thuoc gia truyen", "thao duoc", "cam thao"],
  ["buoi", "nuoc ep buoi", "buoi chum", "buoi ta", "grapefruit"],
  ["tra xanh", "che xanh", "tra dac", "egcg", "tanin", "ca phe"],
  ["bach qua", "ginkgo", "hoat huyet duong nao"],
  ["men gao do", "monacolin", "red yeast rice"],
  ["yen sao", "to yen"],
  ["bo mat", "lutein", "zeaxanthin", "diem vang"],
  ["dien giat", "giat dien"],
  ["chay mau cam", "chay mau mui"],
  ["bong gan", "trat khop", "gay xuong"],
  ["hoa chat ban vao mat", "di vat mat", "bong mat"],
  ["kien ba khoang", "ong dot", "sua bien", "sua dot"],
  ["tiem chung", "tcmr", "vac xin", "vaccine", "lich tiem chung"],
  ["nhoi mau co tim", "dau that nguc", "mach vanh", "thieu mau co tim", "stent"],
  ["thoat vi dia dem", "dau than kinh toa", "gai cot song", "dau lung lan xuong chan"],
  ["xo gan", "viem gan do ruou", "co truong", "ruou bia", "vang da"],
  ["viem phe quan", "ho co dom", "dom vang", "dom xanh", "ho keo dai"],
  ["ngo doc thuc pham", "viem da day ruot", "tieu chay cap", "dau bung di ngoai", "tao thao duoi"],
  ["dau bung kinh", "lac noi mac tu cung", "thong kinh", "nang so co la"],
  ["thoai hoa hoang diem", "amd", "nhin meo hinh", "luoi amsler", "mo mat trung tam"],
  ["ngat xiu", "tut huyet ap", "tut huyet ap tu the", "cao gio"],
  ["dong kinh", "co giat", "kinh phong", "can luoi"],
  ["uong nham hoa chat", "ngo doc thuoc tru sau", "nuoc javel", "tay rua", "qua lieu thuoc"],
  ["chan thuong dau", "te nga", "dap dau", "chan thuong so nao", "tu mau nao"],
  ["nattokinase", "tan cuc mau dong", "dau nanh len men", "natto"],
  ["atiso", "ca gai leo", "mat gan", "giai doc gan", "bo gan"],
  ["sua non", "colostrum", "tang de khang"],
  ["mam dau nanh", "isoflavone", "boc hoa", "tien man kinh", "noi tiet to nu"],
  ["insulin", "tiem insulin", "ha duong huyet", "tut duong huyet"],
  ["thuoc ngu", "an than", "seduxen", "rotunda", "benzodiazepine", "lyrica", "gabapentin"],
  ["dien giai do", "natri", "kali", "ha kali", "tang kali", "ha natri"],
  ["psa", "tuyen tien liet", "phi dai tien liet tuyen"],
  ["afp", "ung thu gan", "hcc"],
  ["hbv dna", "tai luong virus", "dinh luong virus viem gan b"],
  ["ft3", "ft4", "tsh", "cuong giap", "basedow"],
  ["rf", "anti ccp", "viem khop dang thap"],
  ["can thi","tat khuc xa","mat mo hoc duong","deo kinh","nhin xa mo","myopia","nhuoc thi"],
  ["coi xuong","thieu vitamin d tre em","cham moc rang","rung toc vanh khan","rickets","chan vong kieng"],
  ["tu ky","cham noi","roi loan pho tu ky","m-chat","asd","khong giao tiep mat","thoai lui ngon ngu"],
  ["ho ong ong","viem thanh khi phe quan","tho rit","khan tieng tre em","croup"],
  ["nghen nang","om nghen","non nghen thai ky","hyperemesis","puqe","non nhieu khi bau"],
  ["tac tia sua","viem tuyen vu","cuong sua","ap xe vu","mastitis","thong tac tia sua"],
  ["tuyen giap thai ky","suy giap bau","cuong giap bau","basedow thai ky","ptu","khang giap thai ky"],
  ["suy giam khoi co","mat co","hoi chung de vo","te nga nguoi gia","sarcopenia","frailty","yeu co"],
  ["da thuoc","uong nhieu thuoc","khu ke don","polypharmacy","beers","trung hoat chat"],
  ["parkinson","run tay chan","cham van dong","cung do nguoi gia","levodopa"],
  ["uong ruou uong thuoc","bia ruou tuong tac","say thuoc","disulfiram","ruou bia paracetamol"],
  ["khang giap", "methimazole", "carbimazole", "thyrozol", "ptu"],
  ["carbamazepine", "valproate", "phenytoin", "tegretol", "depakine", "thuoc dong kinh"],
  ["an man","nuoc mam","bot canh","hat nem","giam muoi","che do an dash","natri"],
  ["chi so duong huyet","tai duong huyet","dia an dai thao duong","com trang","gao lut","gi thap"],
  ["che do an suy than","an dam suy than","photpho vo co","muoi kali","kcl","luoc rau bo nuoc"],
  ["purin","gout an gi","noi tang","nuoc ham xuong","hai san vo cung","fructose"],
  ["oxalat","soi than an gi","cai bo xoi","rau den","canxi thuc pham"],
  ["vitamin k warfarin","rau xanh chong dong","buoi statin","thuc pham viet nam"]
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
    })),
    foods: (typeof VN_CLINICAL_FOODS !== "undefined" ? VN_CLINICAL_FOODS : []).map(f => ({
      item: f,
      hay: normalizeText([f.name, f.group, f.servingLabel, f.portionNote, f.practicalTip, toSearchChunk(f.aliases)].join(" "))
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

  // Xây dựng ánh xạ vị trí từ chuỗi không dấu về chuỗi gốc (nhánh nhanh O(1) cho ASCII)
  const normChars = [];
  const origIdxMap = [];
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code < 128) {
      normChars.push(code >= 65 && code <= 90 ? String.fromCharCode(code + 32) : text[i]);
      origIdxMap.push(i);
    } else {
      const n = normalizeText(text[i]);
      for (let k = 0; k < n.length; k++) {
        normChars.push(n[k]);
        origIdxMap.push(i);
      }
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

let _highlightGen = 0;
let _highlightRaf = 0;

function applySearchHighlights(container, terms) {
  if (!container || typeof document === "undefined" || !document.createTreeWalker) return;
  _highlightGen++;
  if (_highlightRaf) {
    cancelAnimationFrame(_highlightRaf);
    _highlightRaf = 0;
  }
  const activeTerms = terms.filter(t => t && t.length >= 2);
  if (activeTerms.length === 0) return;

  const targets = Array.from(container.querySelectorAll(".row-title, .row-sub"));
  if (targets.length === 0) return;

  const processRange = (startIdx, endIdx) => {
    for (let i = startIdx; i < endIdx; i++) {
      const el = targets[i];
      const walker = document.createTreeWalker(el, 4 /* NodeFilter.SHOW_TEXT */);
      const textNodes = [];
      let current;
      while ((current = walker.nextNode())) {
        textNodes.push(current);
      }
      for (let j = 0; j < textNodes.length; j++) {
        highlightTextNode(textNodes[j], activeTerms);
      }
    }
  };

  // Highlight ngay 28 phần tử đầu tiên (vùng nhìn thấy), phần còn lại chia batch qua rAF để không nghẽn phím
  const immediateCount = Math.min(targets.length, 28);
  processRange(0, immediateCount);

  if (immediateCount < targets.length) {
    const gen = _highlightGen;
    let cursor = immediateCount;
    const step = () => {
      _highlightRaf = 0;
      if (gen !== _highlightGen) return;
      const next = Math.min(targets.length, cursor + 32);
      processRange(cursor, next);
      cursor = next;
      if (cursor < targets.length) {
        _highlightRaf = requestAnimationFrame(step);
      }
    };
    _highlightRaf = requestAnimationFrame(step);
  }
}

let _recentBarCacheKey = "";
function renderRecentSearchBar(forceShow) {
  const bar = document.getElementById("recentSearchBar");
  if (!bar) return;
  const list = state.recentSearches || [];
  const shouldShow = Boolean(forceShow && list.length > 0 && state.searchQuery.trim().length === 0);
  const nextKey = shouldShow ? list.join("") : "__hidden__";
  if (nextKey === _recentBarCacheKey) return;
  _recentBarCacheKey = nextKey;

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

  const trackDirect = expandedAliases.length > 0;
  let directCount = 0;
  const collect = list => {
    const out = [];
    for (let i = 0; i < list.length; i++) {
      const entry = list[i];
      if (matchesAnyTerm(entry.hay, terms)) {
        out.push(entry.item);
        if (trackDirect && entry.hay.includes(primary)) directCount++;
      }
    }
    return out;
  };

  const dMatches = collect(_searchIndex.diseases);
  const nMatches = collect(_searchIndex.nutrients);
  const tMatches = collect(_searchIndex.tips);
  const drMatches = collect(_searchIndex.drugs);
  const labMatches = collect(_searchIndex.labs || []);
  const foodMatches = collect(_searchIndex.foods || []);

  const total = dMatches.length + nMatches.length + foodMatches.length + drMatches.length + tMatches.length + labMatches.length;
  if (total === 0) {
    return `
      <div class="empty-state">
        ${ICONS.searchEmpty}
        <p class="empty-title">Không tìm thấy kết quả cho "${escapeHtml(rawQuery)}"</p>
        <p class="empty-desc">Thử tìm theo tên quen thuộc (mỡ máu, tiểu đường, đau bao tử, SXH, gút), xét nghiệm (HbA1c, TSH, NS1), sơ cứu (BE-FAST, Oresol, bỏng) hoặc tên thuốc (Warfarin, Metformin).</p>
      </div>
    `;
  }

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
    ${foodMatches.length ? `
      <div class="section-header"><h3 class="section-title" style="font-size:15px;">Thực phẩm Việt Nam</h3><span class="section-count">${foodMatches.length}</span></div>
      <div class="ios-group">${foodMatches.map(f => `
        <button type="button" class="ios-row" data-open-type="food" data-open-id="${escapeHtml(f.id)}">
          <div class="row-content">
            <div class="row-title">${escapeHtml(f.name)}</div>
            <div class="row-meta">${escapeHtml(f.group)} · ${escapeHtml(f.servingLabel || "")}</div>
          </div>
          <span class="chevron" aria-hidden="true">›</span>
        </button>
      `).join("")}</div>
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
