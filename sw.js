// Service Worker — phục vụ toàn bộ ứng dụng từ MỘT cache theo phiên bản (Cache-First).
// - Bản mới được tải đủ vào cache riêng rồi CHỜ; chỉ thay bản cũ khi người dùng bấm "Cập nhật".
// - Nhờ vậy index.html và JS luôn cùng phiên bản, và số liệu đang nhập không bị mất vì tự tải lại.
// Khi phát hành bản mới: chạy "node tools/release.mjs <phiên bản>", không sửa số phiên bản bằng tay
const APP_VERSION = "ykhoa-v5.0.0";
const PRECACHE_TIMEOUT_MS = 60000;

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./styles/tokens.css",
  "./styles/layout.css",
  "./styles/components.css",
  "./styles/home.css",
  "./data/diseases.js",
  "./data/diseases-v3.js",
  "./data/nutrients.js",
  "./data/drugs.js",
  "./data/drug-ingredients.js",
  "./data/interaction-rules.js",
  "./data/tips.js",
  "./data/screening.js",
  "./data/labs.js",
  "./data/vn-foods.js",
  "./data/glossary.js",
  "./js/store.js",
  "./js/row-icons.js",
  "./js/glossary.js",
  "./js/svg-charts.js",
  "./js/first-aid-diagrams.js",
  "./js/body-map.js",
  "./js/lab-interpreter.js",
  "./js/interaction-engine.js",
  "./js/calculators.js",
  "./js/personal.js",
  "./js/search.js",
  "./js/navigation.js",
  "./js/home.js",
  "./js/render-tabs.js",
  "./js/render-sheets.js",
  "./js/gestures.js",
  "./js/main.js",
  "./assets/apple-touch-icon.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/favicon-32.png"
];

function fetchFresh(url) {
  const controller = typeof AbortController === "undefined" ? null : new AbortController();
  const timer = controller ? setTimeout(() => controller.abort(), PRECACHE_TIMEOUT_MS) : 0;
  const options = controller ? { cache: "no-store", signal: controller.signal } : { cache: "no-store" };
  return fetch(url, options)
    .then(resp => {
      if (!resp || !resp.ok) throw new Error("Failed to precache: " + url);
      // Đọc hết nội dung trước khi ghi cache: mất mạng giữa chừng sẽ báo lỗi ở đây, cache cũ còn nguyên
      return resp.blob().then(body => new Response(body, { status: 200, headers: resp.headers }));
    })
    .finally(() => clearTimeout(timer));
}

// Tải ĐỦ mọi tệp rồi mới ghi vào cache; thiếu một tệp thì không ghi gì cả
function downloadAllAssets() {
  return Promise.all(CORE_ASSETS.map(fetchFresh)).then(responses =>
    caches.open(APP_VERSION).then(cache =>
      Promise.all(responses.map((resp, i) => cache.put(CORE_ASSETS[i], resp)))
    )
  );
}

// 1. Cài đặt: không gọi skipWaiting() — bản mới chờ người dùng đồng ý (lần cài đầu tiên trình duyệt tự kích hoạt)
self.addEventListener("install", event => {
  event.waitUntil(downloadAllAssets());
});

// 2. Kích hoạt: cache mới đã đủ tệp nên giờ mới xóa cache của các bản cũ
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== APP_VERSION).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// 3. Đọc tệp: version.json & sw.js luôn hỏi mạng; mọi tệp khác lấy từ cache của đúng phiên bản này
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.endsWith("/version.json") || url.pathname.endsWith("/sw.js")) {
    event.respondWith(
      fetch(req, { cache: "no-store" }).catch(() => new Response("", { status: 503, statusText: "Offline" }))
    );
    return;
  }

  const cleanUrl = url.origin + url.pathname;
  const isNavigation = req.mode === "navigate";

  event.respondWith(
    caches.open(APP_VERSION)
      .then(cache => cache.match(cleanUrl, { ignoreSearch: true })
        .then(cached => cached || (isNavigation ? cache.match("./index.html") : undefined)))
      .then(cached => cached || fetch(req))
      .catch(() => new Response("Ngoại tuyến — chưa có dữ liệu lưu đệm.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      }))
  );
});

// 4. Nhận lệnh từ giao diện
self.addEventListener("message", event => {
  const data = event.data;
  if (!data || typeof data !== "object") return;
  const port = event.ports && event.ports[0];

  if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
  } else if (data.type === "GET_VERSION") {
    if (port) port.postMessage({ version: APP_VERSION.replace(/^ykhoa-v/, "") });
  } else if (data.type === "REFRESH_CACHE") {
    event.waitUntil(
      downloadAllAssets()
        .then(() => { if (port) port.postMessage({ ok: true }); })
        .catch(() => { if (port) port.postMessage({ ok: false }); })
    );
  }
});
