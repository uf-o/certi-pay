import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext.js';
import {
  Link2,
  Copy,
  Check,
  Share2,
  Sparkles,
  ShieldCheck,
  Users,
  CheckCircle2,
  Lock,
  UserCheck,
  DollarSign,
  Coins,
  MessageSquare
} from 'lucide-react';

interface PaymentLinkCardProps {
  compact?: boolean;
  onLinkCreated?: (url: string) => void;
}

const DEFAULT_PRESET_AMOUNTS = [25, 50, 100, 250, 500, 1000, 2500];
const FCFA_PRESET_AMOUNTS = [10000, 25000, 50000, 100000, 250000, 500000, 1000000];

const POPULAR_CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'FCFA', name: 'Franc CFA', symbol: 'FCFA' },
  { code: 'XAF', name: 'Franc CFA BEAC', symbol: 'FCFA' },
  { code: 'XOF', name: 'Franc CFA BCEAO', symbol: 'CFA' },
  { code: 'CTR', name: 'Certified Points', symbol: 'CTR' },
  { code: 'GBP', name: 'Livre Sterling', symbol: '£' },
  { code: 'CAD', name: 'Dollar Canadien', symbol: 'C$' },
  { code: 'CHF', name: 'Franc Suisse', symbol: 'CHF' },
  { code: 'JPY', name: 'Yen', symbol: '¥' },
  { code: 'AUD', name: 'Dollar Australien', symbol: 'A$' },
  { code: 'SGD', name: 'Dollar Singapour', symbol: 'S$' },
  { code: 'AED', name: 'Dirham Émirats', symbol: 'AED' },
  { code: 'BRL', name: 'Real Brésilien', symbol: 'R$' },
  { code: 'NGN', name: 'Naira Nigérian', symbol: '₦' },
  { code: 'INR', name: 'Roupie Indienne', symbol: '₹' },
];

export const PaymentLinkCard: React.FC<PaymentLinkCardProps> = ({
  compact = false,
  onLinkCreated
}) => {
  const {
    currentUser,
    generatePaymentLink,
    generate1000PaymentLink,
    userPaymentLinks,
    fetchUserPaymentLinks,
    isGeneratingPaymentLink,
    setShowGoogleAuthModal,
    addToast,
    balances,
    moneticCreditXaf,
    currencies,
    formatCurrencyAmount,
    displayCurrency,
    language
  } = useApp() as any;

  const isFr = language === 'fr';

  // Merge context currencies with fallback popular currencies
  const allCurrencies = React.useMemo(() => {
    if (currencies && currencies.length > 0) {
      return currencies;
    }
    return POPULAR_CURRENCIES;
  }, [currencies]);

  // Custom payment links can use any amount; the reusable internal-credit link remains a separate mode.
  const [linkMode, setLinkMode] = useState<'custom' | 'credit'>('custom');
  const [currency, setCurrency] = useState<string>('XAF');
  const [amount, setAmount] = useState<string>('10000');
  const [memo, setMemo] = useState('');
  const [justCopiedToken, setJustCopiedToken] = useState<string | null>(null);
  const [latestGeneratedLink, setLatestGeneratedLink] = useState<any>(null);

  // Selected currency object & symbol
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
    if (currentUser?.id) {
      fetchUserPaymentLinks();
    }
  }, [currentUser?.id]);

  const parsedAmount = Math.max(0, parseFloat(amount) || 0);

  const availableBalance = balances?.find((b: any) => (b.currency_code || b.currency) === currency)?.balance_formatted || '0.00';

  const getFullShareUrl = (token: string) => {
    const base = typeof window !== 'undefined' ? window.location.origin : 'https://certi-pay.vercel.app';
    return `${base}/?mode=app&claim1000=${encodeURIComponent(token)}`;
  };

  const handleCreateLink = async () => {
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

    const link = linkMode === 'credit'
      ? await (generatePaymentLink || generate1000PaymentLink)(5000000, 'CERTIPAY_MONETIC_5000000_PERMANENT', 'XAF')
      : generatePaymentLink
        ? await generatePaymentLink(parsedAmount, memo.trim(), currency)
        : null;
    if (!link) {
      addToast('error', isFr ? 'Lien indisponible' : 'Link unavailable', isFr ? 'Impossible de créer ce lien pour le moment.' : 'Unable to create this link right now.');
      return;
    }
    if (link) {
      setLatestGeneratedLink(link);
      setMemo('');
      if (onLinkCreated) {
        onLinkCreated(getFullShareUrl(link.token));
      }
    }
  };

  const copyToClipboard = async (token: string, linkAmount?: number, linkCurr?: string) => {
    const url = getFullShareUrl(token);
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
      setJustCopiedToken(token);
      setTimeout(() => setJustCopiedToken(null), 3000);
      const displayAmount = linkAmount ? formatLinkAmount(linkAmount, linkCurr || currency) : 'paiement';
      addToast(
        'success',
        isFr ? 'Lien Copié !' : 'Link Copied!',
        isFr
          ? `Le lien de ${displayAmount} a été copié dans votre presse-papier.`
          : `The payment link (${displayAmount}) was copied to your clipboard.`
      );
    } catch (err: any) {
      addToast('error', 'Erreur de copie', err.message);
    }
  };

  const handleNativeShare = async (token: string, linkAmount: number, linkCurr: string) => {
    const url = getFullShareUrl(token);
    const formattedAmount = formatLinkAmount(linkAmount, linkCurr);
    const senderName = currentUser?.display_name || (isFr ? 'un utilisateur CERTIFIED' : 'a CERTIFIED user');
    const paymentReason = latestGeneratedLink?.token === token
      ? (latestGeneratedLink.memo || '')
      : (userPaymentLinks || []).find((item: any) => item.token === token)?.memo || '';
    const cleanReason = paymentReason.trim() || (isFr ? 'Paiement envoyé via CERTIFIED' : 'Payment sent via CERTIFIED');
    const shareText = isFr
      ? `Vous recevez un paiement de ${senderName} via CERTIFIED. Motif : ${cleanReason}. Montant : ${formattedAmount}. Ouvrez ce lien pour consulter les détails et accéder au paiement : ${url}`
      : `You are receiving a payment from ${senderName} via CERTIFIED. Reason: ${cleanReason}. Amount: ${formattedAmount}. Open this link to review the details and access the payment: ${url}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${isFr ? 'Paiement envoyé par' : 'Payment sent by'} ${senderName} — CERTIFIED`,
          text: shareText,
          url
        });
      } catch (_) {}
    } else {
      copyToClipboard(token, linkAmount, linkCurr);
    }
  };

  return (
    <div id="payment-link-generator-container" className="space-y-6 font-mono">
      <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-4 flex items-center justify-between gap-3 text-sm">
        <span className="font-bold text-[#1E40AF]">{isFr ? 'Votre crédit monétique CERTI-PAY' : 'Your CERTI-PAY monetic credit'}</span>
        <strong className="text-[#1D4ED8]">{Number(moneticCreditXaf || 0).toLocaleString(isFr ? 'fr-FR' : 'en-US')} FCFA</strong>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" onClick={() => { setLinkMode('custom'); setCurrency('XAF'); setAmount('10000'); }}
          className={`border p-3 text-left text-xs font-black uppercase transition-colors ${linkMode === 'custom' ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-white text-[#334155] border-[#CBD5E1] hover:border-[#2563EB]'}`}>
          {isFr ? 'Lien de paiement personnalisé' : 'Custom payment link'}
          <span className={`block mt-1 text-[10px] font-normal normal-case ${linkMode === 'custom' ? 'text-white/80' : 'text-[#64748B]'}`}>{isFr ? 'Montant et devise au choix' : 'Choose amount and currency'}</span>
        </button>
        <button type="button" onClick={() => { setLinkMode('credit'); setCurrency('XAF'); setAmount('5000000'); }}
          className={`border p-3 text-left text-xs font-black uppercase transition-colors ${linkMode === 'credit' ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-white text-[#334155] border-[#CBD5E1] hover:border-[#2563EB]'}`}>
          {isFr ? 'Crédit interne permanent' : 'Permanent internal credit'}
          <span className={`block mt-1 text-[10px] font-normal normal-case ${linkMode === 'credit' ? 'text-white/80' : 'text-[#64748B]'}`}>{isFr ? '5 000 000 FCFA, une attribution par compte' : '5,000,000 XAF, one claim per account'}</span>
        </button>
      </div>

      {/* Primary Generator Card */}
      <div className="bg-gradient-to-br from-white via-[#F8FAFC] to-[#EFF6FF] border-2 border-[#2563EB] p-5 sm:p-6 shadow-sm relative overflow-hidden">
        {/* Top Header Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4 mb-5">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#2563EB] text-white flex items-center justify-center font-black shadow-xs shrink-0">
              <Link2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2 flex-wrap">
                <h3 className="font-display font-black text-lg text-[#0F172A] tracking-tight uppercase">
                  {isFr ? 'Générateur de Lien de Paiement' : 'Payment Link Generator'}
                </h3>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 border border-emerald-300 uppercase">
                  {linkMode === 'credit' ? (isFr ? '5 000 000 FCFA' : '5,000,000 FCFA') : (isFr ? 'Montant libre' : 'Custom amount')}
                </span>
              </div>
              <p className="text-[11px] text-[#64748B] font-bold uppercase mt-0.5">
                {linkMode === 'credit'
                  ? (isFr ? 'Lien permanent • Crédit interne fixe par compte' : 'Permanent link • Fixed internal credit per account')
                  : (isFr ? 'Lien de paiement • Montant et devise au choix' : 'Payment link • Choose your amount and currency')}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <span className="text-[10px] bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#059669] font-bold uppercase flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
              <span>0% Frais • Avoir Garanti</span>
            </span>
          </div>
        </div>

        {/* Sender Connection State */}
        {!currentUser ? (
          <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start space-x-3">
              <Lock className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-xs font-black text-[#0F172A] uppercase">
                  {isFr ? 'Connexion Requise pour Émettre un Lien' : 'Authentication Required to Issue Payment Link'}
                </h4>
                <p className="text-xs text-[#1E40AF] font-sans">
                  {isFr
                    ? 'Vous devez être connecté pour générer un lien de paiement personnalisé rattaché à votre profil Certified.'
                    : 'You must be logged into your account to generate a verified payment link attached to your profile.'}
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
            {/* Sender Badge */}
            <div className="bg-white border border-[#E2E8F0] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center space-x-2">
                <span className="text-[#64748B] uppercase font-bold text-[10px]">{isFr ? 'Émetteur :' : 'Sender:'}</span>
                <span className="font-black text-[#0F172A]">{currentUser.display_name}</span>
                <span className="px-1.5 py-0.5 bg-[#F1F5F9] border border-[#CBD5E1] text-[#2563EB] text-[10px] font-bold">
                  {currentUser.code}
                </span>
              </div>
              <div className="flex items-center space-x-3 text-[10px]">
                <span className="text-[#64748B] font-mono">
                  {isFr ? 'Solde disponible :' : 'Available balance:'}{' '}
                  <strong className="text-[#0F172A] font-bold">{availableBalance} {currency}</strong>
                </span>
                <div className="text-[#059669] font-bold uppercase flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isFr ? 'Vérifié' : 'Verified'}</span>
                </div>
              </div>
            </div>

            {/* Step 1: Amount Selection & Currency (Manual Input & Quick Presets) */}
            <div className="bg-white border border-[#CBD5E1] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-[11px] font-black text-[#0F172A] uppercase tracking-wider flex items-center space-x-1.5">
                  <DollarSign className="w-4 h-4 text-[#2563EB]" />
                  <span>{isFr ? 'Crédit monétique fixe par compte' : 'Fixed monetic credit per account'}</span>
                </label>
                <span className="text-[10px] text-[#64748B] font-mono uppercase">
                  {isFr ? 'Montant fixe : 5 000 000 FCFA' : 'Fixed amount: 5,000,000 FCFA'}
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
                    min="0.01"
                    step="any"
                    value={amount}
                    readOnly={linkMode === 'credit'}
                    aria-readonly={linkMode === 'credit'}
                    onChange={e => setAmount(e.target.value)}
                    placeholder={isFr ? "Saisissez le montant de votre choix..." : "Type custom amount..."}
                    className="w-full bg-[#F8FAFC] border-2 border-[#CBD5E1] focus:border-[#2563EB] focus:bg-white px-3 py-2.5 pl-14 text-base font-black text-[#0F172A] font-mono focus:outline-hidden transition-colors"
                  />
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <select
                    value={currency}
                    onChange={e => setCurrency(e.target.value)}
                    disabled={linkMode === 'credit'}
                    aria-label={isFr ? "Sélectionner la devise" : "Select currency"}
                    className="w-full sm:w-auto min-w-[140px] max-w-[280px] bg-white border-2 border-[#CBD5E1] focus:border-[#2563EB] px-3 py-2.5 text-xs font-black uppercase text-[#0F172A] cursor-pointer focus:outline-hidden"
                  >
                    {allCurrencies.map((curr: any) => (
                      <option key={curr.code || curr.id} value={curr.code || curr.id}>
                        {curr.code || curr.id} — {curr.name || curr.code} {curr.symbol ? `(${curr.symbol})` : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Quick Amount Presets */}
              <div className="space-y-1.5">
                <span className="text-[10px] text-[#64748B] font-bold uppercase tracking-wider block">
                  {isFr ? 'Montants Rapides (Raccourcis) :' : 'Quick Presets (Shortcuts):'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activePresets.map(preset => {
                    const isSelected = parsedAmount === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => linkMode === 'custom' && setAmount(preset.toString())}
                        disabled={linkMode === 'credit'}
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
            </div>

            <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-4 text-xs text-[#1E40AF]">
              {linkMode === 'credit'
                ? (isFr
                  ? 'Le lien de crédit permanent est réutilisable, mais chaque compte ne peut recevoir qu’une seule attribution de 5 000 000 FCFA. Ce crédit interne ne peut être retiré ni converti en argent réel.'
                  : 'The permanent credit link is reusable, but each account can receive only one 5,000,000 XAF allocation. This internal credit cannot be withdrawn or converted into real money.')
                : (isFr
                  ? 'Créez un lien pour le montant et la devise de votre choix. Le montant sera conservé sur le lien jusqu’à sa réclamation.'
                  : 'Create a link for any amount and currency you choose. The amount is held on the link until it is claimed.')}
            </div>

            {/* Action button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
              <button
                onClick={handleCreateLink}
                disabled={isGeneratingPaymentLink || parsedAmount <= 0}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-sm flex items-center justify-center space-x-2 active:scale-98"
              >
                <Sparkles className={`w-4 h-4 text-white ${isGeneratingPaymentLink ? 'animate-spin' : ''}`} />
                <span>
                  {isGeneratingPaymentLink
                    ? (isFr ? 'Génération du lien...' : 'Generating link...')
                    : (isFr
                        ? `Générer le Lien de Paiement (${formatLinkAmount(parsedAmount, currency)})`
                        : `Generate Payment Link (${formatLinkAmount(parsedAmount, currency)})`)}
                </span>
              </button>

              <div className="text-[11px] text-[#64748B] font-sans text-center sm:text-right">
                {isFr
                  ? `✓ Avoir de ${formatLinkAmount(linkMode === 'credit' ? 5000000 : parsedAmount, linkMode === 'credit' ? 'XAF' : currency)} garanti jusqu'à réclamation.`
                  : `✓ ${formatLinkAmount(linkMode === 'credit' ? 5000000 : parsedAmount, linkMode === 'credit' ? 'XAF' : currency)} preserved until recipient claims.`}
              </div>
            </div>
          </div>
        )}

        {/* Latest Generated Link Showcase */}
        {latestGeneratedLink && (
          <div className="mt-5 p-4 bg-emerald-50 border-2 border-emerald-500 space-y-3 animate-in fade-in duration-300">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center space-x-2 text-xs font-black text-emerald-800 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {isFr
                    ? `LIEN DE ${formatLinkAmount(Number(latestGeneratedLink.amount), latestGeneratedLink.currency)} PRÊT À ÊTRE ENVOYÉ`
                    : `${formatLinkAmount(Number(latestGeneratedLink.amount), latestGeneratedLink.currency)} LINK READY TO SEND`}
                </span>
              </div>
              <span className="text-[10px] bg-emerald-200 text-emerald-900 font-bold px-2 py-0.5">
                {formatLinkAmount(Number(latestGeneratedLink.amount), latestGeneratedLink.currency)}
              </span>
            </div>

            <div className="bg-white border border-emerald-300 p-3 flex items-start gap-3">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-[#2563EB] text-white rounded-md">
                <svg width="38" height="38" viewBox="0 0 48 48" fill="none" aria-label="CERTIFIED">
                  <path d="M24 2 L28.5 6.2 L34.5 5.5 L36.8 11.2 L42.5 13.5 L42.1 19.6 L46.2 24 L42.1 28.4 L42.5 34.5 L36.8 36.8 L34.5 42.5 L28.5 41.8 L24 46 L19.5 41.8 L13.5 42.5 L11.2 36.8 L5.5 34.5 L5.9 28.4 L1.8 24 L5.9 19.6 L5.5 13.5 L11.2 11.2 L13.5 5.5 L19.5 6.2 Z" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="1.5"/>
                  <path d="M16 24.5 L21.5 30 L32 18.5" stroke="#2563EB" strokeWidth="3.6" strokeLinecap="square" strokeLinejoin="miter"/>
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[10px] uppercase tracking-widest font-black text-[#2563EB]">CERTIFIED · {isFr ? 'Paiement envoyé' : 'Payment sent'}</div>
                <div className="text-sm font-black text-[#0F172A] mt-1">{isFr ? 'Expéditeur :' : 'Sender:'} {latestGeneratedLink.sender_name || currentUser?.display_name}</div>
                <div className="text-xs text-[#475569] mt-1">{isFr ? 'Motif :' : 'Reason:'} {latestGeneratedLink.memo || (isFr ? 'Paiement envoyé via CERTIFIED' : 'Payment sent via CERTIFIED')}</div>
                <div className="text-xs font-bold text-[#0F172A] mt-1">{formatLinkAmount(Number(latestGeneratedLink.amount), latestGeneratedLink.currency)}</div>
              </div>
            </div>
            <p className="text-[11px] text-emerald-950 font-sans leading-relaxed">
              {isFr
                ? 'Ce message et cette prévisualisation accompagnent le lien partagé. Le destinataire peut consulter le nom de l’expéditeur et le motif avant de poursuivre.'
                : 'This message and preview accompany the shared link. The recipient can review the sender name and payment reason before continuing.'}
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <input
                type="text"
                readOnly
                value={getFullShareUrl(latestGeneratedLink.token)}
                className="w-full bg-white border border-emerald-300 px-3 py-2 text-xs text-[#0F172A] font-mono select-all focus:outline-hidden"
              />

              <div className="flex items-center space-x-2 w-full sm:w-auto shrink-0">
                <button
                  onClick={() => copyToClipboard(latestGeneratedLink.token, latestGeneratedLink.amount, latestGeneratedLink.currency)}
                  className="flex-1 sm:flex-none px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center justify-center space-x-1.5 shadow-xs"
                >
                  {justCopiedToken === latestGeneratedLink.token ? (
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
                  onClick={() => handleNativeShare(latestGeneratedLink.token, latestGeneratedLink.amount, latestGeneratedLink.currency)}
                  className="px-3 py-2 bg-white hover:bg-emerald-100 border border-emerald-400 text-emerald-800 text-xs font-bold uppercase transition-colors cursor-pointer flex items-center space-x-1"
                  title={isFr ? "Partager le lien" : "Share link"}
                >
                  <Share2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="hidden sm:inline">{isFr ? 'Partager' : 'Share'}</span>
                </button>
              </div>
            </div>

            <p className="text-[11px] text-emerald-950 font-sans leading-relaxed">
              {isFr
                ? `Envoyez ce lien à n'importe qui (par email, WhatsApp, SMS). S'il n'a pas encore de compte, l'application enregistre son avoir de ${formatLinkAmount(Number(latestGeneratedLink.amount), latestGeneratedLink.currency)} et le crédite dès son inscription ou sa connexion !`
                : `Send this link to anyone (via email, WhatsApp, SMS). If they don't have an account yet, the app secures their ${formatLinkAmount(Number(latestGeneratedLink.amount), latestGeneratedLink.currency)} and credits them upon sign-up or login!`}
            </p>
          </div>
        )}

        {/* 3 Step Workflow Instructions */}
        <div className="mt-6 pt-5 border-t border-[#E2E8F0] grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
          <div className="bg-white p-3.5 border border-[#E2E8F0] space-y-1.5">
            <div className="flex items-center space-x-1.5 text-[#2563EB] font-black uppercase text-[11px]">
              <span className="w-4 h-4 rounded-full bg-[#2563EB] text-white flex items-center justify-center text-[10px]">1</span>
              <span>{isFr ? 'Choix du Montant & Envoi' : 'Amount & Link Creation'}</span>
            </div>
            <p className="text-[11px] text-[#475569] font-sans leading-relaxed">
              {isFr
                ? 'Vous choisissez librement le montant que vous souhaitez transférer, générez le lien et le partagez au bénéficiaire.'
                : 'Choose any amount you wish to transfer, generate the link, and share it with your beneficiary.'}
            </p>
          </div>

          <div className="bg-white p-3.5 border border-[#E2E8F0] space-y-1.5">
            <div className="flex items-center space-x-1.5 text-[#2563EB] font-black uppercase text-[11px]">
              <span className="w-4 h-4 rounded-full bg-[#2563EB] text-white flex items-center justify-center text-[10px]">2</span>
              <span>{isFr ? 'Réception Avec ou Sans Compte' : 'Claim With or Without Account'}</span>
            </div>
            <p className="text-[11px] text-[#475569] font-sans leading-relaxed">
              {isFr
                ? 'Sans compte : l\'appli réserve la somme exacte et la dépose dès l\'inscription. Avec compte : crédit immédiat du solde.'
                : 'Without account: the app reserves the exact sum and deposits it upon sign-up. With account: instant balance credit.'}
            </p>
          </div>

          <div className="bg-white p-3.5 border border-[#E2E8F0] space-y-1.5">
            <div className="flex items-center space-x-1.5 text-[#059669] font-black uppercase text-[11px]">
              <span className="w-4 h-4 rounded-full bg-[#059669] text-white flex items-center justify-center text-[10px]">3</span>
              <span>{isFr ? 'Confirmation & Reçu P2P' : 'Confirmation & P2P Receipt'}</span>
            </div>
            <p className="text-[11px] text-[#475569] font-sans leading-relaxed">
              {isFr
                ? 'Un reçu officiel avec empreinte cryptographique est édité et les fonds sont utilisables instantanément sur Certified.'
                : 'An official receipt with cryptographic hash is issued and funds are immediately spendable across Certified.'}
            </p>
          </div>
        </div>
      </div>

      {/* History of User's Created Links */}
      {currentUser && userPaymentLinks.length > 0 && (
        <div className="bg-white border border-[#CBD5E1] p-5 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div className="flex items-center space-x-2">
              <h4 className="font-display font-black text-sm text-[#0F172A] uppercase tracking-tight">
                {isFr ? 'Historique de vos Liens de Paiement' : 'Your Payment Links History'}
              </h4>
              <span className="text-[10px] bg-[#F1F5F9] border border-[#CBD5E1] px-1.5 py-0.2 font-bold text-[#334155]">
                {userPaymentLinks.length}
              </span>
            </div>
            <span className="text-[10px] text-[#64748B] font-mono uppercase">
              {isFr ? 'Mis à jour en temps réel' : 'Real-time ledger'}
            </span>
          </div>

          <div className="divide-y divide-[#E2E8F0] max-h-72 overflow-y-auto">
            {userPaymentLinks.map((link: any) => {
              const isClaimed = link.status === 'claimed';
              const shareUrl = getFullShareUrl(link.token);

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
                          ? (isFr ? 'Réclamé / Encaissé' : 'Claimed / Deposited')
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
                      onClick={() => copyToClipboard(link.token, link.amount, link.currency)}
                      className="px-3 py-1.5 bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#CBD5E1] text-[#1E293B] text-[11px] font-bold uppercase transition-colors cursor-pointer flex items-center space-x-1"
                      title={isFr ? "Copier le lien d'envoi" : "Copy send link"}
                    >
                      {justCopiedToken === link.token ? (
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
                      onClick={() => handleNativeShare(link.token, link.amount, link.currency)}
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
