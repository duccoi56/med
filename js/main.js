const MAX_IMPORT_FILE_BYTES = 1024 * 1024; // Giới hạn kích thước tệp JSON nhập tối đa 1 MB
const APP_CLIENT_VERSION = "2.10.0";
const RELOADED_VERSION_SESSION_KEY = "ykhoa_reloaded_for_version";

// [PWA Auto-Reset] Kiểm tra chủ động version.json với timestamp (vượt qua cả HTTP disk cache iOS & SW cache)
// Khi phát hiện phiên bản máy chủ mới hơn -> tự xóa sạch Cache Storage, cập nhật SW và tự reload (giữ nguyên Đã lưu)
function checkAppVersionAndReset() {
  if (typeof fetch !== "function" || typeof location === "undefined") return;
  if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") return;

  fetch(`./version.json?t=${Date.now()}`, { cache: "no-store" })
    .then(resp => (resp && resp.ok ? resp.json() : null))
    .then(data => {
      if (!data || !data.version) return;
      const remoteVer = String(data.version).trim();
      if (!remoteVer || remoteVer === APP_CLIENT_VERSION) return;

      // Chặn lặp reload vô hạn nếu CDN chưa kịp cập nhật index.html
      try {
        if (sessionStorage.getItem(RELOADED_VERSION_SESSION_KEY) === remoteVer) return;
        sessionStorage.setItem(RELOADED_VERSION_SESSION_KEY, remoteVer);
      } catch (e) {}

      showToast(`Phát hiện bản ${remoteVer} — đang tự động cập nhật...`);
      forceResetAppCache(remoteVer);
    })
    .catch(() => {
      // Đang ngoại tuyến — giữ nguyên bản hiện tại
    });
}

// [PWA Network-First] Đăng ký Service Worker + tự kiểm tra bản mới mỗi lần mở lại ứng dụng trên iPhone
function initServiceWorker() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  const isSecureContextOk =
    typeof location !== "undefined" &&
    (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1");
  if (!isSecureContextOk) return;

  const hadController = Boolean(navigator.serviceWorker.controller);
  let refreshing = false;

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || refreshing) return;
    refreshing = true;
    showToast("Đã có bản cập nhật mới — đang làm mới ứng dụng...");
    setTimeout(() => {
      window.location.reload();
    }, 300);
  });

  navigator.serviceWorker.register(`./sw.js?v=${APP_CLIENT_VERSION}`, { updateViaCache: "none" })
    .then(reg => {
      if (reg.waiting) {
        reg.waiting.postMessage({ type: "SKIP_WAITING" });
      }
      reg.addEventListener("updatefound", () => {
        const installing = reg.installing;
        if (!installing) return;
        installing.addEventListener("statechange", () => {
          if (installing.state === "installed" && navigator.serviceWorker.controller) {
            installing.postMessage({ type: "SKIP_WAITING" });
          }
        });
      });

      // Tự kiểm tra cả SW lẫn version.json mỗi khi người dùng quay lại app (iOS Standalone PWA)
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
          reg.update().catch(() => {});
          checkAppVersionAndReset();
        }
      });
      window.addEventListener("online", () => {
        reg.update().catch(() => {});
        checkAppVersionAndReset();
      });
    })
    .catch(() => {});

  // Kiểm tra phiên bản ngay khi vừa khởi động ứng dụng
  checkAppVersionAndReset();
}

// Xóa sạch toàn bộ Cache Storage + cập nhật SW và tải lại kèm tham số vượt HTTP cache (giữ nguyên localStorage Đã lưu)
function forceResetAppCache(targetVersion) {
  showToast("Đang xóa bộ nhớ đệm và tải bản mới nhất...");

  const reloadFresh = () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("_v", targetVersion || String(Date.now()));
      window.location.replace(url.toString());
    } catch (e) {
      window.location.reload();
    }
  };

  const tasks = [];
  if (typeof caches !== "undefined" && caches.keys) {
    tasks.push(caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))).catch(() => {}));
  }
  if (typeof navigator !== "undefined" && navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
    tasks.push(
      navigator.serviceWorker.getRegistrations()
        .then(regs => Promise.all(regs.map(r => r.unregister().catch(() => {}))))
        .catch(() => {})
    );
  }

  Promise.all(tasks).finally(() => {
    setTimeout(reloadFresh, 220);
  });
}

function initEvents() {
  // Bottom tab bar
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (state.searchQuery) {
        state.searchQuery = "";
        const searchEl = document.getElementById("globalSearch");
        if (searchEl) searchEl.value = "";
        const clearEl = document.getElementById("searchClearBtn");
        if (clearEl) clearEl.classList.remove("visible");
      }
      setActiveTab(btn.dataset.tab);
    });
  });

  // Info button
  const infoBtn = document.getElementById("infoBtn");
  if (infoBtn) {
    infoBtn.addEventListener("click", () => {
      openDetail("info", "info");
    });
  }

  // Global search — Debounce 120ms giảm giật khung hình trên Safari di động
  const searchInput = document.getElementById("globalSearch");
  const clearBtn = document.getElementById("searchClearBtn");
  let searchDebounceTimer = null;
  if (searchInput && clearBtn) {
    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      clearBtn.classList.toggle("visible", state.searchQuery.length > 0);
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        renderMain();
      }, 120);
    });
    clearBtn.addEventListener("click", () => {
      clearTimeout(searchDebounceTimer);
      state.searchQuery = "";
      searchInput.value = "";
      clearBtn.classList.remove("visible");
      searchInput.focus();
      renderMain();
    });
  }

  // Sheet controls
  const backdrop = document.getElementById("sheetBackdrop");
  const backBtn = document.getElementById("sheetBackBtn");
  const bmBtn = document.getElementById("sheetBookmarkBtn");
  if (backdrop) backdrop.addEventListener("click", closeSheet);
  if (backBtn) backBtn.addEventListener("click", goBackSheet);
  if (bmBtn) {
    bmBtn.addEventListener("click", () => {
      const top = state.detailStack[state.detailStack.length - 1];
      if (top && top.type !== "info") toggleBookmark(top.type, top.id);
    });
  }

  // Keyboard Escape to close sheet
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && state.detailStack.length > 0) {
      closeSheet();
    }
  });

  initGestures({
    closeSheet,
    goBackSheet,
    setActiveTab,
    getState: () => state
  });

  const mainScroll = document.getElementById("mainScroll");
  if (mainScroll) {
    // Main container click delegation
    mainScroll.addEventListener("click", e => {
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
      const sRisk = e.target.closest("[data-screening-risk]");
      if (sRisk) {
        state.screeningRisk = sRisk.dataset.screeningRisk;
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

    // Phân tách rõ input (gõ phím) và change (select/file) tránh chạy trùng lặp 2 lần
    const handleCalcUpdate = e => {
      const target = e.target;
      if (!target) return;

      const isSelectOrFile = target.tagName === "SELECT" || target.type === "file";
      if (e.type === "input" && isSelectOrFile) return;
      if (e.type === "change" && !isSelectOrFile) return;

      if (target.id === "importJsonFileInput" && target.files && target.files[0]) {
        const file = target.files[0];
        if (file.size > MAX_IMPORT_FILE_BYTES) {
          showToast("Tệp quá lớn (vượt quá 1 MB)");
          target.value = "";
          return;
        }
        const reader = new FileReader();
        reader.onload = ev => importBookmarksFromText(ev.target.result);
        reader.onerror = () => showToast("Không thể đọc tệp sao lưu");
        reader.readAsText(file);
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
        return;
      }
      if (target.dataset && target.dataset.feverField) {
        state.fever[target.dataset.feverField] = target.value;
        const feverReadout = document.getElementById("feverReadoutArea");
        if (feverReadout) feverReadout.innerHTML = renderFeverReadoutInner(computeFeverDose());
        return;
      }
      if (target.dataset && target.dataset.packyearsField) {
        const field = target.dataset.packyearsField;
        state.packyears[field] = target.value;
        if (field === "quitStatus") {
          const quitInp = document.getElementById("pyQuit");
          if (quitInp) quitInp.disabled = target.value === "current";
        }
        const pyReadout = document.getElementById("packyearsReadoutArea");
        if (pyReadout) pyReadout.innerHTML = renderPackYearsReadoutInner(computePackYears());
        return;
      }
      if (target.dataset && target.dataset.hbpmField) {
        state.hbpm[target.dataset.hbpmField] = target.value;
        const hbpmReadout = document.getElementById("hbpmReadoutArea");
        if (hbpmReadout) hbpmReadout.innerHTML = renderHbpmReadoutInner(computeHbpm());
        return;
      }
      if (target.dataset && target.dataset.egfrField) {
        const field = target.dataset.egfrField;
        if (field === "unit" && state.egfr.unit !== target.value) {
          const prevVal = parseFloat(state.egfr.creatinine);
          state.egfr.unit = target.value;
          const crInp = document.getElementById("egfrCr");
          if (Number.isFinite(prevVal) && prevVal > 0) {
            const converted = target.value === "mg"
              ? Number((prevVal / 88.4).toFixed(2))
              : Math.round(prevVal * 88.4);
            state.egfr.creatinine = converted;
            if (crInp) crInp.value = String(converted);
          }
          if (crInp) {
            crInp.step = target.value === "mg" ? "0.05" : "1";
            crInp.min = target.value === "mg" ? "0.2" : "18";
            crInp.max = target.value === "mg" ? "30" : "2650";
          }
        } else {
          state.egfr[field] = target.value;
        }
        const egfrReadout = document.getElementById("egfrReadoutArea");
        if (egfrReadout) egfrReadout.innerHTML = renderEgfrReadoutInner(computeEgfr());
      }
    };
    mainScroll.addEventListener("input", handleCalcUpdate);
    mainScroll.addEventListener("change", handleCalcUpdate);
  }

  // Sheet body click delegation (cross-links, copy manifest & force cache reset)
  const sheetBody = document.getElementById("sheetBody");
  if (sheetBody) {
    sheetBody.addEventListener("click", e => {
      const openEl = e.target.closest("[data-open-type]");
      if (openEl) {
        openDetail(openEl.dataset.openType, openEl.dataset.openId);
        return;
      }
      if (e.target.closest("#copyManifestBtn")) {
        copyTextToClipboard(PWA_MANIFEST_JSON);
        return;
      }
      if (e.target.closest("#forceResetAppBtn")) {
        forceResetAppCache();
      }
    });
  }
}

// Boot
syncCrossLinks();
buildSearchIndex();
setStoreChangeHook(() => {
  updateSheetBookmarkButton();
  if (state.activeTab === "saved" || state.activeTab === "overview") {
    renderMain();
  }
});
updateSavedBadge();
initEvents();
renderMain();
initServiceWorker();
