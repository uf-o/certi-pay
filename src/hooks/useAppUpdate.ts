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
  autoDeploying: boolean;
  isStandaloneApp: boolean;
  currentVersion: string | null;
  latestVersion: string | null;
  lastCheckedAt: string | null;
  statusText: string | null;
  dismissed: boolean;
}

const AUTO_UPDATE_GUARD_KEY = 'certipay_auto_upd_guard';
const ACTIVE_VERSION_STORAGE_KEY = 'certipay_active_app_version';

const state: AppUpdateState = {
  updateAvailable: false,
  isChecking: false,
  isUpdating: false,
  autoDeploying: false,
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
let autoDeployTimer: number | null = null;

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

function canAutoDeployForTarget(targetKey: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = sessionStorage.getItem(AUTO_UPDATE_GUARD_KEY);
    const now = Date.now();
    if (raw) {
      const parsed = JSON.parse(raw) as { target?: string; ts?: number };
      const ts = Number(parsed?.ts || 0);
      if (now - ts < 20000) {
        return false;
      }
      if (parsed?.target && targetKey && parsed.target === targetKey && now - ts < 120000) {
        return false;
      }
    }
    return true;
  } catch (_) {
    return true;
  }
}

function recordAutoDeployGuard(targetKey: string) {
  try {
    sessionStorage.setItem(
      AUTO_UPDATE_GUARD_KEY,
      JSON.stringify({ target: targetKey, ts: Date.now() })
    );
  } catch (_) {}
}

function scheduleAutoDeploy(targetKey: string) {
  if (typeof window === 'undefined' || state.isUpdating || autoDeployTimer !== null) return;
  if (!canAutoDeployForTarget(targetKey)) return;

  recordAutoDeployGuard(targetKey);
  setState({
    updateAvailable: true,
    dismissed: false,
    autoDeploying: true,
    statusText: 'Nouvelle version publiée détectée — déploiement automatique…'
  });

  autoDeployTimer = window.setTimeout(() => {
    autoDeployTimer = null;
    void applyAppUpdate();
  }, 1100);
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
        try {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        } catch (_) {}
      }

      try {
        await Promise.race([reg.update(), delay(2500)]);
        if (reg.waiting) {
          hasWaiting = true;
          try {
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          } catch (_) {}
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
  if (!force && now - lastAutoCheckAt < 6000) {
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
      try {
        if (data?.mode === 'production') {
          localStorage.setItem(ACTIVE_VERSION_STORAGE_KEY, fetchedVersion);
        }
      } catch (_) {}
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

    if (detected && (data?.mode === 'production' || entryMismatch || hasSwUpdate || versionChanged)) {
      const targetKey = fetchedVersion || data?.clientEntry || 'sw-update';
      scheduleAutoDeploy(targetKey);
    }

    return state.updateAvailable || detected;
  } catch (_) {
    setState({ isChecking: false });
    return state.updateAvailable;
  }
}

export async function applyAppUpdate(): Promise<void> {
  if (typeof window === 'undefined' || state.isUpdating) return;

  if (autoDeployTimer !== null) {
    window.clearTimeout(autoDeployTimer);
    autoDeployTimer = null;
  }

  setState({
    isUpdating: true,
    autoDeploying: true,
    statusText: 'Téléchargement et installation de la dernière version…'
  });

  try {
    const versionRes = await fetch(`/api/app-version?t=${Date.now()}`, {
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache' }
    }).catch(() => null);

    if (versionRes && versionRes.ok) {
      try {
        const versionJson = (await versionRes.json()) as AppVersionResponse;
        if (versionJson?.version) {
          recordAutoDeployGuard(versionJson.version);
          localStorage.setItem(ACTIVE_VERSION_STORAGE_KEY, versionJson.version);
        }
      } catch (_) {}
    }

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
      statusText: 'Rechargement sur la dernière version publiée…'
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
  if (autoDeployTimer !== null) {
    window.clearTimeout(autoDeployTimer);
    autoDeployTimer = null;
  }
  setState({ dismissed: true, autoDeploying: false });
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
  const handleSwDetected = (evt: Event) => {
    const customEvt = evt as CustomEvent<{ reason?: string }>;
    const reason = customEvt?.detail?.reason || 'sw';
    setState({
      updateAvailable: true,
      dismissed: false
    });
    scheduleAutoDeploy(state.latestVersion || `sw-${reason}`);
  };

  document.addEventListener('visibilitychange', handleVisible);
  window.addEventListener('focus', handleFocus);
  window.addEventListener('online', handleOnline);
  window.addEventListener('certipay:sw-update-detected', handleSwDetected);

  window.setTimeout(() => {
    void checkForUpdates(true);
  }, 600);

  window.setInterval(() => {
    if (document.visibilityState === 'visible') {
      void checkForUpdates(false);
    }
  }, 30000);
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
    autoDeploying: state.autoDeploying,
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
