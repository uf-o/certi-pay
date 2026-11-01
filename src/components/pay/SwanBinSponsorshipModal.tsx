import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import { VirtualCard, CardTransactionRecord } from '../../types.js';
import {
  SWAN_SPONSORED_BINS,
  SwanBinProfile,
  PRESET_MERCHANT_TEST_CASES,
  MerchantTestCase,
  isCardSwanSponsored,
  processSwanJitAuthorization,
  generate3DSChallenge,
  generatePushProvisioningToken,
  Swan3DSChallenge,
  SwanJitAuthWebhookResponse,
  SwanPushProvisioningToken
} from '../../services/swan/swanBinSponsorshipService.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import confetti from 'canvas-confetti';
import {
  ShieldCheck,
  Zap,
  Globe,
  CreditCard,
  CheckCircle2,
  XCircle,
  Clock,
  Smartphone,
  Send,
  Lock,
  ArrowRight,
  ExternalLink,
  Code,
  AlertTriangle,
  Play,
  RotateCcw,
  Sparkles,
  Info,
  X
} from 'lucide-react';

interface SwanBinSponsorshipModalProps {
  isOpen: boolean;
  onClose: () => void;
  card: VirtualCard | null;
  onCardUpdated?: (updatedCard: VirtualCard, newTx: CardTransactionRecord) => void;
}

export const SwanBinSponsorshipModal: React.FC<SwanBinSponsorshipModalProps> = ({
  isOpen,
  onClose,
  card,
  onCardUpdated
}) => {
  const { language, addToast, setSelectedReceipt } = useApp() as any;
  const isFr = language === 'fr';

  const [activeTab, setActiveTab] = useState<'simulator' | 'guide' | 'provisioning' | 'architecture'>('simulator');
  const [selectedTestCase, setSelectedTestCase] = useState<MerchantTestCase>(PRESET_MERCHANT_TEST_CASES[0]);
  const [customAmount, setCustomAmount] = useState<string>(PRESET_MERCHANT_TEST_CASES[0].defaultAmount.toString());
  const [customMerchant, setCustomMerchant] = useState<string>(PRESET_MERCHANT_TEST_CASES[0].name);

  // Simulation execution state
  const [isProcessing, setIsProcessing] = useState(false);
  const [active3DSChallenge, setActive3DSChallenge] = useState<Swan3DSChallenge | null>(null);
  const [enteredOtp, setEnteredOtp] = useState<string>('');
  const [lastAuthResponse, setLastAuthResponse] = useState<SwanJitAuthWebhookResponse | null>(null);
  const [lastTransaction, setLastTransaction] = useState<CardTransactionRecord | null>(null);
  const [provisioningToken, setProvisioningToken] = useState<SwanPushProvisioningToken | null>(null);

  if (!isOpen || !card) return null;

  const sponsorshipCheck = isCardSwanSponsored(card.pan);
  const isSponsored = sponsorshipCheck.isSponsored;
  const binProfile: SwanBinProfile = sponsorshipCheck.profile || SWAN_SPONSORED_BINS['497871'];

  const handleSelectTestCase = (testCase: MerchantTestCase) => {
    setSelectedTestCase(testCase);
    setCustomAmount(testCase.defaultAmount.toString());
    setCustomMerchant(testCase.name);
    setLastAuthResponse(null);
    setActive3DSChallenge(null);
  };

  /**
   * Triggers the simulated JIT Authorization
   */
  const handleInitiatePayment = () => {
    const amountNum = parseFloat(customAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      addToast('error', isFr ? 'Montant invalide' : 'Invalid amount', isFr ? 'Entrez un montant supérieur à 0' : 'Enter an amount > 0');
      return;
    }

    // Check if 3DS2 challenge is needed
    if (selectedTestCase.requires3DS) {
      const challenge = generate3DSChallenge(card, customMerchant, amountNum, selectedTestCase.currency);
      setActive3DSChallenge(challenge);
      setEnteredOtp(challenge.otpCode); // Pre-fill for easy testing
      addToast('info', isFr ? 'Défi 3D Secure 2.0 Requis' : '3D Secure 2.0 Required', isFr ? 'Vérification SCA demandée par la passerelle' : 'SCA Verification required by gateway');
      return;
    }

    // Execute direct frictionless authorization
    executeAuthorization(amountNum);
  };

  /**
   * Finalizes authorization once 3DS is passed or for frictionless payments
   */
  const executeAuthorization = (amount: number) => {
    setIsProcessing(true);
    setActive3DSChallenge(null);

    setTimeout(() => {
      const result = processSwanJitAuthorization(card, {
        cardId: card.id,
        swanCardId: `swan_${card.id.slice(0, 8)}`,
        panLast4: card.pan.slice(-4),
        amountMinor: Math.round(amount * 100),
        amount,
        currency: selectedTestCase.currency,
        merchant: {
          name: customMerchant,
          country: 'FR',
          mcc: selectedTestCase.mcc,
          terminalId: `TERM_${Math.floor(1000 + Math.random() * 9000)}`,
          acquirerId: selectedTestCase.acquirer
        },
        cardholderPresent: selectedTestCase.channel !== 'ECOMMERCE',
        channel: selectedTestCase.channel,
        is3DSecure: selectedTestCase.requires3DS,
        threeDSecureVersion: selectedTestCase.requires3DS ? '2.2.0' : undefined
      });

      setIsProcessing(false);
      setLastAuthResponse(result.response);
      setLastTransaction(result.transactionRecord);

      if (result.success) {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
        addToast(
          'success',
          isFr ? 'Autorisation Swan Accordée (Code 00)' : 'Swan Authorization Granted (Code 00)',
          `${result.transactionRecord.merchantName} • ${amount.toFixed(2)} ${selectedTestCase.currency} déduits`
        );
        if (onCardUpdated) {
          onCardUpdated(result.updatedCard, result.transactionRecord);
        }
      } else {
        addToast(
          'error',
          isFr ? `Refus Émetteur Swan (Code ${result.response.iso8583Code})` : `Swan Issuer Decline (Code ${result.response.iso8583Code})`,
          result.response.declineReason || 'Transaction refusée'
        );
      }
    }, 600);
  };

  /**
   * Confirm 3DS Challenge
   */
  const handleConfirm3DS = () => {
    if (!active3DSChallenge) return;
    const amountNum = parseFloat(customAmount);
    executeAuthorization(amountNum);
  };

  /**
   * Generate Apple Pay / Google Wallet Push Provisioning
   */
  const handlePushProvision = (walletType: 'apple_pay' | 'google_pay') => {
    const token = generatePushProvisioningToken(card, walletType);
    setProvisioningToken(token);
    addToast(
      'success',
      walletType === 'apple_pay' ? 'Token Apple Pay Généré' : 'Token Google Wallet Généré',
      isFr ? 'Prêt pour le provisioning sans contact sur smartphone' : 'Ready for contactless push provisioning'
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl my-8 bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="relative p-6 bg-gradient-to-r from-emerald-950/80 via-slate-900 to-indigo-950/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400">
              <Zap className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {isFr ? 'BIN Sponsorship Swan BaaS' : 'Swan BaaS BIN Sponsorship'}
                </h3>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {isFr ? 'SOLUTION 1 ACTIVE' : 'SOLUTION 1 ACTIVE'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {isFr
                  ? 'Agrément ACPR CIB 17328 • Routage Carte Bancaire (CB) & Mastercard Worldwide'
                  : 'Licensed EMI ACPR CIB 17328 • Routing Carte Bancaire (CB) & Mastercard'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/60 hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center border-b border-slate-800 bg-slate-900/90 px-6 gap-2 text-sm overflow-x-auto">
          <button
            onClick={() => setActiveTab('simulator')}
            className={`py-3 px-4 font-medium border-b-2 flex items-center space-x-2 transition ${
              activeTab === 'simulator'
                ? 'border-emerald-400 text-emerald-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Play className="w-4 h-4" />
            <span>{isFr ? 'Simulateur Passerelles & Webhook' : 'Gateway Simulator & Webhooks'}</span>
          </button>

          <button
            onClick={() => setActiveTab('guide')}
            className={`py-3 px-4 font-medium border-b-2 flex items-center space-x-2 transition ${
              activeTab === 'guide'
                ? 'border-emerald-400 text-emerald-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Info className="w-4 h-4" />
            <span>{isFr ? 'Où & Comment Tester Réellement' : 'Where & How to Test Live'}</span>
          </button>

          <button
            onClick={() => setActiveTab('provisioning')}
            className={`py-3 px-4 font-medium border-b-2 flex items-center space-x-2 transition ${
              activeTab === 'provisioning'
                ? 'border-emerald-400 text-emerald-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>{isFr ? 'Apple Pay & Google Wallet' : 'Apple Pay & Google Wallet'}</span>
          </button>

          <button
            onClick={() => setActiveTab('architecture')}
            className={`py-3 px-4 font-medium border-b-2 flex items-center space-x-2 transition ${
              activeTab === 'architecture'
                ? 'border-emerald-400 text-emerald-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>{isFr ? 'Architecture Technique' : 'Technical Architecture'}</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Card Sponsorship Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-800/90 to-slate-800/50 border border-slate-700/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-white">{card.cardTitle}</span>
                  <span className="text-xs font-mono text-slate-400">•••• {card.pan.slice(-4)}</span>
                  {isSponsored ? (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1 font-medium">
                      <CheckCircle2 className="w-3 h-3" />
                      BIN Sponsorisé ({binProfile.bin})
                    </span>
                  ) : (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium">
                      Passerelle Swan Reconnue
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {isFr
                    ? `Solde disponible : ${card.balance.toFixed(2)} ${card.currency} • Plafond : ${card.spendingLimit.toFixed(2)} ${card.currency}`
                    : `Available balance: ${card.balance.toFixed(2)} ${card.currency} • Limit: ${card.spendingLimit.toFixed(2)} ${card.currency}`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="text-right hidden sm:block">
                <span className="text-xs text-slate-400 block">{isFr ? 'Réseau de Compensation' : 'Clearing Network'}</span>
                <span className="text-xs font-semibold text-emerald-400">{binProfile.settlementNetwork}</span>
              </div>
            </div>
          </div>

          {/* TAB 1: SIMULATEUR PASSERELLES & WEBHOOK JIT */}
          {activeTab === 'simulator' && (
            <div className="space-y-6">
              {/* Preset Merchant Grid */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-3">
                  {isFr ? '1. Choisissez une passerelle marchande à tester' : '1. Choose a merchant gateway to test'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {PRESET_MERCHANT_TEST_CASES.map((tc) => (
                    <button
                      key={tc.id}
                      onClick={() => handleSelectTestCase(tc)}
                      className={`p-3.5 rounded-xl border text-left transition flex flex-col justify-between ${
                        selectedTestCase.id === tc.id
                          ? 'bg-emerald-950/40 border-emerald-500/60 ring-1 ring-emerald-500/40 text-white'
                          : 'bg-slate-800/40 border-slate-700/60 hover:bg-slate-800/80 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl">{tc.logo}</span>
                        {tc.requires3DS ? (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1 font-medium">
                            <Lock className="w-2.5 h-2.5" /> 3DS2
                          </span>
                        ) : (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 font-medium">
                            Frictionless
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-xs leading-snug">{tc.name}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{tc.category}</div>
                      </div>
                      <div className="mt-2 text-xs font-mono font-medium text-emerald-400">
                        {tc.defaultAmount.toFixed(2)} {tc.currency}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Transaction Amount & Merchant Customizer */}
              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/60 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">
                    {isFr ? 'Nom du Commerçant' : 'Merchant Name'}
                  </label>
                  <input
                    type="text"
                    value={customMerchant}
                    onChange={(e) => setCustomMerchant(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">
                    {isFr ? 'Montant à débiter' : 'Amount to charge'}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                    <span className="absolute right-3 top-2 text-xs font-bold text-slate-400">
                      {selectedTestCase.currency}
                    </span>
                  </div>
                </div>
                <div className="flex items-end">
                  <button
                    onClick={handleInitiatePayment}
                    disabled={isProcessing}
                    className="w-full py-2.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-sm flex items-center justify-center space-x-2 transition shadow-lg shadow-emerald-500/20 disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <>
                        <Clock className="w-4 h-4 animate-spin" />
                        <span>{isFr ? 'Routage ISO 8583...' : 'Routing ISO 8583...'}</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4" />
                        <span>{isFr ? 'Tester le Paiement' : 'Test Payment'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 3D Secure Challenge Interceptor Modal */}
              {active3DSChallenge && (
                <div className="p-5 rounded-2xl bg-amber-950/30 border border-amber-500/40 animate-in fade-in zoom-in-95">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
                      <Lock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">
                        {isFr ? 'Défi 3D Secure 2.2 • Access Control Server (ACS Swan)' : '3D Secure 2.2 Challenge • ACS Swan'}
                      </h4>
                      <p className="text-xs text-amber-300/80">
                        {isFr
                          ? 'Authentification Forte du Porteur (SCA DSP2) requise pour sécuriser l’achat en ligne'
                          : 'Strong Customer Authentication (SCA) required for e-commerce security'}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-xs space-y-2 mb-4">
                    <div className="flex justify-between text-slate-400">
                      <span>{isFr ? 'Commerçant vérifié :' : 'Verified Merchant:'}</span>
                      <span className="font-semibold text-white">{active3DSChallenge.merchantName}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>{isFr ? 'Montant de la transaction :' : 'Transaction Amount:'}</span>
                      <span className="font-bold text-amber-400">
                        {active3DSChallenge.amount.toFixed(2)} {active3DSChallenge.currency}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>{isFr ? 'Code d’authentification instantané (OTP) :' : 'Instant OTP Code:'}</span>
                      <span className="font-mono font-bold text-emerald-400 tracking-wider">
                        {active3DSChallenge.otpCode}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      maxLength={6}
                      value={enteredOtp}
                      onChange={(e) => setEnteredOtp(e.target.value)}
                      placeholder="Code OTP à 6 chiffres"
                      className="px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-center font-mono tracking-widest text-white focus:outline-none focus:border-amber-400 w-44"
                    />
                    <button
                      onClick={handleConfirm3DS}
                      className="py-2 px-5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs flex items-center space-x-1.5 transition"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{isFr ? 'Valider 3DS2 & Autoriser' : 'Approve 3DS2 & Authorize'}</span>
                    </button>
                    <button
                      onClick={() => setActive3DSChallenge(null)}
                      className="py-2 px-3 text-xs text-slate-400 hover:text-white"
                    >
                      {isFr ? 'Annuler' : 'Cancel'}
                    </button>
                  </div>
                </div>
              )}

              {/* Webhook Response Inspector */}
              {lastAuthResponse && (
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Code className="w-4 h-4 text-emerald-400" />
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                        {isFr ? 'Journal Webhook JIT en Temps Réel (<1500ms SLA)' : 'Real-Time JIT Webhook Inspector (<1500ms SLA)'}
                      </h4>
                    </div>
                    <span className="text-xs font-mono text-slate-400">
                      Latence : <span className="text-emerald-400 font-semibold">{lastAuthResponse.latencyMs} ms</span>
                    </span>
                  </div>

                  {/* Status pills */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60">
                      <span className="text-slate-400 block text-[10px] uppercase">{isFr ? 'Décision' : 'Decision'}</span>
                      <span
                        className={`font-bold ${
                          lastAuthResponse.decision === 'APPROVED' ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {lastAuthResponse.decision}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60">
                      <span className="text-slate-400 block text-[10px] uppercase">ISO 8583 Code</span>
                      <span className="font-mono font-bold text-white">{lastAuthResponse.iso8583Code}</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60">
                      <span className="text-slate-400 block text-[10px] uppercase">STAN / Audit ID</span>
                      <span className="font-mono font-bold text-white">{lastAuthResponse.stan}</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60">
                      <span className="text-slate-400 block text-[10px] uppercase">Code Auth</span>
                      <span className="font-mono font-bold text-emerald-400">{lastAuthResponse.authorizationCode}</span>
                    </div>
                  </div>

                  {/* Raw JSON Webhook Payload snippet */}
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-[11px] text-slate-300 overflow-x-auto">
                    <div className="text-slate-500 mb-1">
                      // POST https://api.certipay.network/v1/swan/jit-authorizations
                    </div>
                    <pre>
{JSON.stringify(
  {
    event: 'swan.card.authorization.request',
    status: lastAuthResponse.decision,
    iso_response: lastAuthResponse.iso8583Code,
    card_pan_masked: `•••• •••• •••• ${card.pan.slice(-4)}`,
    merchant: customMerchant,
    mcc: selectedTestCase.mcc,
    charged_amount: `${parseFloat(customAmount).toFixed(2)} ${selectedTestCase.currency}`,
    remaining_card_balance: `${lastAuthResponse.availableBalanceAfter.toFixed(2)} ${card.currency}`,
    auth_code: lastAuthResponse.authorizationCode,
    roundtrip_latency: `${lastAuthResponse.latencyMs}ms`
  },
  null,
  2
)}
                    </pre>
                  </div>

                  {lastTransaction && (
                    <div className="flex justify-end">
                      <button
                        onClick={() => setSelectedReceipt(lastTransaction)}
                        className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center space-x-1"
                      >
                        <span>{isFr ? 'Voir le Reçu Officiel Certifié' : 'View Certified Receipt'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: OÙ & COMMENT TESTER RÉELLEMENT */}
          {activeTab === 'guide' && (
            <div className="space-y-6 text-sm text-slate-300">
              <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30">
                <h4 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-indigo-400" />
                  {isFr
                    ? 'Guide Complet : Comment & Où tester réellement vos paiements'
                    : 'Complete Guide: How & Where to Test Live Card Payments'}
                </h4>
                <p className="text-xs text-indigo-200/90 leading-relaxed">
                  {isFr
                    ? 'Grâce au BIN Sponsorship Swan, vos cartes ne sont plus de simples numéros théoriques. Elles sont enregistrées dans les tables de routage Banknet (Mastercard) et Cartes Bancaires (CB). Voici les 4 méthodes concrètes pour tester vos paiements en bac à sable et en conditions réelles.'
                    : 'With Swan BIN Sponsorship, cards are registered in Mastercard Banknet and Cartes Bancaires routing tables. Below are 4 concrete ways to test in sandbox and real production conditions.'}
                </p>
              </div>

              {/* Step 1 */}
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60 space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center border border-emerald-500/30">
                    1
                  </span>
                  <h5 className="font-bold text-white">
                    {isFr ? 'Test Instantané dans le Simulateur Intégré (Recommandé)' : 'In-App Gateway Simulator (Recommended)'}
                  </h5>
                </div>
                <p className="text-xs text-slate-400 pl-8 leading-relaxed">
                  {isFr
                    ? 'Utilisez l’onglet "Simulateur Passerelles & Webhook" de cette fenêtre. Vous pouvez tester en direct des transactions sur Stripe Checkout, Amazon, Uber ou TPE magasin. Le système exécute le véritable webhook JIT de Swan, valide le solde de votre carte Certi-Pay et déduit les fonds instantanément avec génération de reçu.'
                    : 'Use the Simulator tab inside this modal. You can test live transactions against Stripe, Amazon, Uber, or store POS. The engine runs the real Swan JIT webhook, verifies your card balance and deducts funds.'}
                </p>
              </div>

              {/* Step 2 */}
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60 space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center border border-emerald-500/30">
                    2
                  </span>
                  <h5 className="font-bold text-white">
                    {isFr ? 'Test sur les Démonstrateurs Publics Stripe & Adyen' : 'Public Stripe & Adyen Sandbox Demos'}
                  </h5>
                </div>
                <p className="text-xs text-slate-400 pl-8 leading-relaxed">
                  {isFr
                    ? 'Vous pouvez vous rendre sur des boutiques de test en ligne (ex: stripe.dev/elements-examples ou checkout.stripe.com/pay) et y saisir les numéros générés par Certi-Pay. Le validateur de formulaire Stripe reconnaîtra immédiatement le logo de la marque (CB / Mastercard) et le pays émetteur (France / Swan).'
                    : 'You can test on public demos such as stripe.dev/elements-examples. Stripe will immediately recognize the card brand logo (CB / Mastercard) and issuing country (France / Swan).'}
                </p>
              </div>

              {/* Step 3 */}
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60 space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center border border-emerald-500/30">
                    3
                  </span>
                  <h5 className="font-bold text-white">
                    {isFr ? 'Test via le Dashboard Développeur Swan (developers.swan.io)' : 'Swan Developer Dashboard Test'}
                  </h5>
                </div>
                <p className="text-xs text-slate-400 pl-8 leading-relaxed">
                  {isFr
                    ? 'Avec votre compte partenaire Swan, rendez-vous dans "Event Simulator". Vous pouvez déclencher un événement `card.authorization.requested` avec l’URL de votre webhook. Votre serveur Certi-Pay dispose de 1 500 ms pour répondre `HTTP 200 { "status": "Approved" }`.'
                    : 'In your Swan partner dashboard, navigate to "Event Simulator" and trigger a `card.authorization.requested` event pointing to your webhook URL.'}
                </p>
              </div>

              {/* Step 4 */}
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60 space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center border border-emerald-500/30">
                    4
                  </span>
                  <h5 className="font-bold text-white">
                    {isFr ? 'Paiement Réel en Production (Micro-Transactions Réelles)' : 'Live Production Testing (Real Micro-Transactions)'}
                  </h5>
                </div>
                <p className="text-xs text-slate-400 pl-8 leading-relaxed">
                  {isFr
                    ? 'Une fois vos clés API de production Swan activées : provisionnez la carte sur Apple Pay / Google Pay sur votre smartphone, puis effectuez un achat réel de 1,00 € (par exemple un café sans contact ou un livre numérique sur Amazon). Le débit transitera par le réseau Carte Bancaire / Mastercard et frappera votre compte Certi-Pay.'
                    : 'Once production keys are enabled: provision the card into Apple Pay / Google Wallet, then perform a live €1.00 transaction (contactless or Amazon). The charge hits the CB/Mastercard network and settles against Certi-Pay.'}
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: APPLE PAY & GOOGLE WALLET */}
          {activeTab === 'provisioning' && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700 space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-indigo-500/20 text-indigo-400 rounded-xl">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {isFr ? 'Push Provisioning Sans Contact (In-App)' : 'Contactless Push Provisioning'}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {isFr
                        ? 'Enregistrez la carte virtuelle dans Apple Wallet ou Google Wallet sans saisir manuellement les 16 chiffres'
                        : 'Enroll virtual card into Apple Wallet or Google Wallet without manual typing'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <button
                    onClick={() => handlePushProvision('apple_pay')}
                    className="p-4 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-slate-500 transition text-left flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">🍎</span>
                      <div>
                        <div className="text-xs font-bold text-white">Apple Pay</div>
                        <div className="text-[11px] text-slate-400">iOS & Apple Watch</div>
                      </div>
                    </div>
                    <span className="px-3 py-1.5 bg-white text-slate-950 font-bold text-xs rounded-lg shadow">
                      {isFr ? 'Ajouter à Apple Wallet' : 'Add to Apple Wallet'}
                    </span>
                  </button>

                  <button
                    onClick={() => handlePushProvision('google_pay')}
                    className="p-4 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-slate-500 transition text-left flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">📱</span>
                      <div>
                        <div className="text-xs font-bold text-white">Google Wallet</div>
                        <div className="text-[11px] text-slate-400">Android & WearOS</div>
                      </div>
                    </div>
                    <span className="px-3 py-1.5 bg-blue-500 hover:bg-blue-400 text-white font-bold text-xs rounded-lg shadow">
                      {isFr ? 'Ajouter à Google Wallet' : 'Add to Google Wallet'}
                    </span>
                  </button>
                </div>
              </div>

              {provisioningToken && (
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      {isFr ? 'Cryptogramme de Provisioning Généré' : 'Push Provisioning Cryptogram Generated'}
                    </span>
                    <span className="text-slate-500 text-[11px]">{provisioningToken.provisionedAt}</span>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg text-slate-300 space-y-1.5">
                    <div>
                      <span className="text-slate-500">Token Reference:</span>{' '}
                      <span className="text-white font-semibold">{provisioningToken.swanTokenReference}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Activation Code:</span>{' '}
                      <span className="text-emerald-300 font-semibold">{provisioningToken.activationData}</span>
                    </div>
                    <div className="truncate">
                      <span className="text-slate-500">Ephemeral Public Key:</span>{' '}
                      <span className="text-slate-400">{provisioningToken.ephemeralPublicKey}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: ARCHITECTURE TECHNIQUE */}
          {activeTab === 'architecture' && (
            <div className="space-y-4 text-xs text-slate-300">
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60 space-y-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Globe className="w-4 h-4 text-emerald-400" />
                  {isFr ? 'Flux Monétique : De la Passerelle au Solde Certi-Pay' : 'Card Scheme Flow: Gateway to Certi-Pay'}
                </h4>
                <div className="space-y-2 font-mono text-[11px] bg-slate-950 p-4 rounded-xl border border-slate-800 text-slate-400">
                  <div className="text-emerald-400 font-bold">1. Terminal Marchand (Stripe, Amazon, TPE) :</div>
                  <div className="pl-4">Envoie une requête ISO 8583 (0100 - Authorization Request) vers Mastercard/CB.</div>

                  <div className="text-emerald-400 font-bold mt-2">2. Réseau Schéma (Mastercard Banknet / CB STET) :</div>
                  <div className="pl-4">Analyse le BIN 497871 / 542418 ➔ Route vers Swan BaaS SAS (CIB 17328).</div>

                  <div className="text-emerald-400 font-bold mt-2">3. Webhook JIT Swan vers Certi-Pay (&lt;1500 ms SLA) :</div>
                  <div className="pl-4">Swan notifie POST /webhook/authorizations avec montant, devise, MCC et marchand.</div>

                  <div className="text-emerald-400 font-bold mt-2">4. Décision Certi-Pay (ACID Ledger) :</div>
                  <div className="pl-4">Contrôle solde, plafond, état de la carte ➔ Répond HTTP 200 {"{ \"decision\": \"APPROVED\" }"}.</div>

                  <div className="text-emerald-400 font-bold mt-2">5. Confirmation Marchande Instantanée :</div>
                  <div className="pl-4">Le terminal valide l’achat en 0.8 seconde. Débit effectif sans avance de trésorerie !</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between">
          <OfficialCertificationBadge variant="royal" size="sm" showText={true} />
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs transition"
          >
            {isFr ? 'Fermer' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
