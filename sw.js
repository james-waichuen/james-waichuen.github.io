// Service worker for the Workspace Portal wrapper. It keeps only this small wrapper page, its manifest and icons on the
// phone, so the app opens instantly and shows a "No internet connection" message when offline. The portal itself
// (script.google.com) is never cached: it always loads live, so data is never out of date.
const CACHE = 'portal-shell-v3';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (event) {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return; // the portal goes straight to Google
  if (url.pathname.indexOf('/download/') === 0) return; // the Android app file is never kept in the cache
  // Network first (so a new wrapper version is picked up), the saved copy when offline.
  event.respondWith(
    fetch(event.request).then(function (res) {
      const copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(event.request, copy); });
      return res;
    }).catch(function () {
      return caches.match(event.request).then(function (hit) { return hit || caches.match('./index.html'); });
    })
  );
});
