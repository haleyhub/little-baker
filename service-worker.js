
const CACHE_NAME = "little-baker-v10";


const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./js/pantry-finder.js",
  "./js/recipes.js",
  "./js/main.js",
  "./js/ratio-calculator.js?v=3",
  "./js/substitutions.js?v=3",
  "./js/conversions.js?v=2",
  "./js/troubleshooter.js",
  "./js/scaler.js",

  "./images/hero.jpg",
  "./images/icon-192.png",
  "./images/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(FILES_TO_CACHE)
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(response =>
      response || fetch(event.request)
    )
  );
});
