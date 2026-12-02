// Cache name version
const CACHE_NAME = 'arukun-calc-v1';

// List of files to cache (relative path)
const urlsToCache = [
  './index.html',
  './p.png',
  './a1.png',
  './a2.png',
  './a3.png',
  './a.png',
  './r.png'
  './icon192.png'
  './icon512.png'
];

// 1. Install event (Executed when Service Worker is registered)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        // Cache all specified files
        return cache.addAll(urlsToCache);
      })
      .catch((error) => {
        console.log('Cache installation failed:', error);
      })
  );
});

// 2. Fetch event (Executed on network request) - Cache First Strategy
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached response if exists, otherwise fetch from network
        return response || fetch(event.request);
      })
  );
});

// 3. Activate event (Executed when Service Worker becomes active)
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // Delete old caches other than current CACHE_NAME
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});