self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<p dir="rtl" style="font:18px sans-serif;padding:24px">ما كاينش انترنت — عاود جرّب.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
