import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc, onSnapshot, collection, updateDoc } from 'firebase/firestore';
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

export { getStorage };

export {
  doc,
  setDoc,
  getDoc,
  onSnapshot,
  collection,
  updateDoc
};
