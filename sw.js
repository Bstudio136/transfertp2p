// Service worker minimal : rend l'app installable, sans mise en cache (l'app reste toujours à jour).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
