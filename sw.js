// ABI AYYUB PORTAL service worker.
// Third-party advertising/push scripts have been removed to prevent unsolicited redirects and notifications.
// Keep this worker intentionally minimal; the portal continues to load its resources from the network.
self.addEventListener("install", event => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
