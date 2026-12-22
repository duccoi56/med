const MAX_IMPORT_FILE_BYTES = 5 * 1024 * 1024; // đủ cho nhật ký 3 × MAX_VITALS_PER_TYPE bản ghi
const APP_CLIENT_VERSION = "5.0.0";
const TOOL_DRAFT_SESSION_KEY = "ykhoa_tool_drafts_before_update";
const TOOL_DRAFT_STATE_KEYS = ["calc", "findrisc", "fever", "packyears", "hbpm", "egfr", "labInterpreter", "multiChecker"];

// =========================================================================
// CẬP NHẬT PHIÊN BẢN: không bao giờ tự tải lại trang — chỉ hiện nút "Cập nhật"
// =========================================================================
let _swRegistration = null;
let _waitingWorker = null;
let _updateRequested = false;

// Giữ số đang nhập trong các công cụ tính qua lần tải lại do cập nhật (chỉ trong phiên của tab này)
function reloadKeepingDrafts() {
  try {
    const drafts = { activeTab: state.activeTab, tipSubView: state.tipSubView, toolMode: state.toolMode, tools: {} };
    TOOL_DRAFT_STATE_KEYS.forEach(k => { if (state[k]) drafts.tools[k] = state[k]; });
    sessionStorage.setItem(TOOL_DRAFT_SESSION_KEY, JSON.stringify(drafts));
  } catch (e) {}
  window.location.reload();
}

function restoreToolDrafts() {
  let drafts = null;
  try {
    drafts = JSON.parse(sessionStorage.getItem(TOOL_DRAFT_SESSION_KEY) || "null");
    sessionStorage.removeItem(TOOL_DRAFT_SESSION_KEY);
  } catch (e) {}
  if (!drafts || typeof drafts !== "object" || !drafts.tools) return;
  TOOL_DRAFT_STATE_KEYS.forEach(k => {
    const saved = drafts.tools[k];
    if (saved && typeof saved === "object") state[k] = Object.assign({}, state[k], saved);
  });
  if (drafts.tipSubView) state.tipSubView = drafts.tipSubView;
  if (drafts.toolMode) state.toolMode = drafts.toolMode;
  if (TAB_KEYS.includes(drafts.activeTab)) setActiveTab(drafts.activeTab);
}

// Thêm hoặc bỏ một mục trong công cụ kiểm tra tương tác, giữ vị trí con trỏ sau khi vẽ lại
function changeCheckerSelection(id, kind, opts) {
  const sel = getCheckerSelection();
  const list = kind === "nutrient" ? sel.nutrients : sel.items;
  const max = kind === "nutrient" ? MAX_CHECKER_NUTRIENTS : MAX_CHECKER_ITEMS;
  const idx = list.indexOf(id);
  if (idx >= 0) {
    if (!opts.canRemove) return;
    list.splice(idx, 1);
  } else if (list.length >= max) {
    showToast(`Chọn tối đa ${max} mục cùng lúc`);
    return;
  } else {
    list.push(id);
  }
  state.multiChecker = { drugIds: sel.items, nutrientIds: sel.nutrients };
  renderMain();
  const next = document.querySelector(opts.focusSelector);
  if (next) next.focus({ preventScroll: true });
}

function showUpdateBanner(onAccept) {
  const shell = document.getElementById("appShell");
  if (!shell) return;
  let banner = document.getElementById("updateBanner");
  if (!banner) {
    banner = document.createElement("div");
    banner.id = "updateBanner";
    banner.className = "update-banner";
    banner.setAttribute("role", "status");
    shell.appendChild(banner);
  }
  banner.innerHTML = `
    <span class="update-banner-text"><strong>Có bản mới.</strong> Bấm Cập nhật khi bạn đã xong việc đang làm.</span>
    <button type="button" class="update-banner-btn primary" id="updateNowBtn">Cập nhật</button>
    <button type="button" class="update-banner-btn" id="updateLaterBtn">Để sau</button>
  `;
  banner.hidden = false;
  document.getElementById("updateNowBtn").addEventListener("click", () => {
    banner.hidden = true;
    onAccept();
  });
  document.getElementById("updateLaterBtn").addEventListener("click", () => { banner.hidden = true; });
}

// Gửi lệnh tới Service Worker và chờ trả lời; hết thời gian chờ thì trả về null
function askWorker(worker, message, timeoutMs) {
  return new Promise(resolve => {
    if (!worker || typeof MessageChannel === "undefined") { resolve(null); return; }
    const channel = new MessageChannel();
    const timer = setTimeout(() => resolve(null), timeoutMs);
    channel.port1.onmessage = ev => { clearTimeout(timer); resolve(ev.data || null); };
    worker.postMessage(message, [channel.port2]);
  });
}

function activateWaitingWorker() {
  if (!_waitingWorker) return;
  _updateRequested = true;
  _waitingWorker.postMessage({ type: "SKIP_WAITING" });
}

// Bản mới đã tải xong và đang chờ. Nếu trùng phiên bản đang chạy thì kích hoạt êm, không làm phiền người dùng.
function handleWaitingWorker(worker) {
  if (!worker || !navigator.serviceWorker.controller) return;
  _waitingWorker = worker;
  askWorker(worker, { type: "GET_VERSION" }, 3000).then(reply => {
    if (reply && reply.version === APP_CLIENT_VERSION) {
      worker.postMessage({ type: "SKIP_WAITING" });
      _waitingWorker = null;
      return;
    }
    showUpdateBanner(activateWaitingWorker);
  });
}

function fetchRemoteVersion() {
  return fetch(`./version.json?t=${Date.now()}`, { cache: "no-store" })
    .then(resp => (resp && resp.ok ? resp.json() : null))
    .then(data => (data && data.version ? String(data.version).trim() : ""))
    .catch(() => "");
}

function checkForUpdate() {
  if (_swRegistration) _swRegistration.update().catch(() => {});
}

function initServiceWorker() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  const isSecureContextOk =
    typeof location !== "undefined" &&
    (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1");
  if (!isSecureContextOk) return;

  let hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (_updateRequested) {
      _updateRequested = false;
      reloadKeepingDrafts();
      return;
    }
    if (!hadController) {
      hadController = true;
      return;
    }
    // Một tab khác vừa cập nhật: tab này vẫn chạy tiếp, chỉ mời tải lại
    askWorker(navigator.serviceWorker.controller, { type: "GET_VERSION" }, 3000).then(reply => {
      if (reply && reply.version !== APP_CLIENT_VERSION) showUpdateBanner(reloadKeepingDrafts);
    });
  });

  // URL cố định (không gắn ?v=): đổi URL sẽ khiến trình duyệt coi là một Service Worker khác và báo cập nhật thừa
  navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
    .then(reg => {
      _swRegistration = reg;
      if (reg.waiting) handleWaitingWorker(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const installing = reg.installing;
        if (!installing) return;
        installing.addEventListener("statechange", () => {
          if (installing.state === "installed") handleWaitingWorker(installing);
        });
      });
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") checkForUpdate();
      });
      window.addEventListener("online", checkForUpdate);
    })
    .catch(() => {});
}

// Nút "Kiểm tra cập nhật": chỉ thay bản đang dùng sau khi đã tải đủ bản mới; mất mạng thì giữ nguyên
let _refreshRunning = false;
function refreshAppFiles() {
  if (_refreshRunning) return;
  _refreshRunning = true;
  const done = msg => { _refreshRunning = false; if (msg) showToast(msg); };
  const KEEP_MSG = "Chưa tải được bản mới — vẫn giữ nguyên bản đang dùng";

  if (_waitingWorker) {
    done();
    activateWaitingWorker();
    return;
  }
  showToast("Đang kiểm tra bản mới...");
  fetchRemoteVersion().then(remoteVer => {
    if (!remoteVer) { done("Không có mạng — vẫn giữ nguyên bản đang dùng"); return; }
    const worker = navigator.serviceWorker && navigator.serviceWorker.controller;
    if (!worker) { done(); reloadKeepingDrafts(); return; }
    return askWorker(worker, { type: "REFRESH_CACHE" }, 90000).then(reply => {
      if (reply && reply.ok) { done(); reloadKeepingDrafts(); }
      else done(KEEP_MSG);
    });
  }).catch(() => done(KEEP_MSG));
}

// =========================================================================
// THANH NỔI: ô tìm kiếm và thanh điều hướng nhường chỗ khi cuộn xuống, hiện lại khi cuộn lên
// =========================================================================
const BARS_HIDE_AFTER_PX = 120;
const SCROLL_TOP_BTN_AFTER_PX = 900;

function setSearchCollapsed(collapsed) {
  const wrap = document.getElementById("searchWrap");
  if (wrap) wrap.classList.toggle("collapsed", collapsed);
}

function setTabBarHidden(hidden) {
  const bar = document.getElementById("tabBar");
  if (bar) bar.classList.toggle("is-hidden", hidden);
}

function showAppBars() {
  setSearchCollapsed(false);
  setTabBarHidden(false);
}

function initFloatingBars(scroller) {
  const shell = document.getElementById("appShell");
  const input = document.getElementById("globalSearch");
  const topBtn = document.getElementById("scrollTopBtn");
  let lastY = 0;
  let raf = 0;

  function onScrollFrame() {
    raf = 0;
    const y = scroller.scrollTop;
    const delta = y - lastY;
    const isJump = Math.abs(delta) > 240; // đổi tab hoặc nhảy tới mục: không phải ngón tay đang cuộn
    if (!state.searchQuery) state.tabScrollPos[state.activeTab] = y;
    shell.classList.toggle("is-scrolled", y > 6);
    if (topBtn) topBtn.classList.toggle("visible", y > SCROLL_TOP_BTN_AFTER_PX);
    if (Math.abs(delta) < 8 && y > 24) return; // gom các bước cuộn nhỏ, tránh nhấp nháy
    lastY = y;

    const isSearching = state.searchQuery.trim().length > 0 || document.activeElement === input;
    const nearEnd = y >= scroller.scrollHeight - scroller.clientHeight - 48;
    if (y < 24) showAppBars();
    else if (!isJump && delta < 0) showAppBars();
    else if (!isJump && y > BARS_HIDE_AFTER_PX) {
      setSearchCollapsed(!isSearching);
      setTabBarHidden(!nearEnd && !state.prefs.seniorMode && !isDesktopMasterDetail());
    }
    if (nearEnd) setTabBarHidden(false);
    if (y > 10) renderRecentSearchBar(false);
  }

  scroller.addEventListener("scroll", () => {
    if (!raf) raf = requestAnimationFrame(onScrollFrame);
  }, { passive: true });

  // Bàn phím hoặc trình đọc màn hình đi tới thanh đang ẩn thì phải thấy nó
  const bar = document.getElementById("tabBar");
  if (bar) bar.addEventListener("focusin", () => setTabBarHidden(false));

  if (topBtn) {
    topBtn.addEventListener("click", () => {
      scroller.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      scroller.focus({ preventScroll: true }); // nút sắp ẩn, không giữ con trỏ ở đó
    });
  }
}

function prefersReducedMotion() {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function openToolMode(mode) {
  state.tipSubView = "tools";
  state.toolMode = mode;
  openTipsTabAtTop();
}

// Mở tab Mẹo & Tính từ đầu trang, kể cả khi đang đứng sẵn ở tab đó
function openTipsTabAtTop() {
  markTabDirty("tips");
  setActiveTab("tips");
  const scroller = document.getElementById("mainScroll");
  if (scroller) scroller.scrollTop = 0;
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
      setActiveTab(btn.dataset.tab, { fromTabBar: true });
    });
  });

  // History button (cạnh nút i trên header)
  const emergencyBtn = document.getElementById("emergencyBtn");
  if (emergencyBtn) {
    emergencyBtn.addEventListener("click", () => {
      openDetail("emergency", "115");
    });
  }

  const historyBtn = document.getElementById("historyBtn");
  if (historyBtn) {
    historyBtn.addEventListener("click", () => {
      openDetail("history", "history");
    });
  }

  // Info button
  const infoBtn = document.getElementById("infoBtn");
  if (infoBtn) {
    infoBtn.addEventListener("click", () => {
      openDetail("info", "info");
    });
  }

  // Global search — Debounce 200ms + lazy index + 5 từ khóa gần đây
  const searchInput = document.getElementById("globalSearch");
  const clearBtn = document.getElementById("searchClearBtn");
  const recentBar = document.getElementById("recentSearchBar");
  let searchDebounceTimer = null;
  if (searchInput && clearBtn) {
    searchInput.addEventListener("focus", () => {
      if (typeof _searchIndex !== "undefined" && !_searchIndex && typeof buildSearchIndex === "function") {
        buildSearchIndex();
      }
      renderRecentSearchBar(true);
    });
    searchInput.addEventListener("keydown", e => {
      if (e.key === "Enter" && searchInput.value.trim().length >= 2) {
        clearTimeout(searchDebounceTimer);
        recordRecentSearch(searchInput.value.trim());
        renderRecentSearchBar(false);
        renderMain();
      }
    });
    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      clearBtn.classList.toggle("visible", state.searchQuery.length > 0);
      renderRecentSearchBar(state.searchQuery.trim().length === 0);
      clearTimeout(searchDebounceTimer);
      if (state.searchQuery.trim().length === 0) {
        renderMain({ fromTabSwitch: true });
        return;
      }
      searchDebounceTimer = setTimeout(() => {
        renderMain();
      }, 200);
    });
    clearBtn.addEventListener("click", () => {
      clearTimeout(searchDebounceTimer);
      state.searchQuery = "";
      searchInput.value = "";
      clearBtn.classList.remove("visible");
      searchInput.focus();
      renderRecentSearchBar(true);
      renderMain({ fromTabSwitch: true });
    });
  }
  if (recentBar) {
    recentBar.addEventListener("click", e => {
      const chip = e.target.closest("[data-recent-query]");
      if (chip && searchInput && clearBtn) {
        const q = chip.dataset.recentQuery;
        state.searchQuery = q;
        searchInput.value = q;
        clearBtn.classList.add("visible");
        renderRecentSearchBar(false);
        renderMain();
        return;
      }
      if (e.target.closest("#clearRecentSearchBtn")) {
        clearRecentSearches();
        renderRecentSearchBar(false);
      }
    });
    document.addEventListener("click", e => {
      if (!e.target || !e.target.closest) return;
      if (!e.target.closest("#searchWrap") && !e.target.closest("#recentSearchBar")) {
        renderRecentSearchBar(false);
      }
    });
  }

  // Sheet controls
  const backdrop = document.getElementById("sheetBackdrop");
  const backBtn = document.getElementById("sheetBackBtn");
  const bmBtn = document.getElementById("sheetBookmarkBtn");
  const shareBtn = document.getElementById("sheetShareBtn");
  const closeAllBtn = document.getElementById("sheetCloseAllBtn");
  const aaBtn = document.getElementById("sheetAaBtn");
  const aaPopover = document.getElementById("sheetAaPopover");
  const aaSeniorToggle = document.getElementById("aaSeniorToggle");
  const aaGlossaryToggle = document.getElementById("aaGlossaryToggle");

  function syncSheetAaPopoverState() {
    if (!aaPopover) return;
    const curFont = (state.prefs && state.prefs.fontScale) || "md";
    const curTheme = (state.prefs && state.prefs.theme) || "system";
    aaPopover.querySelectorAll("[data-aa-font]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.aaFont === curFont);
    });
    aaPopover.querySelectorAll("[data-aa-theme]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.aaTheme === curTheme);
    });
    if (aaSeniorToggle) aaSeniorToggle.checked = Boolean(state.prefs && state.prefs.seniorMode);
    if (aaGlossaryToggle) aaGlossaryToggle.checked = !state.prefs || state.prefs.glossaryUnderline !== false;
  }

  function closeSheetAaPopover() {
    if (!aaPopover || aaPopover.hidden) return;
    aaPopover.hidden = true;
    if (aaBtn) aaBtn.setAttribute("aria-expanded", "false");
  }
  window.closeSheetAaPopover = closeSheetAaPopover;
  window.syncSheetAaPopoverState = syncSheetAaPopoverState;

  if (aaBtn && aaPopover) {
    aaBtn.addEventListener("click", e => {
      e.stopPropagation();
      const willOpen = aaPopover.hidden;
      if (willOpen) {
        syncSheetAaPopoverState();
        aaPopover.hidden = false;
        aaBtn.setAttribute("aria-expanded", "true");
      } else {
        closeSheetAaPopover();
      }
    });
    aaPopover.addEventListener("click", e => {
      const fBtn = e.target.closest("[data-aa-font]");
      if (fBtn) {
        setFontScalePreference(fBtn.dataset.aaFont);
        syncSheetAaPopoverState();
        if (typeof invalidateSheetScrollCache === "function") invalidateSheetScrollCache();
        return;
      }
      const tBtn = e.target.closest("[data-aa-theme]");
      if (tBtn) {
        setThemePreference(tBtn.dataset.aaTheme);
        syncSheetAaPopoverState();
        return;
      }
      if (e.target.closest("#sheetPrintBtn")) {
        closeSheetAaPopover();
        if (typeof printCurrentSheet === "function") printCurrentSheet();
        return;
      }
    });
    if (aaSeniorToggle) {
      aaSeniorToggle.addEventListener("change", () => {
        if (typeof setSeniorModePreference === "function") setSeniorModePreference(aaSeniorToggle.checked);
        syncSheetAaPopoverState();
        if (typeof invalidateSheetScrollCache === "function") invalidateSheetScrollCache();
      });
    }
    if (aaGlossaryToggle) {
      aaGlossaryToggle.addEventListener("change", () => {
        if (typeof setGlossaryUnderlinePreference === "function") setGlossaryUnderlinePreference(aaGlossaryToggle.checked);
        syncSheetAaPopoverState();
      });
    }
    document.addEventListener("click", e => {
      if (aaPopover.hidden) return;
      if (e.target && e.target.closest && (e.target.closest("#sheetAaPopover") || e.target.closest("#sheetAaBtn"))) return;
      closeSheetAaPopover();
    });
  }

  if (backdrop) backdrop.addEventListener("click", closeSheet);
  if (backBtn) backBtn.addEventListener("click", goBackSheet);
  if (closeAllBtn) closeAllBtn.addEventListener("click", closeSheet);
  if (shareBtn) shareBtn.addEventListener("click", shareCurrentSheet);
  if (bmBtn) {
    bmBtn.addEventListener("click", () => {
      const top = state.detailStack[state.detailStack.length - 1];
      if (top && ["disease", "nutrient", "tip", "drug", "lab", "food"].includes(top.type)) toggleBookmark(top.type, top.id);
    });
  }

  // Keyboard Escape & Focus Trap inside Sheet Panel
  document.addEventListener("keydown", e => {
    if (typeof isGlossarySheetOpen === "function" && isGlossarySheetOpen()) return;
    if (e.key === "Escape") {
      if (aaPopover && !aaPopover.hidden) {
        e.preventDefault();
        closeSheetAaPopover();
        if (aaBtn) aaBtn.focus();
        return;
      }
      if (state.detailStack.length > 0) {
        closeSheet();
      }
      return;
    }
    if (
      e.key === "Tab" &&
      state.detailStack.length > 0 &&
      !(typeof isDesktopMasterDetail === "function" && isDesktopMasterDetail()) &&
      typeof window.trapFocusInDialog === "function"
    ) {
      const panel = document.getElementById("sheetPanel");
      if (panel) window.trapFocusInDialog(e, panel);
    }
  });

  initGestures({
    closeSheet,
    goBackSheet,
    setActiveTab,
    getState: () => state
  });


  if (typeof window.matchMedia === "function") {
    const mqDesktop = window.matchMedia("(min-width: 900px)");
    const syncDesktopInert = () => {
      if (typeof setBackgroundInertForSheet === "function") {
        setBackgroundInertForSheet(state.detailStack.length > 0);
      }
    };
    if (typeof mqDesktop.addEventListener === "function") mqDesktop.addEventListener("change", syncDesktopInert);
    else if (typeof mqDesktop.addListener === "function") mqDesktop.addListener(syncDesktopInert);
  }

  if (typeof initGlossaryEvents === "function") {
    initGlossaryEvents();
  }

  const mainScroll = document.getElementById("mainScroll");
  if (mainScroll) {
    // Main container click delegation
    mainScroll.addEventListener("keydown", e => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const painZoneEl = e.target.closest("[data-pain-zone]");
      if (painZoneEl) {
        e.preventDefault();
        state.painZone = painZoneEl.dataset.painZone;
        renderMain();
      }
    });
    mainScroll.addEventListener("click", e => {
      if (e.target.closest("[data-open-emergency]")) {
        openDetail("emergency", "115");
        return;
      }
      if (e.target.closest("[data-next-tip]")) {
        showNextDailyTip();
        const nextTipBtn = document.querySelector("[data-next-tip]");
        if (nextTipBtn) nextTipBtn.focus({ preventScroll: true });
        return;
      }
      const toolTile = e.target.closest("[data-jump-tool-mode]");
      if (toolTile) {
        openToolMode(toolTile.dataset.jumpToolMode);
        return;
      }

      const labGrpBtn = e.target.closest("[data-filter-lab-group]");
      if (labGrpBtn) {
        state.labGroup = labGrpBtn.dataset.filterLabGroup;
        renderMain();
        return;
      }

      const otcGrpBtn = e.target.closest("[data-filter-otc-group]");
      if (otcGrpBtn) {
        state.otcGroup = otcGrpBtn.dataset.filterOtcGroup;
        renderMain();
        return;
      }

      const scrSubBtn = e.target.closest("[data-screening-subview]");
      if (scrSubBtn) {
        state.screeningSubView = scrSubBtn.dataset.screeningSubview;
        renderMain();
        return;
      }

      const painZoneEl = e.target.closest("[data-pain-zone]");
      if (painZoneEl) {
        state.painZone = painZoneEl.dataset.painZone;
        renderMain();
        return;
      }

      const addPainBtn = e.target.closest("#addPainToPrevisitBtn");
      if (addPainBtn) {
        const lbl = addPainBtn.dataset.painLabel || "";
        if (lbl && state.previsit) {
          const entry = `Đau vùng: ${lbl}`;
          const existingLines = String(state.previsit.customSymptoms || "")
            .split(/\n+/)
            .map(s => s.trim())
            .filter(Boolean);
          if (!existingLines.includes(entry)) {
            existingLines.push(entry);
            state.previsit.customSymptoms = existingLines.join("\n");
          }
          if (typeof savePrevisitDraft === "function") savePrevisitDraft();
          showToast(`Đã ghi "${lbl}" vào Phiếu đi khám`);
          openDetail("previsit", "general");
        }
        return;
      }

      const checkerBtn = e.target.closest("[data-checker-pick], [data-checker-toggle], [data-checker-remove]");
      if (checkerBtn) {
        const d = checkerBtn.dataset;
        changeCheckerSelection(d.checkerPick || d.checkerToggle || d.checkerRemove, d.checkerKind, {
          canRemove: !d.checkerPick,
          focusSelector: d.checkerToggle ? `[data-checker-toggle="${d.checkerToggle}"][data-checker-kind="${d.checkerKind}"]` : "#checkerSearchInput"
        });
        return;
      }

      if (e.target.closest("#checkerJumpBtn")) {
        const readout = document.getElementById("multiCheckerReadout");
        if (readout) readout.scrollIntoView({ block: "start" });
        return;
      }

      if (e.target.closest("#clearMultiCheckerBtn")) {
        const previous = getCheckerSelection();
        state.multiChecker = { drugIds: [], nutrientIds: [] };
        renderMain();
        showUndoToast("Đã xóa danh sách thuốc", () => {
          state.multiChecker = { drugIds: previous.items, nutrientIds: previous.nutrients };
          renderMain();
        });
        return;
      }

      const presetMedBtn = e.target.closest("[data-preset-med]");
      if (presetMedBtn) {
        const inp = document.getElementById("medNameInput");
        if (inp) {
          inp.value = presetMedBtn.dataset.presetMed;
          inp.focus();
        }
        return;
      }

      if (e.target.closest("#addMedCabinetBtn")) {
        const nameEl = document.getElementById("medNameInput");
        const expEl = document.getElementById("medExpiryInput");
        const noteEl = document.getElementById("medNoteInput");
        if (nameEl && typeof addMedCabinetItem === "function") {
          if (addMedCabinetItem(nameEl.value, noteEl ? noteEl.value : "", expEl ? expEl.value : "")) {
            showToast("Đã thêm vào Tủ thuốc gia đình");
            renderMain();
          } else {
            showToast("Hãy nhập tên thuốc hoặc vật tư");
          }
        }
        return;
      }

      const delMedBtn = e.target.closest("[data-delete-med-id]");
      if (delMedBtn && typeof deleteMedCabinetItem === "function") {
        deleteMedCabinetItem(delMedBtn.dataset.deleteMedId);
        renderMain();
        return;
      }

      if (e.target.closest("#loadHbpmFromVitalsBtn")) {
        if (typeof buildHbpmTextFromVitalsLog === "function") {
          const loaded = buildHbpmTextFromVitalsLog();
          if (!loaded.ok) {
            showToast("Chưa có dữ liệu huyết áp trong Nhật ký chỉ số");
            return;
          }
          state.hbpm.readingsText = loaded.text;
          const ta = document.getElementById("hbpmText");
          if (ta) ta.value = loaded.text;
          const hbpmReadout = document.getElementById("hbpmReadoutArea");
          if (hbpmReadout) { hbpmReadout.innerHTML = renderHbpmReadoutInner(computeHbpm()); if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(hbpmReadout); }
          showToast(`Đã nạp ${loaded.readings} lần đo (${loaded.days} ngày) từ Nhật ký`);
        }
        return;
      }
      const openEl = e.target.closest("[data-open-type]");
      if (openEl) {
        if (state.searchQuery && state.searchQuery.trim().length >= 2) {
          recordRecentSearch(state.searchQuery.trim());
          renderRecentSearchBar(false);
        }
        openDetail(openEl.dataset.openType, openEl.dataset.openId, { replaceRoot: true });
        return;
      }
      const jumpTab = e.target.closest("[data-jump-tab]");
      if (jumpTab) {
        setActiveTab(jumpTab.dataset.jumpTab);
        return;
      }
      if (e.target.closest("[data-jump-tools]")) {
        state.tipSubView = "tools";
        if (typeof markTabDirty === "function") markTabDirty("tips");
        setActiveTab("tips");
        return;
      }
      if (e.target.closest("[data-jump-vitals]")) {
        openToolMode("vitals");
        return;
      }
      const pvBtn = e.target.closest("[data-open-previsit]");
      if (pvBtn && typeof openPrevisitFor === "function") {
        openPrevisitFor(pvBtn.dataset.openPrevisit === "general" ? "" : pvBtn.dataset.openPrevisit);
        return;
      }
      const profCondBtn = e.target.closest("[data-profile-cond]");
      if (profCondBtn) {
        const cid = profCondBtn.dataset.profileCond;
        if (!state.profile) state.profile = typeof loadUserProfile === "function" ? loadUserProfile() : { saved: false, conditions: [] };
        const cur = Array.isArray(state.profile.conditions) ? state.profile.conditions.slice() : [];
        const idx = cur.indexOf(cid);
        if (idx >= 0) cur.splice(idx, 1);
        else cur.push(cid);
        state.profile.conditions = cur;
        profCondBtn.classList.toggle("active", idx < 0);
        profCondBtn.setAttribute("aria-pressed", idx < 0 ? "true" : "false");
        return;
      }
      if (e.target.closest("#saveProfileBtn")) {
        const sexEl = document.getElementById("profSex");
        const ageEl = document.getElementById("profAge");
        const hEl = document.getElementById("profHeight");
        const wEl = document.getElementById("profWeight");
        if (typeof saveUserProfile === "function") {
          saveUserProfile({
            sex: sexEl ? sexEl.value : "",
            age: ageEl ? ageEl.value : "",
            heightCm: hEl ? hEl.value : "",
            weightKg: wEl ? wEl.value : "",
            conditions: (state.profile && state.profile.conditions) || []
          });
          if (!state.profile.saved) return; // còn thiếu thông tin: giữ nguyên các ô đang nhập
          if (typeof markTabDirty === "function") {
            markTabDirty("overview");
            markTabDirty("saved");
            markTabDirty("tips");
          }
          renderMain();
        }
        return;
      }
      const searchMore = e.target.closest("[data-search-expand]");
      if (searchMore) {
        const scroller = document.getElementById("mainScroll");
        const keepScroll = scroller.scrollTop;
        state.searchExpanded[searchMore.dataset.searchExpand] = true;
        renderMain({ force: true });
        scroller.scrollTop = keepScroll;
        return;
      }
      const sTag = e.target.closest("[data-saved-tag-filter]");
      if (sTag) {
        state.savedTagFilter = sTag.dataset.savedTagFilter;
        renderMain();
        return;
      }
      const vTypeBtn = e.target.closest("[data-vital-type]");
      if (vTypeBtn) {
        state.vitalType = vTypeBtn.dataset.vitalType;
        state.vitalsShown = VITALS_PAGE_SIZE;
        renderMain();
        return;
      }
      if (e.target.closest("#addVitalBtn") && typeof addVitalEntry === "function") {
        const parseNum = typeof parseDecimalNumber === "function"
          ? parseDecimalNumber
          : v => Number(String(v == null ? "" : v).trim().replace(",", "."));
        const vt = state.vitalType || "bp";
        if (vt === "bp") {
          const sys = parseNum((document.getElementById("vitalSys") || {}).value);
          const dia = parseNum((document.getElementById("vitalDia") || {}).value);
          const pulseRaw = (document.getElementById("vitalPulse") || {}).value;
          const pulse = pulseRaw ? parseNum(pulseRaw) : 0;
          if (!Number.isFinite(sys) || !Number.isFinite(dia) || sys < 60 || sys > 260 || dia < 35 || dia > 160 || sys <= dia) {
            showToast("Vui lòng nhập huyết áp hợp lệ (tâm thu > tâm trương, ví dụ 125/80)");
            return;
          }
          const rec = addVitalEntry({ type: "bp", sys: Math.round(sys), dia: Math.round(dia), pulse: pulse > 0 ? Math.round(pulse) : 0 });
          showToast(getVitalSavedMessage(rec, "Đã ghi chỉ số huyết áp"));
        } else if (vt === "glucose") {
          const val = parseNum((document.getElementById("vitalGlucose") || {}).value);
          const timing = (document.getElementById("vitalTiming") || {}).value || "fasting";
          if (!Number.isFinite(val) || val < 1.5 || val > 35) {
            showToast("Vui lòng nhập đường huyết hợp lệ (1,5–35 mmol/L)");
            return;
          }
          const rec = addVitalEntry({ type: "glucose", val: Number(val.toFixed(1)), timing });
          showToast(getVitalSavedMessage(rec, "Đã ghi chỉ số đường huyết"));
        } else {
          const val = parseNum((document.getElementById("vitalWeight") || {}).value);
          if (!Number.isFinite(val) || val < 15 || val > 250) {
            showToast("Vui lòng nhập cân nặng hợp lệ (15–250 kg)");
            return;
          }
          const rec = addVitalEntry({ type: "weight", val: Number(val.toFixed(1)) });
          showToast(getVitalSavedMessage(rec, "Đã ghi cân nặng hôm nay"));
        }
        if (typeof markTabDirty === "function") markTabDirty("saved");
        renderMain();
        return;
      }
      if (e.target.closest("#showMoreVitalsBtn")) {
        state.vitalsShown += VITALS_PAGE_SIZE;
        renderMain();
        return;
      }
      if (e.target.closest("#copyVitalsBtn") && typeof buildVitalsSummaryText === "function") {
        copyTextToClipboard(buildVitalsSummaryText(state.vitalType || "bp"));
        return;
      }
      const delVital = e.target.closest("[data-delete-vital-id]");
      if (delVital && typeof deleteVitalEntry === "function") {
        deleteVitalEntry(delVital.dataset.deleteVitalId);
        if (typeof markTabDirty === "function") markTabDirty("saved");
        renderMain();
        return;
      }
      if (e.target.closest("[data-jump-drugs]")) {
        state.nutrientSubView = "drugs";
        if (typeof markTabDirty === "function") markTabDirty("nutrients");
        setActiveTab("nutrients");
        return;
      }
      const screeningBtn = e.target.closest("[data-jump-screening]");
      if (screeningBtn) {
        state.tipSubView = "screening";
        state.screeningSubView = "map";
        if (screeningBtn.dataset.screeningAgeTarget) state.screeningAge = screeningBtn.dataset.screeningAgeTarget;
        openTipsTabAtTop();
        return;
      }
      if (e.target.closest("[data-jump-firstaid]")) {
        state.tipSubView = "protocols";
        state.tipPillar = "Sơ cứu & Nhận diện cấp cứu";
        openTipsTabAtTop();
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
      const suggestChip = e.target.closest("[data-suggest-query]");
      if (suggestChip && searchInput && clearBtn) {
        const q = suggestChip.dataset.suggestQuery || "";
        state.searchQuery = q;
        searchInput.value = q;
        clearBtn.classList.toggle("visible", q.length > 0);
        renderRecentSearchBar(false);
        renderMain();
        return;
      }
      if (e.target.closest("[data-open-bodymap]")) {
        if (state.searchQuery) {
          state.searchQuery = "";
          if (searchInput) searchInput.value = "";
          if (clearBtn) clearBtn.classList.remove("visible");
        }
        state.tipSubView = "tools";
        state.toolMode = "bodymap";
        if (typeof markTabDirty === "function") markTabDirty("tips");
        setActiveTab("tips");
        return;
      }
      const labShortcut = e.target.closest("[data-open-lab-interpreter]");
      if (labShortcut) {
        if (state.searchQuery) {
          state.searchQuery = "";
          if (searchInput) searchInput.value = "";
          if (clearBtn) clearBtn.classList.remove("visible");
        }
        state.tipSubView = "tools";
        state.toolMode = "lab";
        if (typeof markTabDirty === "function") markTabDirty("tips");
        setActiveTab("tips");
        setTimeout(() => {
          const card = document.getElementById("labInterpreterCard");
          if (card && typeof card.scrollIntoView === "function") card.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
        return;
      }
      const nSub = e.target.closest("[data-nutrient-subview]");
      if (nSub) {
        state.nutrientSubView = nSub.dataset.nutrientSubview;
        renderMain();
        return;
      }
      const fGrp = e.target.closest("[data-filter-food-group]");
      if (fGrp) {
        state.foodGroup = fGrp.dataset.filterFoodGroup;
        if (typeof updateVnFoodsListOnly === "function") updateVnFoodsListOnly();
        else renderMain();
        return;
      }
      const fCond = e.target.closest("[data-filter-food-cond]");
      if (fCond) {
        state.foodCondition = fCond.dataset.filterFoodCond;
        if (typeof updateVnFoodsListOnly === "function") updateVnFoodsListOnly();
        else renderMain();
        return;
      }
      const dSys = e.target.closest("[data-filter-disease-sys]");
      if (dSys) {
        state.diseaseSystem = dSys.dataset.filterDiseaseSys;
        if (typeof updateDiseasesListOnly === "function") updateDiseasesListOnly();
        else renderMain();
        return;
      }
      const dPrev = e.target.closest("[data-filter-disease-prev]");
      if (dPrev) {
        state.diseasePrevalence = dPrev.dataset.filterDiseasePrev;
        if (typeof updateDiseasesListOnly === "function") updateDiseasesListOnly();
        else renderMain();
        return;
      }
      const nTier = e.target.closest("[data-filter-nutrient-tier]");
      if (nTier) {
        state.nutrientTier = nTier.dataset.filterNutrientTier;
        if (typeof updateNutrientsListOnly === "function") updateNutrientsListOnly();
        else renderMain();
        return;
      }
      const nGoal = e.target.closest("[data-filter-nutrient-goal]");
      if (nGoal) {
        state.nutrientGoal = nGoal.dataset.filterNutrientGoal;
        if (typeof updateNutrientsListOnly === "function") updateNutrientsListOnly();
        else renderMain();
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
        if (typeof updateTipsListOnly === "function") updateTipsListOnly();
        else renderMain();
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
          showToast("Tệp quá lớn (vượt quá 5 MB)");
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
      if (target.id === "checkerSearchInput") {
        const box = document.getElementById("checkerSuggestions");
        if (box) box.innerHTML = renderCheckerSuggestions(target.value);
        return;
      }
      if (target.dataset && target.dataset.calcField) {
        state.calc[target.dataset.calcField] = target.value;
        const readout = document.getElementById("calcReadoutArea");
        if (readout) { readout.innerHTML = renderCalcReadoutInner(computeMetrics()); if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(readout); }
        const finReadout = document.getElementById("findriscReadoutArea");
        if (finReadout) { finReadout.innerHTML = renderFindriscReadoutInner(computeFindrisc()); if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(finReadout); }
        return;
      }
      if (target.dataset && target.dataset.findriscField) {
        state.findrisc[target.dataset.findriscField] = target.value;
        const finReadout = document.getElementById("findriscReadoutArea");
        if (finReadout) { finReadout.innerHTML = renderFindriscReadoutInner(computeFindrisc()); if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(finReadout); }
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
        if (feverReadout) { feverReadout.innerHTML = renderFeverReadoutInner(computeFeverDose()); if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(feverReadout); }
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
        if (pyReadout) { pyReadout.innerHTML = renderPackYearsReadoutInner(computePackYears()); if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(pyReadout); }
        return;
      }
      if (target.dataset && target.dataset.hbpmField) {
        state.hbpm[target.dataset.hbpmField] = target.value;
        const hbpmReadout = document.getElementById("hbpmReadoutArea");
        if (hbpmReadout) { hbpmReadout.innerHTML = renderHbpmReadoutInner(computeHbpm()); if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(hbpmReadout); }
        return;
      }
      if (target.dataset && target.dataset.egfrField) {
        const field = target.dataset.egfrField;
        if (field === "unit" && state.egfr.unit !== target.value) {
          const prevVal = typeof parseDecimalNumber === "function" ? parseDecimalNumber(state.egfr.creatinine) : parseFloat(String(state.egfr.creatinine || "").replace(",", "."));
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
        if (egfrReadout) { egfrReadout.innerHTML = renderEgfrReadoutInner(computeEgfr()); if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(egfrReadout); }
      }
    };
    mainScroll.addEventListener("input", handleCalcUpdate);
    // Nhấn Enter trong ô tìm thuốc: chọn kết quả đầu tiên
    mainScroll.addEventListener("keydown", e => {
      if (e.key !== "Enter" || !e.target || e.target.id !== "checkerSearchInput") return;
      e.preventDefault();
      const first = document.querySelector("#checkerSuggestions [data-checker-pick]:not(:disabled)");
      if (first) first.click();
    });
    mainScroll.addEventListener("toggle", e => {
      if (e.target && e.target.id === "checkerBrowse") state.checkerBrowseOpen = e.target.open;
    }, true);
    mainScroll.addEventListener("change", handleCalcUpdate);

    initFloatingBars(mainScroll);
  }

  const desktopEmpty = document.getElementById("desktopEmptyDetail");
  if (desktopEmpty) {
    desktopEmpty.addEventListener("click", e => {
      const btn = e.target.closest("[data-desktop-open-type]");
      if (btn) {
        openDetail(btn.dataset.desktopOpenType, btn.dataset.desktopOpenId, { replaceRoot: true });
      }
    });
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
      const toolJumpEl = e.target.closest("[data-jump-tool-mode]");
      if (toolJumpEl) {
        const mode = toolJumpEl.dataset.jumpToolMode;
        closeSheet();
        if (state.searchQuery) {
          state.searchQuery = "";
          if (searchInput) searchInput.value = "";
          if (clearBtn) clearBtn.classList.remove("visible");
        }
        openToolMode(mode);
        return;
      }
      const tagToggle = e.target.closest("[data-saved-tag-toggle]");
      if (tagToggle && typeof toggleSavedTag === "function") {
        const tag = tagToggle.dataset.savedTagToggle;
        const type = tagToggle.dataset.savedType;
        const id = tagToggle.dataset.savedId;
        toggleSavedTag(type, id, tag);
        const nowActive = typeof getSavedTags === "function" && getSavedTags(type, id).includes(tag);
        tagToggle.classList.toggle("active", nowActive);
        tagToggle.setAttribute("aria-pressed", nowActive ? "true" : "false");
        if (typeof updateSheetBookmarkButton === "function") updateSheetBookmarkButton();
        if (typeof markTabDirty === "function") markTabDirty("saved");
        showToast(nowActive ? `Đã gắn nhãn "${tag}"` : `Đã bỏ nhãn "${tag}"`);
        return;
      }
      if (e.target.closest("#saveSheetNoteBtn") && typeof setSavedNote === "function") {
        const ta = document.getElementById("sheetPersonalNote");
        if (ta) {
          setSavedNote(ta.dataset.noteType, ta.dataset.noteId, ta.value);
          if (typeof updateSheetBookmarkButton === "function") updateSheetBookmarkButton();
          if (typeof markTabDirty === "function") markTabDirty("saved");
          showToast(ta.value.trim() ? "Đã lưu ghi chú cá nhân" : "Đã xóa ghi chú cá nhân");
        }
        return;
      }
      if (e.target.closest("[data-print-sheet]") && typeof printCurrentSheet === "function") {
        printCurrentSheet();
        return;
      }
      if (e.target.closest("#copyManifestBtn")) {
        copyTextToClipboard(PWA_MANIFEST_JSON);
        return;
      }
      if (e.target.closest("#forceResetAppBtn")) {
        refreshAppFiles();
        return;
      }
      const histFilter = e.target.closest("[data-history-filter]");
      if (histFilter) {
        state.historyFilter = histFilter.dataset.historyFilter;
        renderSheet();
        return;
      }
      const rmHist = e.target.closest("[data-remove-history-type]");
      if (rmHist) {
        removeHistoryItem(rmHist.dataset.removeHistoryType, rmHist.dataset.removeHistoryId);
        renderSheet();
        return;
      }
      if (e.target.closest("#clearHistoryBtn")) {
        clearReadingHistory();
        renderSheet();
        return;
      }
      const redJumpBtn = e.target.closest("[data-jump-redflag]");
      if (redJumpBtn) {
        const rfBox = sheetBody.querySelector(".red-flag-box");
        if (rfBox) {
          const bar = document.getElementById("sheetJumpBar");
          const offset = bar ? bar.offsetHeight + 8 : 54;
          const topPos = Math.max(0, rfBox.offsetTop - offset);
          const reduceMotion = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          sheetBody.scrollTo({ top: topPos, behavior: reduceMotion ? "auto" : "smooth" });
        }
        return;
      }
      const jumpBtn = e.target.closest("[data-jump-section]");
      if (jumpBtn) {
        const secId = jumpBtn.dataset.jumpSection;
        const target = sheetBody.querySelector(`[data-section-id="${secId}"]`);
        if (target) {
          const bar = document.getElementById("sheetJumpBar");
          const offset = bar ? bar.offsetHeight + 8 : 54;
          const topPos = Math.max(0, target.offsetTop - offset);
          const reduceMotion = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          if (typeof lockSheetJumpSpy === "function") lockSheetJumpSpy(secId, 420);
          sheetBody.scrollTo({ top: topPos, behavior: reduceMotion ? "auto" : "smooth" });
          sheetBody.querySelectorAll(".sheet-jump-chip").forEach(c => {
            c.classList.toggle("active", c === jumpBtn);
          });
          if (typeof scrollJumpBarToChip === "function") scrollJumpBarToChip(bar, jumpBtn, true);
        }
        return;
      }
      const themeBtn = e.target.closest("[data-set-theme]");
      if (themeBtn) {
        setThemePreference(themeBtn.dataset.setTheme);
        renderSheet();
        return;
      }
      const fontBtn = e.target.closest("[data-set-font]");
      if (fontBtn) {
        setFontScalePreference(fontBtn.dataset.setFont);
        renderSheet();
        return;
      }
      const openPv = e.target.closest("[data-open-previsit]");
      if (openPv && typeof openPrevisitFor === "function") {
        openPrevisitFor(openPv.dataset.openPrevisit === "general" ? "" : openPv.dataset.openPrevisit);
        return;
      }
      if (e.target.closest("#copyPrevisitBtn") && typeof buildPrevisitSummaryText === "function") {
        copyTextToClipboard(buildPrevisitSummaryText());
        return;
      }
      if (e.target.closest("#printPrevisitBtn")) {
        const printArea = document.getElementById("printArea");
        if (printArea && typeof buildPrevisitPrintHtml === "function") {
          printArea.innerHTML = buildPrevisitPrintHtml();
        }
        document.body.classList.add("printing-previsit");
        let cleaned = false;
        let mql = null;
        const cleanupPrint = () => {
          if (cleaned) return;
          cleaned = true;
          document.body.classList.remove("printing-previsit");
          if (printArea) printArea.innerHTML = "";
          if (mql) {
            if (typeof mql.removeEventListener === "function") mql.removeEventListener("change", onMediaChange);
            else if (typeof mql.removeListener === "function") mql.removeListener(onMediaChange);
          }
        };
        const onMediaChange = ev => {
          if (!ev.matches) cleanupPrint();
        };
        window.addEventListener("afterprint", cleanupPrint, { once: true });
        if (typeof window.matchMedia === "function") {
          mql = window.matchMedia("print");
          if (typeof mql.addEventListener === "function") mql.addEventListener("change", onMediaChange);
          else if (typeof mql.addListener === "function") mql.addListener(onMediaChange);
        }
        if (typeof window.print === "function") {
          window.print();
        } else {
          cleanupPrint();
          showToast("Trình duyệt không hỗ trợ in — hãy dùng Sao chép phiếu");
        }
        return;
      }
      if (e.target.closest("#resetPrevisitBtn") && typeof resetPrevisitDraft === "function") {
        resetPrevisitDraft();
        renderSheet();
      }
    });

    // Lưu trạng thái tích chọn & ghi chú của Phiếu mang đi khám bác sĩ
    const handlePrevisitChange = e => {
      const t = e.target;
      if (e.type === "change" && t && t.dataset && t.dataset.toggleSenior) {
        if (typeof setSeniorModePreference === "function") setSeniorModePreference(t.checked);
        if (typeof window.syncSheetAaPopoverState === "function") window.syncSheetAaPopoverState();
        return;
      }
      if (e.type === "change" && t && t.dataset && t.dataset.toggleGlossary) {
        if (typeof setGlossaryUnderlinePreference === "function") setGlossaryUnderlinePreference(t.checked);
        if (typeof window.syncSheetAaPopoverState === "function") window.syncSheetAaPopoverState();
        return;
      }
      if (t && t.dataset && t.dataset.feverField) {
        state.fever[t.dataset.feverField] = t.value;
        const feverReadout = sheetBody.querySelector("#feverReadoutArea");
        if (feverReadout && typeof renderFeverReadoutInner === "function") {
          feverReadout.innerHTML = renderFeverReadoutInner(computeFeverDose());
          if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(feverReadout);
        }
        return;
      }
      if (!t || !state.previsit) return;
      if (t.dataset && t.dataset.pvSymptomIdx !== undefined) {
        const val = t.dataset.pvVal;
        if (t.checked && !state.previsit.checkedSymptoms.includes(val)) state.previsit.checkedSymptoms.push(val);
        if (!t.checked) state.previsit.checkedSymptoms = state.previsit.checkedSymptoms.filter(x => x !== val);
        if (typeof savePrevisitDraft === "function") savePrevisitDraft();
        return;
      }
      if (t.dataset && t.dataset.pvQuestionIdx !== undefined) {
        const val = t.dataset.pvVal;
        if (t.checked && !state.previsit.checkedQuestions.includes(val)) state.previsit.checkedQuestions.push(val);
        if (!t.checked) state.previsit.checkedQuestions = state.previsit.checkedQuestions.filter(x => x !== val);
        if (typeof savePrevisitDraft === "function") savePrevisitDraft();
        return;
      }
      if (t.id === "pvCustomSymptoms") {
        state.previsit.customSymptoms = t.value;
        if (typeof savePrevisitDraft === "function") savePrevisitDraft();
      } else if (t.id === "pvMedsText") {
        state.previsit.medsText = t.value;
        if (typeof savePrevisitDraft === "function") savePrevisitDraft();
      } else if (t.id === "pvCustomQuestion") {
        state.previsit.customQuestion = t.value;
        if (typeof savePrevisitDraft === "function") savePrevisitDraft();
      }
    };
    sheetBody.addEventListener("change", handlePrevisitChange);
    sheetBody.addEventListener("input", handlePrevisitChange);

    // Tự động đánh dấu và trượt ngang thanh mục lục mượt trên iOS (debounce + rAF ease-out, tránh xung đột scrollTo smooth)
    let jumpRaf = 0;
    let jumpBarAnimRaf = 0;
    let jumpBarDebounceTimer = 0;
    let sheetScrollCache = null;
    let userTouchJumpBarUntil = 0;
    let jumpSpyLockedUntil = 0;

    function cancelJumpBarMotion() {
      if (jumpBarDebounceTimer) {
        clearTimeout(jumpBarDebounceTimer);
        jumpBarDebounceTimer = 0;
      }
      if (jumpBarAnimRaf) {
        cancelAnimationFrame(jumpBarAnimRaf);
        jumpBarAnimRaf = 0;
      }
    }

    function scrollJumpBarToChip(bar, chip, forceCenter) {
      if (!bar || !chip) return;
      const maxLeft = Math.max(0, bar.scrollWidth - bar.clientWidth);
      if (maxLeft <= 0) return;

      // Chỉ trượt khi người dùng bấm chọn trực tiếp hoặc chip nằm ngoài vùng đệm biên 24px
      const pad = 24;
      const chipLeft = chip.offsetLeft;
      const chipRight = chipLeft + chip.offsetWidth;
      const viewLeft = bar.scrollLeft;
      const viewRight = viewLeft + bar.clientWidth;
      if (!forceCenter && chipLeft >= viewLeft + pad && chipRight <= viewRight - pad) return;

      const targetLeft = Math.max(0, Math.min(maxLeft, chipLeft - (bar.clientWidth - chip.offsetWidth) / 2));
      const startLeft = bar.scrollLeft;
      const delta = targetLeft - startLeft;
      if (Math.abs(delta) < 2) return;

      if (jumpBarAnimRaf) {
        cancelAnimationFrame(jumpBarAnimRaf);
        jumpBarAnimRaf = 0;
      }

      const reduceMotion = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        bar.scrollLeft = targetLeft;
        return;
      }

      const duration = 180;
      const startTime = performance.now();
      const step = nowTs => {
        const t = Math.min(1, (nowTs - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3); // cubic ease-out
        bar.scrollLeft = startLeft + delta * eased;
        if (t < 1) {
          jumpBarAnimRaf = requestAnimationFrame(step);
        } else {
          jumpBarAnimRaf = 0;
        }
      };
      jumpBarAnimRaf = requestAnimationFrame(step);
    }

    function scheduleJumpBarScroll(bar, chip) {
      if (!bar || !chip) return;
      if (jumpBarDebounceTimer) clearTimeout(jumpBarDebounceTimer);
      jumpBarDebounceTimer = setTimeout(() => {
        jumpBarDebounceTimer = 0;
        if (Date.now() < userTouchJumpBarUntil) return;
        scrollJumpBarToChip(bar, chip, false);
      }, 105);
    }

    function lockSheetJumpSpy(secId, durationMs) {
      jumpSpyLockedUntil = Date.now() + (durationMs || 400);
      if (sheetScrollCache) sheetScrollCache.lastActiveId = secId;
    }

    const markUserTouchingJumpBar = e => {
      if (e.target && e.target.closest && e.target.closest("#sheetJumpBar")) {
        userTouchJumpBarUntil = Date.now() + 700;
        cancelJumpBarMotion();
      }
    };
    sheetBody.addEventListener("touchstart", markUserTouchingJumpBar, { passive: true });
    sheetBody.addEventListener("pointerdown", markUserTouchingJumpBar, { passive: true });

    window.invalidateSheetScrollCache = () => {
      cancelJumpBarMotion();
      sheetScrollCache = null;
      jumpSpyLockedUntil = 0;
      userTouchJumpBarUntil = 0;
    };
    const getSheetScrollCache = () => {
      if (sheetScrollCache) return sheetScrollCache;
      const prog = document.getElementById("sheetReadProgress");
      const bar = document.getElementById("sheetJumpBar");
      const sections = bar
        ? Array.from(sheetBody.querySelectorAll("[data-section-id]")).map(sec => ({
            id: sec.getAttribute("data-section-id"),
            top: sec.offsetTop
          }))
        : [];
      const chips = bar ? Array.from(bar.querySelectorAll(".sheet-jump-chip")) : [];
      const heading = sheetBody.querySelector(".detail-heading");
      const barHeight = bar ? bar.offsetHeight : 0;
      const chipById = new Map();
      for (let i = 0; i < chips.length; i++) {
        chipById.set(chips[i].dataset.jumpSection, chips[i]);
      }
      sheetScrollCache = {
        prog,
        bar,
        barHeight,
        titleBottom: heading ? heading.getBoundingClientRect().bottom - sheetBody.getBoundingClientRect().top + sheetBody.scrollTop - barHeight : 0,
        titlePassed: document.getElementById("sheetPanel").classList.contains("title-passed"),
        sections,
        chips,
        chipById,
        maxScroll: Math.max(0, sheetBody.scrollHeight - sheetBody.clientHeight),
        lastActiveId: ""
      };
      return sheetScrollCache;
    };
    window.addEventListener("resize", () => { sheetScrollCache = null; }, { passive: true });
    sheetBody.addEventListener("toggle", () => { sheetScrollCache = null; }, true);
    sheetBody.addEventListener("scroll", () => {
      if (jumpRaf) return;
      jumpRaf = requestAnimationFrame(() => {
        jumpRaf = 0;
        const cache = getSheetScrollCache();
        const st = sheetBody.scrollTop;
        if (st > cache.titleBottom !== cache.titlePassed) {
          cache.titlePassed = !cache.titlePassed;
          document.getElementById("sheetPanel").classList.toggle("title-passed", cache.titlePassed);
        }
        if (cache.prog) {
          const ratio = cache.maxScroll > 20 ? Math.min(1, Math.max(0, st / cache.maxScroll)) : 0;
          cache.prog.style.transform = `scaleX(${ratio.toFixed(3)})`;
        }
        if (!cache.sections.length) return;
        const now = Date.now();
        if (now < jumpSpyLockedUntil) return;

        let activeId = cache.sections[0].id;
        if (cache.maxScroll > 20 && st >= cache.maxScroll - 12) {
          activeId = cache.sections[cache.sections.length - 1].id;
        } else {
          const threshold = st + cache.barHeight + 24;
          for (let i = 0; i < cache.sections.length; i++) {
            if (cache.sections[i].top <= threshold) activeId = cache.sections[i].id;
          }
        }
        if (activeId !== cache.lastActiveId) {
          cache.lastActiveId = activeId;
          for (let i = 0; i < cache.chips.length; i++) {
            cache.chips[i].classList.toggle("active", cache.chips[i].dataset.jumpSection === activeId);
          }
          if (now >= userTouchJumpBarUntil) {
            scheduleJumpBarScroll(cache.bar, cache.chipById.get(activeId));
          }
        }
      });
    }, { passive: true });
  }
}

// Boot
applyDisplayPrefs();
if (typeof window !== "undefined" && window.matchMedia) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  if (mq && mq.addEventListener) {
    mq.addEventListener("change", () => {
      if (state.prefs && state.prefs.theme === "system") applyDisplayPrefs();
    });
  }
}
if (typeof loadUserProfile === "function") {
  state.profile = loadUserProfile();
  applyProfileToState(state.profile);
}
if (typeof loadVitalsLog === "function") state.vitalsLog = loadVitalsLog();
if (typeof loadPrevisitDraft === "function") state.previsit = loadPrevisitDraft();
if (typeof loadLabHistory === "function") state.labHistory = loadLabHistory();
  if (typeof loadMedCabinet === "function") state.medCabinet = loadMedCabinet();
syncCrossLinks();
setStoreChangeHook(() => {
  updateSheetBookmarkButton();
  if (typeof markTabDirty === "function") markTabDirty("saved");
  if (state.activeTab === "saved" && !state.searchQuery.trim()) {
    renderMain();
  }
});
updateSavedBadge();
updateHistoryIndicator();
initEvents();
renderMain();
restoreToolDrafts();
initNavigation();
if (typeof requestIdleCallback === "function") {
  requestIdleCallback(() => {
    if (typeof _searchIndex !== "undefined" && !_searchIndex && typeof buildSearchIndex === "function") {
      buildSearchIndex();
    }
  }, { timeout: 800 });
} else {
  setTimeout(() => {
    if (typeof _searchIndex !== "undefined" && !_searchIndex && typeof buildSearchIndex === "function") {
      buildSearchIndex();
    }
  }, 350);
}
prerenderIdleTabs();
initServiceWorker();

document.addEventListener("input", e => {
  if (e.target && e.target.id === "vnFoodSearchInput") {
    state.foodQuery = e.target.value || "";
    if (typeof updateVnFoodsListOnly === "function") updateVnFoodsListOnly();
  }
});
