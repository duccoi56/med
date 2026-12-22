// Đồng bộ liên kết chéo 2 chiều giữa Bệnh lý <-> Dưỡng chất <-> Thuốc <-> Giao thức
// [FIX] Lưu bản đồ tra cứu O(1) thay vì quét tuyến tính Array.find() mỗi lần render
let _diseaseMap = new Map();
let _nutrientMap = new Map();
let _tipMap = new Map();
let _drugMap = new Map();
let _labMap = new Map();
let _foodMap = new Map();

function syncCrossLinks() {
  _diseaseMap = new Map(DISEASES.map(d => [d.id, d]));
  _nutrientMap = new Map(NUTRIENTS.map(n => [n.id, n]));
  _tipMap = new Map(TIPS.map(t => [t.id, t]));
  _drugMap = new Map(DRUG_INTERACTIONS.map(dr => [dr.id, dr]));
  if (typeof LAB_TESTS !== "undefined") _labMap = new Map(LAB_TESTS.map(l => [l.id, l]));
  if (typeof VN_CLINICAL_FOODS !== "undefined") _foodMap = new Map(VN_CLINICAL_FOODS.map(f => [f.id, f]));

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
    if (!Array.isArray(n.relatedTips)) n.relatedTips = [];
    n.relatedDiseases.forEach(did => {
      const d = _diseaseMap.get(did);
      if (d && !d.relatedNutrients.includes(n.id)) d.relatedNutrients.push(n.id);
    });
    n.relatedTips.forEach(tid => {
      const t = _tipMap.get(tid);
      if (t) {
        if (!Array.isArray(t.relatedNutrients)) t.relatedNutrients = [];
        if (!t.relatedNutrients.includes(n.id)) t.relatedNutrients.push(n.id);
      }
    });
    n.relatedDrugs.forEach(drid => {
      const dr = _drugMap.get(drid);
      if (dr) {
        if (!Array.isArray(dr.relatedNutrients)) dr.relatedNutrients = [];
        if (!dr.relatedNutrients.includes(n.id)) dr.relatedNutrients.push(n.id);
      }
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
    dr.relatedTips.forEach(tid => {
      const t = _tipMap.get(tid);
      if (t) {
        if (!Array.isArray(t.relatedDrugs)) t.relatedDrugs = [];
        if (!t.relatedDrugs.includes(dr.id)) t.relatedDrugs.push(dr.id);
      }
    });
  });

  TIPS.forEach(t => {
    if (!Array.isArray(t.relatedDrugs)) t.relatedDrugs = [];
    if (!Array.isArray(t.relatedDiseases)) t.relatedDiseases = [];
    if (!Array.isArray(t.relatedNutrients)) t.relatedNutrients = [];
    t.relatedDiseases.forEach(did => {
      const d = _diseaseMap.get(did);
      if (d && !d.relatedTips.includes(t.id)) d.relatedTips.push(t.id);
    });
    t.relatedDrugs.forEach(drid => {
      const dr = _drugMap.get(drid);
      if (dr && !dr.relatedTips.includes(t.id)) dr.relatedTips.push(t.id);
    });
    t.relatedNutrients.forEach(nid => {
      const n = _nutrientMap.get(nid);
      if (n) {
        if (!Array.isArray(n.relatedTips)) n.relatedTips = [];
        if (!n.relatedTips.includes(t.id)) n.relatedTips.push(t.id);
      }
    });
  });

  DISEASES.forEach(d => {
    if (!Array.isArray(d.relatedLabs)) d.relatedLabs = [];
    if (!Array.isArray(d.relatedFoods)) d.relatedFoods = [];
    d.relatedDrugs.forEach(drid => {
      const dr = _drugMap.get(drid);
      if (dr) {
        if (!Array.isArray(dr.relatedDiseases)) dr.relatedDiseases = [];
        if (!dr.relatedDiseases.includes(d.id)) dr.relatedDiseases.push(d.id);
      }
    });
  });

  // [v4.2.0] Đồng bộ liên kết ngược 2 chiều cho Sổ tay Xét nghiệm (LAB_TESTS) & Thực phẩm VN (VN_CLINICAL_FOODS)
  if (typeof LAB_TESTS !== "undefined" && Array.isArray(LAB_TESTS)) {
    LAB_TESTS.forEach(lab => {
      (lab.relatedDiseases || []).forEach(did => {
        const d = _diseaseMap.get(did);
        if (d) {
          if (!Array.isArray(d.relatedLabs)) d.relatedLabs = [];
          if (!d.relatedLabs.includes(lab.id)) d.relatedLabs.push(lab.id);
        }
      });
    });
  }

  if (typeof VN_CLINICAL_FOODS !== "undefined" && Array.isArray(VN_CLINICAL_FOODS)) {
    VN_CLINICAL_FOODS.forEach(food => {
      (food.relatedDiseases || []).forEach(did => {
        const d = _diseaseMap.get(did);
        if (d) {
          if (!Array.isArray(d.relatedFoods)) d.relatedFoods = [];
          if (!d.relatedFoods.includes(food.id)) d.relatedFoods.push(food.id);
        }
      });
      (food.relatedNutrients || []).forEach(nid => {
        const n = _nutrientMap.get(nid);
        if (n) {
          if (!Array.isArray(n.relatedFoods)) n.relatedFoods = [];
          if (!n.relatedFoods.includes(food.id)) n.relatedFoods.push(food.id);
        }
      });
      (food.relatedDrugs || []).forEach(drid => {
        const dr = _drugMap.get(drid);
        if (dr) {
          if (!Array.isArray(dr.relatedFoods)) dr.relatedFoods = [];
          if (!dr.relatedFoods.includes(food.id)) dr.relatedFoods.push(food.id);
        }
      });
    });
  }

  // [FIX] Làm sạch bookmark & lịch sử đọc sau khi bản đồ ID sẵn sàng để không đếm ID rác/trùng
  state.bookmarks = sanitizeBookmarks(state.bookmarks);
  state.readingHistory = sanitizeReadingHistory(state.readingHistory);
}

let _onChangeHook = null;
function setStoreChangeHook(fn) { _onChangeHook = fn; }

const STORAGE_KEY = "ykhoa_thuc_chung_bookmarks_v1";
const HISTORY_STORAGE_KEY = "ykhoa_thuc_chung_history_v1";
const MAX_HISTORY_ITEMS = 40;
const PREFS_STORAGE_KEY = "ykhoa_thuc_chung_prefs_v1";
const RECENT_SEARCH_KEY = "ykhoa_thuc_chung_recent_searches_v1";
const MAX_RECENT_SEARCHES = 5;
const SAVED_META_STORAGE_KEY = "ykhoa_thuc_chung_saved_meta_v1";
const SAVED_TAG_PRESETS = ["Bản thân", "Bố mẹ", "Con nhỏ", "Mang đi khám", "Đang dùng thuốc"];

const ICONS = {
  chevronRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>',
  bookmarkOutline: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z"></path></svg>',
  bookmarkFilled: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z"></path></svg>',
  alertRed: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><circle cx="12" cy="17" r="0.6" fill="currentColor"></circle></svg>',
  shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7.5 3.5V12c0 5-3.2 8.2-7.5 9.5C7.7 20.2 4.5 17 4.5 12V6.5L12 3z"></path><path d="M9.5 12l1.8 1.8 3.5-3.6"></path></svg>',
  link: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>',
  emptyBookmark: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#7B8594" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z"></path></svg>',
  searchEmpty: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#7B8594" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.5"></circle><line x1="20" y1="20" x2="16.4" y2="16.4"></line></svg>',
  historyEmpty: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#7B8594" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"></path><polyline points="3.5 4.5 3.5 9 8 9"></polyline><polyline points="12 7.5 12 12 15 13.8"></polyline></svg>',
  closeSmall: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
};

const state = {
  activeTab: "overview",
  tabScrollPos: { overview: 0, diseases: 0, nutrients: 0, tips: 0, saved: 0 },
  searchQuery: "",
  diseaseSystem: "Tất cả",
  diseasePrevalence: "Tất cả",
  nutrientSubView: "catalog", // "catalog" | "drugs"
  nutrientTier: "Tất cả",
  nutrientGoal: "Tất cả mục tiêu",
  foodGroup: "Tất cả",
  foodCondition: "all",
  foodQuery: "",
  tipSubView: "protocols", // "protocols" | "screening" | "tools"
  tipPillar: "Tất cả",
  labGroup: "Tất cả",
  otcGroup: "children",
  painZone: "epigastric",
  screeningSubView: "map",
  medCabinet: [],
  multiChecker: { drugIds: [], nutrientIds: [] },
  checkerBrowseOpen: false,
  screeningSex: "female", // "female" | "male"
  screeningAge: "40-49", // "18-39" | "40-49" | "50-64" | "65+"
  screeningRisk: "none", // "none" | "pregnancy" | "hbv-chronic" | "smoker-20py" | "family-cancer-cvd"
  savedSegment: "all", // "all" | "disease" | "nutrient" | "lab" | "food" | "tip"
  savedTagFilter: "all", // "all" | preset tag
  historyFilter: "all", // "all" | "disease" | "nutrient" | "drug" | "lab" | "food" | "tip"
  detailStack: [], // [{ type: 'disease'|'nutrient'|'tip'|'drug'|'lab'|'food'|'info'|'history', id: string }]
  bookmarks: loadBookmarks(),
  savedMeta: loadSavedMeta(),
  readingHistory: loadReadingHistory(),
  prefs: loadDisplayPrefs(),
  recentSearches: loadRecentSearches(),
  toolMode: "body",
  vitalType: "bp",
  profile: { saved: false, sex: "", age: "", heightCm: "", weightKg: "", conditions: [] },
  vitalsLog: [],
  vitalsShown: 15, // số bản ghi đang hiện trong danh sách; tăng thêm VITALS_PAGE_SIZE mỗi lần bấm "Xem thêm"
  searchExpanded: {}, // { [loại kết quả]: true } khi người dùng bấm "Hiện thêm"
  labHistory: [],
  previsit: { diseaseId: "", checkedSymptoms: [], customSymptoms: "", medsText: "", checkedQuestions: [], customQuestion: "" }, // "body" | "findrisc" | "checker" | "fever" | "packyears" | "hbpm" | "egfr"
  showImportBox: false,
  // Mọi ô số liệu để trống: kết quả chỉ hiện sau khi người dùng tự nhập
  calc: {
    sex: "",
    age: "",
    heightCm: "",
    weightKg: "",
    waistCm: "",
    activity: 1.55,
    goal: "maintain",
    waterActivityMin: ""
  },
  findrisc: {
    thresholdMode: "asian",
    activityDaily: "",
    vegDaily: "",
    bpMeds: "",
    highGlucose: "",
    familyHistory: ""
  },
  checker: {
    drugId: "drug-warfarin",
    nutrientId: "all"
  },
  fever: {
    weightKg: "",
    ageGroup: "", // xem FEVER_AGE_GROUPS trong calculators.js
    dengueSuspect: "" // "" | "no" | "yes"
  },
  packyears: {
    age: "",
    cigsPerDay: "",
    yearsSmoked: "",
    quitStatus: "current", // "current" | "former"
    yearsQuit: ""
  },
  hbpm: {
    excludeDay1: "yes",
    readingsText: ""
  },
  egfr: {
    sex: "",
    age: "",
    creatinine: "",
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
    drug: cleanList(src.drug, _drugMap, typeof DRUG_INTERACTIONS !== "undefined" ? DRUG_INTERACTIONS : undefined),
    lab: cleanList(src.lab, _labMap, typeof LAB_TESTS !== "undefined" ? LAB_TESTS : undefined),
    food: cleanList(src.food, _foodMap, typeof VN_CLINICAL_FOODS !== "undefined" ? VN_CLINICAL_FOODS : undefined)
  };
}

function loadBookmarks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { disease: [], nutrient: [], tip: [], drug: [], lab: [], food: [] };
    const parsed = JSON.parse(raw);
    return sanitizeBookmarks(parsed);
  } catch (e) {
    return { disease: [], nutrient: [], tip: [], drug: [], lab: [], food: [] };
  }
}

const STORAGE_ERR_MSG = "Không thể lưu (bộ nhớ trình duyệt đầy hoặc đang ở chế độ Ẩn danh) — hãy xuất JSON sao lưu.";

function parseDecimalNumber(val) {
  if (val === null || val === undefined) return NaN;
  const s = String(val).trim().replace(",", ".");
  if (!s) return NaN;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (e) {
    return false;
  }
}

function saveBookmarks() {
  const ok = safeStorageSet(STORAGE_KEY, JSON.stringify(state.bookmarks));
  updateSavedBadge();
  return ok;
}

function isBookmarked(type, id) {
  return Boolean(state.bookmarks[type] && state.bookmarks[type].includes(id));
}

function toggleBookmark(type, id) {
  if (!state.bookmarks[type]) return;
  const idx = state.bookmarks[type].indexOf(id);
  const removed = idx >= 0;
  if (removed) {
    state.bookmarks[type].splice(idx, 1);
  } else {
    state.bookmarks[type].push(id);
  }
  const savedOk = saveBookmarks();
  if (!savedOk) {
    showToast(STORAGE_ERR_MSG);
  } else {
    showToast(removed ? "Đã bỏ khỏi danh sách theo dõi" : "Đã lưu vào danh sách theo dõi");
  }
  if (_onChangeHook) _onChangeHook();
}

function totalBookmarks() {
  return (state.bookmarks.disease || []).length +
    (state.bookmarks.nutrient || []).length +
    (state.bookmarks.tip || []).length +
    (state.bookmarks.drug || []).length +
    (state.bookmarks.lab || []).length +
    (state.bookmarks.food || []).length;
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
  el.classList.remove("has-action");
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
}

// Thông báo sau thao tác xóa, kèm nút "Hoàn tác" trong 8 giây
const UNDO_TOAST_MS = 8000;
function showUndoToast(msg, undoFn) {
  const el = document.getElementById("toastEl");
  if (!el) return;
  el.textContent = msg;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "toast-undo-btn";
  btn.textContent = "Hoàn tác";
  btn.addEventListener("click", () => {
    undoFn();
    if (typeof markAllTabsDirty === "function") markAllTabsDirty();
    const top = state.detailStack[state.detailStack.length - 1];
    if (top && (top.type === "history" || top.type === "previsit") && typeof renderSheet === "function") renderSheet();
    if (typeof renderMain === "function") renderMain();
    showToast("Đã hoàn tác");
  });
  el.appendChild(btn);
  el.classList.add("show", "has-action");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show", "has-action"), UNDO_TOAST_MS);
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

// Dữ liệu dùng **chữ đậm** kiểu Markdown. Chuyển thành <strong> trên TextNode (sau khi đã escapeHtml) nên không thể chèn HTML lạ.
function applyInlineBold(rootEl) {
  if (!rootEl || typeof document === "undefined" || !document.createTreeWalker) return;
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.nodeValue.includes("**") && !node.parentElement.closest("textarea, script, style")) nodes.push(node);
  }
  nodes.forEach(node => {
    const parts = node.nodeValue.split("**");
    const frag = document.createDocumentFragment();
    parts.forEach((text, i) => {
      if (!text) return;
      const isBold = i % 2 === 1 && i < parts.length - 1; // dấu ** lẻ cặp (đoạn trích bị cắt) chỉ bị bỏ đi
      if (isBold) {
        const strong = document.createElement("strong");
        strong.textContent = text;
        frag.appendChild(strong);
      } else {
        frag.appendChild(document.createTextNode(text));
      }
    });
    node.parentNode.replaceChild(frag, node);
  });
}

// Bản chữ thuần cho sao chép, chia sẻ và in
function stripInlineBold(str) {
  return String(str || "").replace(/\*\*/g, "");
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
function findFood(id) {
  if (_foodMap.size) return _foodMap.get(id);
  return typeof VN_CLINICAL_FOODS !== "undefined" ? VN_CLINICAL_FOODS.find(f => f.id === id) : null;
}

function findLab(id) { return _labMap.size ? _labMap.get(id) : (typeof LAB_TESTS !== "undefined" ? LAB_TESTS.find(l => l.id === id) : null); }

function isValidHistoryEntity(type, id) {
  if (typeof id !== "string" || !id) return false;
  if (type === "disease") return _diseaseMap.size ? _diseaseMap.has(id) : (typeof DISEASES === "undefined" || DISEASES.some(x => x.id === id));
  if (type === "nutrient") return _nutrientMap.size ? _nutrientMap.has(id) : (typeof NUTRIENTS === "undefined" || NUTRIENTS.some(x => x.id === id));
  if (type === "tip") return _tipMap.size ? _tipMap.has(id) : (typeof TIPS === "undefined" || TIPS.some(x => x.id === id));
  if (type === "drug") return _drugMap.size ? _drugMap.has(id) : (typeof DRUG_INTERACTIONS === "undefined" || DRUG_INTERACTIONS.some(x => x.id === id));
  if (type === "lab") return _labMap.size ? _labMap.has(id) : (typeof LAB_TESTS === "undefined" || LAB_TESTS.some(x => x.id === id));
  if (type === "food") return _foodMap.size ? _foodMap.has(id) : (typeof VN_CLINICAL_FOODS === "undefined" || VN_CLINICAL_FOODS.some(x => x.id === id));
  return false;
}

function sanitizeReadingHistory(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const out = [];
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const type = String(item.type || "");
    const id = String(item.id || "");
    const key = `${type}:${id}`;
    if (seen.has(key) || !isValidHistoryEntity(type, id)) continue;
    const viewedAt = Number.isFinite(Number(item.viewedAt)) ? Number(item.viewedAt) : Date.now();
    seen.add(key);
    out.push({ type, id, viewedAt });
    if (out.length >= MAX_HISTORY_ITEMS) break;
  }
  return out;
}

function loadReadingHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeReadingHistory(JSON.parse(raw));
  } catch (e) {
    return [];
  }
}

function saveReadingHistory() {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(state.readingHistory));
  } catch (e) {}
  updateHistoryIndicator();
}

function recordReadingHistory(type, id) {
  if (!["disease", "nutrient", "tip", "drug", "lab", "food"].includes(type)) return;
  if (!isValidHistoryEntity(type, id)) return;
  state.readingHistory = state.readingHistory.filter(x => !(x.type === type && x.id === id));
  state.readingHistory.unshift({ type, id, viewedAt: Date.now() });
  if (state.readingHistory.length > MAX_HISTORY_ITEMS) {
    state.readingHistory.length = MAX_HISTORY_ITEMS;
  }
  saveReadingHistory();
}

// Gộp lại các mục vừa xóa với lịch sử hiện tại (giữ cả mục mới đọc trong lúc chờ hoàn tác)
function restoreHistoryItems(removed) {
  const merged = [...state.readingHistory, ...removed].sort((a, b) => b.viewedAt - a.viewedAt);
  state.readingHistory = sanitizeReadingHistory(merged);
  saveReadingHistory();
}

function removeHistoryItem(type, id) {
  const removed = state.readingHistory.filter(x => x.type === type && x.id === id);
  state.readingHistory = state.readingHistory.filter(x => !(x.type === type && x.id === id));
  saveReadingHistory();
  showUndoToast("Đã xóa khỏi lịch sử đọc", () => restoreHistoryItems(removed));
}

function clearReadingHistory() {
  const removed = state.readingHistory;
  state.readingHistory = [];
  saveReadingHistory();
  showUndoToast("Đã xóa toàn bộ lịch sử đọc", () => restoreHistoryItems(removed));
}

function updateHistoryIndicator() {
  const dot = document.getElementById("historyDot");
  if (!dot) return;
  dot.classList.toggle("visible", state.readingHistory.length > 0);
}

function formatRelativeTimeVi(ts) {
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return "";
  const now = new Date();
  const diffSec = Math.max(0, Math.floor((now.getTime() - d.getTime()) / 1000));
  if (diffSec < 60) return "Vừa xong";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} phút trước`;
  const diffHr = Math.floor(diffMin / 60);
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfYesterday = startOfToday - 86400000;
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  if (d.getTime() >= startOfToday) return `${diffHr} giờ trước`;
  if (d.getTime() >= startOfYesterday) return `Hôm qua, ${hh}:${mm}`;
  const dd = String(d.getDate()).padStart(2, "0");
  const mo = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mo}, ${hh}:${mm}`;
}

function loadDisplayPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { theme: "system", fontScale: "md", seniorMode: false, glossaryUnderline: true };
    const p = JSON.parse(raw);
    const theme = ["system", "light", "dark"].includes(p && p.theme) ? p.theme : "system";
    const fontScale = ["sm", "md", "lg", "xl"].includes(p && p.fontScale) ? p.fontScale : "md";
    const seniorMode = Boolean(p && p.seniorMode);
    const glossaryUnderline = p && typeof p.glossaryUnderline === "boolean" ? p.glossaryUnderline : true;
    return { theme, fontScale, seniorMode, glossaryUnderline };
  } catch (e) {
    return { theme: "system", fontScale: "md", seniorMode: false, glossaryUnderline: true };
  }
}

function saveDisplayPrefs() {
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(state.prefs));
  } catch (e) {}
}

function applyDisplayPrefs() {
  if (typeof document === "undefined") return;
  const theme = (state.prefs && state.prefs.theme) || "system";
  const fontScale = (state.prefs && state.prefs.fontScale) || "md";
  const seniorMode = Boolean(state.prefs && state.prefs.seniorMode);
  const glossaryUnderline = state.prefs && typeof state.prefs.glossaryUnderline === "boolean" ? state.prefs.glossaryUnderline : true;
  const prefersDark = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = theme === "dark" || (theme === "system" && prefersDark);

  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  document.documentElement.setAttribute("data-font-scale", fontScale);
  document.documentElement.setAttribute("data-senior-mode", seniorMode ? "on" : "off");
  document.documentElement.setAttribute("data-glossary", glossaryUnderline ? "on" : "off");

  const meta = document.querySelector && document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", isDark ? "#0D1918" : "#E6F2F0");
}

function setThemePreference(theme) {
  if (!["system", "light", "dark"].includes(theme)) return;
  state.prefs.theme = theme;
  saveDisplayPrefs();
  applyDisplayPrefs();
}

function setFontScalePreference(scale) {
  if (!["sm", "md", "lg", "xl"].includes(scale)) return;
  state.prefs.fontScale = scale;
  saveDisplayPrefs();
  applyDisplayPrefs();
}

function setSeniorModePreference(enabled) {
  state.prefs.seniorMode = Boolean(enabled);
  saveDisplayPrefs();
  applyDisplayPrefs();
}

function setGlossaryUnderlinePreference(enabled) {
  state.prefs.glossaryUnderline = Boolean(enabled);
  saveDisplayPrefs();
  applyDisplayPrefs();
}

function loadRecentSearches() {
  try {
    const raw = localStorage.getItem(RECENT_SEARCH_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter(x => typeof x === "string" && x.trim().length > 0).slice(0, MAX_RECENT_SEARCHES);
  } catch (e) {
    return [];
  }
}

function saveRecentSearches() {
  try {
    localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(state.recentSearches));
  } catch (e) {}
}

function recordRecentSearch(query) {
  const clean = String(query || "").trim();
  if (clean.length < 2) return;
  if (typeof detectCrisisQuery === "function" && detectCrisisQuery(clean)) return; // không để lại dấu vết nhạy cảm trên máy
  const norm = normalizeText(clean);
  state.recentSearches = state.recentSearches.filter(x => normalizeText(x) !== norm);
  state.recentSearches.unshift(clean);
  if (state.recentSearches.length > MAX_RECENT_SEARCHES) {
    state.recentSearches.length = MAX_RECENT_SEARCHES;
  }
  saveRecentSearches();
}

function clearRecentSearches() {
  state.recentSearches = [];
  saveRecentSearches();
}

const LAST_BACKUP_STORAGE_KEY = "ykhoa_thuc_chung_last_backup_v2";
function getLastBackupAt() {
  try {
    const raw = localStorage.getItem(LAST_BACKUP_STORAGE_KEY);
    return raw ? Number(raw) : 0;
  } catch (e) { return 0; }
}
function setLastBackupAt(ts) {
  try {
    localStorage.setItem(LAST_BACKUP_STORAGE_KEY, String(ts || Date.now()));
  } catch (e) {}
}

// [v4.2.1] Nhãn phân nhóm gia đình & Ghi chú cá nhân cho mục Đã lưu
function getSavedMetaKey(type, id) {
  return `${type}:${id}`;
}

function loadSavedMeta() {
  try {
    const raw = localStorage.getItem(SAVED_META_STORAGE_KEY);
    if (!raw) return { notes: {}, tags: {} };
    const parsed = JSON.parse(raw);
    const notes = {};
    const tags = {};
    if (parsed && parsed.notes && typeof parsed.notes === "object") {
      Object.keys(parsed.notes).forEach(k => {
        const v = String(parsed.notes[k] || "").trim().slice(0, 600);
        if (v) notes[k] = v;
      });
    }
    if (parsed && parsed.tags && typeof parsed.tags === "object") {
      Object.keys(parsed.tags).forEach(k => {
        if (Array.isArray(parsed.tags[k])) {
          const valid = parsed.tags[k].filter(t => SAVED_TAG_PRESETS.includes(t));
          if (valid.length) tags[k] = Array.from(new Set(valid));
        }
      });
    }
    return { notes, tags };
  } catch (e) {
    return { notes: {}, tags: {} };
  }
}

function saveSavedMeta() {
  return safeStorageSet(SAVED_META_STORAGE_KEY, JSON.stringify(state.savedMeta || { notes: {}, tags: {} }));
}

function getSavedNote(type, id) {
  const key = getSavedMetaKey(type, id);
  return (state.savedMeta && state.savedMeta.notes && state.savedMeta.notes[key]) || "";
}

function setSavedNote(type, id, text) {
  if (!state.savedMeta) state.savedMeta = { notes: {}, tags: {} };
  const key = getSavedMetaKey(type, id);
  const clean = String(text || "").trim().slice(0, 600);
  if (clean) {
    state.savedMeta.notes[key] = clean;
    if (!isBookmarked(type, id) && Array.isArray(state.bookmarks[type])) {
      state.bookmarks[type].unshift(id);
      saveBookmarks();
    }
  } else {
    delete state.savedMeta.notes[key];
  }
  const ok = saveSavedMeta();
  if (_onChangeHook) _onChangeHook("bookmark");
  return ok;
}

function getSavedTags(type, id) {
  const key = getSavedMetaKey(type, id);
  return (state.savedMeta && state.savedMeta.tags && Array.isArray(state.savedMeta.tags[key]))
    ? state.savedMeta.tags[key]
    : [];
}

function toggleSavedTag(type, id, tag) {
  if (!SAVED_TAG_PRESETS.includes(tag)) return false;
  if (!state.savedMeta) state.savedMeta = { notes: {}, tags: {} };
  const key = getSavedMetaKey(type, id);
  const cur = Array.isArray(state.savedMeta.tags[key]) ? state.savedMeta.tags[key].slice() : [];
  const idx = cur.indexOf(tag);
  if (idx >= 0) {
    cur.splice(idx, 1);
  } else {
    cur.push(tag);
    if (!isBookmarked(type, id) && Array.isArray(state.bookmarks[type])) {
      state.bookmarks[type].unshift(id);
      saveBookmarks();
    }
  }
  if (cur.length) state.savedMeta.tags[key] = cur;
  else delete state.savedMeta.tags[key];
  const ok = saveSavedMeta();
  if (_onChangeHook) _onChangeHook("bookmark");
  return ok;
}
