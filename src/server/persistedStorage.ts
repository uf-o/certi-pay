import fs from 'fs';
import path from 'path';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, setDoc, getDoc, collection, getDocs, runTransaction } from 'firebase/firestore';
import { Company, Transaction } from '../types.js';
import { CompleteOpportunityChain } from '../data/opportunityChainGenerator.js';
import { NeonFinancialStore } from './neonFinancialStore.js';

// Resolve project data directory
const DATA_DIR = path.resolve(process.cwd(), 'data');
const COMPANIES_FILE = path.resolve(DATA_DIR, 'persisted_companies.json');
const CHAIN_FILE = path.resolve(DATA_DIR, 'persisted_opportunity_chain.json');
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
  private static isFirestoreQuotaExhausted = false;

  /**
   * Persist mutable financial state in versioned Firestore chunks so account data
   * survives ephemeral hosting containers, redeployments, and server restarts.
   */
  public static async saveFinancialState(state: Record<string, any[]>): Promise<boolean> {
    if (process.env.DATABASE_URL) {
      try {
        const ok = await NeonFinancialStore.saveState(state);
        if (ok) return true;
      } catch (neonErr) {
        console.warn('[Storage] Neon saveState failed, falling back to Firestore:', neonErr);
      }
    }
    return await this.saveFinancialStateToFirestore(state);
  }

  private static sanitizeForFirestore<T>(val: T): T {
    return JSON.parse(JSON.stringify(val, (_, v) => (v === undefined ? null : v)));
  }

  private static async saveFinancialStateToFirestore(state: Record<string, any[]>): Promise<boolean> {
    if (this.isFirestoreQuotaExhausted) {
      return false;
    }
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
              const msg = String(e?.message || e || '');
              if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('Quota limit exceeded') || e?.code === 8) {
                this.isFirestoreQuotaExhausted = true;
              }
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
    } catch (err: any) {
      const msg = String(err?.message || err || '');
      if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('Quota limit exceeded') || err?.code === 8) {
        this.isFirestoreQuotaExhausted = true;
        console.warn('[Storage] Firestore free-tier write quota reached. State safely maintained in memory and local storage snapshots.');
        return false;
      }
      console.error('[Storage] Error saving financial state snapshot:', err);
      return false;
    }
  }

  /** Restore the latest persisted financial state snapshot from Firestore. */
  public static async loadFinancialState(): Promise<Record<string, any[]> | null> {
    if (process.env.DATABASE_URL) {
      const neonState = await NeonFinancialStore.loadState();
      if (neonState) return neonState;
      // Safe lazy migration: only copy the existing Firestore snapshot when Neon
      // has no usable snapshot. Never replace populated Neon state with empty data.
      const legacyState = await this.loadFinancialStateFromFirestore();
      if (legacyState && Object.values(legacyState).some(items => Array.isArray(items) && items.length > 0)) {
        const migrated = await NeonFinancialStore.saveState(legacyState);
        if (migrated) console.log('[Storage] Migrated existing Firestore financial snapshot to Neon.');
        else console.error('[Storage] Legacy financial snapshot loaded but Neon migration failed.');
      }
      return legacyState;
    }
    return this.loadFinancialStateFromFirestore();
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
   * Append a financial transaction to the immutable cloud ledger.
   * Existing transaction IDs are never overwritten.
   */
  public static async appendFinancialTransaction(transaction: Transaction): Promise<boolean> {
    if (process.env.DATABASE_URL) {
      try {
        const ok = await NeonFinancialStore.appendTransaction(transaction);
        if (ok) return true;
      } catch (neonErr) {
        console.warn('[Storage] Neon appendTransaction failed, falling back to Firestore:', neonErr);
      }
    }
    return await this.appendFinancialTransactionToFirestore(transaction);
  }

  private static async appendFinancialTransactionToFirestore(transaction: Transaction): Promise<boolean> {
    if (this.isFirestoreQuotaExhausted) return false;
    const db = getFirestoreInstance();
    if (!db) return false;
    try {
      const ref = doc(db, 'certified_financial_ledger', transaction.id);
      await runTransaction(db, async (ledgerTx) => {
        const existing = await ledgerTx.get(ref);
        if (existing.exists()) return;
        const sanitized = this.sanitizeForFirestore({ ...transaction, immutable: true, ledger_version: 1, persisted_at: new Date().toISOString() });
        ledgerTx.set(ref, sanitized);
      });
      return true;
    } catch (err: any) {
      const msg = String(err?.message || err || '');
      if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('Quota limit exceeded') || err?.code === 8) {
        this.isFirestoreQuotaExhausted = true;
        console.warn('[Storage] Firestore write quota reached during ledger write. Transaction safely recorded in memory.');
        return false;
      }
      console.error('[Storage] Error appending immutable financial transaction:', err);
      return false;
    }
  }

  /**
   * Restore the complete append-only financial ledger after a server restart.
   */
  public static async loadFinancialTransactions(): Promise<Transaction[]> {
    if (process.env.DATABASE_URL) {
      try {
        const txs = await NeonFinancialStore.loadTransactions();
        if (txs && txs.length > 0) return txs;
      } catch (e) {
        console.warn('[Storage] Neon loadTransactions notice:', e);
      }
    }
    return this.loadFinancialTransactionsFromFirestore();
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

  /**
   * Save companies to local disk storage atomically
   */
  public static saveCompaniesToDisk(companies: Company[]): boolean {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const tmpFile = `${COMPANIES_FILE}.tmp_${Date.now()}`;
      fs.writeFileSync(tmpFile, JSON.stringify(companies, null, 2), 'utf-8');
      fs.renameSync(tmpFile, COMPANIES_FILE);
      console.log(`[Storage] Saved ${companies.length} companies to ${COMPANIES_FILE}`);
      return true;
    } catch (err) {
      console.error('[Storage] Error saving companies to disk:', err);
      return false;
    }
  }

  /**
   * Load companies from local disk storage
   */
  public static loadCompaniesFromDisk(): Company[] | null {
    try {
      if (!fs.existsSync(COMPANIES_FILE)) return null;
      const data = fs.readFileSync(COMPANIES_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        console.log(`[Storage] Loaded ${parsed.length} companies from disk (${COMPANIES_FILE})`);
        return parsed;
      }
      return null;
    } catch (err) {
      console.error('[Storage] Error loading companies from disk:', err);
      return null;
    }
  }

  /**
   * Save entire 1000-row Opportunity Chain to disk for instant restoration
   */
  public static saveChainToDisk(chain: CompleteOpportunityChain): boolean {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const tmpFile = `${CHAIN_FILE}.tmp_${Date.now()}`;
      fs.writeFileSync(tmpFile, JSON.stringify(chain, null, 2), 'utf-8');
      fs.renameSync(tmpFile, CHAIN_FILE);
      console.log(`[Storage] Saved Complete Opportunity Chain (${chain.companies.length} rows) to disk`);
      return true;
    } catch (err) {
      console.error('[Storage] Error saving chain to disk:', err);
      return false;
    }
  }

  /**
   * Load entire 1000-row Opportunity Chain from disk
   */
  public static loadChainFromDisk(): CompleteOpportunityChain | null {
    try {
      if (!fs.existsSync(CHAIN_FILE)) return null;
      const data = fs.readFileSync(CHAIN_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      if (parsed && Array.isArray(parsed.companies) && parsed.companies.length > 0) {
        console.log(`[Storage] Loaded Opportunity Chain (${parsed.companies.length} companies) from disk`);
        return parsed;
      }
      return null;
    } catch (err) {
      console.error('[Storage] Error loading chain from disk:', err);
      return null;
    }
  }

  /**
   * Save companies to Cloud Firestore in chunked documents (200 companies per chunk)
   * This guarantees durable cloud persistence surviving container re-creation and updates.
   */
  public static async saveCompaniesToFirestore(companies: Company[]): Promise<boolean> {
    if (this.isFirestoreQuotaExhausted) return false;
    const db = getFirestoreInstance();
    if (!db) return false;

    if (this.isSyncingToFirestore) {
      console.log('[Storage] Firestore sync already in progress, skipping concurrent run');
      return false;
    }

    this.isSyncingToFirestore = true;
    try {
      const CHUNK_SIZE = 200;
      const chunks: Company[][] = [];
      for (let i = 0; i < companies.length; i += CHUNK_SIZE) {
        chunks.push(companies.slice(i, i + CHUNK_SIZE));
      }

      console.log(`[Storage] Writing ${companies.length} companies across ${chunks.length} Firestore chunks...`);

      // Write meta document
      const metaRef = doc(db, 'certified_company_catalog', 'meta');
      await setDoc(metaRef, {
        total_companies: companies.length,
        total_chunks: chunks.length,
        chunk_size: CHUNK_SIZE,
        updated_at: new Date().toISOString(),
        version: '3.0.0',
        author: "ז'אן-כריסטוף (Certified Network)"
      });

      // Write chunk documents in parallel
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
      console.log(`[Storage] Successfully saved ${companies.length} companies to Cloud Firestore collection 'certified_company_catalog'`);
      return true;
    } catch (err: any) {
      const msg = String(err?.message || err || '');
      if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('Quota limit exceeded') || err?.code === 8) {
        this.isFirestoreQuotaExhausted = true;
        console.warn('[Storage] Firestore write quota reached during company catalog sync. Data preserved on disk.');
        return false;
      }
      console.error('[Storage] Error saving companies to Cloud Firestore:', err);
      return false;
    } finally {
      this.isSyncingToFirestore = false;
    }
  }

  /**
   * Load companies from Cloud Firestore catalog
   */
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
        console.log('[Storage] Company catalog initialized empty.');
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
        console.log('[Storage] Company catalog reset migration applied.');
        return [];
      }
      const totalChunks = metaData.total_chunks || 0;
      if (totalChunks <= 0) return null;

      console.log(`[Storage] Fetching ${totalChunks} chunks from Cloud Firestore (total expected: ${metaData.total_companies})...`);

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
        console.log(`[Storage] Successfully restored ${allCompanies.length} companies from Cloud Firestore`);
        // Refresh local disk cache as well
        this.saveCompaniesToDisk(allCompanies);
        return allCompanies;
      }

      return null;
    } catch (err) {
      console.error('[Storage] Error loading companies from Cloud Firestore:', err);
      return null;
    }
  }

  /**
   * Hydrates companies upon server startup.
   * Checks disk first for instant response, then syncs with Cloud Firestore.
   */
  public static async hydrateInitialCompanies(seedCompanies: Company[] = []): Promise<{
    companies: Company[];
    source: 'disk' | 'firestore' | 'seed';
  }> {
    // 1. Check local disk first (instant synchronous-style file read)
    const diskCompanies = this.loadCompaniesFromDisk();
    if (diskCompanies !== null) {
      console.log(`[Storage] Hydrated ${diskCompanies.length} companies directly from local disk`);
      if (process.env.ENABLE_FIRESTORE_CATALOG_SYNC === 'true') {
        setTimeout(() => {
          this.saveCompaniesToFirestore(diskCompanies).catch(e =>
            console.warn('[Storage] Background firestore sync failed:', e)
          );
        }, 3000);
      }
      return { companies: diskCompanies, source: 'disk' };
    }

    // 2. If disk had only seeds or was missing, check Cloud Firestore
    try {
      const firestoreCompanies = await this.loadCompaniesFromFirestore();
      if (firestoreCompanies && firestoreCompanies.length > seedCompanies.length) {
        console.log(`[Storage] Hydrated ${firestoreCompanies.length} companies from Cloud Firestore`);
        return { companies: firestoreCompanies, source: 'firestore' };
      }
    } catch (err) {
      console.warn('[Storage] Firestore startup check encountered error:', err);
    }

    // 3. Fallback to seed companies (and save seed to disk)
    console.log(`[Storage] Using initial ${seedCompanies.length} seed companies`);
    return { companies: seedCompanies, source: 'seed' };
  }
}
