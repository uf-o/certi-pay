// Service Worker for CERTIFIED PWA
const CACHE_NAME = 'certified-pwa-v6';
const STATIC_ASSETS = [
  '/favicon.svg',
  '/favicon.png',
  '/apple-touch-icon.png',
  '/icon-192.png',
  '/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn('Some static assets failed to precache:', err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const data = event?.data;
  if (!data) return;

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (data.type === 'PURGE_CACHES') {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
    );
  }
});


// Display server-sent Web Push messages while the app is not open.
self.addEventListener('push', (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (_) {
    payload = { body: event.data ? event.data.text() : '' };
  }
  const title = String(payload.title || 'CERTI-PAY');
  const options = {
    body: String(payload.body || 'Une mise à jour de votre activité P2P est disponible.'),
    icon: payload.icon || '/icon-192.png',
    badge: payload.badge || '/favicon.png',
    tag: String(payload.tag || payload.type || 'certi-pay-update'),
    renotify: Boolean(payload.renotify),
    data: {
      url: (() => { try { const candidate = new URL(typeof payload.url === 'string' ? payload.url : '/', self.location.origin); return candidate.origin === self.location.origin ? candidate.pathname + candidate.search + candidate.hash : '/'; } catch (_) { return '/'; } })(),
      orderId: payload.orderId || null,
      type: payload.type || 'general'
    },
    actions: Array.isArray(payload.actions) ? payload.actions.slice(0, 2) : []
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const requestedTarget = event.notification.data && event.notification.data.url ? event.notification.data.url : '/';
  let target = '/';
  try { const parsed = new URL(requestedTarget, self.location.origin); if (parsed.origin === self.location.origin) target = parsed.pathname + parsed.search + parsed.hash; } catch (_) {}
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of windows) {
      if ('focus' in client) {
        await client.focus();
        if ('navigate' in client && target !== '/') await client.navigate(target);
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow(target);
  })());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // Never intercept API calls, external domains, or hashed Vite JS/CSS bundles
  if (
    url.origin !== self.location.origin ||
    url.pathname.startsWith('/api') ||
    url.pathname.startsWith('/assets/') ||
    url.pathname === '/sw.js'
  ) {
    return;
  }

  // Network-first for HTML pages and manifest so clients never boot stale builds
  if (
    event.request.mode === 'navigate' ||
    url.pathname === '/' ||
    url.pathname.endsWith('.html') ||
    url.pathname === '/manifest.json'
  ) {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
          }
          return networkResponse;
        })
        .catch(() =>
          caches.match(event.request).then((cached) =>
            cached ||
            caches.match('/index.html') ||
            new Response('<!doctype html><html lang="fr"><body style="font-family:system-ui,sans-serif;padding:24px;text-align:center;"><h3>Un petit bug sans incidence s’est produit</h3><p>Veuillez simplement rafraîchir la page.</p><button onclick="window.location.reload()">Rafraîchir</button></body></html>', {
              headers: { 'Content-Type': 'text/html; charset=utf-8' }
            })
          )
        )
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseToCache)).catch(() => {});
        }
        return networkResponse;
      });
    })
  );
});
