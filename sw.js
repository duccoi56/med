// Service Worker chiến lược Network-First cho Y Khoa Thực Chứng
// Tăng APP_VERSION mỗi khi phát hành bản cập nhật để trình duyệt tự xóa cache cũ và tải mới
const APP_VERSION = "ykhoa-v2.9.0";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./styles/tokens.css",
  "./styles/layout.css",
  "./styles/components.css",
  "./data/diseases.js",
  "./data/nutrients.js",
  "./data/drugs.js",
  "./data/tips.js",
  "./data/screening.js",
  "./js/store.js",
  "./js/calculators.js",
  "./js/search.js",
  "./js/render-tabs.js",
  "./js/render-sheets.js",
  "./js/gestures.js",
  "./js/main.js",
  "./assets/apple-touch-icon.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/favicon-32.png"
];

// 1. Cài đặt: tải trước toàn bộ lõi ứng dụng (bỏ qua HTTP cache cũ) và kích hoạt ngay
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(APP_VERSION)
      .then(cache => Promise.all(
        CORE_ASSETS.map(url =>
          fetch(new Request(url, { cache: "no-cache" }))
            .then(resp => {
              if (resp && resp.ok) return cache.put(url, resp);
              return null;
            })
            .catch(() => null)
        )
      ))
      .then(() => self.skipWaiting())
  );
});

// 2. Kích hoạt: xóa sạch mọi phiên bản cache cũ và tiếp quản ngay các tab đang mở
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key !== APP_VERSION)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// 3. Chiến lược Network-First: luôn ưu tiên lấy bản mới nhất từ mạng, chỉ fallback cache khi mất mạng
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(new Request(req, { cache: "no-cache" }))
      .then(networkResp => {
        if (networkResp && networkResp.ok && networkResp.type === "basic") {
          const respClone = networkResp.clone();
          caches.open(APP_VERSION)
            .then(cache => cache.put(req, respClone))
            .catch(() => {});
        }
        return networkResp;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then(cached => {
          if (cached) return cached;
          if (req.mode === "navigate") {
            return caches.match("./index.html");
          }
          return new Response("Ngoại tuyến — chưa có dữ liệu lưu đệm.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
        })
      )
  );
});

// 4. Hỗ trợ lệnh chủ động từ ứng dụng (ép kích hoạt hoặc xóa sạch bộ nhớ đệm)
self.addEventListener("message", event => {
  const data = event.data;
  if (!data || typeof data !== "object") return;

  if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
    return;
  }

  if (data.type === "FORCE_RESET_CACHE") {
    event.waitUntil(
      caches.keys()
        .then(keys => Promise.all(keys.map(k => caches.delete(k))))
        .then(() => {
          if (event.ports && event.ports[0]) {
            event.ports[0].postMessage({ cleared: true, version: APP_VERSION });
          }
        })
    );
  }
});
