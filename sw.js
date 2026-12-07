/**
 * @brief Cache version identifier for the Math Adventure Island service worker.
 */
const CACHE_NAME = 'math-adventure-island-v1';

/**
 * @brief Core application shell assets pre-cached on service worker installation.
 */
const ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/app.js',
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
 * @brief Serve cached assets first and fall back to network or index.html when offline.
 * @param event Service worker fetch event.
 */
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(
      (cached) => cached || fetch(event.request).catch(() => caches.match('./index.html'))
    )
  );
});
