// =========================================================================
// TRẠM VĂN — SERVICE WORKER QUẢN LÝ CACHE TỰ ĐỘNG CẬP NHẬT (v40.13)
// Mẹo nâng cấp: Mỗi lần cập nhật bản mới, chỉ cần tăng CACHE_VERSION
// là mọi điện thoại/PC sẽ tự xóa cache cũ & tải bản mới.
// =========================================================================
const CACHE_VERSION = 'v40.13'; // v40.9: Đợt 2A (4.1, 4.2, 4.6, 4.7, 4.8, 5.1d, 5.5)
const CACHE_NAME = 'tram-van-8plus-' + CACHE_VERSION;
const CORE_ASSETS = [
  './index.html',
  './manifest.json',
  './assets/tailwind.min.css',
  './assets/app.css',
  './data/reading-data.js',
  './data/exams-data.js',
  './data/handbook-data.js',
  './data/owl-data.js',
  './data/v3933_content_pack.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/icon.svg',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './images/owl/owl_study.webp',
  './images/owl/owl_celebrate.webp',
  './images/owl/owl_sleepy.webp',
  './images/owl/owl_encourage.webp',
  './images/owl/owl_mood_ready.webp',
  './images/owl/owl_mood_tired.webp',
  './images/owl/owl_mood_blocked.webp',
  './images/owl/owl_mood_anxious.webp',
];
const LAZY_ASSETS = [
  './images/owl/scene_morning.webp',
  './images/owl/scene_sunset.webp',
  './images/owl/scene_rain.webp',
  './images/owl/scene_night.webp',
  './images/owl/tree_stage1.webp',
  './images/owl/cabin_frame.webp',
  './images/owl/owl_sprite.webp',
  './images/owl/hdr_ho_guom.webp',
  './images/owl/hdr_ho_tay.webp',
  './images/owl/hdr_thu_vien.webp',
  './images/owl/hdr_ho_sen.webp',
  './images/owl/hdr_doi_thong.webp',
  './images/owl/hdr_san_ga_dem.webp',
  './images/owl/pano_morning.webp',
  './images/owl/pano_sunset.webp',
  './images/owl/pano_night.webp',
  './images/owl/cabin_ghibli.webp',
  './images/owl/cabin_observatory.webp',
  './images/owl/owl_sprite_snow.webp',
  './images/owl/owl_sprite_milktea.webp',
  './images/owl/owl_sprite_galaxy.webp',
  './images/owl/prop_boba.webp',
  './images/owl/prop_books.webp',
  './images/owl/prop_cat.webp',
  './images/owl/prop_cookies.webp',
  './images/owl/prop_fairylights.webp',
  './images/owl/prop_fox.webp',
  './images/owl/prop_goalframe.webp',
  './images/owl/prop_lantern.webp',
  './images/owl/prop_moonlamp.webp',
  './images/owl/prop_radio.webp',
  './images/owl/prop_snowglobe.webp',
  './images/owl/prop_starjar.webp',
  './images/owl/prop_sunflower.webp',
  './images/owl/prop_telescope.webp',
  './images/owl/prop_typewriter.webp',
  './images/owl/prop_windchime.webp',
  './images/owl/pano_sunflower.webp',
  './images/owl/pano_bamboo.webp',
  './images/owl/pano_seaside.webp',
  './images/owl/pano_lighthouse.webp',
  './images/owl/pano_sakura.webp',
  './images/owl/pano_autumn.webp',
  './images/owl/pano_snow.webp',
  './images/owl/pano_hoian.webp',
  './images/owl/pano_galaxy.webp',
  './images/owl/pano_teahill.webp',
  './images/owl/pano_rainbow.webp',
  './images/owl/pano_lavender.webp',
  './images/owl/pano_lotus.webp',
  './images/owl/pano_venice.webp',
  './images/owl/pano_cloudsea.webp',
  './images/owl/diary_ch1.webp',
  './images/owl/diary_ch2.webp',
  './images/owl/diary_ch3.webp',
  './images/owl/diary_ch4.webp',
  './images/owl/postcard_1.webp',
  './images/owl/postcard_2.webp',
  './images/owl/postcard_3.webp',
  './images/owl/postcard_4.webp',
  './images/owl/treasure_compass.webp',
  './images/owl/treasure_lantern.webp',
  './images/owl/treasure_musicbox.webp',
  './images/owl/treasure_notebook.webp',
  './images/owl/treasure_pen.webp',
  './images/owl/treasure_teacup.webp',
  './images/owl/treasure_ticket.webp',
  './images/owl/treasure_watch.webp',
  './images/owl/tree_stage2.webp',
  './images/owl/tree_stage3.webp',
  './images/owl/tree_stage4.webp',
  './images/owl/tree_stage5.webp',
  './images/owl/tree_stage6.webp',
];

const EXTERNAL_UI_HOSTS = [
  'fonts.googleapis.com',
  'fonts.gstatic.com'
];

// Helper ghi cache an toàn: nuốt lỗi QuotaExceededError để tránh unhandledRejection
function safeCachePut(event, req, res) {
  const copy = res.clone();
  const putPromise = caches.open(CACHE_NAME)
    .then((cache) => cache.put(req, copy))
    .catch(() => {});
  if (event && typeof event.waitUntil === 'function') {
    event.waitUntil(putPromise);
  }
}

// Kiểm tra tệp lõi phiên bản (HTML, CSS, data/*.js) cần đồng bộ phiên bản theo Network-First
function isVersionedAppAsset(pathname) {
  return (
    pathname.endsWith('/index.html') ||
    pathname.endsWith('/assets/app.css') ||
    pathname.endsWith('/assets/tailwind.min.css') ||
    pathname.includes('/data/')
  );
}

// Cài đặt & lưu bộ nhớ đệm cốt lõi (sẵn sàng 100% ngoại tuyến)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Kích hoạt: Dọn cache phiên bản cũ & tải nền LAZY_ASSETS (không chặn cài đặt)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('tram-van-8plus-') && key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    ).then(() => self.clients.claim())
     .then(() => caches.open(CACHE_NAME).then((cache) =>
       Promise.allSettled(LAZY_ASSETS.map((u) => cache.add(u)))
     ).catch(() => {}))
  );
});

// Nhận lệnh cập nhật tức thì từ trang web
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Chiến lược tải an toàn:
// - Chỉ xử lý GET với giao thức http/https (chặn chrome-extension://, data:, blob:)
// - Bỏ qua API AI (Gemini/Vertex), Firebase Firestore & luồng nhạc nền (.m4a/.mp3)
// - Network-First đồng bộ cho HTML + assets/app.css + assets/tailwind.min.css + data/*.js (tránh lệch phiên bản HTML/CSS/JS)
// - Stale-While-Revalidate có fallback Response 503 hợp lệ cho ảnh & Google Fonts (tránh TypeError khi offline)
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }
  // Chặn mọi scheme ngoài http/https để không lỗi cache.put
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (req.headers.has('range') || /\.(mp3|m4a|opus|ogg)$/i.test(url.pathname)) return;
  if (
    url.hostname.includes('generativelanguage.googleapis.com') ||
    url.hostname.includes('aiplatform.googleapis.com') ||
    url.hostname.includes('workers.dev') ||
    url.hostname.includes('firebase') ||
    url.hostname.includes('firestore') ||
    url.hostname.includes('identitytoolkit')
  ) {
    return;
  }

  const isSameOrigin = url.origin === self.location.origin;
  const isHtml = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');

  // Network-First cho HTML và bộ tệp lõi cùng phiên bản (cache: no-cache chống kẹt cache 10p GitHub Pages)
  if (isHtml || (isSameOrigin && isVersionedAppAsset(url.pathname))) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.status === 200) {
            safeCachePut(event, req, res);
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((cached) => {
            if (cached) return cached;
            if (isHtml) return caches.match('./index.html');
            return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
          })
        )
    );
    return;
  }

  const isExternalUi = EXTERNAL_UI_HOSTS.some((h) => url.hostname === h || url.hostname.endsWith('.' + h));
  if (isSameOrigin || isExternalUi) {
    // Stale-While-Revalidate: trả bản cache ngay, cập nhật nền.
    // waitUntil được gọi đồng bộ ngay trong handler (gọi muộn sau khi respondWith xong sẽ bị InvalidStateError).
    const networkFetch = fetch(req);
    const cacheUpdate = networkFetch
      .then((res) => {
        if (res && (res.status === 200 || res.type === 'opaque')) {
          const copy = res.clone();
          return caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return undefined;
      })
      .catch(() => {});
    event.waitUntil(cacheUpdate);
    event.respondWith(
      caches.match(req).then((cached) =>
        cached || networkFetch.catch(() => new Response('', { status: 503, statusText: 'Offline' }))
      )
    );
  }
});
