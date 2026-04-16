/* Snake in the Labyrinth — Service Worker (offline-first) */

const CACHE_NAME = "snake-lab-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./bundle.js?v=2",
  "./css/style.css?v=2",
  "./icons/icon-192.svg",
  "./icons/icon-512.svg",
  "https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js",
];

self.addEventListener("install", function(e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(ASSETS).catch(function(err) {
        console.warn("[SW] Some assets failed to cache", err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(keys.filter(function(k) { return k !== CACHE_NAME; }).map(function(k) { return caches.delete(k); }));
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function(e) {
  if (e.request.method !== "GET") return;
  /* Network-first for Firebase, cache-first for everything else */
  if (e.request.url.indexOf("firebaseio.com") !== -1 || e.request.url.indexOf("firebase") !== -1) {
    e.respondWith(fetch(e.request).catch(function() { return caches.match(e.request); }));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(function(cached) {
      return cached || fetch(e.request).then(function(resp) {
        /* Optionally cache successful GETs */
        return resp;
      }).catch(function() {
        return caches.match("./index.html");
      });
    })
  );
});
