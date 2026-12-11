import React from 'react';
import { Bell, BellRing } from 'lucide-react';
import { useApp } from '../context/AppContext.js';

function toUint8Array(base64: string) {
  const padding = '='.repeat((4 - base64.length % 4) % 4);
  const normalized = (base64 + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = window.atob(normalized);
  return Uint8Array.from([...raw].map(char => char.charCodeAt(0)));
}

export const PushNotificationPrompt: React.FC = () => {
  const { currentUser, sessionToken, authFetch } = useApp();
  const [enabled, setEnabled] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [message, setMessage] = React.useState('');

  React.useEffect(() => {
    let active = true;
    if (!currentUser?.id || !('serviceWorker' in navigator) || !('PushManager' in window)) {
      setEnabled(false);
      return () => { active = false; };
    }
    void (async () => {
      try {
        const registration = await navigator.serviceWorker.ready;
        const subscription = await registration.pushManager.getSubscription();
        if (!active) return;
        setEnabled(Boolean(subscription));
        // A browser subscription is device-scoped. Rebind it to the currently
        // authenticated account so account switching cannot leave it attached
        // to a previous user's notifications.
        if (subscription) {
          const response = await authFetch('/api/notifications/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ subscription: subscription.toJSON() })
          });
          if (active && !response.ok) {
            setEnabled(false);
            setMessage('Impossible de rattacher cet appareil au compte connecté.');
          }
        }
      } catch (_) {
        if (active) setEnabled(false);
      }
    })();
    return () => { active = false; };
  }, [currentUser?.id, authFetch]);

  const activate = async () => {
    if (!currentUser?.id || busy) return;
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
      setMessage('Ce navigateur ne prend pas en charge les notifications push.');
      return;
    }
    setBusy(true);
    setMessage('');
    try {
      const permission = Notification.permission === 'default' ? await Notification.requestPermission() : Notification.permission;
      if (permission !== 'granted') throw new Error('Autorisez les notifications dans les réglages du navigateur.');
      const keyResponse = await fetch('/api/notifications/vapid-public-key', { credentials: 'include' });
      const keyData = await keyResponse.json();
      if (!keyResponse.ok || !keyData.publicKey) throw new Error(keyData.error || 'Service de notifications non configuré.');
      const registration = await navigator.serviceWorker.ready;
      let subscription = await registration.pushManager.getSubscription();
      if (!subscription) subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: toUint8Array(keyData.publicKey) });
      const response = await fetch('/api/notifications/subscribe', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', ...(sessionToken ? { Authorization: `Bearer ${sessionToken}` } : {}) },
        body: JSON.stringify({ subscription: subscription.toJSON() })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Enregistrement de l’abonnement impossible.');
      setEnabled(true);
      setMessage('Notifications activées sur cet appareil.');
    } catch (error: any) {
      setMessage(error?.message || 'Impossible d’activer les notifications.');
    } finally {
      setBusy(false);
    }
  };

  const deactivate = async () => {
    if (busy) return;
    setBusy(true);
    setMessage('');
    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();
      if (subscription) {
        const response = await fetch('/api/notifications/unsubscribe', {
          method: 'POST', credentials: 'include',
          headers: { 'Content-Type': 'application/json', ...(sessionToken ? { Authorization: `Bearer ${sessionToken}` } : {}) },
          body: JSON.stringify({ endpoint: subscription.endpoint })
        });
        if (!response.ok) throw new Error('Désactivation côté serveur impossible.');
        await subscription.unsubscribe();
      }
      setEnabled(false);
      setMessage('Notifications désactivées sur cet appareil.');
    } catch (error: any) {
      setMessage(error?.message || 'Impossible de désactiver les notifications.');
    } finally {
      setBusy(false);
    }
  };

  if (!currentUser?.id) return null;
  return (
    <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2">
      <button type="button" onClick={enabled ? deactivate : activate} disabled={busy}
        className="inline-flex items-center justify-center gap-2 border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#334155] hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-50">
        {enabled ? <BellRing className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
        {busy ? 'Patientez…' : enabled ? 'Notifications activées' : 'Activer les notifications'}
      </button>
      {message && <span role="status" className="text-[11px] text-[#64748B]">{message}</span>}
    </div>
  );
};
