import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc as rawSetDoc,
  getDoc,
  onSnapshot,
  collection,
  updateDoc as rawUpdateDoc
} from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

import firebaseConfigJson from '../../firebase-applet-config.json';
export const firebaseConfig = firebaseConfigJson;

// Initialize Firebase App
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || undefined);

// Shared Global Sync Room / State document ID
export const SHARED_APP_STATE_DOC_ID = 'certified_cross_env_state';
export const SHARED_PAY_STATE_DOC_ID = 'certified_cross_env_pay';
export const SHARED_BRIEF_COLLECTION = 'certified_shared_briefs';
export const SHARED_COMPANIES_COLLECTION = 'certified_shared_companies';

// Quota exhaustion circuit breaker to protect application from gRPC Write stream failures
let isFirestoreWriteQuotaExhausted = false;

export function isFirestoreWriteAllowed(): boolean {
  if (isFirestoreWriteQuotaExhausted) return false;
  if (typeof window !== 'undefined') {
    try {
      if (sessionStorage.getItem('certified_firestore_quota_exhausted') === 'true') {
        isFirestoreWriteQuotaExhausted = true;
        return false;
      }
    } catch (_) {}
  }
  return true;
}

export function markFirestoreQuotaExhausted(): void {
  isFirestoreWriteQuotaExhausted = true;
  if (typeof window !== 'undefined') {
    try {
      sessionStorage.setItem('certified_firestore_quota_exhausted', 'true');
    } catch (_) {}
  }
  console.warn('[Firestore] Free daily write quota reached on Firebase project. Non-essential writes deferred until quota resets.');
}

// Safe setDoc wrapper that guards against RESOURCE_EXHAUSTED stream crashes
export const setDoc: typeof rawSetDoc = (async (reference: any, data: any, options?: any): Promise<void> => {
  if (!isFirestoreWriteAllowed()) {
    return Promise.resolve();
  }
  try {
    return await rawSetDoc(reference, data, options);
  } catch (err: any) {
    const msg = String(err?.message || err || '');
    const code = String(err?.code || '');
    if (
      code.includes('resource-exhausted') ||
      msg.includes('RESOURCE_EXHAUSTED') ||
      msg.includes('Quota limit exceeded') ||
      err?.status === 8
    ) {
      markFirestoreQuotaExhausted();
      return Promise.resolve();
    }
    throw err;
  }
}) as typeof rawSetDoc;

// Safe updateDoc wrapper that guards against RESOURCE_EXHAUSTED stream crashes
export const updateDoc: typeof rawUpdateDoc = async (reference, ...args: any[]) => {
  if (!isFirestoreWriteAllowed()) {
    return Promise.resolve();
  }
  try {
    return await (rawUpdateDoc as any)(reference, ...args);
  } catch (err: any) {
    const msg = String(err?.message || err || '');
    const code = String(err?.code || '');
    if (
      code.includes('resource-exhausted') ||
      msg.includes('RESOURCE_EXHAUSTED') ||
      msg.includes('Quota limit exceeded') ||
      err?.status === 8
    ) {
      markFirestoreQuotaExhausted();
      return Promise.resolve();
    }
    throw err;
  }
};

export { getStorage };

export {
  doc,
  getDoc,
  onSnapshot,
  collection
};
