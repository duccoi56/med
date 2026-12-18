// Bộ điều khiển cử chỉ chạm tách riêng — dễ bật/tắt hoặc tinh chỉnh cho iPhone Safari
const ENABLE_EXPERIMENTAL_SWIPE = false;

function initGestures({ closeSheet }) {
  const grabber = document.getElementById("sheetGrabber");
  const panel = document.getElementById("sheetPanel");
  if (!grabber || !panel) return;

  let startY = 0;
  let dragging = false;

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
    dragging = false;
    panel.style.transition = "";
    const endY = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientY : startY;
    if (endY - startY > 90) {
      closeSheet();
    } else {
      panel.style.transform = "";
    }
  });
}
