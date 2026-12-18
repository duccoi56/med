function initEvents() {
      // Bottom tab bar
      document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          if (state.searchQuery) {
            state.searchQuery = "";
            document.getElementById("globalSearch").value = "";
            document.getElementById("searchClearBtn").classList.remove("visible");
          }
          setActiveTab(btn.dataset.tab);
        });
      });

      // Info button
      document.getElementById("infoBtn").addEventListener("click", () => {
        openDetail("info", "info");
      });

      // Global search
      const searchInput = document.getElementById("globalSearch");
      const clearBtn = document.getElementById("searchClearBtn");
      searchInput.addEventListener("input", () => {
        state.searchQuery = searchInput.value;
        clearBtn.classList.toggle("visible", state.searchQuery.length > 0);
        renderMain();
      });
      clearBtn.addEventListener("click", () => {
        state.searchQuery = "";
        searchInput.value = "";
        clearBtn.classList.remove("visible");
        searchInput.focus();
        renderMain();
      });

      // Sheet controls
      document.getElementById("sheetBackdrop").addEventListener("click", closeSheet);
      document.getElementById("sheetBackBtn").addEventListener("click", goBackSheet);
      document.getElementById("sheetBookmarkBtn").addEventListener("click", () => {
        const top = state.detailStack[state.detailStack.length - 1];
        if (top && top.type !== "info") toggleBookmark(top.type, top.id);
      });

      // Keyboard Escape to close sheet
      document.addEventListener("keydown", e => {
        if (e.key === "Escape" && state.detailStack.length > 0) {
          closeSheet();
        }
      });

      initGestures({ closeSheet });

      // Main container click delegation
      document.getElementById("mainScroll").addEventListener("click", e => {
        const openEl = e.target.closest("[data-open-type]");
        if (openEl) {
          openDetail(openEl.dataset.openType, openEl.dataset.openId);
          return;
        }
        const jumpTab = e.target.closest("[data-jump-tab]");
        if (jumpTab) {
          setActiveTab(jumpTab.dataset.jumpTab);
          return;
        }
        if (e.target.closest("[data-jump-tools]")) {
          state.tipSubView = "tools";
          setActiveTab("tips");
          return;
        }
        if (e.target.closest("[data-jump-drugs]")) {
          state.nutrientSubView = "drugs";
          setActiveTab("nutrients");
          return;
        }
        if (e.target.closest("[data-jump-screening]")) {
          state.tipSubView = "screening";
          setActiveTab("tips");
          return;
        }
        if (e.target.closest("[data-jump-firstaid]")) {
          state.tipSubView = "protocols";
          state.tipPillar = "Sơ cứu & Nhận diện cấp cứu";
          setActiveTab("tips");
          return;
        }
        const sSex = e.target.closest("[data-screening-sex]");
        if (sSex) {
          state.screeningSex = sSex.dataset.screeningSex;
          renderMain();
          return;
        }
        const sAge = e.target.closest("[data-screening-age]");
        if (sAge) {
          state.screeningAge = sAge.dataset.screeningAge;
          renderMain();
          return;
        }
        const nSub = e.target.closest("[data-nutrient-subview]");
        if (nSub) {
          state.nutrientSubView = nSub.dataset.nutrientSubview;
          renderMain();
          return;
        }
        const dSys = e.target.closest("[data-filter-disease-sys]");
        if (dSys) {
          state.diseaseSystem = dSys.dataset.filterDiseaseSys;
          renderMain();
          return;
        }
        const dPrev = e.target.closest("[data-filter-disease-prev]");
        if (dPrev) {
          state.diseasePrevalence = dPrev.dataset.filterDiseasePrev;
          renderMain();
          return;
        }
        const nTier = e.target.closest("[data-filter-nutrient-tier]");
        if (nTier) {
          state.nutrientTier = nTier.dataset.filterNutrientTier;
          renderMain();
          return;
        }
        const nGoal = e.target.closest("[data-filter-nutrient-goal]");
        if (nGoal) {
          state.nutrientGoal = nGoal.dataset.filterNutrientGoal;
          renderMain();
          return;
        }
        const tSub = e.target.closest("[data-tip-subview]");
        if (tSub) {
          state.tipSubView = tSub.dataset.tipSubview;
          renderMain();
          return;
        }
        const tPil = e.target.closest("[data-filter-tip-pillar]");
        if (tPil) {
          state.tipPillar = tPil.dataset.filterTipPillar;
          renderMain();
          return;
        }
        const sSeg = e.target.closest("[data-saved-seg]");
        if (sSeg) {
          state.savedSegment = sSeg.dataset.savedSeg;
          renderMain();
          return;
        }
        const tMode = e.target.closest("[data-tool-mode]");
        if (tMode) {
          state.toolMode = tMode.dataset.toolMode;
          renderMain();
          return;
        }
        if (e.target.closest("#exportJsonFileBtn")) {
          downloadBookmarksJson();
          return;
        }
        if (e.target.closest("#copyJsonBtn")) {
          copyTextToClipboard(buildBookmarksBackupJson());
          return;
        }
        if (e.target.closest("#triggerImportFileBtn")) {
          const inp = document.getElementById("importJsonFileInput");
          if (inp) inp.click();
          return;
        }
        if (e.target.closest("#togglePasteJsonBtn")) {
          state.showImportBox = !state.showImportBox;
          renderMain();
          return;
        }
        if (e.target.closest("#applyPasteJsonBtn")) {
          const ta = document.getElementById("pasteJsonArea");
          if (ta) importBookmarksFromText(ta.value);
          return;
        }
      });

      // Live calculator, FINDRISC, Checker & JSON import updates without losing input focus
      const handleCalcUpdate = e => {
        const target = e.target;
        if (!target) return;
        if (target.id === "importJsonFileInput" && target.files && target.files[0]) {
          const reader = new FileReader();
          reader.onload = ev => importBookmarksFromText(ev.target.result);
          reader.readAsText(target.files[0]);
          target.value = "";
          return;
        }
        if (target.dataset && target.dataset.calcField) {
          state.calc[target.dataset.calcField] = target.value;
          const readout = document.getElementById("calcReadoutArea");
          if (readout) readout.innerHTML = renderCalcReadoutInner(computeMetrics());
          const finReadout = document.getElementById("findriscReadoutArea");
          if (finReadout) finReadout.innerHTML = renderFindriscReadoutInner(computeFindrisc());
          return;
        }
        if (target.dataset && target.dataset.findriscField) {
          state.findrisc[target.dataset.findriscField] = target.value;
          const finReadout = document.getElementById("findriscReadoutArea");
          if (finReadout) finReadout.innerHTML = renderFindriscReadoutInner(computeFindrisc());
          return;
        }
        if (target.dataset && target.dataset.checkerField) {
          state.checker[target.dataset.checkerField] = target.value;
          renderMain();
        }
      };
      document.getElementById("mainScroll").addEventListener("input", handleCalcUpdate);
      document.getElementById("mainScroll").addEventListener("change", handleCalcUpdate);

      // Sheet body click delegation (cross-links & copy manifest)
      document.getElementById("sheetBody").addEventListener("click", e => {
        const openEl = e.target.closest("[data-open-type]");
        if (openEl) {
          openDetail(openEl.dataset.openType, openEl.dataset.openId);
          return;
        }
        if (e.target.closest("#copyManifestBtn")) {
          copyTextToClipboard(PWA_MANIFEST_JSON);
        }
      });
    }

    
// Boot
syncCrossLinks();
setStoreChangeHook(() => {
  updateSheetBookmarkButton();
  if (state.activeTab === "saved" || state.activeTab === "overview") {
    renderMain();
  }
});
updateSavedBadge();
initEvents();
renderMain();
