self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  // Pass-through fetch for basic PWA installation compliance
  e.respondWith(
    fetch(e.request).catch(() => new Response('Network error o offline.'))
  );
});
