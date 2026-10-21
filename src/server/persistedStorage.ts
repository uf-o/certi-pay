import fs from 'fs';
import path from 'path';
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
const COMPANY_CATALOG_RESET_VERSION = '2026-10-06-custom-only-v1';

// Ensure local data directory exists
if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (e) {
    console.error('[Storage] Failed to create data directory:', e);
  }
}

export class PersistedStorageManager {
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
  // NEON PERSISTENCE: USERS
  // ==========================================

  public static async saveUserToNeon(user: CertifiedUser): Promise<boolean> {
    const saved = await NeonFinancialStore.saveUser({ ...user, updated_at: new Date().toISOString() } as any);
    if (!saved) console.error('[Storage] Neon did not confirm account persistence.');
    return saved;
  }


  public static async loadUsersFromNeon(): Promise<CertifiedUser[] | null> {
    return await NeonFinancialStore.loadUsers() as CertifiedUser[] | null;
  }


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

  public static async savePaymentLinkToNeon(link: PaymentLink): Promise<boolean> {
    const existing = await NeonFinancialStore.loadCollection<PaymentLink[]>('payment_links') || [];
    const byToken = new Map(existing.filter(item => item?.token).map(item => [item.token, item]));
    byToken.set(link.token, { ...link, updated_at: new Date().toISOString() } as PaymentLink);
    return NeonFinancialStore.saveCollection('payment_links', Array.from(byToken.values()));
  }


  public static async loadPaymentLinksFromNeon(): Promise<PaymentLink[] | null> {
    return await NeonFinancialStore.loadCollection<PaymentLink[]>('payment_links');
  }


  public static async saveFinancialState(state: Record<string, any[]>): Promise<boolean> {
    // Disk is a local recovery cache; Neon is the only authoritative persistence layer.
    this.saveFinancialStateToDisk(state);
    if (Array.isArray(state.users)) this.saveUsersToDisk(state.users as CertifiedUser[]);
    if (Array.isArray(state.paymentLinks)) this.savePaymentLinksToDisk(state.paymentLinks.map((p: any) => p.value || p));
    if (!process.env.DATABASE_URL) {
      console.error('[Storage] DATABASE_URL is required. No fallback persistence is available.');
      return false;
    }
    return NeonFinancialStore.saveState(state);
  }





  public static async loadFinancialState(): Promise<Record<string, any[]> | null> {
    const diskState = this.loadFinancialStateFromDisk() || {};
    const diskUsers = this.loadUsersFromDisk() || [];
    const neonState = process.env.DATABASE_URL ? await NeonFinancialStore.loadState() : null;
    const dedicatedUsers = process.env.DATABASE_URL ? (await NeonFinancialStore.loadUsers() || []) as CertifiedUser[] : [];
    const combinedUsers = new Map<string, CertifiedUser>();
    for (const user of [...((diskState.users || []) as CertifiedUser[]), ...diskUsers, ...((neonState?.users || []) as CertifiedUser[]), ...dedicatedUsers]) {
      if (user?.id) combinedUsers.set(user.id, user);
    }
    if (neonState) {
      const result = { ...diskState, ...neonState };
      result.users = Array.from(combinedUsers.values());
      try {
        const links = await NeonFinancialStore.loadCollection<PaymentLink[]>('payment_links');
        if (links?.length) result.paymentLinks = links.map(link => ({ key: link.token, value: link }));
      } catch (err) {
        console.warn('[Storage] Could not load the supplemental Neon payment-link collection; retaining the financial snapshot copy.', err);
      }
      return result;
    }
    if (Object.keys(diskState).length || combinedUsers.size) return { ...diskState, users: Array.from(combinedUsers.values()) };
    return null;
  }





  public static async appendFinancialTransaction(transaction: Transaction): Promise<boolean> {
    try {
      const cached = this.loadTransactionsFromDisk() || [];
      if (!cached.some(t => t.id === transaction.id)) this.saveTransactionsToDisk([transaction, ...cached].slice(0, 5000));
    } catch (err) { console.warn('[Storage] Local transaction cache update notice:', err); }
    if (!process.env.DATABASE_URL) {
      console.error('[Storage] DATABASE_URL is required to append to the financial ledger.');
      return false;
    }
    return NeonFinancialStore.appendTransaction(transaction);
  }





  public static async loadFinancialTransactions(): Promise<Transaction[]> {
    const diskTxs = this.loadTransactionsFromDisk() || [];
    if (!process.env.DATABASE_URL) return diskTxs;
    const neonTxs = await NeonFinancialStore.loadTransactions();
    const combined = [...neonTxs];
    if (combined.length === 0) return diskTxs;
    const seen = new Set(combined.map(tx => tx.id));
    for (const tx of diskTxs) if (!seen.has(tx.id)) { combined.push(tx); seen.add(tx.id); }
    const sorted = combined.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    if (sorted.length > diskTxs.length) this.saveTransactionsToDisk(sorted);
    return sorted;
  }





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

  public static async saveCompaniesToNeon(companies: Company[]): Promise<boolean> {
    this.saveCompaniesToDisk(companies);
    if (!process.env.DATABASE_URL) {
      console.error('[Storage] DATABASE_URL is required to persist the company catalog.');
      return false;
    }
    return NeonFinancialStore.saveCollection('company_catalog', {
      version: '3.0.0', catalog_reset_version: COMPANY_CATALOG_RESET_VERSION,
      author: 'CERTIFIED', updated_at: new Date().toISOString(), companies
    });
  }


  public static async loadCompaniesFromNeon(): Promise<Company[] | null> {
    if (!process.env.DATABASE_URL) return null;
    const catalog = await NeonFinancialStore.loadCollection<{ companies?: Company[]; catalog_reset_version?: string }>('company_catalog');
    if (!catalog || !Array.isArray(catalog.companies)) return null;
    this.saveCompaniesToDisk(catalog.companies);
    return catalog.companies;
  }


  public static async hydrateInitialCompanies(seedCompanies: Company[] = []): Promise<{
    companies: Company[];
    source: 'disk' | 'neon' | 'seed';
  }> {
    // Shared Neon data takes precedence so every user sees the same catalog.
    try {
      const neonCompanies = await this.loadCompaniesFromNeon();
      if (neonCompanies !== null) return { companies: neonCompanies, source: 'neon' };
    } catch (err) {
      console.warn('[Storage] Neon startup check encountered error:', err);
    }

    const diskCompanies = this.loadCompaniesFromDisk();
    if (diskCompanies !== null) return { companies: diskCompanies, source: 'disk' };
    return { companies: seedCompanies, source: 'seed' };
  }
}
