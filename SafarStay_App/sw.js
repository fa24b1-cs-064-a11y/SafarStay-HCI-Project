const CACHE_NAME = "safarstay-pwa-v1";
const ASSETS = ["./", "./index.html", "./assets/css/mobile.css", "./assets/js/mobile-app.js"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener("fetch", event => {
  event.respondWith(caches.match(event.request).then(res => res || fetch(event.request)));
});
