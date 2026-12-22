// Bộ điều khiển cử chỉ chạm chuẩn iOS:
// 1) Lướt ngang 2 bên trên màn hình chính để chuyển tab (Tổng quan <-> Bệnh lý <-> Dinh dưỡng <-> Mẹo & Tính <-> Đã lưu)
// 2) Kéo từ trái sang phải bên trong trang chi tiết để quay lại / đóng
// 3) Kéo xuống ở đầu trang Tổng quan để đổi mẹo hôm nay
// 4) Kéo từ khoảng trắng bên trên (grabber + thanh tiêu đề sheet) hoặc đầu trang chi tiết xuống để đóng

const IOS_SPRING = "cubic-bezier(0.22, 1, 0.36, 1)";

function initGestures({ closeSheet, goBackSheet, setActiveTab, getState }) {
  const mainScroll = document.getElementById("mainScroll");
  const panel = document.getElementById("sheetPanel");
  const backdrop = document.getElementById("sheetBackdrop");
  const sheetBody = document.getElementById("sheetBody");

  // =========================================================================
  // 1. LƯỚT NGANG ĐỔI TAB MƯỢT NHƯ iOS TRÊN #mainScroll
  // =========================================================================
  if (mainScroll && typeof setActiveTab === "function") {
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let lockedAxis = null; // null | "x" | "y" | "pull"
    let activeSwipe = false;
    let currentDx = 0;
    let tabMoveRaf = 0;
    let pendingClamped = 0;

    const PULL_TRIGGER_PX = 110;
    const pullHint = document.getElementById("pullHint");

    function movePullHint(dy) {
      if (!pullHint) return;
      const progress = Math.min(1, dy / PULL_TRIGGER_PX);
      pullHint.classList.add("is-pulling");
      pullHint.style.opacity = String(progress);
      pullHint.style.transform = `translate3d(-50%, ${-30 + 46 * progress}px, 0)`;
      pullHint.lastElementChild.textContent = progress === 1 ? "Thả tay để đổi mẹo" : "Kéo xuống để đổi mẹo";
    }

    function resetPullHint() {
      if (!pullHint) return;
      pullHint.classList.remove("is-pulling");
      pullHint.style.opacity = "";
      pullHint.style.transform = "";
    }

    function isInteractiveOrHorizScroll(el) {
      if (!el || !el.closest) return false;
      if (el.closest(".chip-scroller, .card-scroller, .lab-compare-table, .table-wrap, input, textarea, select, [contenteditable]")) return true;
      let cur = el;
      while (cur && cur !== mainScroll && cur !== document.body) {
        if (cur.scrollWidth > cur.clientWidth + 2) {
          const style = typeof getComputedStyle === "function" ? getComputedStyle(cur) : null;
          if (!style || style.overflowX === "auto" || style.overflowX === "scroll") return true;
        }
        cur = cur.parentElement;
      }
      return false;
    }

    function cancelTabMoveRaf() {
      if (tabMoveRaf) {
        cancelAnimationFrame(tabMoveRaf);
        tabMoveRaf = 0;
      }
    }

    function resetTabVisual(animate) {
      cancelTabMoveRaf();
      if (animate) {
        mainScroll.style.transition = `transform 260ms ${IOS_SPRING}, opacity 220ms ease`;
        mainScroll.style.transform = "translate3d(0, 0, 0)";
        mainScroll.style.opacity = "1";
        cancelTabTimers();
        tabResetTimer = setTimeout(() => {
          mainScroll.style.transition = "";
          mainScroll.style.transform = "";
          mainScroll.style.opacity = "";
          mainScroll.classList.remove("is-swiping");
        }, 270);
      } else {
        cancelTabTimers();
        mainScroll.style.transition = "";
        mainScroll.style.transform = "";
        mainScroll.style.opacity = "";
        mainScroll.classList.remove("is-swiping");
      }
    }

    let tabSwipeTimer1 = null;
    let tabSwipeTimer2 = null;
    let tabResetTimer = null;
    let tabSwipeSeq = 0;

    function cancelTabTimers() {
      tabSwipeSeq++;
      if (tabSwipeTimer1) { clearTimeout(tabSwipeTimer1); tabSwipeTimer1 = null; }
      if (tabSwipeTimer2) { clearTimeout(tabSwipeTimer2); tabSwipeTimer2 = null; }
      if (tabResetTimer) { clearTimeout(tabResetTimer); tabResetTimer = null; }
    }

    function animateTabSwitch(nextTab, direction) {
      cancelTabMoveRaf();
      cancelTabTimers();
      const seq = tabSwipeSeq;
      mainScroll.classList.add("is-swiping");
      // direction: -1 (lướt sang trái -> vào tab bên phải), +1 (lướt sang phải -> vào tab bên trái)
      const outX = direction < 0 ? -42 : 42;
      const inX = direction < 0 ? 42 : -42;

      mainScroll.style.transition = "transform 100ms ease-out, opacity 100ms ease-out";
      mainScroll.style.transform = `translate3d(${outX}px, 0, 0)`;
      mainScroll.style.opacity = "0.25";

      tabSwipeTimer1 = setTimeout(() => {
        if (seq !== tabSwipeSeq) return;
        setActiveTab(nextTab, { fromSwipe: true });
        mainScroll.style.transition = "none";
        mainScroll.style.transform = `translate3d(${inX}px, 0, 0)`;
        mainScroll.style.opacity = "0.35";
        requestAnimationFrame(() => {
          if (seq !== tabSwipeSeq) return;
          requestAnimationFrame(() => {
            if (seq !== tabSwipeSeq) return;
            mainScroll.style.transition = `transform 250ms ${IOS_SPRING}, opacity 210ms ease-out`;
            mainScroll.style.transform = "translate3d(0, 0, 0)";
            mainScroll.style.opacity = "1";
            tabSwipeTimer2 = setTimeout(() => {
              if (seq !== tabSwipeSeq) return;
              mainScroll.style.transition = "";
              mainScroll.style.transform = "";
              mainScroll.style.opacity = "";
              mainScroll.classList.remove("is-swiping");
            }, 260);
          });
        });
      }, 95);
    }

    mainScroll.addEventListener("touchstart", e => {
      cancelTabTimers();
      if (!e.touches || e.touches.length !== 1) return;
      const st = getState();
      if (!st || st.detailStack.length > 0 || (st.searchQuery && st.searchQuery.trim().length > 0)) return;
      if (isInteractiveOrHorizScroll(e.target)) return;

      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startTime = Date.now();
      lockedAxis = null;
      activeSwipe = true;
      currentDx = 0;
    }, { passive: true });

    mainScroll.addEventListener("touchmove", e => {
      if (!activeSwipe || !e.touches || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;

      if (!lockedAxis) {
        if (Math.hypot(dx, dy) < 10) return;
        if (Math.abs(dx) > Math.abs(dy) * 1.25) {
          lockedAxis = "x";
          mainScroll.classList.add("is-swiping");
          mainScroll.style.transition = "none";
        } else if (dy > 0 && mainScroll.scrollTop <= 0 && getState().activeTab === TAB_KEYS[0]) {
          lockedAxis = "pull";
        } else {
          lockedAxis = "y";
          activeSwipe = false;
          return;
        }
      }

      if (lockedAxis === "pull") {
        movePullHint(Math.max(0, dy));
        return;
      }

      if (lockedAxis === "x") {
        e.preventDefault();
        currentDx = dx;
        const st = getState();
        const idx = TAB_KEYS.indexOf(st.activeTab);
        const atEdge = (dx > 0 && idx <= 0) || (dx < 0 && idx >= TAB_KEYS.length - 1);
        const resisted = atEdge ? dx * 0.24 : dx * 0.62;
        const maxShift = Math.min(140, window.innerWidth * 0.36);
        pendingClamped = Math.max(-maxShift, Math.min(maxShift, resisted));
        if (!tabMoveRaf) {
          tabMoveRaf = requestAnimationFrame(() => {
            tabMoveRaf = 0;
            mainScroll.style.transform = `translate3d(${pendingClamped}px, 0, 0)`;
            mainScroll.style.opacity = String(Math.max(0.72, 1 - Math.abs(pendingClamped) / 480));
          });
        }
      }
    }, { passive: false });

    mainScroll.addEventListener("touchend", e => {
      if (!activeSwipe) return;
      activeSwipe = false;
      if (lockedAxis === "pull") {
        // Trình duyệt có thể gộp các bước di chuyển, nên lấy vị trí thật lúc nhấc tay
        const dy = e.changedTouches && e.changedTouches.length ? e.changedTouches[0].clientY - startY : 0;
        if (dy >= PULL_TRIGGER_PX) showNextDailyTip();
        resetPullHint();
      }
      if (lockedAxis !== "x") return;

      const dt = Math.max(1, Date.now() - startTime);
      const vx = currentDx / dt;
      const st = getState();
      const idx = TAB_KEYS.indexOf(st.activeTab);

      const shouldSwitch = Math.abs(currentDx) > 60 || Math.abs(vx) > 0.35;
      if (shouldSwitch && currentDx < 0 && idx >= 0 && idx < TAB_KEYS.length - 1) {
        animateTabSwitch(TAB_KEYS[idx + 1], -1);
      } else if (shouldSwitch && currentDx > 0 && idx > 0) {
        animateTabSwitch(TAB_KEYS[idx - 1], 1);
      } else {
        resetTabVisual(true);
      }
      lockedAxis = null;
    });

    mainScroll.addEventListener("touchcancel", () => {
      activeSwipe = false;
      lockedAxis = null;
      resetPullHint();
      resetTabVisual(true);
    });
  }

  // =========================================================================
  // 2 & 3. CỬ CHỈ TRONG SHEET CHI TIẾT:
  //    - Kéo từ trái sang phải để trở về / đóng
  //    - Kéo từ khoảng trắng bên trên (grabber + sheet-nav) hoặc đầu nội dung xuống để đóng
  // =========================================================================
  if (panel) {
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let mode = null; // null | "swipe-right" | "pull-down" | "scroll"
    let startedInTopHeader = false;
    let startedAtBodyTop = false;
    let tracking = false;
    let lastDx = 0;
    let lastDy = 0;
    let cachedPanelWidth = 360;
    let sheetMoveRaf = 0;

    function cancelSheetMoveRaf() {
      if (sheetMoveRaf) {
        cancelAnimationFrame(sheetMoveRaf);
        sheetMoveRaf = 0;
      }
    }

    function resetSheetTransform(animate) {
      cancelSheetMoveRaf();
      if (animate) {
        panel.style.transition = `transform 280ms ${IOS_SPRING}`;
        panel.style.transform = "translate3d(0, 0, 0)";
        if (backdrop) {
          backdrop.style.transition = "opacity 240ms ease";
          backdrop.style.opacity = "";
        }
        cancelSheetTimers();
        const seq = sheetSeq;
        sheetResetTimer = setTimeout(() => {
          if (seq !== sheetSeq) return;
          panel.style.transition = "";
          panel.style.transform = "";
          panel.classList.remove("is-dragging");
          if (backdrop) backdrop.style.transition = "";
        }, 290);
      } else {
        panel.style.transition = "";
        panel.style.transform = "";
        panel.classList.remove("is-dragging");
        if (backdrop) {
          backdrop.style.transition = "";
          backdrop.style.opacity = "";
        }
      }
    }

    let sheetTimer1 = null;
    let sheetTimer2 = null;
    let sheetResetTimer = null;
    let sheetSeq = 0;

    function cancelSheetTimers() {
      sheetSeq++;
      if (sheetTimer1) { clearTimeout(sheetTimer1); sheetTimer1 = null; }
      if (sheetTimer2) { clearTimeout(sheetTimer2); sheetTimer2 = null; }
      if (sheetResetTimer) { clearTimeout(sheetResetTimer); sheetResetTimer = null; }
    }
    if (typeof window !== "undefined") {
      window._cancelSheetGestureTimers = cancelSheetTimers;
    }

    function finishDismissDown() {
      cancelSheetMoveRaf();
      cancelSheetTimers();
      const seq = sheetSeq;
      panel.style.transition = `transform 220ms ${IOS_SPRING}`;
      panel.style.transform = "translate3d(0, 100%, 0)";
      if (backdrop) {
        backdrop.style.transition = "opacity 200ms ease";
        backdrop.style.opacity = "0";
      }
      sheetTimer1 = setTimeout(() => {
        if (seq !== sheetSeq) return;
        panel.classList.remove("is-dragging");
        if (backdrop) {
          backdrop.style.transition = "";
          backdrop.style.opacity = "";
        }
        closeSheet();
      }, 210);
    }

    function finishSwipeBackRight() {
      cancelSheetMoveRaf();
      cancelSheetTimers();
      const seq = sheetSeq;
      const st = getState();
      const hasPrev = st && st.detailStack.length > 1;

      if (hasPrev && typeof goBackSheet === "function") {
        // Hiệu ứng trượt nhẹ sang phải rồi hiện mục trước đó
        panel.style.transition = "transform 120ms ease-out";
        panel.style.transform = "translate3d(70px, 0, 0)";
        sheetTimer1 = setTimeout(() => {
          if (seq !== sheetSeq) return;
          goBackSheet();
          panel.style.transition = "none";
          panel.style.transform = "translate3d(-24px, 0, 0)";
          if (backdrop) backdrop.style.opacity = "";
          requestAnimationFrame(() => {
            if (seq !== sheetSeq) return;
            requestAnimationFrame(() => {
              if (seq !== sheetSeq) return;
              panel.style.transition = `transform 240ms ${IOS_SPRING}`;
              panel.style.transform = "translate3d(0, 0, 0)";
              sheetTimer2 = setTimeout(() => {
                if (seq !== sheetSeq) return;
                panel.style.transition = "";
                panel.style.transform = "";
                panel.classList.remove("is-dragging");
              }, 250);
            });
          });
        }, 115);
      } else {
        panel.style.transition = `transform 220ms ${IOS_SPRING}`;
        panel.style.transform = "translate3d(100%, 0, 0)";
        if (backdrop) {
          backdrop.style.transition = "opacity 200ms ease";
          backdrop.style.opacity = "0";
        }
        sheetTimer1 = setTimeout(() => {
          if (seq !== sheetSeq) return;
          panel.classList.remove("is-dragging");
          if (backdrop) {
            backdrop.style.transition = "";
            backdrop.style.opacity = "";
          }
          closeSheet();
        }, 210);
      }
    }

    panel.addEventListener("touchstart", e => {
      cancelSheetTimers();
      if (typeof isDesktopMasterDetail === "function" && isDesktopMasterDetail()) return;
      if (!e.touches || e.touches.length !== 1) return;
      const st = getState();
      if (!st || st.detailStack.length === 0) return;

      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startTime = Date.now();
      mode = null;
      lastDx = 0;
      lastDy = 0;
      tracking = true;
      if (typeof window.closeSheetAaPopover === "function" && !(e.target && e.target.closest && e.target.closest("#sheetAaPopover, #sheetAaBtn"))) {
        window.closeSheetAaPopover();
      }

      // Nhận diện vùng khoảng trắng bên trên: thanh grabber + thanh tiêu đề sheet-nav
      startedInTopHeader = Boolean(e.target && e.target.closest && e.target.closest(".sheet-grabber-area, .sheet-nav"));
      startedAtBodyTop = !sheetBody || sheetBody.scrollTop <= 1;
      cachedPanelWidth = Math.max(320, panel.offsetWidth || window.innerWidth || 360);
    }, { passive: true });

    panel.addEventListener("touchmove", e => {
      if (!tracking || !e.touches || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;

      if (!mode) {
        if (Math.hypot(dx, dy) < 8) return;

        // Ưu tiên kéo từ trái sang phải (dx > 0 và ngang rõ rệt)
        if (dx > 0 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          // Không chặn nếu đang kéo ngang trên ô input/textarea
          if (e.target && e.target.closest && e.target.closest(".chip-scroller, input, textarea, select")) {
            mode = "scroll";
            tracking = false;
            return;
          }
          mode = "swipe-right";
          panel.classList.add("is-dragging");
          panel.style.transition = "none";
          if (backdrop) backdrop.style.transition = "none";
        } else if (dy > 0 && Math.abs(dy) >= Math.abs(dx) && (startedInTopHeader || startedAtBodyTop)) {
          // Kéo từ khoảng trắng bên trên xuống hoặc đang ở đầu trang chi tiết kéo xuống
          mode = "pull-down";
          panel.classList.add("is-dragging");
          panel.style.transition = "none";
          if (backdrop) backdrop.style.transition = "none";
        } else {
          mode = "scroll";
          tracking = false;
          return;
        }
      }

      if (mode === "swipe-right") {
        e.preventDefault();
        lastDx = Math.max(0, dx);
        if (!sheetMoveRaf) {
          sheetMoveRaf = requestAnimationFrame(() => {
            sheetMoveRaf = 0;
            panel.style.transform = `translate3d(${lastDx}px, 0, 0)`;
            if (backdrop) {
              backdrop.style.opacity = String(Math.max(0.08, 1 - lastDx / cachedPanelWidth));
            }
          });
        }
      } else if (mode === "pull-down") {
        e.preventDefault();
        lastDy = Math.max(0, dy);
        if (!sheetMoveRaf) {
          sheetMoveRaf = requestAnimationFrame(() => {
            sheetMoveRaf = 0;
            panel.style.transform = `translate3d(0, ${lastDy}px, 0)`;
            if (backdrop) {
              backdrop.style.opacity = String(Math.max(0.08, 1 - lastDy / 460));
            }
          });
        }
      }
    }, { passive: false });

    panel.addEventListener("touchend", () => {
      if (!tracking) return;
      tracking = false;
      const dt = Math.max(1, Date.now() - startTime);

      if (mode === "swipe-right") {
        const vx = lastDx / dt;
        if (lastDx > 78 || vx > 0.38) {
          finishSwipeBackRight();
        } else {
          resetSheetTransform(true);
        }
      } else if (mode === "pull-down") {
        const vy = lastDy / dt;
        if (lastDy > 88 || vy > 0.45) {
          finishDismissDown();
        } else {
          resetSheetTransform(true);
        }
      }
      mode = null;
    });

    panel.addEventListener("touchcancel", () => {
      tracking = false;
      mode = null;
      resetSheetTransform(true);
    });
  }
}
