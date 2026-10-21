import crypto from 'node:crypto';
import { Transaction, Receipt } from '../types.js';
import { masterDb } from './db.js';

interface SimulatedParticipant {
  id: string;
  username: string;
  displayName: string;
  code: string;
  email: string;
}

const SIMULATED_PARTICIPANTS: SimulatedParticipant[] = [
  { id: 'usr_alex', username: 'alex.creator', displayName: 'Alexandre Laurent', code: 'CR-8842', email: 'alex.laurent@certified.network' },
  { id: 'usr_elena', username: 'elena.design', displayName: 'Elena Rostova', code: 'CR-3910', email: 'elena.rostova@certified.network' },
  { id: 'usr_marcus', username: 'marcus.sound', displayName: 'Marcus Vance', code: 'CR-7721', email: 'marcus.vance@certified.network' },
  { id: 'usr_charlotte', username: 'charlotte.venture', displayName: 'Charlotte Dubois', code: 'CR-1194', email: 'charlotte.dubois@certified.network' },
  { id: 'usr_zenith', username: 'zenith.tech', displayName: 'Zenith Enterprise Desk', code: 'CR-5520', email: 'treasury@zenith-orbital.example.jp' },
  { id: 'usr_maya', username: 'maya.arch', displayName: 'Maya Lin Architect', code: 'CR-4022', email: 'maya.lin@bioclimatic.studio' },
  { id: 'usr_hiroshi', username: 'hiroshi.media', displayName: 'Hiroshi Sato', code: 'CR-6119', email: 'hiroshi.sato@tokyo-creative.jp' },
  { id: 'usr_amara', username: 'amara.studio', displayName: 'Amara Diallo', code: 'CR-3305', email: 'amara.diallo@afro-futurism.org' },
  { id: 'usr_sofia', username: 'sofia.motion', displayName: 'Sofia Rossi', code: 'CR-8291', email: 'sofia.rossi@motion-craft.it' },
  { id: 'usr_liam', username: 'liam.code', displayName: 'Liam O’Connor', code: 'CR-5178', email: 'liam.oc@react-core.ie' }
];

const P2P_MEMOS = [
  "Règlement livrable design UI 3D & charte graphique",
  "Acompte production audio & mastering spatial 96kHz",
  "Prestation motion design & modélisation architecturale",
  "Honoraires mission freelance React & WebGL",
  "Paiement shooting éditorial & retouches haute fidélité",
  "Virement P2P instantané sans commission (0.00% frais)",
  "Prestation conseil en stratégie de marque & UX",
  "Règlement sprint développement application mobile",
  "Versement honoraires direction créative & typographie",
  "Paiement composition musicale & sound design interactif"
];

const CURRENCY_PAIRS = [
  { from: 'USD', to: 'FCFA', rate: 585.936, min: 20, max: 1500 },
  { from: 'EUR', to: 'USD', rate: 1.138, min: 50, max: 2000 },
  { from: 'CTR', to: 'FCFA', rate: 1000.0, min: 10, max: 500 },
  { from: 'FCFA', to: 'CTR', rate: 0.001, min: 50000, max: 1000000 },
  { from: 'GBP', to: 'EUR', rate: 1.164, min: 30, max: 800 },
  { from: 'USD', to: 'EUR', rate: 0.878, min: 50, max: 1200 },
  { from: 'XAF', to: 'USD', rate: 0.001706, min: 25000, max: 500000 },
  { from: 'USD', to: 'CTR', rate: 0.5859, min: 50, max: 500 },
  { from: 'USD', to: 'JPY', rate: 158.37, min: 50, max: 600 }
];

export class TransactionSimulationEngine {
  private static ticker: NodeJS.Timeout | null = null;
  private static isRunning = false;

  private static generateHash(id: string, amount: number, curr: string, senderCode: string, recipientCode: string): string {
    const raw = `${id}:${amount}:${curr}:${senderCode}:${recipientCode}:${Date.now()}`;
    return '0x' + crypto.createHash('sha256').update(raw).digest('hex');
  }

  /**
   * Generates a single simulated P2P transfer or Currency Swap
   */
  public static generateSimulatedTransaction(typeChoice?: 'SWAP' | 'TRANSFER_P2P'): { transaction: Transaction; receipt: Receipt } {
    const isSwap = typeChoice ? typeChoice === 'SWAP' : Math.random() < 0.45;
    const now = new Date();

    if (isSwap) {
      // Currency Swap Simulation
      const senderIdx = Math.floor(Math.random() * SIMULATED_PARTICIPANTS.length);
      const sender = SIMULATED_PARTICIPANTS[senderIdx];
      const pair = CURRENCY_PAIRS[Math.floor(Math.random() * CURRENCY_PAIRS.length)];
      
      const rawAmount = pair.min + Math.random() * (pair.max - pair.min);
      const isIntegerCurrency = ['FCFA', 'XAF', 'XOF', 'CTR', 'JPY'].includes(pair.from);
      const sourceAmount = isIntegerCurrency ? Math.round(rawAmount) : Math.round(rawAmount * 100) / 100;
      
      const destInteger = ['FCFA', 'XAF', 'XOF', 'CTR', 'JPY'].includes(pair.to);
      const destinationAmount = destInteger
        ? Math.round(sourceAmount * pair.rate)
        : Math.round(sourceAmount * pair.rate * 100) / 100;

      const txId = `tx_sim_swap_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
      const receiptHash = this.generateHash(txId, sourceAmount, pair.from, sender.code, sender.code);

      const tx: Transaction = {
        id: txId,
        type: 'SWAP',
        status: 'COMPLETED',
        sender_user_id: sender.id,
        sender_username: sender.username,
        sender_display_name: sender.displayName,
        sender_code: sender.code,
        sender_email: sender.email,
        source_currency: pair.from,
        destination_currency: pair.to,
        source_amount: sourceAmount,
        destination_amount: destinationAmount,
        exchange_rate: pair.rate,
        fee_amount: 0.0,
        fee_currency: pair.from,
        memo: `Conversion Instantanée (Swap 0% FX) : ${sourceAmount.toLocaleString()} ${pair.from} → ${destinationAmount.toLocaleString()} ${pair.to}`,
        receipt_hash: receiptHash,
        metadata: {
          rate: pair.rate,
          rate_str: `1 ${pair.from} = ${pair.rate} ${pair.to}`,
          guarantee: '0.00% Commission • Taux Officiel Multi-Devises',
          demo: true,
          demo_label: 'SIMULATED DEMO ACTIVITY',
          non_financial_demo: true,
          is_simulated_network_flow: true,
          execution_layer: 'SIMULATED DEMO LEDGER (NO REAL FUNDS)'
        },
        created_at: now.toISOString()
      };

      const receipt: Receipt = {
        receipt_id: `REC-SWAP-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`,
        transaction_id: txId,
        type: 'SWAP',
        timestamp: now.toISOString(),
        amount: sourceAmount,
        currency: pair.from,
        source_currency: pair.from,
        destination_currency: pair.to,
        destination_amount: destinationAmount,
        exchange_rate: pair.rate,
        sender_identifier: `@${sender.username}`,
        sender_name: sender.displayName,
        sender_code: sender.code,
        recipient_identifier: `@${sender.username}`,
        recipient_name: sender.displayName,
        recipient_code: sender.code,
        fee_guarantee: '0.00% Frais • Taux Spot Garanti',
        cryptographic_hash: receiptHash,
        digital_seal: `SEAL-${crypto.randomBytes(8).toString('hex').toUpperCase()}`,
        notes: `SIMULATION / DÉMONSTRATION — conversion de change fictive ; aucun fonds réel déplacé.`
      };

      masterDb.addTransactionWithReceipt(tx, receipt);
      return { transaction: tx, receipt };
    } else {
      // P2P Transfer Simulation
      const senderIdx = Math.floor(Math.random() * SIMULATED_PARTICIPANTS.length);
      let recipientIdx = Math.floor(Math.random() * SIMULATED_PARTICIPANTS.length);
      while (recipientIdx === senderIdx) {
        recipientIdx = Math.floor(Math.random() * SIMULATED_PARTICIPANTS.length);
      }
      const sender = SIMULATED_PARTICIPANTS[senderIdx];
      const recipient = SIMULATED_PARTICIPANTS[recipientIdx];

      const p2pCurrencies = ['USD', 'EUR', 'FCFA', 'CTR', 'GBP', 'XAF'];
      const currency = p2pCurrencies[Math.floor(Math.random() * p2pCurrencies.length)];
      
      let amount = 100;
      if (currency === 'FCFA' || currency === 'XAF') {
        const fcfaPresets = [25000, 50000, 100000, 150000, 250000, 450000, 750000];
        amount = fcfaPresets[Math.floor(Math.random() * fcfaPresets.length)];
      } else if (currency === 'CTR') {
        const ctrPresets = [25, 50, 100, 250, 500, 1000, 1500];
        amount = ctrPresets[Math.floor(Math.random() * ctrPresets.length)];
      } else if (currency === 'GBP') {
        const gbpPresets = [35, 75, 120, 250, 450];
        amount = gbpPresets[Math.floor(Math.random() * gbpPresets.length)];
      } else if (currency === 'EUR') {
        const eurPresets = [45, 80, 150, 300, 650, 1200];
        amount = eurPresets[Math.floor(Math.random() * eurPresets.length)];
      } else {
        const usdPresets = [50, 120, 250, 450, 800, 1500];
        amount = usdPresets[Math.floor(Math.random() * usdPresets.length)];
      }

      const memo = P2P_MEMOS[Math.floor(Math.random() * P2P_MEMOS.length)];
      const txId = `tx_sim_p2p_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
      const receiptHash = this.generateHash(txId, amount, currency, sender.code, recipient.code);

      const tx: Transaction = {
        id: txId,
        type: 'TRANSFER_P2P',
        status: 'COMPLETED',
        sender_user_id: sender.id,
        sender_username: sender.username,
        sender_display_name: sender.displayName,
        sender_code: sender.code,
        sender_email: sender.email,
        recipient_user_id: recipient.id,
        recipient_username: recipient.username,
        recipient_display_name: recipient.displayName,
        recipient_code: recipient.code,
        recipient_email: recipient.email,
        source_currency: currency,
        destination_currency: currency,
        source_amount: amount,
        destination_amount: amount,
        exchange_rate: 1.0,
        fee_amount: 0.0,
        fee_currency: currency,
        memo,
        receipt_hash: receiptHash,
        metadata: {
          guarantee: '0.00% Frais • Virement P2P Immédiat',
          demo: true,
          demo_label: 'SIMULATED DEMO ACTIVITY',
          non_financial_demo: true,
          is_simulated_network_flow: true,
          settlement_rail: 'SIMULATED DEMO LEDGER (NO REAL FUNDS)'
        },
        created_at: now.toISOString()
      };

      const receipt: Receipt = {
        receipt_id: `REC-P2P-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`,
        transaction_id: txId,
        type: 'TRANSFER_P2P',
        timestamp: now.toISOString(),
        amount,
        currency,
        source_currency: currency,
        destination_currency: currency,
        destination_amount: amount,
        exchange_rate: 1.0,
        sender_identifier: `@${sender.username}`,
        sender_name: sender.displayName,
        sender_code: sender.code,
        recipient_identifier: `@${recipient.username}`,
        recipient_name: recipient.displayName,
        recipient_code: recipient.code,
        fee_guarantee: '0.00% de Frais • 100% Intégral au Destinataire',
        cryptographic_hash: receiptHash,
        digital_seal: `SEAL-${crypto.randomBytes(8).toString('hex').toUpperCase()}`,
        notes: `Transfert de fonds direct exécuté entre membres certifiés avec confirmation immédiate.`
      };

      masterDb.addTransactionWithReceipt(tx, receipt);
      return { transaction: tx, receipt };
    }
  }

  /**
   * Generates a batch of recent historical simulated transactions (across past 48 hours)
   * to ensure the ledger and receipts view is populated immediately on boot.
   */
  public static seedInitialHistory(count = 14): void {
    const existing = masterDb.getTransactionHistory();
    // If we already have ample transactions, only add a few if needed
    if (existing.length >= count) return;

    const needed = count - existing.length;
    for (let i = 0; i < needed; i++) {
      // Space them backward in time
      const minutesAgo = (needed - i) * 75 + Math.floor(Math.random() * 45);
      const pastDate = new Date(Date.now() - minutesAgo * 60 * 1000);
      
      const { transaction, receipt } = this.generateSimulatedTransaction();
      transaction.created_at = pastDate.toISOString();
      receipt.timestamp = pastDate.toISOString();
    }
    console.log(`[Simulator] Seeded ${needed} realistic historical P2P & currency swap transactions into ledger.`);
  }

  /**
   * Starts live background simulation generating a new transaction periodically
   */
  public static startSimulationTicker(intervalMs = 22000): void {
    if (this.isRunning) return;
    this.isRunning = true;
    this.seedInitialHistory(12);

    const scheduleNext = () => {
      // Add small jitter (+/- 5 seconds) to make it look organic
      const jitter = (Math.random() - 0.5) * 8000;
      const delay = Math.max(12000, intervalMs + jitter);

      this.ticker = setTimeout(() => {
        try {
          const { transaction } = this.generateSimulatedTransaction();
          console.log(`[Simulator] Live network transaction generated: ${transaction.type} (${transaction.source_amount} ${transaction.source_currency})`);
        } catch (err) {
          console.warn('[Simulator] Error in periodic simulation tick:', err);
        }
        if (this.isRunning) {
          scheduleNext();
        }
      }, delay);
    };

    scheduleNext();
    console.log('[Simulator] Live transaction simulation ticker active (generating P2P transfers & swaps).');
  }

  public static stopSimulationTicker(): void {
    this.isRunning = false;
    if (this.ticker) {
      clearTimeout(this.ticker);
      this.ticker = null;
    }
  }
}
