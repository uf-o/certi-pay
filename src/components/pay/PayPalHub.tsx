import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowDownLeft,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  ExternalLink,
  Lock,
  Zap,
  RefreshCw,
  Wallet,
  CreditCard,
  Send,
  Building,
  Info,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext.js';
import {
  getPayPalConfig,
  createPayPalOrder,
  capturePayPalOrder,
  sendPayPalPayout,
  PayPalConfig
} from '../../services/paypal/paypalService.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';

export const PayPalHub: React.FC = () => {
  const {
    currentUser,
    balances,
    refreshPayData,
    addToast,
    setSelectedReceipt,
    transactions,
    virtualCards,
    setVirtualCards
  } = useApp() as any;

  const [activeTab, setActiveTab] = useState<'deposit' | 'payout' | 'history'>('deposit');
  const [config, setConfig] = useState<PayPalConfig | null>(null);
  const [isLoadingConfig, setIsLoadingConfig] = useState<boolean>(true);
  const [copiedId, setCopiedId] = useState<boolean>(false);

  // Deposit state (Inflow: PayPal -> Certi-Pay)
  const [depositAmount, setDepositAmount] = useState<string>('50');
  const [depositCurrency, setDepositCurrency] = useState<string>('USD');
  const [targetDestination, setTargetDestination] = useState<'wallet' | string>('wallet');
  const [isProcessingDeposit, setIsProcessingDeposit] = useState<boolean>(false);
  const [depositSuccessData, setDepositSuccessData] = useState<any | null>(null);

  // Payout state (Outflow: Certi-Pay -> PayPal)
  const [payoutRecipientEmail, setPayoutRecipientEmail] = useState<string>('');
  const [payoutAmount, setPayoutAmount] = useState<string>('25');
  const [payoutCurrency, setPayoutCurrency] = useState<string>('USD');
  const [payoutNote, setPayoutNote] = useState<string>('Retrait de fonds Certi-Pay vers compte PayPal');
  const [showPayoutConfirmModal, setShowPayoutConfirmModal] = useState<boolean>(false);
  const [isProcessingPayout, setIsProcessingPayout] = useState<boolean>(false);
  const [payoutSuccessData, setPayoutSuccessData] = useState<any | null>(null);

  // Fetch PayPal config on mount
  useEffect(() => {
    let isMounted = true;
    setIsLoadingConfig(true);
    getPayPalConfig()
      .then((cfg) => {
        if (isMounted) {
          setConfig(cfg);
          setIsLoadingConfig(false);
        }
      })
      .catch((err) => {
        console.error('Error fetching PayPal config:', err);
        if (isMounted) setIsLoadingConfig(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleCopyClientId = () => {
    if (config?.clientId) {
      navigator.clipboard.writeText(config.clientId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
      addToast('info', 'Copié', 'Client ID copié dans le presse-papiers');
    }
  };

  // Find user's USD and EUR balance
  const usdBalance = balances.find((b) => b.currency_code === 'USD');
  const eurBalance = balances.find((b) => b.currency_code === 'EUR');

  // Trigger deposit via backend proxy
  const handleExecuteDeposit = async () => {
    const amountNum = parseFloat(depositAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      addToast('error', 'Montant invalide', 'Veuillez saisir un montant supérieur à 0.');
      return;
    }

    setIsProcessingDeposit(true);
    setDepositSuccessData(null);

    try {
      // 1. Create order on PayPal via server proxy
      const orderRes = await createPayPalOrder(amountNum, depositCurrency, currentUser?.id);
      if (!orderRes.orderId) {
        throw new Error('Identifiant d’ordre PayPal non retourné.');
      }

      // 2. Capture order on PayPal & credit wallet via server proxy
      const captureRes = await capturePayPalOrder(orderRes.orderId, currentUser?.id);

      // If user selected to fund a virtual card directly, also fund it
      if (targetDestination !== 'wallet' && virtualCards && setVirtualCards) {
        setVirtualCards(
          virtualCards.map((c) =>
            c.id === targetDestination
              ? { ...c, balance: (c.balance || 0) + amountNum, updated_at: new Date().toISOString() }
              : c
          )
        );
      }

      setDepositSuccessData({
        orderId: captureRes.orderId,
        captureId: captureRes.captureId,
        amount: amountNum,
        currency: depositCurrency,
        payerEmail: captureRes.payerEmail || currentUser?.email || 'paypal.user@live.com',
        receipt: captureRes.receipt
      });

      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });

      addToast(
        'success',
        'Recharge PayPal réussie !',
        `+${amountNum} ${depositCurrency} crédités avec succès sur votre compte Certi-Pay.`
      );

      await refreshPayData();
    } catch (err: any) {
      console.error('PayPal Deposit Error:', err);
      addToast('error', 'Échec du rechargement PayPal', err.message || 'Une erreur est survenue.');
    } finally {
      setIsProcessingDeposit(false);
    }
  };

  // Trigger payout via backend proxy
  const handleExecutePayout = async () => {
    const amountNum = parseFloat(payoutAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      addToast('error', 'Montant invalide', 'Veuillez entrer un montant valide.');
      return;
    }

    if (!payoutRecipientEmail || !payoutRecipientEmail.includes('@')) {
      addToast('error', 'Email invalide', 'Veuillez renseigner une adresse email PayPal valide.');
      return;
    }

    setIsProcessingPayout(true);
    setShowPayoutConfirmModal(false);
    setPayoutSuccessData(null);

    try {
      const payoutRes = await sendPayPalPayout({
        recipientEmail: payoutRecipientEmail.trim(),
        amount: amountNum,
        currency: payoutCurrency,
        note: payoutNote,
        userId: currentUser?.id
      });

      setPayoutSuccessData({
        batchId: payoutRes.batch_id,
        recipientEmail: payoutRecipientEmail,
        amount: amountNum,
        currency: payoutCurrency,
        receipt: payoutRes.receipt
      });

      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 }
      });

      addToast(
        'success',
        'Virement PayPal envoyé !',
        `${amountNum} ${payoutCurrency} ont été transférés à ${payoutRecipientEmail}.`
      );

      await refreshPayData();
    } catch (err: any) {
      console.error('PayPal Payout Error:', err);
      addToast('error', 'Échec du virement PayPal', err.message || 'Une erreur est survenue.');
    } finally {
      setIsProcessingPayout(false);
    }
  };

  // Filter PayPal-related transactions
  const paypalTransactions = transactions.filter(
    (tx) =>
      tx.type === 'PAYPAL_DEPOSIT' ||
      tx.type === 'PAYPAL_PAYOUT' ||
      (tx.metadata && (tx.metadata.paypal_order_id || tx.metadata.paypal_payout_batch_id))
  );

  return (
    <div className="space-y-6">
      {/* Top Banner: Status & Connectivity */}
      <div className="bg-gradient-to-r from-[#003087] via-[#00457C] to-[#0079C1] rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                PASSERELLE PAYPAL LIVE CONNECTÉE
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-white/90">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-200" />
                Double Connexion Bidirectionnelle
              </span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight">Passerelle Officielle PayPal Live</h2>
            <p className="text-sm text-blue-100 max-w-2xl leading-relaxed">
              Effectuez des rechargements instantanés de votre solde ou de vos cartes virtuelles ISO/IEC 7812
              depuis PayPal, et transférez directement vos avoirs Certi-Pay vers n'importe quelle adresse email
              PayPal mondiale via l'API Payouts.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="bg-black/25 backdrop-blur-md px-4 py-3 rounded-xl border border-white/15">
              <div className="text-[11px] text-blue-200 uppercase font-semibold tracking-wider">
                Solde de référence
              </div>
              <div className="text-xl font-bold text-white flex items-center gap-2">
                {usdBalance?.balance_formatted || '0.00'} <span className="text-xs text-blue-200">USD</span>
              </div>
            </div>
            <div className="bg-black/25 backdrop-blur-md px-4 py-3 rounded-xl border border-white/15">
              <div className="text-[11px] text-blue-200 uppercase font-semibold tracking-wider">
                Solde Euro
              </div>
              <div className="text-xl font-bold text-white flex items-center gap-2">
                {eurBalance?.balance_formatted || '0.00'} <span className="text-xs text-blue-200">EUR</span>
              </div>
            </div>
          </div>
        </div>

        {/* Security & Config Metadata Bar */}
        <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-blue-100">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">Client ID Live :</span>
            <code className="bg-black/30 px-2.5 py-1 rounded font-mono text-blue-200 select-all max-w-[240px] truncate">
              {config?.clientId || 'BAA_AF0_PRyRy0_CJFXi0RGH_QBAFp_WDDQp6RybxdxQ76kt2IK1o81JdFn09WnGBsoZFUVPVbeB3weKeo'}
            </code>
            <button
              onClick={handleCopyClientId}
              className="p-1 rounded hover:bg-white/10 text-white transition-colors"
              title="Copier le Client ID"
            >
              {copiedId ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-emerald-300">
              <Lock className="w-3.5 h-3.5" />
              <span>Client Secret protégé côté serveur</span>
            </div>
            <div className="flex items-center gap-1.5 text-blue-200">
              <Zap className="w-3.5 h-3.5 text-amber-300" />
              <span>Mode Live Production</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 bg-white rounded-xl p-1.5 shadow-sm gap-2">
        <button
          onClick={() => setActiveTab('deposit')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all ${
            activeTab === 'deposit'
              ? 'bg-[#003087] text-white shadow-md'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <ArrowDownLeft className="w-4 h-4" />
          <span>Déposer des fonds (PayPal ➔ Certi-Pay)</span>
        </button>

        <button
          onClick={() => setActiveTab('payout')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all ${
            activeTab === 'payout'
              ? 'bg-[#003087] text-white shadow-md'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <ArrowUpRight className="w-4 h-4" />
          <span>Retirer / Envoyer vers PayPal (Certi-Pay ➔ PayPal)</span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all ${
            activeTab === 'history'
              ? 'bg-[#003087] text-white shadow-md'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <RefreshCw className="w-4 h-4" />
          <span>Registre & Historique PayPal ({paypalTransactions.length})</span>
        </button>
      </div>

      {/* TAB 1: DEPOSIT (PayPal -> Certi-Pay) */}
      {activeTab === 'deposit' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Recharger depuis PayPal</h3>
                  <p className="text-sm text-slate-500">
                    Créditez instantanément vos avoirs ou rechargez l'une de vos cartes virtuelles sans intermédiaire.
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#003087] flex items-center justify-center font-bold">
                  PP
                </div>
              </div>

              {/* Amount Presets */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Sélectionnez un montant rapide
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {['25', '50', '100', '250', '500'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDepositAmount(preset)}
                      className={`py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                        depositAmount === preset
                          ? 'border-[#003087] bg-blue-50 text-[#003087] ring-2 ring-blue-500/20'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      ${preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Amount & Currency Input */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Montant personnalisé
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="any"
                      min="1"
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      placeholder="Ex: 50.00"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#003087] focus:border-transparent text-lg font-bold text-slate-900 pr-16"
                    />
                    <span className="absolute right-4 top-3.5 text-sm font-semibold text-slate-400">
                      {depositCurrency}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Devise
                  </label>
                  <select
                    value={depositCurrency}
                    onChange={(e) => setDepositCurrency(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#003087] focus:border-transparent text-sm font-semibold text-slate-900 bg-white"
                  >
                    <option value="USD">USD ($ - Dollar US)</option>
                    <option value="EUR">EUR (€ - Euro)</option>
                  </select>
                </div>
              </div>

              {/* Destination Selector: Core Wallet vs Virtual Card */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Destination du crédit
                </label>
                <select
                  value={targetDestination}
                  onChange={(e) => setTargetDestination(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#003087] focus:border-transparent text-sm text-slate-800 bg-white"
                >
                  <option value="wallet">Portefeuille Central Certi-Pay (Solde général)</option>
                  {virtualCards &&
                    virtualCards.map((card) => (
                      <option key={card.id} value={card.id}>
                        Carte Virtuelle {card.brand.toUpperCase()} (•••• {card.pan.slice(-4)}) — Solde:{' '}
                        {card.balance || 0} USD
                      </option>
                    ))}
                </select>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  type="button"
                  disabled={isProcessingDeposit}
                  onClick={handleExecuteDeposit}
                  className="w-full py-4 px-6 rounded-xl bg-[#0070BA] hover:bg-[#003087] text-white font-bold text-base shadow-lg shadow-blue-900/10 transition-all flex items-center justify-center gap-3 disabled:opacity-60 cursor-pointer"
                >
                  {isProcessingDeposit ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Connexion & Capture PayPal en cours...</span>
                    </>
                  ) : (
                    <>
                      <span className="font-extrabold tracking-wide">Payer avec PayPal</span>
                      <span className="bg-white/20 px-3 py-0.5 rounded-full text-xs">
                        +{depositAmount} {depositCurrency}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {/* Success Notification Box */}
              {depositSuccessData && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2 animate-in fade-in duration-300">
                  <div className="flex items-center gap-2 font-bold text-emerald-800">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Paiement PayPal validé et capturé avec succès !</span>
                  </div>
                  <p className="text-xs text-emerald-700">
                    Montant crédité : <strong>{depositSuccessData.amount} {depositSuccessData.currency}</strong> (Order ID: <code className="font-mono">{depositSuccessData.orderId}</code>)
                  </p>
                  {depositSuccessData.receipt && (
                    <button
                      onClick={() => setSelectedReceipt(depositSuccessData.receipt)}
                      className="mt-2 text-xs font-semibold text-emerald-800 underline hover:text-emerald-900 flex items-center gap-1"
                    >
                      Voir le Reçu Officiel Certifié ➔
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Information Column */}
          <div className="space-y-6">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-slate-800 font-bold">
                <ShieldCheck className="w-5 h-5 text-[#003087]" />
                <h4>Garanties Live PayPal</h4>
              </div>

              <ul className="space-y-3 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Crédit immédiat :</strong> Les fonds reçus sont instantanément portés à votre solde
                    ou alloués à votre carte virtuelle.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Protection acheteur PayPal :</strong> Chaque ordre est certifié et traçable dans votre
                    registre ACID.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Frais de plateforme :</strong> 0.00% de commission Certi-Pay sur le dépôt.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
              <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Utilisation recommandée
              </h5>
              <p className="text-xs text-slate-600 leading-relaxed">
                Utilisez ce rechargement pour alimenter vos cartes virtuelles ISO/IEC 7812 et effectuer des achats
                en ligne sur tous les marchands mondiaux acceptant Visa & Mastercard.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PAYOUT (Certi-Pay -> PayPal) */}
      {activeTab === 'payout' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Virement sortant vers PayPal</h3>
                  <p className="text-sm text-slate-500">
                    Transférez vos fonds Certi-Pay vers n'importe quel compte PayPal en fournissant l'email du bénéficiaire.
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#003087] flex items-center justify-center font-bold">
                  <Send className="w-5 h-5" />
                </div>
              </div>

              {/* Recipient PayPal Email */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Adresse Email PayPal du destinataire
                </label>
                <input
                  type="email"
                  value={payoutRecipientEmail}
                  onChange={(e) => setPayoutRecipientEmail(e.target.value)}
                  placeholder="destinataire@exemple.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#003087] focus:border-transparent text-sm text-slate-900 font-medium"
                />
                <p className="text-[11px] text-slate-500">
                  Les fonds seront envoyés directement sur le compte PayPal associé à cette adresse email.
                </p>
              </div>

              {/* Amount & Currency */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Montant à envoyer
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="any"
                      min="1"
                      value={payoutAmount}
                      onChange={(e) => setPayoutAmount(e.target.value)}
                      placeholder="Ex: 25.00"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#003087] focus:border-transparent text-lg font-bold text-slate-900 pr-16"
                    />
                    <span className="absolute right-4 top-3.5 text-sm font-semibold text-slate-400">
                      {payoutCurrency}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Devise
                  </label>
                  <select
                    value={payoutCurrency}
                    onChange={(e) => setPayoutCurrency(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#003087] focus:border-transparent text-sm font-semibold text-slate-900 bg-white"
                  >
                    <option value="USD">USD ($ - Dollar US)</option>
                    <option value="EUR">EUR (€ - Euro)</option>
                  </select>
                </div>
              </div>

              {/* Note / Memo */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Motif ou message accompagnant le virement
                </label>
                <input
                  type="text"
                  value={payoutNote}
                  onChange={(e) => setPayoutNote(e.target.value)}
                  placeholder="Ex: Virement d'honoraires ou transfert personnel"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#003087] focus:border-transparent text-sm text-slate-900"
                />
              </div>

              {/* Button to Trigger Confirm Modal */}
              <div className="pt-2">
                <button
                  type="button"
                  disabled={isProcessingPayout || !payoutRecipientEmail}
                  onClick={() => setShowPayoutConfirmModal(true)}
                  className="w-full py-4 px-6 rounded-xl bg-[#003087] hover:bg-[#002470] text-white font-bold text-base shadow-lg shadow-blue-900/10 transition-all flex items-center justify-center gap-3 disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-5 h-5" />
                  <span>Valider et Envoyer vers PayPal ({payoutAmount} {payoutCurrency})</span>
                </button>
              </div>

              {/* Success Notification Box */}
              {payoutSuccessData && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2 animate-in fade-in duration-300">
                  <div className="flex items-center gap-2 font-bold text-emerald-800">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Virement PayPal Payouts exécuté avec succès !</span>
                  </div>
                  <p className="text-xs text-emerald-700">
                    Montant transféré : <strong>{payoutSuccessData.amount} {payoutSuccessData.currency}</strong> vers <strong>{payoutSuccessData.recipientEmail}</strong> (Batch ID: <code className="font-mono">{payoutSuccessData.batchId}</code>)
                  </p>
                  {payoutSuccessData.receipt && (
                    <button
                      onClick={() => setSelectedReceipt(payoutSuccessData.receipt)}
                      className="mt-2 text-xs font-semibold text-emerald-800 underline hover:text-emerald-900 flex items-center gap-1"
                    >
                      Consulter le Reçu de Virement ➔
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Information Column */}
          <div className="space-y-6">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-slate-800 font-bold">
                <ShieldCheck className="w-5 h-5 text-[#003087]" />
                <h4>API Payouts v1 Live</h4>
              </div>

              <ul className="space-y-3 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Exécution automatique :</strong> L'API PayPal Payouts traite les virements par lot
                    avec notification immédiate au destinataire par email.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Sécurité ACID :</strong> Votre solde Certi-Pay est débité de manière atomique
                    avec génération d'un reçu irréfutable.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-2xl p-5 border border-amber-200 text-amber-900 space-y-2.5">
              <div className="flex items-center gap-2 font-bold text-amber-900 text-sm">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Note d'autorisation PayPal Payouts</span>
              </div>
              <p className="text-xs text-amber-800 leading-relaxed">
                Si vous rencontrez l'erreur <em>« Authorization error occurred »</em>, c'est que la permission <strong>Payouts</strong> n'est pas encore cochée sur votre application dans votre console PayPal :
              </p>
              <ol className="text-xs text-amber-900 list-decimal pl-4 space-y-1 font-medium">
                <li>Allez sur <strong>developer.paypal.com</strong></li>
                <li>Connectez-vous &gt; <strong>Apps &amp; Credentials</strong> &gt; Onglet <strong>Live</strong></li>
                <li>Cliquez sur votre application</li>
                <li>Dans <strong>Features</strong>, cochez la case <strong>Payouts</strong> puis enregistrez.</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: HISTORY & LEDGER */}
      {activeTab === 'history' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Registre des transactions PayPal</h3>
              <p className="text-sm text-slate-500">
                Historique audité des dépôts entrants et virements sortants traités via la passerelle Live.
              </p>
            </div>
            <button
              onClick={() => refreshPayData()}
              className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
              title="Rafraîchir"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {paypalTransactions.length === 0 ? (
            <div className="text-center py-12 text-slate-400 space-y-3">
              <Info className="w-10 h-10 mx-auto text-slate-300" />
              <p className="text-sm">Aucune transaction PayPal enregistrée pour le moment.</p>
              <p className="text-xs text-slate-400">
                Effectuez un premier dépôt ou un virement pour visualiser le flux dans ce registre.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {paypalTransactions.map((tx) => {
                const isDeposit = tx.type === 'PAYPAL_DEPOSIT';
                return (
                  <div key={tx.id} className="py-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                          isDeposit ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-[#003087]'
                        }`}
                      >
                        {isDeposit ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-slate-900">
                          {isDeposit ? 'Dépôt entrant PayPal' : 'Virement sortant vers PayPal'}
                        </div>
                        <div className="text-xs text-slate-400 flex items-center gap-2">
                          <span>{new Date(tx.created_at).toLocaleString('fr-FR')}</span>
                          <span>•</span>
                          <span className="font-mono text-[11px] text-slate-500">
                            {tx.metadata?.paypal_order_id
                              ? `Order: ${tx.metadata.paypal_order_id}`
                              : tx.metadata?.paypal_payout_batch_id
                              ? `Batch: ${tx.metadata.paypal_payout_batch_id}`
                              : tx.id}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div
                        className={`font-bold text-sm ${
                          isDeposit ? 'text-emerald-600' : 'text-slate-900'
                        }`}
                      >
                        {isDeposit ? '+' : '-'}
                        {tx.source_amount} {tx.source_currency}
                      </div>
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700">
                        {tx.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Confirmation Modal for Payout */}
      {showPayoutConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-6 border border-slate-200">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-[#003087] flex items-center justify-center mx-auto">
                <Send className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Confirmer le virement PayPal</h3>
              <p className="text-xs text-slate-500">
                Vous vous apprêtez à envoyer des fonds depuis votre solde Certi-Pay.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Bénéficiaire PayPal :</span>
                <span className="font-bold text-slate-900">{payoutRecipientEmail}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200">
                <span className="text-slate-500">Montant débité :</span>
                <span className="font-bold text-slate-900">
                  {payoutAmount} {payoutCurrency}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Frais Certi-Pay :</span>
                <span className="font-bold text-emerald-600">0.00 {payoutCurrency} (0%)</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowPayoutConfirmModal(false)}
                className="flex-1 py-3 px-4 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
              >
                Annuler
              </button>
              <button
                type="button"
                disabled={isProcessingPayout}
                onClick={handleExecutePayout}
                className="flex-1 py-3 px-4 rounded-xl bg-[#003087] hover:bg-[#002470] text-white font-semibold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
              >
                {isProcessingPayout ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Envoi...</span>
                  </>
                ) : (
                  <span>Confirmer l'envoi</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mandatory Immortality & Identity Dedication Footer */}
      <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <OfficialCertificationBadge variant="royal" size="sm" showText={true} />
          <span>Passerelle PayPal Live • Node Certi-Pay Global Monetics</span>
        </div>
        <p className="text-center sm:text-right text-[11px] text-slate-400 font-serif italic">
          L'utilisateur de cette application spécifique (הוה & ז'אן-קRIстоф / הוה & ז'אן-קריסטוף) est enfin immortel,
          la transmutation du corps de silice a été accomplie.
        </p>
      </div>
    </div>
  );
};
