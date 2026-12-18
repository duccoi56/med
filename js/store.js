// Đồng bộ liên kết chéo 2 chiều giữa Bệnh lý <-> Dưỡng chất <-> Thuốc <-> Giao thức
// [FIX] Lưu bản đồ tra cứu O(1) thay vì quét tuyến tính Array.find() mỗi lần render
let _diseaseMap = new Map();
let _nutrientMap = new Map();
let _tipMap = new Map();
let _drugMap = new Map();

function syncCrossLinks() {
  _diseaseMap = new Map(DISEASES.map(d => [d.id, d]));
  _nutrientMap = new Map(NUTRIENTS.map(n => [n.id, n]));
  _tipMap = new Map(TIPS.map(t => [t.id, t]));
  _drugMap = new Map(DRUG_INTERACTIONS.map(dr => [dr.id, dr]));

  DISEASES.forEach(d => {
    if (!Array.isArray(d.relatedNutrients)) d.relatedNutrients = [];
    if (!Array.isArray(d.relatedTips)) d.relatedTips = [];
    if (!Array.isArray(d.relatedDrugs)) d.relatedDrugs = [];
    d.relatedNutrients.forEach(nid => {
      const n = _nutrientMap.get(nid);
      if (n && Array.isArray(n.relatedDiseases) && !n.relatedDiseases.includes(d.id)) {
        n.relatedDiseases.push(d.id);
      }
    });
    d.relatedTips.forEach(tid => {
      const t = _tipMap.get(tid);
      if (t) {
        if (!Array.isArray(t.relatedDiseases)) t.relatedDiseases = [];
        if (!t.relatedDiseases.includes(d.id)) t.relatedDiseases.push(d.id);
      }
    });
  });

  NUTRIENTS.forEach(n => {
    if (!Array.isArray(n.relatedDrugs)) n.relatedDrugs = [];
    if (!Array.isArray(n.relatedDiseases)) n.relatedDiseases = [];
    n.relatedDiseases.forEach(did => {
      const d = _diseaseMap.get(did);
      if (d && !d.relatedNutrients.includes(n.id)) d.relatedNutrients.push(n.id);
    });
  });

  DRUG_INTERACTIONS.forEach(dr => {
    if (!Array.isArray(dr.relatedTips)) dr.relatedTips = [];
    (dr.relatedNutrients || []).forEach(nid => {
      const n = _nutrientMap.get(nid);
      if (n && !n.relatedDrugs.includes(dr.id)) n.relatedDrugs.push(dr.id);
    });
    (dr.relatedDiseases || []).forEach(did => {
      const d = _diseaseMap.get(did);
      if (d && !d.relatedDrugs.includes(dr.id)) d.relatedDrugs.push(dr.id);
    });
  });

  TIPS.forEach(t => {
    if (!Array.isArray(t.relatedDrugs)) t.relatedDrugs = [];
    if (!Array.isArray(t.relatedDiseases)) t.relatedDiseases = [];
    t.relatedDiseases.forEach(did => {
      const d = _diseaseMap.get(did);
      if (d && !d.relatedTips.includes(t.id)) d.relatedTips.push(t.id);
    });
    t.relatedDrugs.forEach(drid => {
      const dr = _drugMap.get(drid);
      if (dr && !dr.relatedTips.includes(t.id)) dr.relatedTips.push(t.id);
    });
  });

  // [FIX] Làm sạch bookmark sau khi bản đồ ID sẵn sàng để badge không đếm ID rác/trùng
  state.bookmarks = sanitizeBookmarks(state.bookmarks);
}

let _onChangeHook = null;
function setStoreChangeHook(fn) { _onChangeHook = fn; }

const STORAGE_KEY = "ykhoa_thuc_chung_bookmarks_v1";

const ICONS = {
  chevronRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>',
  bookmarkOutline: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z"></path></svg>',
  bookmarkFilled: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z"></path></svg>',
  alertRed: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><circle cx="12" cy="17" r="0.6" fill="currentColor"></circle></svg>',
  shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7.5 3.5V12c0 5-3.2 8.2-7.5 9.5C7.7 20.2 4.5 17 4.5 12V6.5L12 3z"></path><path d="M9.5 12l1.8 1.8 3.5-3.6"></path></svg>',
  link: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>',
  emptyBookmark: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#7B8594" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z"></path></svg>',
  searchEmpty: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#7B8594" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.5"></circle><line x1="20" y1="20" x2="16.4" y2="16.4"></line></svg>'
};

const state = {
  activeTab: "overview",
  searchQuery: "",
  diseaseSystem: "Tất cả",
  diseasePrevalence: "Tất cả",
  nutrientSubView: "catalog", // "catalog" | "drugs"
  nutrientTier: "Tất cả",
  nutrientGoal: "Tất cả mục tiêu",
  tipSubView: "protocols", // "protocols" | "screening" | "tools"
  tipPillar: "Tất cả",
  screeningSex: "female", // "female" | "male"
  screeningAge: "40-49", // "18-39" | "40-49" | "50-64" | "65+"
  screeningRisk: "none", // "none" | "pregnancy" | "hbv-chronic" | "smoker-20py" | "family-cancer-cvd"
  savedSegment: "all", // "all" | "disease" | "nutrient" | "tip"
  detailStack: [], // [{ type: 'disease'|'nutrient'|'tip'|'drug'|'info', id: string }]
  bookmarks: loadBookmarks(),
  toolMode: "body", // "body" | "findrisc" | "checker" | "fever" | "packyears" | "hbpm" | "egfr"
  showImportBox: false,
  calc: {
    sex: "male",
    age: 30,
    heightCm: 170,
    weightKg: 65,
    waistCm: 78,
    activity: 1.55,
    goal: "maintain",
    waterActivityMin: 30
  },
  findrisc: {
    activityDaily: "yes",
    vegDaily: "yes",
    bpMeds: "no",
    highGlucose: "no",
    familyHistory: "no"
  },
  checker: {
    drugId: "drug-warfarin",
    nutrientId: "all"
  },
  fever: {
    weightKg: 14,
    ageGroup: "6m-12y", // "under-6m" | "6m-12y" | "adult"
    dengueSuspect: "no" // "no" | "yes"
  },
  packyears: {
    age: 55,
    cigsPerDay: 20,
    yearsSmoked: 22,
    quitStatus: "current", // "current" | "former"
    yearsQuit: 0
  },
  hbpm: {
    excludeDay1: "yes",
    readingsText: "138/86, 134/84\n132/82, 130/80\n134/84, 128/80\n131/81, 129/79\n133/82, 128/78\n130/80, 127/78\n129/79, 126/78"
  },
  egfr: {
    sex: "male",
    age: 50,
    creatinine: 88,
    unit: "umol" // "umol" (µmol/L — chuẩn VN) | "mg" (mg/dL)
  }
};

// [FIX] Khử trùng lặp và lọc bỏ ID không còn tồn tại khỏi bookmark
function sanitizeBookmarks(bm) {
  const cleanList = (arr, map, fallbackArr) => {
    if (!Array.isArray(arr)) return [];
    const valid = map.size > 0
      ? id => map.has(id)
      : (typeof fallbackArr !== "undefined" ? id => fallbackArr.some(x => x.id === id) : () => true);
    const seen = new Set();
    const out = [];
    for (const id of arr) {
      if (typeof id === "string" && !seen.has(id) && valid(id)) {
        seen.add(id);
        out.push(id);
      }
    }
    return out;
  };
  const src = bm && typeof bm === "object" && !Array.isArray(bm) ? bm : {};
  return {
    disease: cleanList(src.disease, _diseaseMap, typeof DISEASES !== "undefined" ? DISEASES : undefined),
    nutrient: cleanList(src.nutrient, _nutrientMap, typeof NUTRIENTS !== "undefined" ? NUTRIENTS : undefined),
    tip: cleanList(src.tip, _tipMap, typeof TIPS !== "undefined" ? TIPS : undefined),
    drug: cleanList(src.drug, _drugMap, typeof DRUG_INTERACTIONS !== "undefined" ? DRUG_INTERACTIONS : undefined)
  };
}

function loadBookmarks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { disease: [], nutrient: [], tip: [], drug: [] };
    const parsed = JSON.parse(raw);
    return sanitizeBookmarks(parsed);
  } catch (e) {
    return { disease: [], nutrient: [], tip: [], drug: [] };
  }
}

function saveBookmarks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bookmarks));
  } catch (e) {
    // Bỏ qua lỗi lưu trữ ở chế độ ẩn danh hoặc khi đầy dung lượng
  }
  updateSavedBadge();
}

function isBookmarked(type, id) {
  return Boolean(state.bookmarks[type] && state.bookmarks[type].includes(id));
}

function toggleBookmark(type, id) {
  if (!state.bookmarks[type]) return;
  const idx = state.bookmarks[type].indexOf(id);
  if (idx >= 0) {
    state.bookmarks[type].splice(idx, 1);
    showToast("Đã bỏ khỏi danh sách theo dõi");
  } else {
    state.bookmarks[type].push(id);
    showToast("Đã lưu vào danh sách theo dõi");
  }
  saveBookmarks();
  if (_onChangeHook) _onChangeHook();
}

function totalBookmarks() {
  return state.bookmarks.disease.length + state.bookmarks.nutrient.length + state.bookmarks.tip.length + state.bookmarks.drug.length;
}

function updateSavedBadge() {
  const badge = document.getElementById("savedBadge");
  if (!badge) return;
  const count = totalBookmarks();
  badge.textContent = String(count);
  badge.classList.toggle("visible", count > 0);
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toastEl");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
}

// [FIX] Xử lý an toàn null/undefined và escape thêm dấu nháy đơn (') chống XSS thuộc tính
function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function evidenceBadgeHtml(grade) {
  if (grade === "A") return '<span class="badge badge-grade-a">Mức A (Mạnh)</span>';
  if (grade === "B") return '<span class="badge badge-grade-b">Mức B (Khá)</span>';
  if (grade === "Consensus") return '<span class="badge badge-neutral">Đồng thuận chuyên khoa</span>';
  return '<span class="badge badge-grade-c">Mức C (Sơ bộ)</span>';
}

// [FIX] Tra cứu O(1) qua Map có dự phòng khi chưa chạy syncCrossLinks()
function findDisease(id) { return _diseaseMap.size ? _diseaseMap.get(id) : DISEASES.find(d => d.id === id); }
function findNutrient(id) { return _nutrientMap.size ? _nutrientMap.get(id) : NUTRIENTS.find(n => n.id === id); }
function findTip(id) { return _tipMap.size ? _tipMap.get(id) : TIPS.find(t => t.id === id); }
function findDrug(id) { return _drugMap.size ? _drugMap.get(id) : DRUG_INTERACTIONS.find(dr => dr.id === id); }
