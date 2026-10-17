import { GnapSigner } from './gnapSigner.js';
import { masterDb, isInfiniteUser, SUPERADMIN_MAX_BALANCE } from '../db.js';
import { PersistedStorageManager } from '../persistedStorage.js';
import type { Transaction, Receipt } from '../../types.js';

/**
 * ==============================================================================
 * RAFIKI WEBHOOK HANDLER (RÈGLEMENT ATOMIQUE & FULFILL / REJECT ILPv4)
 * ==============================================================================
 *
 * Écoute et valide les notifications d'événements asynchrones émises par Rafiki :
 * - 'outgoing_payment.completed' : Le destinataire a retourné la pré-image (Fulfill).
 *   -> Action Ledger Interne : Confirmation définitive du débit, archivage du reçu cryptographique.
 *
 * - 'outgoing_payment.failed' : Échec de routage, expiration ou refus (Reject).
 *   -> Action Ledger Interne : Restitution intégrale et immédiate des fonds mis en réserve (Unfreeze).
 */

export interface RafikiWebhookEvent {
  id: string;
  type: 'outgoing_payment.completed' | 'outgoing_payment.failed' | 'incoming_payment.completed';
  data: {
    id: string; // outgoingPaymentId
    walletAddressId: string;
    state?: string;
    error?: string;
    debitAmount?: {
      value: string;
      assetCode: string;
      assetScale: number;
    };
    receiveAmount?: {
      value: string;
      assetCode: string;
      assetScale: number;
    };
    metadata?: {
      certipay_transaction_id?: string;
      destination_rail?: string;
      memo?: string;
    };
  };
}

export class RafikiWebhookHandler {
  private static instance: RafikiWebhookHandler;
  private gnapSigner: GnapSigner;

  private constructor() {
    this.gnapSigner = GnapSigner.getInstance();
  }

  public static getInstance(): RafikiWebhookHandler {
    if (!RafikiWebhookHandler.instance) {
      RafikiWebhookHandler.instance = new RafikiWebhookHandler();
    }
    return RafikiWebhookHandler.instance;
  }

  /**
   * Traite l'événement webhook reçu en provenance de Rafiki
   */
  public async handleWebhookEvent(params: {
    rawPayload: string | Buffer;
    signatureHeader?: string;
    parsedEvent: RafikiWebhookEvent;
  }): Promise<{ success: boolean; actionTaken: string; transactionId?: string; error?: string }> {
    const { rawPayload, signatureHeader, parsedEvent } = params;

    // 1. VÉRIFICATION DE SÉCURITÉ : Validation de l'empreinte cryptographique du webhook
    const isValidSignature = this.gnapSigner.verifyWebhookSignature({
      payload: rawPayload,
      signatureHeader
    });

    if (!isValidSignature && process.env.NODE_ENV === 'production') {
      console.error('[Rafiki Webhook] Rejet du webhook: signature HTTP invalide ou altérée.');
      return { success: false, actionTaken: 'REJECTED_INVALID_SIGNATURE', error: 'Signature invalide' };
    }

    const eventType = parsedEvent.type;
    const eventData = parsedEvent.data;
    const certipayTxId = eventData?.metadata?.certipay_transaction_id;

    console.log(`[Rafiki Webhook] Réception de l’événement ${eventType} (OutgoingPayment: ${eventData?.id}, Ref CERTI-PAY: ${certipayTxId || 'N/A'})`);

    // Recherche de la transaction correspondante dans le ledger interne
    const allTxs: Transaction[] = (masterDb as any).getTransactionHistory();
    let tx: Transaction | undefined;

    if (certipayTxId) {
      tx = (masterDb as any).transactions.get(certipayTxId);
    }
    if (!tx && eventData?.id) {
      tx = allTxs.find(t => t.metadata?.outgoing_payment_id === eventData.id);
    }

    if (!tx) {
      console.warn(`[Rafiki Webhook] Aucune transaction CERTI-PAY en attente pour l'événement ${eventData?.id}`);
      return { success: true, actionTaken: 'IGNORED_TRANSACTION_NOT_FOUND' };
    }

    const user = masterDb.getUser(tx.sender_user_id || '');
    const isInfinite = user ? isInfiniteUser(user) : false;

    // =========================================================================
    // SCÉNARIO A : SUCCÈS CONFIRMÉ PAR LE RÉSEAU ILP (ILPv4 FULFILL)
    // =========================================================================
    if (eventType === 'outgoing_payment.completed') {
      console.log(`[Rafiki Webhook] -> ILPv4 Fulfill confirmé pour Tx ${tx.id}. Débit définitif validé dans le ledger interne.`);
      
      // Mise à jour de la transaction interne
      tx.status = 'COMPLETED';
      tx.metadata = {
        ...tx.metadata,
        ilp_state: 'FULFILLED',
        fulfilled_at: new Date().toISOString(),
        delivered_amount: eventData.receiveAmount?.value,
        broker_settlement: 'FINAL'
      };

      (masterDb as any).transactions.set(tx.id, tx);
      void PersistedStorageManager.appendFinancialTransaction(tx);

      // Génération du reçu officiel certifié
      const receipt = masterDb.createReceiptFromTransaction(tx);

      // Audit log de conformité
      (masterDb as any).logAudit(
        'ILP_OUTGOING_PAYOUT_FULFILLED',
        tx.sender_user_id || 'system',
        `Paiement ILPv4 STREAM de ${tx.source_amount} XAF livré avec succès vers ${tx.metadata?.destination_network || 'réseau partenaire'} (Tx: ${tx.id})`
      );

      return {
        success: true,
        actionTaken: 'COMMITTED_PERMANENT_DEBIT',
        transactionId: tx.id
      };
    }

    // =========================================================================
    // SCÉNARIO B : ÉCHEC OU EXPIRATION DU PAQUET ILP (ILPv4 REJECT)
    // =========================================================================
    if (eventType === 'outgoing_payment.failed') {
      const rejectReason = eventData.error || 'ILP_ROUTING_REJECT_OR_EXPIRY';
      console.warn(`[Rafiki Webhook] -> ILPv4 Reject détecté pour Tx ${tx.id} (${rejectReason}). Restitution des fonds dans le ledger interne.`);

      // Restitution intégrale du solde utilisateur dans le ledger interne
      if (user && !isInfinite) {
        const userMap = (masterDb as any).balances.get(user.id) || new Map<string, number>();
        const currentXaf = userMap.get('XAF') || 0;
        const restoredAmount = tx.source_amount || 0;
        userMap.set('XAF', currentXaf + restoredAmount);
        (masterDb as any).balances.set(user.id, userMap);
        console.log(`[Rafiki Webhook] Solde de ${restoredAmount} XAF restitué au compte ${user.code} (@${user.username}).`);
      }

      // Mise à jour du statut dans le registre
      tx.status = 'FAILED';
      tx.metadata = {
        ...tx.metadata,
        ilp_state: 'REJECTED',
        rejection_reason: rejectReason,
        refunded_at: new Date().toISOString()
      };

      (masterDb as any).transactions.set(tx.id, tx);
      void PersistedStorageManager.appendFinancialTransaction(tx);

      (masterDb as any).logAudit(
        'ILP_OUTGOING_PAYOUT_REVERTED',
        tx.sender_user_id || 'system',
        `Paiement ILPv4 de ${tx.source_amount} XAF rejeté par le réseau (${rejectReason}). Fonds dégelés et restitués.`
      );

      return {
        success: true,
        actionTaken: 'FUNDS_RELEASED_AND_RESTORED',
        transactionId: tx.id
      };
    }

    return { success: true, actionTaken: 'UNHANDLED_EVENT_TYPE' };
  }
}
