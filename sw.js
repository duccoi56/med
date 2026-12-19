// Service Worker chiến lược Network-First tối ưu cho iPhone Safari PWA
// Mỗi khi phát hành bản mới: tăng APP_VERSION ở đây, version.json, APP_CLIENT_VERSION (main.js) và ?v= trong index.html
const APP_VERSION = "ykhoa-v2.14.1";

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
  "./js/personal.js",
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

// 1. Cài đặt: tải bản mới trực tiếp từ mạng (bỏ qua HTTP disk cache) và kích hoạt ngay
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(APP_VERSION)
      .then(cache => Promise.all(
        CORE_ASSETS.map(url =>
          fetch(url, { cache: "no-store" })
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

// 2. Kích hoạt: xóa sạch mọi cache cũ và tiếp quản lập tức các cửa sổ đang mở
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

// 3. Chiến lược Network-First chặt chẽ:
//    - version.json & sw.js: tuyệt đối không lưu cache (luôn đọc mạng trực tiếp)
//    - Tài nguyên cùng nguồn khác: luôn fetch với cache:"no-store" trước, chỉ fallback cache khi mất mạng
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.endsWith("/version.json") || url.pathname.endsWith("/sw.js")) {
    event.respondWith(fetch(req, { cache: "no-store" }));
    return;
  }

  event.respondWith(
    fetch(req.url, { cache: "no-store" })
      .then(networkResp => {
        if (networkResp && networkResp.ok && networkResp.type === "basic") {
          const respClone = networkResp.clone();
          // Lưu theo đường dẫn chuẩn không query ?v= để chế độ offline luôn khớp
          const cleanUrl = url.origin + url.pathname;
          caches.open(APP_VERSION)
            .then(cache => cache.put(cleanUrl, respClone))
            .catch(() => {});
        }
        return networkResp;
      })
      .catch(() => {
        const cleanUrl = url.origin + url.pathname;
        return caches.match(cleanUrl, { ignoreSearch: true }).then(cached => {
          if (cached) return cached;
          if (req.mode === "navigate") {
            return caches.match("./index.html", { ignoreSearch: true });
          }
          return new Response("Ngoại tuyến — chưa có dữ liệu lưu đệm.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
        });
      })
  );
});

// 4. Nhận lệnh từ giao diện: kích hoạt ngay hoặc xóa sạch toàn bộ Cache Storage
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
