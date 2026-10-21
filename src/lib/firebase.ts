/**
 * Legacy Firebase compatibility shim.
 * Shared persistence is handled by the server API and Neon. This module intentionally
 * performs no Firebase/Firestore initialization or network operations.
 */
export const firebaseConfig = {};
export const auth: any = null;
export const db: any = null;

export const SHARED_APP_STATE_DOC_ID = 'certified_cross_env_state';
export const SHARED_PAY_STATE_DOC_ID = 'certified_cross_env_pay';
export const SHARED_BRIEF_COLLECTION = 'certified_shared_briefs';
export const SHARED_COMPANIES_COLLECTION = 'certified_shared_companies';

export const doc = (..._args: any[]): any => null;
export const collection = (..._args: any[]): any => null;
export const setDoc = async (..._args: any[]): Promise<void> => {};
export const updateDoc = async (..._args: any[]): Promise<void> => {};
export const getDoc = async (..._args: any[]): Promise<any> => ({
  exists: () => false,
  data: () => undefined
});
export const onSnapshot = (..._args: any[]): (() => void) => () => {};
export const getStorage = (..._args: any[]): any => null;
