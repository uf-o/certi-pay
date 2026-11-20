import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  try {
    const now = Date.now();
    const last = Number(sessionStorage.getItem('certipay_auto_reload_ts') || '0');
    if (!last || now - last > 15000) {
      sessionStorage.setItem('certipay_auto_reload_ts', String(now));
      window.location.reload();
      return;
    }
  } catch (_) {}
  (window as any).__certipayShowRecovery?.();
});

// Clean cache-busting update query parameter from URL without disturbing deep links
try {
  const currentUrl = new URL(window.location.href);
  if (currentUrl.searchParams.has('_upd')) {
    currentUrl.searchParams.delete('_upd');
    const cleanTarget =
      currentUrl.pathname +
      (currentUrl.searchParams.toString() ? `?${currentUrl.searchParams.toString()}` : '') +
      currentUrl.hash;
    window.history.replaceState({}, '', cleanTarget);
  }
} catch (_) {}

try {
  const rootEl = document.getElementById('root');
  if (rootEl) {
    createRoot(rootEl).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  }
} catch (err) {
  console.error('[CERTI-PAY] Root mount error:', err);
  (window as any).__certipayShowRecovery?.();
}

// Register PWA service worker across all modern browsers and broadcast update events
if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
  window.addEventListener('load', () => {
    const hadController = Boolean(navigator.serviceWorker.controller);

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController) {
        window.dispatchEvent(new CustomEvent('certipay:sw-update-detected'));
      }
    });

    navigator.serviceWorker
      .register('/sw.js', { updateViaCache: 'none' })
      .then((registration) => {
        if (registration.waiting) {
          window.dispatchEvent(new CustomEvent('certipay:sw-update-detected'));
        }
        registration.addEventListener('updatefound', () => {
          const installing = registration.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) {
              window.dispatchEvent(new CustomEvent('certipay:sw-update-detected'));
            }
          });
        });
      })
      .catch((err) => {
        console.warn('Service worker registration failed:', err);
      });
  });
}

