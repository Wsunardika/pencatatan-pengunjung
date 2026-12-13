// Service worker minimal untuk PWA: tidak menyimpan cache apa pun supaya
// aplikasi selalu memuat versi terbaru dari server (link ?v=N tetap berlaku).
// Navigasi halaman dipaksa no-store supaya HTML lama tidak nyangkut di HP.
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
  } else {
    event.respondWith(fetch(event.request));
  }
});
