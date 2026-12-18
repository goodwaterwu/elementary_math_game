/**
 * @brief Cache version identifier for the Math Adventure Island service worker.
 */
const CACHE_NAME = 'math-adventure-island-v16';

/**
 * @brief Core application shell assets pre-cached on service worker installation.
 */
const ASSETS = [
  './',
  './index.html',
  './css/styles.css?v=16',
  './js/world-maps.js?v=16',
  './js/math-explainer.js?v=16',
  './js/exam-questions.js?v=16',
  './js/app.js?v=16',
  './js/zhuyin-extra.js?v=16',
  './js/cloud-storage.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

/**
 * @brief Pre-cache application shell assets and activate the new worker immediately.
 * @param event Service worker install lifecycle event.
 */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

/**
 * @brief Delete outdated caches and take control of open clients on activation.
 * @param event Service worker activate lifecycle event.
 */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

/**
 * @brief Use network-first for same-origin requests so updates appear immediately,
 *        falling back to cached assets or index.html when offline.
 * @param event Service worker fetch event.
 */
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});
