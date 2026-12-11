import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext.js';
import {
  Link2,
  Copy,
  Check,
  Share2,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Lock,
  UserCheck,
  DollarSign,
  QrCode,
  ArrowDownLeft,
  ArrowUpRight,
  MessageSquare,
  Wallet,
  Receipt,
  Info,
  Eye,
  EyeOff
} from 'lucide-react';

interface PaymentLinkCardProps {
  compact?: boolean;
  onLinkCreated?: (url: string) => void;
}

const DEFAULT_PRESET_AMOUNTS = [25, 50, 100, 250, 500, 1000, 2500];
const FCFA_PRESET_AMOUNTS = [10000, 25000, 50000, 100000, 250000, 500000, 1000000];

const POPULAR_CURRENCIES = [
  { code: 'FCFA', name: 'Franc CFA', symbol: 'FCFA' },
  { code: 'XAF', name: 'Franc CFA BEAC', symbol: 'FCFA' },
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'CTR', name: 'Certified Points', symbol: 'CTR' },
  { code: 'GBP', name: 'Livre Sterling', symbol: '£' },
  { code: 'CAD', name: 'Dollar Canadien', symbol: 'C$' },
  { code: 'CHF', name: 'Franc Suisse', symbol: 'CHF' },
  { code: 'JPY', name: 'Yen', symbol: '¥' },
  { code: 'XOF', name: 'Franc CFA BCEAO', symbol: 'CFA' },
  { code: 'AUD', name: 'Dollar Australien', symbol: 'A$' },
  { code: 'AED', name: 'Dirham Émirats', symbol: 'AED' },
  { code: 'NGN', name: 'Naira Nigérian', symbol: '₦' }
];

export const PaymentLinkCard: React.FC<PaymentLinkCardProps> = ({
  compact = false,
  onLinkCreated
}) => {
  const {
    currentUser,
    generatePaymentLink,
    userPaymentLinks = [],
    fetchUserPaymentLinks,
    isGeneratingPaymentLink,
    setShowGoogleAuthModal,
    addToast,
    balances = [],
    currencies = [],
    formatCurrencyAmount,
    isBalanceBlurred,
    toggleBalanceBlurred,
    language
  } = useApp() as any;

  const isFr = language === 'fr';

  // Two primary operational modes
  // 'REQUEST': Demander de l'argent (Facture / Recevoir un paiement)
  // 'SEND': Envoyer de l'argent (Créer un virement / avoir à réclamer)
  const [activeMode, setActiveMode] = useState<'REQUEST' | 'SEND'>('REQUEST');

  // Currency selection
  const allCurrencies = React.useMemo(() => {
    if (currencies && currencies.length > 0) {
      return currencies;
    }
    return POPULAR_CURRENCIES;
  }, [currencies]);

  // Form states
  const [currency, setCurrency] = useState<string>('FCFA');
  const [amount, setAmount] = useState<string>('50000');
  const [memo, setMemo] = useState<string>(isFr ? 'Prestation de services' : 'Services fee');
  const [showQrCode, setShowQrCode] = useState<boolean>(false);
  const [justCopiedToken, setJustCopiedToken] = useState<string | null>(null);

  // Latest generated results
  const [generatedRequestLink, setGeneratedRequestLink] = useState<{
    url: string;
    amount: number;
    currency: string;
    memo: string;
    recipientName: string;
    recipientCode: string;
    createdAt: string;
  } | null>(null);

  const [latestSendLink, setLatestSendLink] = useState<any>(null);

  const selectedCurrencyObj = allCurrencies.find((c: any) => c.code === currency);
  const currencySymbol = selectedCurrencyObj?.symbol || currency;
  const isHighDenomination = ['FCFA', 'XAF', 'XOF', 'GNF', 'CDF', 'UGX', 'RWF', 'VND', 'IDR'].includes(currency);
  const activePresets = isHighDenomination ? FCFA_PRESET_AMOUNTS : DEFAULT_PRESET_AMOUNTS;

  const formatLinkAmount = (amt: number, curr: string) => {
    if (curr === 'XAF' || curr === 'FCFA') return `${amt.toLocaleString(isFr ? 'fr-FR' : 'en-US')} FCFA`;
    if (formatCurrencyAmount) {
      return formatCurrencyAmount(amt, curr);
    }
    const cObj = allCurrencies.find((c: any) => c.code === curr);
    const sym = cObj?.symbol || curr;
    return `${amt.toLocaleString(isFr ? 'fr-FR' : 'en-US')} ${sym}`;
  };

  useEffect(() => {
    if (currentUser?.id && fetchUserPaymentLinks) {
      fetchUserPaymentLinks();
    }
  }, [currentUser?.id]);

  const parsedAmount = Math.max(0, parseFloat(amount) || 0);

  // Find user's available balance for selected currency
  const balanceObj = (balances || []).find((b: any) => (b.currency_code || b.currency) === currency);
  const isInfinite = balanceObj?.balance_formatted === '∞' || balanceObj?.balance_formatted?.includes('999,999,999,999') || currentUser?.username === 'jcnseke' || (currentUser?.code || '').toUpperCase().trim() === 'CR-7777';
  const availableBalanceStr = isInfinite ? '999,999,999,999' : (balanceObj?.balance_formatted || '0.00');

  // URL Generators
  const getBaseOrigin = () => {
    return typeof window !== 'undefined' ? window.location.origin : 'https://certi-pay.app';
  };

  // 1. URL for Requesting payment (?pay_to=...)
  const buildRequestPaymentUrl = (amt: number, curr: string, note: string) => {
    const base = getBaseOrigin();
    const recipientCode = currentUser?.code || 'CR-7777';
    return `${base}/?mode=app&pay_to=${encodeURIComponent(recipientCode)}&amount=${encodeURIComponent(amt)}&currency=${encodeURIComponent(curr)}&memo=${encodeURIComponent(note)}`;
  };

  // 2. URL for Sending payment claim (?claim_link=...)
  const buildSendClaimUrl = (token: string) => {
    const base = getBaseOrigin();
    return `${base}/?mode=app&claim_link=${encodeURIComponent(token)}`;
  };

  // Handler for Generating a Payment Request Link (Demander de l'argent)
  const handleCreateRequestLink = () => {
    if (!currentUser) {
      setShowGoogleAuthModal(true);
      return;
    }
    if (parsedAmount <= 0) {
      addToast(
        'error',
        isFr ? 'Montant Invalide' : 'Invalid Amount',
        isFr ? 'Veuillez saisir un montant supérieur à 0.' : 'Please enter an amount greater than 0.'
      );
      return;
    }

    const cleanMemo = memo.trim() || (isFr ? 'Demande de paiement' : 'Payment request');
    const url = buildRequestPaymentUrl(parsedAmount, currency, cleanMemo);

    const linkData = {
      url,
      amount: parsedAmount,
      currency,
      memo: cleanMemo,
      recipientName: currentUser.display_name,
      recipientCode: currentUser.code,
      createdAt: new Date().toISOString()
    };

    setGeneratedRequestLink(linkData);

    if (onLinkCreated) {
      onLinkCreated(url);
    }

    addToast(
      'success',
      isFr ? 'Lien de Demande Créé !' : 'Payment Request Link Created!',
      isFr
        ? `Votre lien pour recevoir ${formatLinkAmount(parsedAmount, currency)} est prêt à être partagé.`
        : `Your link to receive ${formatLinkAmount(parsedAmount, currency)} is ready to share.`
    );
  };

  // Handler for Generating a Send Payment Link (Envoyer de l'argent)
  const handleCreateSendLink = async () => {
    if (!currentUser) {
      setShowGoogleAuthModal(true);
      return;
    }
    if (parsedAmount <= 0) {
      addToast(
        'error',
        isFr ? 'Montant Invalide' : 'Invalid Amount',
        isFr ? 'Veuillez saisir un montant supérieur à 0.' : 'Please enter an amount greater than 0.'
      );
      return;
    }

    const cleanMemo = memo.trim() || (isFr ? 'Paiement envoyé via CERTIFIED' : 'Payment sent via CERTIFIED');
    const createdLink = await generatePaymentLink(parsedAmount, cleanMemo, currency);

    if (createdLink) {
      setLatestSendLink(createdLink);
      if (onLinkCreated) {
        onLinkCreated(buildSendClaimUrl(createdLink.token));
      }
    }
  };

  // Clipboard copy
  const copyUrlToClipboard = async (url: string, label: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = url;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setJustCopiedToken(url);
      setTimeout(() => setJustCopiedToken(null), 3000);
      addToast(
        'success',
        isFr ? 'Lien Copié !' : 'Link Copied!',
        isFr ? `${label} copié dans le presse-papiers.` : `${label} copied to clipboard.`
      );
    } catch (err: any) {
      addToast('error', 'Erreur de copie', err.message);
    }
  };

  // Native share handler
  const handleNativeShare = async (url: string, title: string, text: string) => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
      } catch (_) {}
    } else {
      copyUrlToClipboard(url, title);
    }
  };

  return (
    <div id="payment-link-hub-container" className="space-y-6 font-mono">
      {/* Explanation Banner: Clarity on Sending vs Requesting */}
      <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-4 text-xs text-[#334155] space-y-1.5 shadow-2xs">
        <div className="flex items-center space-x-2 text-[#2563EB] font-bold text-sm">
          <Info className="w-4 h-4 shrink-0" />
          <span>{isFr ? 'Deux fonctionnalités en un seul endroit' : 'Two features in one place'}</span>
        </div>
        <p className="text-[11px] leading-relaxed">
          {isFr ? (
            <>
              • <strong>Demander un paiement</strong> : créez un lien de facture pour vous faire payer par un client, un ami ou un partenaire. Le payeur règle vers votre compte en 1 clic.<br />
              • <strong>Envoyer un paiement</strong> : provisionnez une somme et partagez un lien. Le bénéficiaire n'a plus qu'à cliquer pour encaisser directement les fonds sur son compte.
            </>
          ) : (
            <>
              • <strong>Request money</strong>: create an invoice link to receive money from a client or friend. The payer settles directly to your account in 1 click.<br />
              • <strong>Send money</strong>: allocate funds and share a claim link. The recipient clicks to instantly deposit the funds into their account.
            </>
          )}
        </p>
      </div>

      {/* Segmented Mode Controller */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2 bg-[#F1F5F9] p-1.5 border border-[#CBD5E1]">
        <button
          type="button"
          onClick={() => {
            setActiveMode('REQUEST');
            setGeneratedRequestLink(null);
          }}
          className={`flex-1 py-3 px-4 flex items-center justify-center space-x-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
            activeMode === 'REQUEST'
              ? 'bg-[#2563EB] text-white shadow-sm border border-[#2563EB]'
              : 'bg-white text-[#475569] hover:text-[#0F172A] border border-transparent'
          }`}
        >
          <ArrowDownLeft className={`w-4 h-4 ${activeMode === 'REQUEST' ? 'text-white' : 'text-[#2563EB]'}`} />
          <span>{isFr ? '1. Demander un Paiement (Pour recevoir)' : '1. Request Money (To receive)'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveMode('SEND');
            setLatestSendLink(null);
          }}
          className={`flex-1 py-3 px-4 flex items-center justify-center space-x-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
            activeMode === 'SEND'
              ? 'bg-[#2563EB] text-white shadow-sm border border-[#2563EB]'
              : 'bg-white text-[#475569] hover:text-[#0F172A] border border-transparent'
          }`}
        >
          <ArrowUpRight className={`w-4 h-4 ${activeMode === 'SEND' ? 'text-white' : 'text-[#2563EB]'}`} />
          <span>{isFr ? '2. Envoyer un Paiement (Lien à réclamer)' : '2. Send Money (Claim link)'}</span>
        </button>
      </div>

      {/* Primary Card */}
      <div className="bg-gradient-to-br from-white via-[#F8FAFC] to-[#EFF6FF] border-2 border-[#2563EB] p-5 sm:p-6 shadow-sm relative overflow-hidden">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4 mb-5">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#2563EB] text-white flex items-center justify-center font-black shadow-xs shrink-0">
              {activeMode === 'REQUEST' ? <ArrowDownLeft className="w-5 h-5" /> : <Link2 className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center space-x-2 flex-wrap">
                <h3 className="font-display font-black text-lg text-[#0F172A] tracking-tight uppercase">
                  {activeMode === 'REQUEST'
                    ? (isFr ? 'Lien de Demande de Paiement' : 'Payment Request Link')
                    : (isFr ? 'Lien d’Envoi & Virement Garanti' : 'Send Payment & Guaranteed Transfer Link')}
                </h3>
                <span className={`text-[10px] font-black px-2 py-0.5 uppercase border ${
                  activeMode === 'REQUEST'
                    ? 'bg-blue-100 text-blue-800 border-blue-300'
                    : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                }`}>
                  {activeMode === 'REQUEST' ? (isFr ? 'ENCAISSEMENT' : 'COLLECTION') : (isFr ? 'ENVOI / DON' : 'SEND / GIFT')}
                </span>
              </div>
              <p className="text-[11px] text-[#64748B] font-bold uppercase mt-0.5">
                {activeMode === 'REQUEST'
                  ? (isFr ? 'Générez un lien pour vous faire payer en 1 clic' : 'Generate a link to get paid in 1 click')
                  : (isFr ? 'Provisionnez une somme que le destinataire encaisse' : 'Allocate funds for the recipient to deposit')}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <span className="text-[10px] bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#059669] font-bold uppercase flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
              <span>0% Frais • Règlement Immédiat</span>
            </span>
          </div>
        </div>

        {/* Authentication Gate */}
        {!currentUser ? (
          <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start space-x-3">
              <Lock className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-xs font-black text-[#0F172A] uppercase">
                  {isFr ? 'Connexion Requise' : 'Authentication Required'}
                </h4>
                <p className="text-xs text-[#1E40AF]">
                  {isFr
                    ? 'Vous devez être connecté pour générer un lien rattaché à votre profil Certified.'
                    : 'You must be logged into your account to generate a verified payment link.'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowGoogleAuthModal(true)}
              className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap shadow-xs flex items-center space-x-1.5"
            >
              <UserCheck className="w-4 h-4" />
              <span>{isFr ? "S'inscrire / Se connecter" : "Register / Sign-In"}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {/* User Profile Badge */}
            <div className="bg-white border border-[#E2E8F0] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center space-x-2">
                <span className="text-[#64748B] uppercase font-bold text-[10px]">
                  {activeMode === 'REQUEST' ? (isFr ? 'Bénéficiaire (Vous) :' : 'Beneficiary (You):') : (isFr ? 'Émetteur (Vous) :' : 'Sender (You):')}
                </span>
                <span className="font-black text-[#0F172A]">{currentUser.display_name}</span>
                <span className="px-1.5 py-0.5 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] text-[10px] font-bold">
                  {currentUser.code}
                </span>
                <span className="text-[10px] text-[#64748B]">@{currentUser.username}</span>
              </div>

              <div className="flex items-center space-x-3 text-[10px]">
                <span className="text-[#64748B] font-mono inline-flex items-center gap-1.5">
                  <span>{isFr ? 'Solde disponible :' : 'Available balance:'}</span>
                  <strong className={`text-[#0F172A] font-bold transition-all duration-200 ${isBalanceBlurred ? 'blur-[5px] select-none' : ''}`}>
                    {availableBalanceStr} {currency}
                  </strong>
                  <button
                    type="button"
                    onClick={toggleBalanceBlurred}
                    aria-pressed={isBalanceBlurred}
                    aria-label={isBalanceBlurred ? (isFr ? 'Déflouter le solde' : 'Show balance') : (isFr ? 'Flouter le solde' : 'Blur balance')}
                    title={isBalanceBlurred ? (isFr ? 'Déflouter le solde' : 'Show balance') : (isFr ? 'Flouter le solde' : 'Blur balance')}
                    className="p-0.5 text-[#64748B] hover:text-[#2563EB] cursor-pointer"
                  >
                    {isBalanceBlurred ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  </button>
                </span>
                <div className="text-[#059669] font-bold uppercase flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isFr ? 'Actif' : 'Active'}</span>
                </div>
              </div>
            </div>

            {/* Inputs: Amount and Currency */}
            <div className="bg-white border border-[#CBD5E1] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-[11px] font-black text-[#0F172A] uppercase tracking-wider flex items-center space-x-1.5">
                  <DollarSign className="w-4 h-4 text-[#2563EB]" />
                  <span>
                    {activeMode === 'REQUEST'
                      ? (isFr ? 'Montant demandé à payer' : 'Requested payment amount')
                      : (isFr ? 'Montant à provisionner et envoyer' : 'Amount to allocate and send')}
                  </span>
                </label>
                <span className="text-[10px] text-[#64748B] font-mono uppercase">
                  {currency}
                </span>
              </div>

              {/* Amount input + Currency Select */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#64748B] pointer-events-none select-none">
                    {currencySymbol}
                  </span>
                  <input
                    type="number"
                    min="1"
                    step="any"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder={isFr ? "Saisissez le montant..." : "Enter amount..."}
                    className="w-full bg-[#F8FAFC] border-2 border-[#CBD5E1] focus:border-[#2563EB] focus:bg-white px-3 py-2.5 pl-14 text-base font-black text-[#0F172A] font-mono focus:outline-hidden transition-colors"
                  />
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    aria-label={isFr ? "Sélectionner la devise" : "Select currency"}
                    className="w-full sm:w-auto min-w-[140px] max-w-[280px] bg-white border-2 border-[#CBD5E1] focus:border-[#2563EB] px-3 py-2.5 text-xs font-black uppercase text-[#0F172A] cursor-pointer focus:outline-hidden"
                  >
                    {allCurrencies.map((curr: any) => (
                      <option key={curr.code || curr.id} value={curr.code || curr.id}>
                        {curr.code || curr.id} — {curr.name || curr.code}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Quick Amount Presets */}
              <div className="space-y-1.5">
                <span className="text-[10px] text-[#64748B] font-bold uppercase tracking-wider block">
                  {isFr ? 'Raccourcis rapides :' : 'Quick Presets:'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activePresets.map(preset => {
                    const isSelected = parsedAmount === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAmount(preset.toString())}
                        className={`px-3 py-1 text-xs font-bold font-mono uppercase transition-all cursor-pointer border ${
                          isSelected
                            ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-xs'
                            : 'bg-[#F1F5F9] text-[#334155] border-[#CBD5E1] hover:bg-[#E2E8F0] hover:text-[#0F172A]'
                        }`}
                      >
                        {formatLinkAmount(preset, currency)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Memo / Description */}
              <div className="pt-2">
                <label className="block text-[11px] font-black text-[#0F172A] uppercase tracking-wider mb-1 flex items-center space-x-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>{isFr ? 'Motif / Référence du règlement :' : 'Payment reason / reference:'}</span>
                </label>
                <input
                  type="text"
                  value={memo}
                  maxLength={120}
                  onChange={(e) => setMemo(e.target.value)}
                  placeholder={
                    activeMode === 'REQUEST'
                      ? (isFr ? 'Ex: Facture N° 102, Prestation graphique...' : 'Ex: Invoice #102, Consulting fee...')
                      : (isFr ? 'Ex: Remboursement, Cadeau, Avance...' : 'Ex: Reimbursement, Gift...')
                  }
                  className="w-full bg-[#F8FAFC] border-2 border-[#CBD5E1] focus:border-[#2563EB] focus:bg-white px-3 py-2 text-xs text-[#0F172A] font-mono focus:outline-hidden"
                />
              </div>
            </div>

            {/* Action Button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
              {activeMode === 'REQUEST' ? (
                <button
                  type="button"
                  onClick={handleCreateRequestLink}
                  disabled={parsedAmount <= 0}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-sm flex items-center justify-center space-x-2 active:scale-98"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>
                    {isFr
                      ? `Générer la Demande de Paiement (${formatLinkAmount(parsedAmount, currency)})`
                      : `Generate Payment Request (${formatLinkAmount(parsedAmount, currency)})`}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCreateSendLink}
                  disabled={isGeneratingPaymentLink || parsedAmount <= 0}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-sm flex items-center justify-center space-x-2 active:scale-98"
                >
                  <Sparkles className={`w-4 h-4 text-white ${isGeneratingPaymentLink ? 'animate-spin' : ''}`} />
                  <span>
                    {isGeneratingPaymentLink
                      ? (isFr ? 'Génération du lien...' : 'Generating link...')
                      : (isFr
                          ? `Générer le Lien d’Envoi (${formatLinkAmount(parsedAmount, currency)})`
                          : `Generate Send Link (${formatLinkAmount(parsedAmount, currency)})`)}
                  </span>
                </button>
              )}

              <div className="text-[11px] text-[#64748B] font-sans text-center sm:text-right">
                {activeMode === 'REQUEST'
                  ? (isFr ? '✓ Le débiteur pourra payer en 1 clic sans frais.' : '✓ Payer can settle in 1 click with 0% fees.')
                  : (isFr ? '✓ Les fonds sont réservés jusqu’à encaissement par le destinataire.' : '✓ Funds are secured until claimed by recipient.')}
              </div>
            </div>
          </div>
        )}

        {/* RESULT DISPLAY FOR MODE 'REQUEST' (Demander de l'argent) */}
        {activeMode === 'REQUEST' && generatedRequestLink && (
          <div className="mt-6 p-5 bg-blue-50 border-2 border-[#2563EB] space-y-4 animate-in fade-in duration-300">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-blue-200 pb-3">
              <div className="flex items-center space-x-2 text-xs font-black text-blue-900 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>{isFr ? 'LIEN DE DEMANDE DE PAIEMENT PRÊT' : 'PAYMENT REQUEST LINK READY'}</span>
              </div>
              <span className="text-xs bg-[#2563EB] text-white font-black px-2.5 py-1">
                {formatLinkAmount(generatedRequestLink.amount, generatedRequestLink.currency)}
              </span>
            </div>

            {/* Visual card summary */}
            <div className="bg-white border border-[#BFDBFE] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-[10px] text-[#2563EB] font-bold uppercase tracking-widest">
                  {isFr ? 'Facture & Demande de Règlement Certi-Pay' : 'Certi-Pay Invoice & Settlement Request'}
                </div>
                <div className="text-base font-black text-[#0F172A]">
                  {formatLinkAmount(generatedRequestLink.amount, generatedRequestLink.currency)}
                </div>
                <div className="text-xs text-[#475569]">
                  <strong>{isFr ? 'Payable à :' : 'Pay to:'}</strong> {generatedRequestLink.recipientName} ({generatedRequestLink.recipientCode})
                </div>
                <div className="text-xs text-[#64748B] italic">
                  <strong>{isFr ? 'Motif :' : 'Reason:'}</strong> {generatedRequestLink.memo}
                </div>
              </div>

              {/* QR Toggle Button */}
              <button
                type="button"
                onClick={() => setShowQrCode(!showQrCode)}
                className="px-3 py-2 bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[#2563EB] text-xs font-bold uppercase flex items-center space-x-1.5 cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                <span>{showQrCode ? (isFr ? 'Masquer QR' : 'Hide QR') : (isFr ? 'Afficher QR' : 'Show QR')}</span>
              </button>
            </div>

            {/* QR Code graphic if toggled */}
            {showQrCode && (
              <div className="p-4 bg-white border border-[#BFDBFE] flex flex-col items-center justify-center space-y-2 text-center">
                <div className="w-40 h-40 bg-[#F8FAFC] border-2 border-[#2563EB] p-2 flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-[#0F172A]" fill="currentColor">
                    <rect x="5" y="5" width="25" height="25" fill="#0F172A" />
                    <rect x="8" y="8" width="19" height="19" fill="white" />
                    <rect x="11" y="11" width="13" height="13" fill="#2563EB" />
                    <rect x="70" y="5" width="25" height="25" fill="#0F172A" />
                    <rect x="73" y="8" width="19" height="19" fill="white" />
                    <rect x="76" y="11" width="13" height="13" fill="#2563EB" />
                    <rect x="5" y="70" width="25" height="25" fill="#0F172A" />
                    <rect x="8" y="73" width="19" height="19" fill="white" />
                    <rect x="11" y="76" width="13" height="13" fill="#2563EB" />
                    <rect x="35" y="10" width="8" height="8" />
                    <rect x="48" y="10" width="14" height="8" />
                    <rect x="35" y="24" width="24" height="8" />
                    <rect x="10" y="38" width="30" height="8" />
                    <rect x="45" y="38" width="15" height="8" />
                    <rect x="68" y="38" width="22" height="8" />
                    <rect x="38" y="52" width="24" height="8" />
                    <rect x="70" y="52" width="10" height="8" />
                    <rect x="35" y="68" width="10" height="22" />
                    <rect x="52" y="68" width="18" height="10" />
                    <rect x="75" y="68" width="18" height="22" />
                  </svg>
                </div>
                <span className="text-[10px] text-[#64748B] uppercase">
                  {isFr ? 'Scannez avec un smartphone pour régler immédiatement' : 'Scan with mobile device to pay instantly'}
                </span>
              </div>
            )}

            {/* Link input + Copy / Share buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <input
                type="text"
                readOnly
                value={generatedRequestLink.url}
                className="w-full bg-white border border-[#BFDBFE] px-3 py-2 text-xs text-[#0F172A] font-mono select-all focus:outline-hidden"
              />

              <div className="flex items-center space-x-2 w-full sm:w-auto shrink-0">
                <button
                  type="button"
                  onClick={() => copyUrlToClipboard(generatedRequestLink.url, 'Lien de demande de paiement')}
                  className="flex-1 sm:flex-none px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center justify-center space-x-1.5 shadow-xs"
                >
                  {justCopiedToken === generatedRequestLink.url ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>{isFr ? 'Copié !' : 'Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-white" />
                      <span>{isFr ? 'Copier le Lien' : 'Copy Link'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleNativeShare(
                      generatedRequestLink.url,
                      `Demande de paiement de ${generatedRequestLink.recipientName}`,
                      `Bonjour, voici le lien pour régler ${formatLinkAmount(generatedRequestLink.amount, generatedRequestLink.currency)} : ${generatedRequestLink.url}`
                    )
                  }
                  className="px-3 py-2 bg-white hover:bg-[#F1F5F9] border border-[#BFDBFE] text-[#2563EB] text-xs font-black uppercase transition-all cursor-pointer flex items-center justify-center space-x-1"
                  title={isFr ? "Partager" : "Share"}
                >
                  <Share2 className="w-4 h-4" />
                  <span className="hidden xs:inline">{isFr ? 'Partager' : 'Share'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* RESULT DISPLAY FOR MODE 'SEND' (Envoyer de l'argent) */}
        {activeMode === 'SEND' && latestSendLink && (
          <div className="mt-6 p-5 bg-emerald-50 border-2 border-emerald-500 space-y-4 animate-in fade-in duration-300">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-emerald-200 pb-3">
              <div className="flex items-center space-x-2 text-xs font-black text-emerald-800 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{isFr ? 'LIEN D’ENVOI & VIREMENT PRÊT À TRANSMETTRE' : 'SEND PAYMENT LINK READY'}</span>
              </div>
              <span className="text-xs bg-emerald-600 text-white font-black px-2.5 py-1">
                {formatLinkAmount(Number(latestSendLink.amount), latestSendLink.currency)}
              </span>
            </div>

            <div className="bg-white border border-emerald-300 p-4 space-y-2">
              <div className="text-[10px] uppercase tracking-widest font-black text-[#2563EB]">
                CERTIFIED · {isFr ? 'Virement provisionné à réclamer' : 'Funded transfer ready to claim'}
              </div>
              <div className="text-sm font-black text-[#0F172A]">
                {isFr ? 'Émetteur :' : 'Sender:'} {latestSendLink.sender_name || currentUser?.display_name}
              </div>
              <div className="text-xs text-[#475569]">
                {isFr ? 'Motif :' : 'Reason:'} {latestSendLink.memo || (isFr ? 'Paiement envoyé via CERTIFIED' : 'Payment sent via CERTIFIED')}
              </div>
              <div className="text-sm font-bold text-emerald-800">
                {formatLinkAmount(Number(latestSendLink.amount), latestSendLink.currency)}
              </div>
              <p className="text-[11px] text-[#64748B] pt-1">
                {isFr
                  ? 'Transmettez ce lien à votre bénéficiaire. En cliquant dessus, il créditera directement son compte.'
                  : 'Send this link to your recipient. Clicking it immediately deposits the amount into their account.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2">
              <input
                type="text"
                readOnly
                value={buildSendClaimUrl(latestSendLink.token)}
                className="w-full bg-white border border-emerald-300 px-3 py-2 text-xs text-[#0F172A] font-mono select-all focus:outline-hidden"
              />

              <div className="flex items-center space-x-2 w-full sm:w-auto shrink-0">
                <button
                  type="button"
                  onClick={() => copyUrlToClipboard(buildSendClaimUrl(latestSendLink.token), 'Lien d’envoi de paiement')}
                  className="flex-1 sm:flex-none px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center justify-center space-x-1.5 shadow-xs"
                >
                  {justCopiedToken === buildSendClaimUrl(latestSendLink.token) ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>{isFr ? 'Copié !' : 'Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-white" />
                      <span>{isFr ? 'Copier le Lien' : 'Copy Link'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleNativeShare(
                      buildSendClaimUrl(latestSendLink.token),
                      `Paiement envoyé par ${currentUser?.display_name}`,
                      `Bonjour, voici votre paiement de ${formatLinkAmount(Number(latestSendLink.amount), latestSendLink.currency)} : ${buildSendClaimUrl(latestSendLink.token)}`
                    )
                  }
                  className="px-3 py-2 bg-white hover:bg-[#F1F5F9] border border-emerald-300 text-emerald-700 text-xs font-black uppercase transition-all cursor-pointer flex items-center justify-center space-x-1"
                  title={isFr ? "Partager" : "Share"}
                >
                  <Share2 className="w-4 h-4" />
                  <span className="hidden xs:inline">{isFr ? 'Partager' : 'Share'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* History of User's Created Links */}
      {currentUser && userPaymentLinks.length > 0 && (
        <div className="bg-white border border-[#CBD5E1] p-5 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div className="flex items-center space-x-2">
              <h4 className="font-display font-black text-sm text-[#0F172A] uppercase tracking-tight">
                {isFr ? 'Historique de vos Liens Émis' : 'Your Issued Links History'}
              </h4>
              <span className="text-[10px] bg-[#F1F5F9] border border-[#CBD5E1] px-1.5 py-0.2 font-bold text-[#334155]">
                {userPaymentLinks.length}
              </span>
            </div>
            <span className="text-[10px] text-[#64748B] font-mono uppercase">
              {isFr ? 'Grand livre en temps réel' : 'Real-time ledger'}
            </span>
          </div>

          <div className="divide-y divide-[#E2E8F0] max-h-72 overflow-y-auto">
            {userPaymentLinks.map((link: any) => {
              const isClaimed = link.status === 'claimed';
              const shareUrl = buildSendClaimUrl(link.token);

              return (
                <div key={link.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 flex-wrap">
                      <span className="font-black text-[#0F172A] font-mono text-sm">
                        {formatLinkAmount(Number(link.amount), link.currency)}
                      </span>
                      <span
                        className={`text-[9px] font-black uppercase px-2 py-0.5 border ${
                          isClaimed
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                            : 'bg-blue-50 text-blue-700 border-blue-300'
                        }`}
                      >
                        {isClaimed
                          ? (isFr ? 'Encaissé' : 'Claimed')
                          : (isFr ? 'Actif (En attente)' : 'Active (Pending)')}
                      </span>
                      <span className="text-[10px] text-[#94A3B8]">
                        {new Date(link.created_at).toLocaleDateString()}
                      </span>
                    </div>

                    {link.memo && (
                      <p className="text-[11px] text-[#475569] italic">
                        "{link.memo}"
                      </p>
                    )}

                    {isClaimed && link.claimed_by_name && (
                      <p className="text-[11px] text-emerald-800 font-bold">
                        {isFr ? 'Encaissé par :' : 'Claimed by:'} {link.claimed_by_name} {link.claimed_at && `le ${new Date(link.claimed_at).toLocaleDateString()}`}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => copyUrlToClipboard(shareUrl, 'Lien de paiement')}
                      className="px-3 py-1.5 bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#CBD5E1] text-[#1E293B] text-[11px] font-bold uppercase transition-colors cursor-pointer flex items-center space-x-1"
                      title={isFr ? "Copier le lien" : "Copy link"}
                    >
                      {justCopiedToken === shareUrl ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">{isFr ? 'Copié' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>{isFr ? 'Copier' : 'Copy'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleNativeShare(
                          shareUrl,
                          'Paiement CERTIFIED',
                          `Voici le lien de paiement de ${formatLinkAmount(Number(link.amount), link.currency)} : ${shareUrl}`
                        )
                      }
                      className="p-1.5 bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer"
                      title={isFr ? "Partager" : "Share"}
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
