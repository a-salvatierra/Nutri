// KILL-SWITCH service worker.
//
// Earlier versions of this app shipped a caching service worker. On some
// devices that old worker got stuck serving broken cached content, which made
// the app hang on the loading screen no matter what was redeployed.
//
// This replacement does the opposite of caching: when a browser picks it up
// (browsers automatically re-check sw.js), it deletes every cache, unregisters
// itself, and reloads open tabs so they fetch fresh from the network. After
// that, no service worker remains and the app loads normally every time.
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    (async function () {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      } catch (e) {}
      try {
        await self.registration.unregister();
      } catch (e) {}
      try {
        const clients = await self.clients.matchAll({ type: 'window' });
        clients.forEach((c) => c.navigate(c.url));
      } catch (e) {}
    })()
  );
});

// No fetch handler on purpose: requests are never intercepted or cached.
