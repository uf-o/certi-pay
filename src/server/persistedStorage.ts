import fs from 'fs';
import path from 'path';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, setDoc, getDoc, collection, getDocs, runTransaction } from 'firebase/firestore';
import { Company, Transaction, CertifiedUser, PaymentLink } from '../types.js';
import { CompleteOpportunityChain } from '../data/opportunityChainGenerator.js';
import { NeonFinancialStore } from './neonFinancialStore.js';

// Resolve project data directory
const DATA_DIR = path.resolve(process.cwd(), 'data');
const COMPANIES_FILE = path.resolve(DATA_DIR, 'persisted_companies.json');
const CHAIN_FILE = path.resolve(DATA_DIR, 'persisted_opportunity_chain.json');
const USERS_FILE = path.resolve(DATA_DIR, 'persisted_users.json');
const FINANCIAL_STATE_FILE = path.resolve(DATA_DIR, 'persisted_financial_state.json');
const TRANSACTIONS_FILE = path.resolve(DATA_DIR, 'persisted_transactions.json');
const PAYMENT_LINKS_FILE = path.resolve(DATA_DIR, 'persisted_payment_links.json');
const CONFIG_FILE = path.resolve(process.cwd(), 'firebase-applet-config.json');
const COMPANY_CATALOG_RESET_VERSION = '2026-10-06-custom-only-v1';

// Ensure local data directory exists
if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (e) {
    console.error('[Storage] Failed to create data directory:', e);
  }
}

// Lazy-initialize Firebase Firestore in Node server environment
let firestoreDb: any = null;
function getFirestoreInstance() {
  if (firestoreDb) return firestoreDb;
  try {
    if (!fs.existsSync(CONFIG_FILE)) {
      console.warn('[Storage] firebase-applet-config.json not found on disk');
      return null;
    }
    const configRaw = fs.readFileSync(CONFIG_FILE, 'utf-8');
    const config = JSON.parse(configRaw);
    const app = getApps().length > 0 ? getApp() : initializeApp(config);
    firestoreDb = getFirestore(app, config.firestoreDatabaseId || undefined);
    return firestoreDb;
  } catch (err) {
    console.error('[Storage] Error initializing Firebase Firestore:', err);
    return null;
  }
}

export class PersistedStorageManager {
  private static isSyncingToFirestore = false;

  private static sanitizeForFirestore<T>(val: T): T {
    return JSON.parse(JSON.stringify(val, (_, v) => (v === undefined ? null : v)));
  }

  // ==========================================
  // DISK PERSISTENCE: USERS
  // ==========================================

  public static saveUsersToDisk(users: CertifiedUser[]): boolean {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const tmpFile = `${USERS_FILE}.tmp_${Date.now()}`;
      fs.writeFileSync(tmpFile, JSON.stringify(users, null, 2), 'utf-8');
      fs.renameSync(tmpFile, USERS_FILE);
      return true;
    } catch (err) {
      console.error('[Storage] Error saving users to disk:', err);
      return false;
    }
  }

  public static loadUsersFromDisk(): CertifiedUser[] | null {
    try {
      if (!fs.existsSync(USERS_FILE)) return null;
      const data = fs.readFileSync(USERS_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        return parsed;
      }
      return null;
    } catch (err) {
      console.error('[Storage] Error loading users from disk:', err);
      return null;
    }
  }

  // ==========================================
  // FIRESTORE PERSISTENCE: USERS
  // ==========================================

  public static async saveUserToFirestore(user: CertifiedUser): Promise<boolean> {
    const updatedUser = { ...user, updated_at: new Date().toISOString() };

    // Prefer the central Neon database when configured. Firestore's free daily
    // write quota can be exhausted, and waiting for a Firestore timeout before
    // trying Neon makes new-account registration fail even when Neon is healthy.
    if (process.env.DATABASE_URL) {
      // Persist the credential record in its own small row; do not read/write the
      // full financial snapshot during signup (it may be large or busy).
      const saved = await NeonFinancialStore.saveUser(updatedUser as any);
      if (saved) return true;
      console.error('[Storage] Neon did not confirm account persistence; Firestore fallback is disabled while DATABASE_URL is configured.');
      return false;
    }

    // Firestore is the primary durable store only when no central DB is configured.
    const db = getFirestoreInstance();
    if (db) {
      try {
        const sanitized = this.sanitizeForFirestore(updatedUser);
        await setDoc(doc(db, 'certified_users', user.id), sanitized, { merge: true });
        return true;
      } catch (err) {
        console.error(`[Storage] Error saving user ${user.id} to Firestore:`, err);
      }
    }
    return false;
  }

  public static async loadUsersFromFirestore(): Promise<CertifiedUser[] | null> {
    const db = getFirestoreInstance();
    if (!db) return null;
    try {
      const snapshot = await getDocs(collection(db, 'certified_users'));
      if (snapshot.empty) return null;
      return snapshot.docs.map(snap => snap.data() as CertifiedUser);
    } catch (err) {
      console.error('[Storage] Error loading users from Firestore:', err);
      return null;
    }
  }

  // ==========================================
  // DISK PERSISTENCE: FINANCIAL STATE
  // ==========================================

  public static saveFinancialStateToDisk(state: Record<string, any[]>): boolean {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const tmpFile = `${FINANCIAL_STATE_FILE}.tmp_${Date.now()}`;
      fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), 'utf-8');
      fs.renameSync(tmpFile, FINANCIAL_STATE_FILE);
      return true;
    } catch (err) {
      console.error('[Storage] Error saving financial state to disk:', err);
      return false;
    }
  }

  public static loadFinancialStateFromDisk(): Record<string, any[]> | null {
    try {
      if (!fs.existsSync(FINANCIAL_STATE_FILE)) return null;
      const data = fs.readFileSync(FINANCIAL_STATE_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
      return null;
    } catch (err) {
      console.error('[Storage] Error loading financial state from disk:', err);
      return null;
    }
  }

  // ==========================================
  // DISK PERSISTENCE: TRANSACTIONS
  // ==========================================

  public static saveTransactionsToDisk(transactions: Transaction[]): boolean {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const tmpFile = `${TRANSACTIONS_FILE}.tmp_${Date.now()}`;
      fs.writeFileSync(tmpFile, JSON.stringify(transactions, null, 2), 'utf-8');
      fs.renameSync(tmpFile, TRANSACTIONS_FILE);
      return true;
    } catch (err) {
      console.error('[Storage] Error saving transactions to disk:', err);
      return false;
    }
  }

  public static loadTransactionsFromDisk(): Transaction[] | null {
    try {
      if (!fs.existsSync(TRANSACTIONS_FILE)) return null;
      const data = fs.readFileSync(TRANSACTIONS_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        return parsed;
      }
      return null;
    } catch (err) {
      console.error('[Storage] Error loading transactions from disk:', err);
      return null;
    }
  }

  // ==========================================
  // DISK PERSISTENCE: PAYMENT LINKS
  // ==========================================

  public static savePaymentLinksToDisk(links: PaymentLink[]): boolean {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const tmpFile = `${PAYMENT_LINKS_FILE}.tmp_${Date.now()}`;
      fs.writeFileSync(tmpFile, JSON.stringify(links, null, 2), 'utf-8');
      fs.renameSync(tmpFile, PAYMENT_LINKS_FILE);
      return true;
    } catch (err) {
      console.error('[Storage] Error saving payment links to disk:', err);
      return false;
    }
  }

  public static loadPaymentLinksFromDisk(): PaymentLink[] | null {
    try {
      if (!fs.existsSync(PAYMENT_LINKS_FILE)) return null;
      const data = fs.readFileSync(PAYMENT_LINKS_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        return parsed;
      }
      return null;
    } catch (err) {
      console.error('[Storage] Error loading payment links from disk:', err);
      return null;
    }
  }

  public static async savePaymentLinkToFirestore(link: PaymentLink): Promise<boolean> {
    const db = getFirestoreInstance();
    if (!db) return false;
    try {
      const sanitized = this.sanitizeForFirestore({
        ...link,
        updated_at: new Date().toISOString()
      });
      await setDoc(doc(db, 'certified_payment_links', link.token), sanitized, { merge: true });
      return true;
    } catch (err) {
      console.error('[Storage] Error saving payment link to Firestore:', err);
      return false;
    }
  }

  public static async loadPaymentLinksFromFirestore(): Promise<PaymentLink[] | null> {
    const db = getFirestoreInstance();
    if (!db) return null;
    try {
      const snapshot = await getDocs(collection(db, 'certified_payment_links'));
      if (snapshot.empty) return null;
      return snapshot.docs.map(snap => snap.data() as PaymentLink);
    } catch (err) {
      console.error('[Storage] Error loading payment links from Firestore:', err);
      return null;
    }
  }

  // ==========================================
  // UNIFIED FINANCIAL STATE SAVE & LOAD
  // ==========================================

  /**
   * Persist mutable financial state across both Disk and Cloud Firestore.
   */
  public static async saveFinancialState(state: Record<string, any[]>): Promise<boolean> {
    // 1. Immediately persist to disk atomically so data is NEVER lost across restarts/updates
    this.saveFinancialStateToDisk(state);
    if (Array.isArray(state.users)) {
      this.saveUsersToDisk(state.users as CertifiedUser[]);
    }
    if (Array.isArray(state.paymentLinks)) {
      const rawLinks = state.paymentLinks.map((p: any) => p.value || p);
      this.savePaymentLinksToDisk(rawLinks);
    }

    // Keep Firestore account documents only for deployments that use Firestore
    // as their primary store. With Neon configured, user credentials are written
    // explicitly on account mutations; rewriting every user on each snapshot
    // starves signup and wastes database connections.
    if (!process.env.DATABASE_URL && Array.isArray(state.users)) {
      for (const u of state.users) {
        if (u && u.id) void this.saveUserToFirestore(u as CertifiedUser);
      }
    }

    if (process.env.DATABASE_URL) {
      try {
        const ok = await NeonFinancialStore.saveState(state);
        if (ok) return true;
        console.error('[Storage] Neon snapshot was not saved; Firestore fallback is disabled while DATABASE_URL is configured.');
        return false;
      } catch (neonErr) {
        console.error('[Storage] Neon saveState failed; refusing to split financial state across Neon and Firestore:', neonErr);
        return false;
      }
    }
    return await this.saveFinancialStateToFirestore(state);
  }

  private static async saveFinancialStateToFirestore(state: Record<string, any[]>): Promise<boolean> {
    const db = getFirestoreInstance();
    if (!db) return false;
    try {
      const chunkSize = 100;
      const counts: Record<string, number> = {};
      const writes: Promise<any>[] = [];
      for (const [key, rawItems] of Object.entries(state)) {
        const items = this.sanitizeForFirestore(Array.isArray(rawItems) ? rawItems : []);
        const chunkCount = Math.max(1, Math.ceil(items.length / chunkSize));
        counts[key] = chunkCount;
        for (let i = 0; i < chunkCount; i++) {
          const chunkItems = items.slice(i * chunkSize, (i + 1) * chunkSize);
          writes.push(
            setDoc(doc(db, 'certified_financial_state', `${key}_${i}`), {
              key,
              chunk_index: i,
              items: chunkItems,
              updated_at: new Date().toISOString()
            }).catch(e => {
              console.warn(`[Storage] Chunk write failed for ${key}_${i}:`, e);
              throw e;
            })
          );
        }
      }
      await Promise.all(writes);
      await setDoc(doc(db, 'certified_financial_state', 'meta'), {
        schema_version: 1, chunk_counts: counts, updated_at: new Date().toISOString()
      });
      return true;
    } catch (err) {
      console.error('[Storage] Error saving financial state snapshot to Firestore:', err);
      return false;
    }
  }

  /**
   * Restore the latest persisted financial state snapshot from Disk first, then Firestore.
   */
  public static async loadFinancialState(): Promise<Record<string, any[]> | null> {
    // Check disk first for instant response
    const diskState = this.loadFinancialStateFromDisk();
    const diskUsers = this.loadUsersFromDisk();

    let mergedState: Record<string, any[]> = diskState || {};
    if (diskUsers && diskUsers.length > 0) {
      mergedState.users = diskUsers;
    }

    if (process.env.DATABASE_URL) {
      const neonState = await NeonFinancialStore.loadState();
      if (neonState) {
        // Neon is the canonical financial snapshot, but PIN credentials may also
        // exist in Firestore's certified_users collection from earlier releases.
        // Merge both stores before returning so a valid account is never hidden
        // merely because the Neon snapshot already exists.
        const combinedUsers = new Map<string, CertifiedUser>();
        for (const user of (mergedState.users || []) as CertifiedUser[]) {
          if (user?.id) combinedUsers.set(user.id, user);
        }
        for (const user of ((neonState.users || []) as CertifiedUser[])) {
          if (user?.id) combinedUsers.set(user.id, user);
        }
        try {
          const dedicatedNeonUsers = await NeonFinancialStore.loadUsers();
          for (const user of (dedicatedNeonUsers || []) as CertifiedUser[]) {
            if (user?.id) combinedUsers.set(user.id, user);
          }
        } catch (err) {
          console.warn('[Storage] Neon dedicated-user merge notice:', err);
        }
        try {
          const firestoreUsers = await this.loadUsersFromFirestore();
          for (const user of (firestoreUsers || [])) {
            if (user?.id) combinedUsers.set(user.id, user);
          }
        } catch (err) {
          console.warn('[Storage] Firestore user merge notice while loading Neon state:', err);
        }
        return {
          ...mergedState,
          ...neonState,
          users: Array.from(combinedUsers.values())
        };
      }
    }

    if (process.env.DATABASE_URL) {
      try {
        const dedicatedNeonUsers = await NeonFinancialStore.loadUsers();
        if (dedicatedNeonUsers?.length) {
          const combinedUsers = new Map<string, CertifiedUser>();
          for (const user of [...((mergedState.users || []) as CertifiedUser[]), ...(dedicatedNeonUsers as CertifiedUser[])]) {
            if (user?.id) combinedUsers.set(user.id, user);
          }
          mergedState.users = Array.from(combinedUsers.values());
        }
      } catch (err) {
        console.warn('[Storage] Neon dedicated-user load notice:', err);
      }
    }

    try {
      const firestoreState = await this.loadFinancialStateFromFirestore();
      if (firestoreState) {
        // Merge with disk state
        const combinedUsers = [...(mergedState.users || [])];
        const seenUserIds = new Set(combinedUsers.map((u: any) => u.id));
        (firestoreState.users || []).forEach((u: any) => {
          if (!seenUserIds.has(u.id)) {
            combinedUsers.push(u);
            seenUserIds.add(u.id);
          }
        });
        mergedState = { ...firestoreState, ...mergedState, users: combinedUsers };
      }

      // Also check certified_users collection
      const firestoreUsers = await this.loadUsersFromFirestore();
      if (firestoreUsers && firestoreUsers.length > 0) {
        const combinedUsers = [...(mergedState.users || [])];
        const seenUserIds = new Set(combinedUsers.map((u: any) => u.id));
        firestoreUsers.forEach((u: any) => {
          if (!seenUserIds.has(u.id)) {
            combinedUsers.push(u);
            seenUserIds.add(u.id);
          }
        });
        mergedState.users = combinedUsers;
      }
    } catch (e) {
      console.warn('[Storage] Firestore financial load notice:', e);
    }

    return Object.keys(mergedState).length > 0 ? mergedState : null;
  }

  private static async loadFinancialStateFromFirestore(): Promise<Record<string, any[]> | null> {
    const db = getFirestoreInstance();
    if (!db) return null;
    try {
      const metaSnap = await getDoc(doc(db, 'certified_financial_state', 'meta'));
      if (!metaSnap.exists()) return null;
      const counts = metaSnap.data().chunk_counts || {};
      const result: Record<string, any[]> = {};
      for (const [key, rawCount] of Object.entries(counts)) {
        const count = Number(rawCount) || 0;
        const snapshots = await Promise.all(Array.from({ length: count }, (_, i) =>
          getDoc(doc(db, 'certified_financial_state', `${key}_${i}`))
        ));
        result[key] = snapshots.flatMap(snapshot => {
          if (!snapshot.exists()) return [];
          const items = snapshot.data().items;
          return Array.isArray(items) ? items : [];
        });
      }
      return result;
    } catch (err) {
      console.error('[Storage] Error loading financial state snapshot:', err);
      return null;
    }
  }

  /**
   * Append a financial transaction to both local disk and Cloud Firestore.
   */
  public static async appendFinancialTransaction(transaction: Transaction): Promise<boolean> {
    // 1. Immediately append to disk
    try {
      const existingTxs = this.loadTransactionsFromDisk() || [];
      if (!existingTxs.some(t => t.id === transaction.id)) {
        this.saveTransactionsToDisk([transaction, ...existingTxs].slice(0, 5000));
      }
    } catch (diskErr) {
      console.warn('[Storage] Disk append transaction notice:', diskErr);
    }

    if (process.env.DATABASE_URL) {
      try {
        const ok = await NeonFinancialStore.appendTransaction(transaction);
        if (ok) return true;
        console.error('[Storage] Neon ledger append was not confirmed; Firestore fallback is disabled while DATABASE_URL is configured.');
        return false;
      } catch (neonErr) {
        console.error('[Storage] Neon appendTransaction failed; refusing to split the ledger across Neon and Firestore:', neonErr);
        return false;
      }
    }
    return await this.appendFinancialTransactionToFirestore(transaction);
  }

  private static async appendFinancialTransactionToFirestore(transaction: Transaction): Promise<boolean> {
    const db = getFirestoreInstance();
    if (!db) return false;
    try {
      const ref = doc(db, 'certified_financial_ledger', transaction.id);
      await runTransaction(db, async (ledgerTx) => {
        const existing = await ledgerTx.get(ref);
        if (existing.exists()) return;
        const sanitized = this.sanitizeForFirestore({
          ...transaction,
          immutable: true,
          ledger_version: 1,
          persisted_at: new Date().toISOString()
        });
        ledgerTx.set(ref, sanitized);
      });
      return true;
    } catch (err) {
      console.error('[Storage] Error appending immutable financial transaction to Firestore:', err);
      return false;
    }
  }

  /**
   * Restore the complete append-only financial ledger.
   */
  public static async loadFinancialTransactions(): Promise<Transaction[]> {
    // Load from disk first
    const diskTxs = this.loadTransactionsFromDisk() || [];

    if (process.env.DATABASE_URL) {
      try {
        const txs = await NeonFinancialStore.loadTransactions();
        if (txs && txs.length > 0) {
          const combined = [...txs];
          const seen = new Set(combined.map(t => t.id));
          diskTxs.forEach(t => { if (!seen.has(t.id)) combined.push(t); });
          return combined.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        }
      } catch (e) {
        console.warn('[Storage] Neon loadTransactions notice:', e);
      }
    }

    try {
      const firestoreTxs = await this.loadFinancialTransactionsFromFirestore();
      const combined = [...diskTxs];
      const seen = new Set(combined.map(t => t.id));
      firestoreTxs.forEach(t => {
        if (!seen.has(t.id)) {
          combined.push(t);
          seen.add(t.id);
        }
      });
      const sorted = combined.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      // Sync disk cache
      if (sorted.length > diskTxs.length) {
        this.saveTransactionsToDisk(sorted);
      }
      return sorted;
    } catch (e) {
      return diskTxs;
    }
  }

  private static async loadFinancialTransactionsFromFirestore(): Promise<Transaction[]> {
    const db = getFirestoreInstance();
    if (!db) return [];
    try {
      const snapshot = await getDocs(collection(db, 'certified_financial_ledger'));
      return snapshot.docs.map(snap => snap.data() as Transaction)
        .filter(tx => !!tx?.id && !!tx?.created_at)
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    } catch (err) {
      console.error('[Storage] Error loading immutable financial ledger:', err);
      return [];
    }
  }

  // ==========================================
  // COMPANIES & OPPORTUNITY CHAIN DISK PERSISTENCE
  // ==========================================

  public static saveCompaniesToDisk(companies: Company[]): boolean {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const tmpFile = `${COMPANIES_FILE}.tmp_${Date.now()}`;
      fs.writeFileSync(tmpFile, JSON.stringify(companies, null, 2), 'utf-8');
      fs.renameSync(tmpFile, COMPANIES_FILE);
      return true;
    } catch (err) {
      console.error('[Storage] Error saving companies to disk:', err);
      return false;
    }
  }

  public static loadCompaniesFromDisk(): Company[] | null {
    try {
      if (!fs.existsSync(COMPANIES_FILE)) return null;
      const data = fs.readFileSync(COMPANIES_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        return parsed;
      }
      return null;
    } catch (err) {
      console.error('[Storage] Error loading companies from disk:', err);
      return null;
    }
  }

  public static saveChainToDisk(chain: CompleteOpportunityChain): boolean {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const tmpFile = `${CHAIN_FILE}.tmp_${Date.now()}`;
      fs.writeFileSync(tmpFile, JSON.stringify(chain, null, 2), 'utf-8');
      fs.renameSync(tmpFile, CHAIN_FILE);
      return true;
    } catch (err) {
      console.error('[Storage] Error saving chain to disk:', err);
      return false;
    }
  }

  public static loadChainFromDisk(): CompleteOpportunityChain | null {
    try {
      if (!fs.existsSync(CHAIN_FILE)) return null;
      const data = fs.readFileSync(CHAIN_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      if (parsed && Array.isArray(parsed.companies) && parsed.companies.length > 0) {
        return parsed;
      }
      return null;
    } catch (err) {
      console.error('[Storage] Error loading chain from disk:', err);
      return null;
    }
  }

  public static async saveCompaniesToFirestore(companies: Company[]): Promise<boolean> {
    const db = getFirestoreInstance();
    if (!db) return false;

    if (this.isSyncingToFirestore) {
      return false;
    }

    this.isSyncingToFirestore = true;
    try {
      const CHUNK_SIZE = 200;
      const chunks: Company[][] = [];
      for (let i = 0; i < companies.length; i += CHUNK_SIZE) {
        chunks.push(companies.slice(i, i + CHUNK_SIZE));
      }

      const metaRef = doc(db, 'certified_company_catalog', 'meta');
      await setDoc(metaRef, {
        total_companies: companies.length,
        total_chunks: chunks.length,
        chunk_size: CHUNK_SIZE,
        updated_at: new Date().toISOString(),
        version: '3.0.0',
        author: "CERTIFIED"
      });

      const writePromises = chunks.map((chunk, idx) => {
        const chunkRef = doc(db, 'certified_company_catalog', `chunk_${idx}`);
        return setDoc(chunkRef, {
          chunk_index: idx,
          count: chunk.length,
          updated_at: new Date().toISOString(),
          companies: chunk
        });
      });

      await Promise.all(writePromises);
      return true;
    } catch (err) {
      console.error('[Storage] Error saving companies to Cloud Firestore:', err);
      return false;
    } finally {
      this.isSyncingToFirestore = false;
    }
  }

  public static async loadCompaniesFromFirestore(): Promise<Company[] | null> {
    const db = getFirestoreInstance();
    if (!db) return null;

    try {
      const metaRef = doc(db, 'certified_company_catalog', 'meta');
      const metaSnap = await getDoc(metaRef);

      if (!metaSnap.exists()) {
        await setDoc(metaRef, {
          total_companies: 0,
          total_chunks: 0,
          chunk_size: 200,
          updated_at: new Date().toISOString(),
          version: '3.0.0',
          catalog_reset_version: COMPANY_CATALOG_RESET_VERSION,
          author: "CERTIFIED"
        });
        return [];
      }

      const metaData = metaSnap.data();
      if (metaData.catalog_reset_version !== COMPANY_CATALOG_RESET_VERSION) {
        await setDoc(metaRef, {
          total_companies: 0,
          total_chunks: 0,
          chunk_size: 200,
          updated_at: new Date().toISOString(),
          version: '3.0.0',
          catalog_reset_version: COMPANY_CATALOG_RESET_VERSION,
          author: "CERTIFIED"
        });
        return [];
      }
      const totalChunks = metaData.total_chunks || 0;
      if (totalChunks <= 0) return null;

      const chunkPromises = [];
      for (let i = 0; i < totalChunks; i++) {
        const chunkRef = doc(db, 'certified_company_catalog', `chunk_${i}`);
        chunkPromises.push(getDoc(chunkRef));
      }

      const chunkSnaps = await Promise.all(chunkPromises);
      const allCompanies: Company[] = [];

      for (const snap of chunkSnaps) {
        if (snap.exists()) {
          const chunkData = snap.data();
          if (Array.isArray(chunkData.companies)) {
            allCompanies.push(...chunkData.companies);
          }
        }
      }

      if (allCompanies.length > 0) {
        this.saveCompaniesToDisk(allCompanies);
        return allCompanies;
      }

      return null;
    } catch (err) {
      console.error('[Storage] Error loading companies from Cloud Firestore:', err);
      return null;
    }
  }

  public static async hydrateInitialCompanies(seedCompanies: Company[] = []): Promise<{
    companies: Company[];
    source: 'disk' | 'firestore' | 'seed';
  }> {
    const diskCompanies = this.loadCompaniesFromDisk();
    if (diskCompanies !== null) {
      return { companies: diskCompanies, source: 'disk' };
    }

    try {
      const firestoreCompanies = await this.loadCompaniesFromFirestore();
      if (firestoreCompanies && firestoreCompanies.length > seedCompanies.length) {
        return { companies: firestoreCompanies, source: 'firestore' };
      }
    } catch (err) {
      console.warn('[Storage] Firestore startup check encountered error:', err);
    }

    return { companies: seedCompanies, source: 'seed' };
  }
}
