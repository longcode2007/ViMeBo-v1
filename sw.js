// ViMeBo PWA Local-First Demo v1.1 — Cache-First Offline Service Worker
const DEMO_CACHE = 'vimebo-demo-v1-1-0';
const CORE_ASSETS = [
  './',
  './index.html',
  './demo.css',
  './demo.js',
  './quiz_arena.js',
  './manifest.json',
  './data_web/bundle.js',
  './assets/icon-192.png',
  './assets/fa_anaphylaxis.jpg',
  './assets/fa_burn.jpg',
  './assets/fa_cpr.jpg',
  './assets/fa_drowning.jpg',
  './assets/fa_fast.jpg',
  './assets/fa_heimlich.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(DEMO_CACHE).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== DEMO_CACHE && k.startsWith('vimebo-demo-')).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(DEMO_CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
