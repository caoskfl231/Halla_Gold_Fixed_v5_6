// Retire the old cache-first worker on devices where it is still installed.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await caches.delete('halla-reservation-v1');
    await self.clients.claim();
    await self.registration.unregister();
  })());
});
