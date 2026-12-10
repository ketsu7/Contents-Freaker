self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // ネットワーク優先（GASのデータやHTML更新を常に最新に保つ）
  event.respondWith(fetch(event.request));
});
