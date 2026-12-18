// Bộ điều khiển cử chỉ chạm tách riêng — tương thích an toàn với iPhone Safari
const ENABLE_EXPERIMENTAL_SWIPE = false;

function initGestures({ closeSheet }) {
  const grabber = document.getElementById("sheetGrabber");
  const panel = document.getElementById("sheetPanel");
  if (!grabber || !panel) return;

  let startY = 0;
  let dragging = false;

  // [FIX] Gom logic khôi phục trạng thái kéo để tái sử dụng cho cả touchend và touchcancel
  function resetDrag() {
    if (!dragging) return;
    dragging = false;
    panel.style.transition = "";
    panel.style.transform = "";
  }

  grabber.addEventListener("touchstart", e => {
    if (!e.touches || !e.touches[0]) return;
    startY = e.touches[0].clientY;
    dragging = true;
    panel.style.transition = "none";
  }, { passive: true });

  grabber.addEventListener("touchmove", e => {
    if (!dragging || !e.touches || !e.touches[0]) return;
    const dy = Math.max(0, e.touches[0].clientY - startY);
    panel.style.transform = `translateY(${dy}px)`;
  }, { passive: true });

  grabber.addEventListener("touchend", e => {
    if (!dragging) return;
    const endY = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientY : startY;
    dragging = false;
    panel.style.transition = "";
    if (endY - startY > 90) {
      closeSheet();
    } else {
      panel.style.transform = "";
    }
  });

  // [FIX] Bắt sự kiện touchcancel (thông báo iOS/cuộc gọi đến) tránh kẹt sheet giữa màn hình
  grabber.addEventListener("touchcancel", resetDrag);
}
