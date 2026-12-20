// Service Worker chiến lược Network-First có timeout 1,5 giây tối ưu cho iPhone Safari PWA
// Mỗi khi phát hành bản mới: tăng APP_VERSION ở đây, version.json, APP_CLIENT_VERSION (main.js) và ?v= trong index.html
const APP_VERSION = "ykhoa-v4.2.2";
const NETWORK_TIMEOUT_MS = 1500;

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./styles/tokens.css",
  "./styles/layout.css",
  "./styles/components.css",
  "./data/diseases.js",
  "./data/diseases-v3.js",
  "./data/nutrients.js",
  "./data/drugs.js",
  "./data/tips.js",
  "./data/screening.js",
  "./data/labs.js",
  "./data/vn-foods.js",
  "./data/glossary.js",
  "./js/store.js",
  "./js/glossary.js",
  "./js/svg-charts.js",
  "./js/first-aid-diagrams.js",
  "./js/body-map.js",
  "./js/lab-interpreter.js",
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

function fetchWithTimeout(resource, options, timeoutMs) {
  if (typeof AbortController === "undefined") {
    return fetch(resource, options);
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(resource, Object.assign({}, options, { signal: controller.signal }))
    .finally(() => clearTimeout(timer));
}

// 1. Cài đặt: tải bản mới trực tiếp từ mạng (bỏ qua HTTP disk cache) và kích hoạt ngay
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(APP_VERSION)
      .then(cache => Promise.all(
        CORE_ASSETS.map(url =>
          fetchWithTimeout(url, { cache: "no-store" }, 8000)
            .then(resp => {
              if (!resp || !resp.ok) throw new Error("Failed to precache: " + url);
              return cache.put(url, resp);
            })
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

// 3. Chiến lược Network-First kèm timeout 1.500 ms chống treo trên mạng 3G/4G yếu:
//    - version.json & sw.js: luôn đọc mạng trực tiếp, không lưu cache
//    - Tài nguyên cùng nguồn khác: thử mạng tối đa 1,5 giây, nếu chậm/mất mạng thì fallback cache tức thì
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
  const isNavigation = req.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");

  if (isNavigation) {
    event.respondWith(
      fetchWithTimeout(req.url, { cache: "no-store" }, NETWORK_TIMEOUT_MS)
        .then(networkResp => {
          if (networkResp && networkResp.ok && networkResp.type === "basic") {
            const respClone = networkResp.clone();
            caches.open(APP_VERSION).then(cache => cache.put(cleanUrl, respClone)).catch(() => {});
          }
          return networkResp;
        })
        .catch(() => caches.match(cleanUrl, { ignoreSearch: true }).then(cached => cached || caches.match("./index.html", { ignoreSearch: true })))
    );
    return;
  }

  // Tài nguyên tĩnh (CSS/JS/data/icons): Cache-First mở app tức thì, tự làm mới theo APP_VERSION & checkAppVersionAndReset()
  event.respondWith(
    caches.match(cleanUrl, { ignoreSearch: true }).then(cached => {
      if (cached) return cached;
      return fetchWithTimeout(req.url, { cache: "no-store" }, NETWORK_TIMEOUT_MS)
        .then(networkResp => {
          if (networkResp && networkResp.ok && networkResp.type === "basic") {
            const respClone = networkResp.clone();
            caches.open(APP_VERSION).then(cache => cache.put(cleanUrl, respClone)).catch(() => {});
          }
          return networkResp;
        })
        .catch(() => new Response("Ngoại tuyến — chưa có dữ liệu lưu đệm.", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        }));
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
