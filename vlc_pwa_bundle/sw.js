// Minimal service worker — required by browsers to treat this page as an
// installable app, but doesn't cache anything, since these pages are
// interactive Web Bluetooth tools rather than static offline content.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {}); // pass-through, no caching
