// Đồng bộ liên kết chéo 2 chiều giữa Bệnh lý <-> Dưỡng chất <-> Thuốc <-> Giao thức
function syncCrossLinks() {
  const dMap = new Map(DISEASES.map(d => [d.id, d]));
  const nMap = new Map(NUTRIENTS.map(n => [n.id, n]));
  const tMap = new Map(TIPS.map(t => [t.id, t]));
  const drMap = new Map(DRUG_INTERACTIONS.map(dr => [dr.id, dr]));

  DISEASES.forEach(d => {
    if (!Array.isArray(d.relatedDrugs)) d.relatedDrugs = [];
    (d.relatedNutrients || []).forEach(nid => {
      const n = nMap.get(nid);
      if (n && !n.relatedDiseases.includes(d.id)) n.relatedDiseases.push(d.id);
    });
    (d.relatedTips || []).forEach(tid => {
      const t = tMap.get(tid);
      if (t && !t.relatedDiseases.includes(d.id)) t.relatedDiseases.push(d.id);
    });
  });

  NUTRIENTS.forEach(n => {
    if (!Array.isArray(n.relatedDrugs)) n.relatedDrugs = [];
    (n.relatedDiseases || []).forEach(did => {
      const d = dMap.get(did);
      if (d && !d.relatedNutrients.includes(n.id)) d.relatedNutrients.push(n.id);
    });
  });

  DRUG_INTERACTIONS.forEach(dr => {
    if (!Array.isArray(dr.relatedTips)) dr.relatedTips = [];
    (dr.relatedNutrients || []).forEach(nid => {
      const n = nMap.get(nid);
      if (n && !n.relatedDrugs.includes(dr.id)) n.relatedDrugs.push(dr.id);
    });
    (dr.relatedDiseases || []).forEach(did => {
      const d = dMap.get(did);
      if (d && !d.relatedDrugs.includes(dr.id)) d.relatedDrugs.push(dr.id);
    });
  });

  TIPS.forEach(t => {
    if (!Array.isArray(t.relatedDrugs)) t.relatedDrugs = [];
    (t.relatedDiseases || []).forEach(did => {
      const d = dMap.get(did);
      if (d && !d.relatedTips.includes(t.id)) d.relatedTips.push(t.id);
    });
    (t.relatedDrugs || []).forEach(drid => {
      const dr = drMap.get(drid);
      if (dr && !dr.relatedTips.includes(t.id)) dr.relatedTips.push(t.id);
    });
  });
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
      savedSegment: "all", // "all" | "disease" | "nutrient" | "tip"
      detailStack: [], // [{ type: 'disease'|'nutrient'|'tip'|'info', id: string }]
      bookmarks: loadBookmarks(),
      toolMode: "body", // "body" | "findrisc" | "checker"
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
      }
    };

    function loadBookmarks() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return { disease: [], nutrient: [], tip: [], drug: [] };
        const parsed = JSON.parse(raw);
        return {
          disease: Array.isArray(parsed.disease) ? parsed.disease : [],
          nutrient: Array.isArray(parsed.nutrient) ? parsed.nutrient : [],
          tip: Array.isArray(parsed.tip) ? parsed.tip : [],
          drug: Array.isArray(parsed.drug) ? parsed.drug : []
        };
      } catch (e) {
        return { disease: [], nutrient: [], tip: [], drug: [] };
      }
    }

    function saveBookmarks() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bookmarks));
      } catch (e) {
        // Ignore storage errors in restricted environments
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

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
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
      return '<span class="badge badge-grade-c">Mức C (Sơ bộ)</span>';
    }

    function findDisease(id) { return DISEASES.find(d => d.id === id); }
    function findNutrient(id) { return NUTRIENTS.find(n => n.id === id); }
    function findTip(id) { return TIPS.find(t => t.id === id); }
    function findDrug(id) { return DRUG_INTERACTIONS.find(dr => dr.id === id); }

    // =========================================================================
