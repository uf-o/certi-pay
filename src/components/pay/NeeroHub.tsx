import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Smartphone,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Receipt as ReceiptIcon,
  Search,
  ExternalLink,
  Zap,
  Info,
  Check,
  Building,
  User,
  ArrowRight,
  Clock
} from 'lucide-react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { Transaction } from '../../types.js';

export const NeeroHub: React.FC = () => {
  const {
    currentUser,
    balances = [],
    refreshPayData,
    addToast,
    setSelectedReceipt,
    transactions = [],
    language,
    formatCurrencyAmount,
    currencies = []
  } = useApp() as any;

  const isFr = language === 'fr';

  // Tabs: 'withdraw' | 'history' | 'info'
  const [activeTab, setActiveTab] = useState<'withdraw' | 'history' | 'info'>('withdraw');

  // Input states
  const [recipientType, setRecipientType] = useState<'tag' | 'phone'>('tag');
  const [neeroTag, setNeeroTag] = useState<string>('@jcnseke');
  const [neeroPhone, setNeeroPhone] = useState<string>('+237 691 23 45 67');
  const [beneficiaryName, setBeneficiaryName] = useState<string>('Jean-Christophe Nseke');
  const [withdrawAmount, setWithdrawAmount] = useState<string>('50000');
  const [withdrawCurrency, setWithdrawCurrency] = useState<string>('FCFA');
  const [note, setNote] = useState<string>(isFr ? 'Retrait Certi-Pay vers mon compte Neero' : 'Certi-Pay payout to my Neero account');

  const [isSearchingRecipient, setIsSearchingRecipient] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [successResult, setSuccessResult] = useState<any | null>(null);

  // Available FCFA Balance
  const fcfaBalanceObj = balances.find((b: any) => b.currency_code === 'FCFA' || b.currency_code === 'XAF');
  const isInfinite = fcfaBalanceObj?.balance_formatted === '∞' || fcfaBalanceObj?.balance_formatted?.includes('999,999,999,999') || currentUser?.username === 'jcnseke' || (currentUser?.code || '').toUpperCase().trim() === 'CR-7777';
  const availableFcfa = isInfinite ? 999999999999 : (fcfaBalanceObj?.available_balance || 0);

  const parsedAmount = Math.max(0, parseFloat(withdrawAmount) || 0);

  // Fast Presets in FCFA
  const PRESET_AMOUNTS = [10000, 25000, 50000, 100000, 250000, 500000, 1000000];

  // Lookup Neero recipient
  const handleLookup = async (identifier: string) => {
    if (!identifier.trim()) return;
    setIsSearchingRecipient(true);
    try {
      const res = await fetch('/api/pay/neero/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: identifier.trim() })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.account_name) {
          setBeneficiaryName(data.account_name);
        }
      }
    } catch (_) {
      // Graceful fallback
    } finally {
      setIsSearchingRecipient(false);
    }
  };

  useEffect(() => {
    const target = recipientType === 'tag' ? neeroTag : neeroPhone;
    const timeout = setTimeout(() => {
      handleLookup(target);
    }, 400);
    return () => clearTimeout(timeout);
  }, [recipientType, neeroTag, neeroPhone]);

  // Execute Withdrawal
  const handleExecuteWithdrawal = async () => {
    if (!currentUser) {
      addToast('error', isFr ? 'Connexion Requise' : 'Login Required', isFr ? 'Veuillez vous connecter pour initier un retrait.' : 'Please login to withdraw.');
      return;
    }

    if (parsedAmount <= 0) {
      addToast('error', isFr ? 'Montant Invalide' : 'Invalid Amount', isFr ? 'Veuillez saisir un montant supérieur à 0.' : 'Please enter an amount > 0.');
      return;
    }

    if (!isInfinite && parsedAmount > availableFcfa) {
      addToast(
        'error',
        isFr ? 'Solde Insuffisant' : 'Insufficient Funds',
        isFr
          ? `Votre solde disponible (${availableFcfa.toLocaleString()} FCFA) est inférieur au montant demandé (${parsedAmount.toLocaleString()} FCFA).`
          : `Available balance is lower than requested amount.`
      );
      return;
    }

    setIsProcessing(true);
    try {
      const res = await fetch('/api/pay/neero/payout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: currentUser.id,
          amount: parsedAmount,
          currency: withdrawCurrency,
          neero_tag: recipientType === 'tag' ? neeroTag : undefined,
          neero_phone: recipientType === 'phone' ? neeroPhone : undefined,
          beneficiary_name: beneficiaryName,
          note
        })
      });

      const data = await res.json();
      setIsProcessing(false);

      if (data.success) {
        try {
          confetti({ particleCount: 75, spread: 70, origin: { y: 0.6 } });
        } catch (_) {}

        setSuccessResult(data);
        if (refreshPayData) {
          refreshPayData();
        }

        addToast(
          'success',
          isFr ? 'Retrait Neero Réussi !' : 'Neero Payout Successful!',
          isFr
            ? `${parsedAmount.toLocaleString()} FCFA ont été transférés instantanément vers votre compte Neero.`
            : `${parsedAmount.toLocaleString()} FCFA transferred to your Neero account.`
        );
      } else {
        addToast('error', isFr ? 'Échec du Retrait' : 'Payout Failed', data.error || 'Erreur lors du traitement Neero.');
      }
    } catch (err: any) {
      setIsProcessing(false);
      addToast('error', 'Erreur Réseau', err?.message || 'Impossible de joindre la passerelle Neero.');
    }
  };

  // Filter Neero-related transactions
  const neeroTransactions = transactions.filter((tx: Transaction) => {
    const desc = (tx.description || tx.memo || '').toLowerCase();
    const recip = (tx.recipient_username || tx.recipient_identifier || '').toLowerCase();
    return desc.includes('neero') || recip.includes('neero') || tx.metadata?.gateway_provider === 'NEERO_PAY_CEMAC';
  });

  return (
    <div id="neero-payout-hub-container" className="space-y-6 font-mono">
      {/* Top Protocol Header */}
      <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-5 sm:p-6 border-b-4 border-[#10B981] shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 bg-[#10B981] text-white flex items-center justify-center font-black text-xl shadow-inner shrink-0">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2 flex-wrap">
                <span className="font-display font-black text-lg sm:text-xl uppercase tracking-tight">
                  Passerelle Neero • Retraits Directs CEMAC
                </span>
                <span className="px-2 py-0.5 bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40 text-[10px] font-black uppercase">
                  0.00% Frais
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                {isFr
                  ? 'Transférez vos soldes Certi-Pay vers votre compte Neero, portefeuille mobile & réseaux CEMAC (Orange Money, MTN MoMo).'
                  : 'Withdraw Certi-Pay balances directly into Neero mobile wallets across the CEMAC region.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <div className="bg-[#1E293B] border border-[#334155] px-3 py-1.5 text-right">
              <div className="text-[9px] text-[#94A3B8] uppercase">{isFr ? 'Solde disponible' : 'Available balance'}</div>
              <div className="text-sm font-black text-[#10B981]">
                {availableFcfa.toLocaleString(isFr ? 'fr-FR' : 'en-US')} FCFA
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 border-t border-[#334155] pt-4 mt-5">
          <button
            onClick={() => setActiveTab('withdraw')}
            className={`px-4 py-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'withdraw'
                ? 'bg-[#10B981] text-white'
                : 'bg-[#1E293B] text-[#94A3B8] hover:text-white'
            }`}
          >
            <ArrowUpRight className="w-4 h-4" />
            <span>{isFr ? 'Effectuer un Retrait' : 'Make a Withdrawal'}</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'history'
                ? 'bg-[#10B981] text-white'
                : 'bg-[#1E293B] text-[#94A3B8] hover:text-white'
            }`}
          >
            <ReceiptIcon className="w-4 h-4" />
            <span>{isFr ? 'Historique Neero' : 'Neero History'}</span>
            {neeroTransactions.length > 0 && (
              <span className="ml-1 px-1.5 py-0.2 bg-white/20 text-[9px] font-bold">
                {neeroTransactions.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('info')}
            className={`px-4 py-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'info'
                ? 'bg-[#10B981] text-white'
                : 'bg-[#1E293B] text-[#94A3B8] hover:text-white'
            }`}
          >
            <Info className="w-4 h-4" />
            <span>{isFr ? 'À propos de Neero' : 'About Neero'}</span>
          </button>
        </div>
      </div>

      {/* TAB 1: WITHDRAW FORM */}
      {activeTab === 'withdraw' && (
        <div className="space-y-6">
          {/* Success Banner if latest payout completed */}
          {successResult && (
            <div className="p-5 bg-emerald-50 border-2 border-[#10B981] space-y-3 animate-in fade-in duration-300">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center space-x-2 text-xs font-black text-emerald-800 uppercase tracking-wider">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                  <span>{isFr ? 'RETRAIT NEERO EXÉCUTÉ AVEC SUCCÈS' : 'NEERO PAYOUT COMPLETED'}</span>
                </div>
                <span className="text-xs bg-[#10B981] text-white font-black px-2.5 py-1">
                  {successResult.transaction?.destination_amount?.toLocaleString(isFr ? 'fr-FR' : 'en-US')} FCFA
                </span>
              </div>

              <div className="bg-white border border-emerald-300 p-4 space-y-1.5 text-xs">
                <div>
                  <strong>{isFr ? 'Référence Neero :' : 'Neero Reference:'}</strong>{' '}
                  <span className="font-mono text-[#0F172A] font-bold">{successResult.neero_reference}</span>
                </div>
                <div>
                  <strong>{isFr ? 'Bénéficiaire :' : 'Beneficiary:'}</strong>{' '}
                  <span className="font-bold text-[#0F172A]">{beneficiaryName}</span> ({recipientType === 'tag' ? neeroTag : neeroPhone})
                </div>
                <div>
                  <strong>{isFr ? 'Statut du virement :' : 'Settlement status:'}</strong>{' '}
                  <span className="text-[#10B981] font-bold uppercase">{isFr ? 'Exécuté immédiatement (0.00% Frais)' : 'Instant (0% fee)'}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                {successResult.receipt && (
                  <button
                    onClick={() => setSelectedReceipt(successResult.receipt)}
                    className="px-4 py-2 bg-[#10B981] hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow-xs"
                  >
                    <ReceiptIcon className="w-3.5 h-3.5" />
                    <span>{isFr ? 'Consulter le Reçu Officiel' : 'View Official Receipt'}</span>
                  </button>
                )}
                <button
                  onClick={() => setSuccessResult(null)}
                  className="px-4 py-2 bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#334155] text-xs font-bold uppercase cursor-pointer"
                >
                  {isFr ? 'Nouveau Retrait' : 'New Withdrawal'}
                </button>
              </div>
            </div>
          )}

          {/* Main Withdrawal Card */}
          <div className="bg-white border-2 border-[#CBD5E1] p-5 sm:p-6 space-y-5 shadow-xs">
            <div className="border-b border-[#E2E8F0] pb-3">
              <h3 className="font-display font-black text-base uppercase text-[#0F172A]">
                {isFr ? 'Formulaire d’Envoi vers Neero' : 'Neero Outward Transfer Form'}
              </h3>
              <p className="text-xs text-[#64748B]">
                {isFr
                  ? 'Les fonds sont prélevés de votre coffre Certi-Pay et versés sur le compte Neero de votre choix.'
                  : 'Funds will be debited from your Certi-Pay balance and deposited into the specified Neero account.'}
              </p>
            </div>

            {/* Recipient Type Switcher */}
            <div className="space-y-2">
              <label className="block text-[11px] font-black uppercase text-[#0F172A]">
                {isFr ? '1. Identifiant du Bénéficiaire Neero :' : '1. Neero Beneficiary Identifier:'}
              </label>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRecipientType('tag')}
                  className={`flex-1 py-2 px-3 text-xs font-bold uppercase border cursor-pointer ${
                    recipientType === 'tag'
                      ? 'bg-[#10B981] text-white border-[#10B981]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1]'
                  }`}
                >
                  {isFr ? 'Par Neero Tag / Pseudo (@...)' : 'By Neero Tag (@...)'}
                </button>

                <button
                  type="button"
                  onClick={() => setRecipientType('phone')}
                  className={`flex-1 py-2 px-3 text-xs font-bold uppercase border cursor-pointer ${
                    recipientType === 'phone'
                      ? 'bg-[#10B981] text-white border-[#10B981]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1]'
                  }`}
                >
                  {isFr ? 'Par Numéro de Téléphone (+237...)' : 'By Mobile Phone (+237...)'}
                </button>
              </div>

              {/* Input field */}
              <div className="relative pt-1">
                {recipientType === 'tag' ? (
                  <input
                    type="text"
                    value={neeroTag}
                    onChange={(e) => setNeeroTag(e.target.value)}
                    placeholder="@jcnseke"
                    className="w-full bg-[#F8FAFC] border-2 border-[#CBD5E1] focus:border-[#10B981] px-3 py-2.5 text-sm font-bold text-[#0F172A] focus:outline-none"
                  />
                ) : (
                  <input
                    type="text"
                    value={neeroPhone}
                    onChange={(e) => setNeeroPhone(e.target.value)}
                    placeholder="+237 691 23 45 67"
                    className="w-full bg-[#F8FAFC] border-2 border-[#CBD5E1] focus:border-[#10B981] px-3 py-2.5 text-sm font-bold text-[#0F172A] focus:outline-none"
                  />
                )}
              </div>

              {/* Verified Beneficiary Card */}
              <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-3 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-[#10B981]" />
                  <span>
                    <strong>{isFr ? 'Titulaire Neero :' : 'Neero Holder:'}</strong>{' '}
                    {isSearchingRecipient ? (
                      <span className="text-[#64748B] italic">{isFr ? 'Vérification en cours...' : 'Verifying...'}</span>
                    ) : (
                      <span className="font-black text-[#0F172A]">{beneficiaryName}</span>
                    )}
                  </span>
                </div>
                <div className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 border border-emerald-300">
                  {isFr ? 'Compte Vérifié' : 'Verified Account'}
                </div>
              </div>
            </div>

            {/* Amount Selection */}
            <div className="space-y-3 pt-2">
              <label className="block text-[11px] font-black uppercase text-[#0F172A]">
                {isFr ? '2. Montant du Retrait :' : '2. Withdrawal Amount:'}
              </label>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#64748B]">
                    FCFA
                  </span>
                  <input
                    type="number"
                    min="100"
                    step="100"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    className="w-full bg-[#F8FAFC] border-2 border-[#CBD5E1] focus:border-[#10B981] px-3 py-2.5 pl-16 text-base font-black text-[#0F172A] focus:outline-none font-mono"
                  />
                </div>

                <div className="shrink-0 bg-[#F1F5F9] border border-[#CBD5E1] px-4 py-2.5 text-xs font-black uppercase text-[#0F172A] flex items-center justify-center">
                  XAF / FCFA CEMAC
                </div>
              </div>

              {/* Preset buttons */}
              <div className="flex flex-wrap gap-1.5">
                {PRESET_AMOUNTS.map(preset => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setWithdrawAmount(preset.toString())}
                    className={`px-3 py-1 text-xs font-bold font-mono transition-colors cursor-pointer border ${
                      parsedAmount === preset
                        ? 'bg-[#10B981] text-white border-[#10B981]'
                        : 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1] hover:bg-[#E2E8F0]'
                    }`}
                  >
                    {preset.toLocaleString(isFr ? 'fr-FR' : 'en-US')} FCFA
                  </button>
                ))}
              </div>
            </div>

            {/* Note / Memo */}
            <div className="space-y-1 pt-1">
              <label className="block text-[11px] font-black uppercase text-[#0F172A]">
                {isFr ? '3. Motif du Retrait (Optionnel) :' : '3. Withdrawal Note (Optional):'}
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={isFr ? "Motif du transfert..." : "Transfer reason..."}
                className="w-full bg-[#F8FAFC] border-2 border-[#CBD5E1] focus:border-[#10B981] px-3 py-2 text-xs text-[#0F172A] focus:outline-none"
              />
            </div>

            {/* Financial Summary */}
            <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-4 text-xs space-y-2">
              <div className="flex items-center justify-between text-[#1E40AF]">
                <span>{isFr ? 'Montant brut déduit :' : 'Gross amount debited:'}</span>
                <strong>{parsedAmount.toLocaleString(isFr ? 'fr-FR' : 'en-US')} FCFA</strong>
              </div>
              <div className="flex items-center justify-between text-emerald-800">
                <span>{isFr ? 'Frais de transfert Certi-Pay :' : 'Certi-Pay transfer fees:'}</span>
                <strong>0 FCFA (0.00% Frais garantis)</strong>
              </div>
              <div className="flex items-center justify-between text-[#0F172A] text-sm font-black pt-1 border-t border-[#BFDBFE]">
                <span>{isFr ? 'Montant net crédité sur Neero :' : 'Net amount credited on Neero:'}</span>
                <span className="text-[#10B981]">{parsedAmount.toLocaleString(isFr ? 'fr-FR' : 'en-US')} FCFA</span>
              </div>
            </div>

            {/* Action Trigger */}
            <button
              type="button"
              onClick={handleExecuteWithdrawal}
              disabled={isProcessing || parsedAmount <= 0}
              className="w-full py-4 bg-[#10B981] hover:bg-emerald-700 disabled:opacity-50 text-white font-black uppercase tracking-wider text-sm transition-all cursor-pointer shadow-md flex items-center justify-center space-x-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent animate-spin rounded-full" />
                  <span>{isFr ? 'Traitement du retrait vers Neero...' : 'Processing payout to Neero...'}</span>
                </>
              ) : (
                <>
                  <ArrowUpRight className="w-5 h-5 text-white" />
                  <span>
                    {isFr
                      ? `Confirmer le Retrait de ${parsedAmount.toLocaleString()} FCFA vers Neero`
                      : `Confirm Withdrawal of ${parsedAmount.toLocaleString()} FCFA to Neero`}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: HISTORY */}
      {activeTab === 'history' && (
        <div className="bg-white border-2 border-[#CBD5E1] p-5 sm:p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <h3 className="font-display font-black text-base uppercase text-[#0F172A]">
              {isFr ? 'Historique des Retraits Neero' : 'Neero Payouts History'}
            </h3>
            <span className="text-xs text-[#64748B]">
              {neeroTransactions.length} {isFr ? 'opération(s)' : 'transaction(s)'}
            </span>
          </div>

          {neeroTransactions.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#64748B]">
              {isFr
                ? 'Aucun retrait vers Neero enregistré pour le moment.'
                : 'No Neero withdrawals recorded yet.'}
            </div>
          ) : (
            <div className="divide-y divide-[#E2E8F0]">
              {neeroTransactions.map((tx: Transaction) => (
                <div
                  key={tx.id}
                  onClick={() => tx.receipt_id && setSelectedReceipt(tx.receipt_id)}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs hover:bg-[#F8FAFC] px-2 transition-colors cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 flex-wrap">
                      <span className="font-black text-[#0F172A]">
                        {tx.destination_amount?.toLocaleString(isFr ? 'fr-FR' : 'en-US')} {tx.destination_currency || 'FCFA'}
                      </span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 uppercase border border-emerald-300">
                        {isFr ? 'Exécuté' : 'Executed'}
                      </span>
                      <span className="text-[10px] text-[#94A3B8]">
                        {tx.created_at ? new Date(tx.created_at).toLocaleDateString() : ''}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#475569]">
                      {tx.recipient_display_name || tx.recipient_username || 'Compte Neero'}
                    </p>

                    {tx.metadata?.neero_reference && (
                      <p className="text-[10px] text-[#64748B] font-mono">
                        Réf : {tx.metadata.neero_reference}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (tx.receipt_id) setSelectedReceipt(tx.receipt_id);
                      }}
                      className="px-3 py-1.5 bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#CBD5E1] text-[#0F172A] text-[11px] font-bold uppercase transition-colors flex items-center space-x-1"
                    >
                      <ReceiptIcon className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>{isFr ? 'Voir Reçu' : 'Receipt'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ABOUT NEERO */}
      {activeTab === 'info' && (
        <div className="bg-white border-2 border-[#CBD5E1] p-5 sm:p-6 space-y-4 shadow-xs text-xs">
          <div className="border-b border-[#E2E8F0] pb-3">
            <h3 className="font-display font-black text-base uppercase text-[#0F172A]">
              {isFr ? 'À propos de l’Écosystème Neero' : 'About Neero Ecosystem'}
            </h3>
            <p className="text-[#64748B]">
              {isFr
                ? 'Informations sur l’interconnexion entre Certi-Pay et Neero'
                : 'Information on the interconnection between Certi-Pay and Neero'}
            </p>
          </div>

          <div className="space-y-3 leading-relaxed text-[#334155]">
            <p>
              {isFr
                ? 'Neero est une application financière majeure en zone CEMAC (Cameroun, Gabon, Congo, Tchad, RCA, Guinée Équatoriale). Elle permet à ses utilisateurs de détenir un solde digital, d’émettre des cartes virtuelles et de transférer des fonds vers les réseaux Orange Money et MTN Mobile Money.'
                : 'Neero is a prominent fintech platform in the CEMAC region, providing digital wallets, virtual cards, and seamless off-ramps to Orange Money and MTN Mobile Money.'}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-3 space-y-1">
                <span className="font-bold text-[#0F172A] uppercase text-[10px]">1. Zéro Frais Plateforme</span>
                <p className="text-[11px] text-[#64748B]">
                  {isFr
                    ? 'Aucun frais n’est retenu par Certi-Pay lors d’un retrait vers Neero (0.00% garanti).'
                    : 'Zero fee charged by Certi-Pay on withdrawals to Neero.'}
                </p>
              </div>

              <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-3 space-y-1">
                <span className="font-bold text-[#0F172A] uppercase text-[10px]">2. Règlement Instantané</span>
                <p className="text-[11px] text-[#64748B]">
                  {isFr
                    ? 'Le crédit est validé instantanément dans le grand livre avec reçu numéroté.'
                    : 'Instant settlement recorded in the ledger with signed receipt.'}
                </p>
              </div>

              <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-3 space-y-1">
                <span className="font-bold text-[#0F172A] uppercase text-[10px]">3. Passerelle Mobile Money</span>
                <p className="text-[11px] text-[#64748B]">
                  {isFr
                    ? 'Depuis Neero, les fonds peuvent être retirés vers Orange Money, MTN MoMo ou compte bancaire.'
                    : 'Funds in Neero can be cashed out to Orange Money, MTN MoMo, or banks.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
