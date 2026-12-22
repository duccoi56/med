// Đồng bộ trang chi tiết đang mở (state.detailStack) với lịch sử trình duyệt:
// - Nút Back của điện thoại / trình duyệt lùi từng trang chi tiết thay vì thoát ứng dụng.
// - Mỗi mục có đường dẫn riêng, ví dụ index.html#/disease/gout, để chia sẻ hoặc đánh dấu.
// Quy ước: mỗi mục trong detailStack ứng với đúng một bước lịch sử; history.state.ykStack là bản chép của stack tại bước đó.

const LINKABLE_DETAIL_TYPES = ["disease", "nutrient", "tip", "drug", "lab", "food"];

let _navReady = false;
let _navTraversing = false; // đang chờ history.go() hoàn tất

function toNavStack(stack) {
  return stack.map(x => ({ type: x.type, id: x.id }));
}

function isSameNavItem(a, b) {
  return a.type === b.type && a.id === b.id;
}

function getSharedNavDepth(a, b) {
  let depth = 0;
  while (depth < a.length && depth < b.length && isSameNavItem(a[depth], b[depth])) depth++;
  return depth;
}

function readHistoryStack(historyState) {
  return historyState && Array.isArray(historyState.ykStack) ? historyState.ykStack : null;
}

function getBaseUrl() {
  return location.pathname + location.search;
}

function getDetailHash(item) {
  return item && LINKABLE_DETAIL_TYPES.includes(item.type) ? `#/${item.type}/${encodeURIComponent(item.id)}` : "";
}

function parseDetailHash(hash) {
  const m = /^#\/([a-z]+)\/([^/]+)$/.exec(String(hash || ""));
  if (!m || !LINKABLE_DETAIL_TYPES.includes(m[1])) return null;
  let id = "";
  try { id = decodeURIComponent(m[2]); } catch (e) { return null; }
  return resolveDetailEntity(m[1], id) ? { type: m[1], id } : null;
}

// Đường dẫn chia sẻ chỉ có nghĩa khi ứng dụng chạy trên web, không phải khi mở file trên máy
function getShareableDetailUrl(item) {
  const hash = getDetailHash(item);
  if (!hash || typeof location === "undefined" || !/^https?:$/.test(location.protocol)) return "";
  if (["localhost", "127.0.0.1"].includes(location.hostname)) return "";
  return location.origin + getBaseUrl() + hash;
}

// Gọi sau mỗi lần detailStack thay đổi: đưa lịch sử trình duyệt về khớp với stack
function syncNavigation() {
  if (!_navReady || _navTraversing) return;
  const want = toNavStack(state.detailStack);
  const have = readHistoryStack(history.state) || [];
  const shared = getSharedNavDepth(have, want);
  if (have.length === want.length && shared === want.length) return;

  // Trình duyệt chỉ lùi bất đồng bộ: lùi xong (popstate) sẽ gọi lại hàm này để ghi nốt phần còn thiếu
  const keepDepth = want.length > shared ? shared + 1 : shared;
  if (have.length > keepDepth) {
    _navTraversing = true;
    history.go(keepDepth - have.length);
    return;
  }
  for (let depth = shared; depth < want.length; depth++) {
    const entry = { ykStack: want.slice(0, depth + 1) };
    const url = getBaseUrl() + getDetailHash(want[depth]);
    if (depth < have.length) history.replaceState(entry, "", url);
    else history.pushState(entry, "", url);
  }
}

function openLinkedDetail(item) {
  history.replaceState({ ykStack: [] }, "", getBaseUrl());
  if (state.detailStack.length) closeSheet();
  if (item) openDetail(item.type, item.id);
}

function onHistoryPop(event) {
  if (_navTraversing) {
    _navTraversing = false;
    syncNavigation();
    return;
  }
  if (typeof isGlossarySheetOpen === "function" && isGlossarySheetOpen()) {
    closeGlossarySheet();
    syncNavigation(); // Back chỉ đóng thẻ thuật ngữ, trang chi tiết bên dưới giữ nguyên
    return;
  }
  const target = readHistoryStack(event.state);
  if (!target) {
    openLinkedDetail(parseDetailHash(location.hash)); // người dùng dán một đường dẫn #/... vào ứng dụng đang mở
    return;
  }
  showDetailStack(target.filter(x => x && resolveDetailEntity(x.type, x.id)));
}

function initNavigation() {
  if (typeof window === "undefined" || typeof history === "undefined" || !history.pushState) return;
  const saved = readHistoryStack(history.state);
  const linked = parseDetailHash(location.hash);
  try {
    if (!saved) history.replaceState({ ykStack: [] }, "", getBaseUrl());
  } catch (e) {
    return; // trình duyệt không cho ghi lịch sử (một số trường hợp mở bằng file://): ứng dụng chạy như trước
  }
  _navReady = true;
  window.addEventListener("popstate", onHistoryPop);
  if (saved && saved.length) showDetailStack(saved.filter(x => x && resolveDetailEntity(x.type, x.id)));
  else if (linked) openDetail(linked.type, linked.id);
}
