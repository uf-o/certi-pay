import { useEffect, useState } from 'react';

interface AppVersionResponse {
  ok?: boolean;
  version?: string;
  clientEntry?: string | null;
  builtAt?: string;
  checkedAt?: string;
  mode?: string;
  source?: string;
}

interface AppUpdateState {
  updateAvailable: boolean;
  isChecking: boolean;
  isUpdating: boolean;
  isStandaloneApp: boolean;
  currentVersion: string | null;
  latestVersion: string | null;
  lastCheckedAt: string | null;
  statusText: string | null;
  dismissed: boolean;
}

const state: AppUpdateState = {
  updateAvailable: false,
  isChecking: false,
  isUpdating: false,
  isStandaloneApp: false,
  currentVersion: null,
  latestVersion: null,
  lastCheckedAt: null,
  statusText: null,
  dismissed: false
};

const listeners = new Set<() => void>();
let initialized = false;
let lastAutoCheckAt = 0;

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function setState(patch: Partial<AppUpdateState>) {
  Object.assign(state, patch);
  notifyListeners();
}

function delay(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

function detectStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

function getRunningAssetScript(): string | null {
  if (typeof document === 'undefined') return null;
  const scripts = Array.from(document.scripts);
  for (const script of scripts) {
    const src = script.getAttribute('src') || '';
    if (src.includes('/assets/')) {
      return src;
    }
  }
  return null;
}

async function checkServiceWorkerUpdates(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return false;
  }
  try {
    const registrations = await navigator.serviceWorker.getRegistrations();
    let hasWaiting = false;
    for (const reg of registrations) {
      const scriptUrl =
        reg.active?.scriptURL || reg.waiting?.scriptURL || reg.installing?.scriptURL || '';
      if (scriptUrl.includes('payment-service-worker')) continue;

      if (reg.waiting) {
        hasWaiting = true;
      }

      try {
        await Promise.race([reg.update(), delay(2500)]);
        if (reg.waiting) {
          hasWaiting = true;
        }
      } catch (_) {}
    }
    return hasWaiting;
  } catch (_) {
    return false;
  }
}

export async function checkForUpdates(force = false): Promise<boolean> {
  if (typeof window === 'undefined' || state.isUpdating) return state.updateAvailable;

  const now = Date.now();
  if (!force && now - lastAutoCheckAt < 8000) {
    return state.updateAvailable;
  }
  lastAutoCheckAt = now;

  setState({ isChecking: true });

  try {
    const [versionRes, hasSwUpdate] = await Promise.all([
      fetch(`/api/app-version?t=${Date.now()}`, {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' }
      }).catch(() => null),
      checkServiceWorkerUpdates()
    ]);

    let data: AppVersionResponse | null = null;
    if (versionRes && versionRes.ok) {
      try {
        data = (await versionRes.json()) as AppVersionResponse;
      } catch (_) {}
    }

    const fetchedVersion = data?.version || null;
    if (!state.currentVersion && fetchedVersion) {
      state.currentVersion = fetchedVersion;
    }

    const runningScript = getRunningAssetScript();
    const entryMismatch = Boolean(
      runningScript && data?.clientEntry && runningScript !== data.clientEntry
    );
    const versionChanged = Boolean(
      state.currentVersion && fetchedVersion && fetchedVersion !== state.currentVersion
    );

    const detected = Boolean(versionChanged || entryMismatch || hasSwUpdate);
    const isNewVersionNotice =
      Boolean(fetchedVersion && fetchedVersion !== state.latestVersion) ||
      (detected && !state.updateAvailable);

    setState({
      isChecking: false,
      lastCheckedAt: new Date().toISOString(),
      latestVersion: fetchedVersion || state.latestVersion,
      updateAvailable: state.updateAvailable || detected,
      dismissed: isNewVersionNotice ? false : state.dismissed
    });

    return state.updateAvailable || detected;
  } catch (_) {
    setState({ isChecking: false });
    return state.updateAvailable;
  }
}

export async function applyAppUpdate(): Promise<void> {
  if (typeof window === 'undefined' || state.isUpdating) return;

  setState({
    isUpdating: true,
    statusText: 'Recherche des dernières mises à jour publiées…'
  });

  try {
    await fetch(`/api/app-version?t=${Date.now()}`, {
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache' }
    }).catch(() => null);

    setState({
      statusText: 'Actualisation de l’application et purge du cache…'
    });

    if ('serviceWorker' in navigator) {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (const reg of registrations) {
          const scriptUrl =
            reg.active?.scriptURL || reg.waiting?.scriptURL || reg.installing?.scriptURL || '';
          if (scriptUrl.includes('payment-service-worker')) continue;

          try {
            reg.active?.postMessage({ type: 'PURGE_CACHES' });
            reg.waiting?.postMessage({ type: 'SKIP_WAITING' });
            await Promise.race([reg.update(), delay(2500)]);
            reg.waiting?.postMessage({ type: 'SKIP_WAITING' });
          } catch (_) {}
        }
      } catch (_) {}
    }

    if ('caches' in window) {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      } catch (_) {}
    }

    setState({
      statusText: 'Chargement de la dernière version publiée…'
    });
    await delay(250);

    try {
      const targetUrl = new URL(window.location.href);
      targetUrl.searchParams.set('_upd', String(Date.now()));
      window.location.replace(targetUrl.toString());
    } catch (_) {
      window.location.reload();
    }
  } catch (_) {
    window.location.reload();
  }
}

export function dismissUpdatePrompt() {
  setState({ dismissed: true });
}

function ensureInitialized() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  state.isStandaloneApp = detectStandaloneMode();

  const handleVisible = () => {
    if (document.visibilityState === 'visible') {
      void checkForUpdates(false);
    }
  };
  const handleFocus = () => {
    void checkForUpdates(false);
  };
  const handleOnline = () => {
    void checkForUpdates(true);
  };
  const handleSwDetected = () => {
    setState({
      updateAvailable: true,
      dismissed: false
    });
  };

  document.addEventListener('visibilitychange', handleVisible);
  window.addEventListener('focus', handleFocus);
  window.addEventListener('online', handleOnline);
  window.addEventListener('certipay:sw-update-detected', handleSwDetected);

  window.setTimeout(() => {
    void checkForUpdates(true);
  }, 1200);

  window.setInterval(() => {
    if (document.visibilityState === 'visible') {
      void checkForUpdates(false);
    }
  }, 60000);
}

export function useAppUpdate() {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    ensureInitialized();
    const listener = () => forceUpdate((n) => n + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return {
    updateAvailable: state.updateAvailable,
    isChecking: state.isChecking,
    isUpdating: state.isUpdating,
    isStandaloneApp: state.isStandaloneApp,
    currentVersion: state.currentVersion,
    latestVersion: state.latestVersion,
    lastCheckedAt: state.lastCheckedAt,
    statusText: state.statusText,
    dismissed: state.dismissed,
    checkForUpdates,
    applyAppUpdate,
    dismissPrompt: dismissUpdatePrompt
  };
}
