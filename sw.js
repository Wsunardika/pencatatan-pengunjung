// Service worker minimal untuk PWA: tidak menyimpan cache apa pun supaya
// aplikasi selalu memuat versi terbaru dari server (link ?v=N tetap berlaku).
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
