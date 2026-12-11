// Service Worker for CERTIFIED PWA (Auto-Deploy Edition)
const CACHE_NAME = 'certified-pwa-v7';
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
    })
    .then(() => self.clients.claim())
    .then(async () => {
      const windowClients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of windowClients) {
        try {
          client.postMessage({ type: 'CERTIPAY_SW_ACTIVATED' });
        } catch (_) {}
      }
    })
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

  // Strict Network-First (cache: no-store) for HTML pages and manifest so clients always load newly published builds
  if (
    event.request.mode === 'navigate' ||
    url.pathname === '/' ||
    url.pathname.endsWith('.html') ||
    url.pathname === '/manifest.json'
  ) {
    event.respondWith(
      fetch(event.request.url, { cache: 'no-store', credentials: 'same-origin' })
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


self.addEventListener('push', (event) => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; } catch (_) {
    payload = { body: event.data ? event.data.text() : '' };
  }
  const title = payload.title || 'Certi-Pay';
  const options = {
    body: payload.body || 'Une nouvelle information concernant vos échanges est disponible.',
    icon: payload.icon || '/icon-192.png',
    badge: payload.badge || '/favicon.svg',
    tag: payload.tag || 'certipay-p2p',
    renotify: Boolean(payload.renotify),
    data: { url: payload.url || '/app?module=pay&tab=p2p' },
    vibrate: [100, 50, 100]
  };
  event.waitUntil((async () => {
    const clientsList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of clientsList) client.postMessage({ type: 'CERTIPAY_P2P_PUSH', payload });
    await self.registration.showNotification(title, options);
  })());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || '/app?module=pay&tab=p2p', self.location.origin).href;
  event.waitUntil((async () => {
    const clientsList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of clientsList) {
      if (client.url.startsWith(self.location.origin) && 'focus' in client) {
        await client.focus();
        if ('navigate' in client) await client.navigate(target);
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow(target);
  })());
});
