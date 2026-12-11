import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext.js';
import { SwapCard } from './SwapCard.js';
import { PaymentLinkCard } from './PaymentLinkCard.js';
import { PayoutEscrowHub } from './PayoutEscrowHub.js';
import { TransferCard } from './TransferCard.js';
import { ProfessionalNetwork } from './ProfessionalNetwork.js';
import { ReferralRewardsHub } from './ReferralRewardsHub.js';
import { CertiPayPrincipleHub } from './CertiPayPrincipleHub.js';
import { FormationHub } from './FormationHub.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { sanitizeEmailForDisplay } from '../../utils/sanitizeEmail.js';
import { useAppUpdate } from '../../hooks/useAppUpdate.js';
import { ErrorBoundary } from '../ErrorBoundary.js';
import {
  Zap,
  Link2,
  Gift,
  Send,
  QrCode,
  History,
  User,
  ShieldCheck,
  Smartphone,
  Copy,
  CheckCircle2,
  ExternalLink,
  Receipt as ReceiptIcon,
  Search,
  Filter,
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCw,
  Twitter,
  Instagram,
  HelpCircle,
  Sparkles,
  Users,
  Eye,
  EyeOff,
  Landmark
} from 'lucide-react';
import { Transaction } from '../../types.js';

export const CertifiedPayHub: React.FC = () => {
  const {
    payTab = 'swap',
    setPayTab,
    currentUser,
    transactions = [],
    displayCurrency = 'USD',
    convertCurrency,
    formatCurrencyAmount,
    getTotalPortfolioInCurrency,
    setSelectedReceipt,
    setShowGoogleAuthModal,
    addToast,
    authFetch,
    refreshPayData,
    isBalanceBlurred,
    toggleBalanceBlurred,
    language
  } = useApp();

  const isFr = language === 'fr';
  const {
    isUpdating: isUpdatingApp,
    statusText: updateStatusText,
    currentVersion: currentAppVersion,
    applyAppUpdate
  } = useAppUpdate();

  // Redirect previously saved retired tabs, keeping all active Neero-grade hubs.
  useEffect(() => {
    const legacyTab = payTab as string;
    if (legacyTab === 'payout') {\n      setPayTab('p2p');\n    } else if (['refill', 'budget', 'merchants', 'aid', 'ilp', 'agent_guide', 'bills', 'mobile_money'].includes(legacyTab)) {
      setPayTab('transfer');
    } else if (['virtual_cards', 'cards', 'nexus_cards'].includes(legacyTab)) {
      setPayTab('gimac');
    } else if (['swan', 'offramp', 'guarantee', 'swan_guide'].includes(legacyTab)) {
      setPayTab('swap');
    }
  }, [payTab, setPayTab]);

  const [historyFilter, setHistoryFilter] = useState<'ALL' | 'SWAP' | 'TRANSFER_P2P'>('ALL');
  const [historySearch, setHistorySearch] = useState('');

  const safeTransactions = Array.isArray(transactions) ? transactions : [];

  const fcfaBalanceRaw = getTotalPortfolioInCurrency
    ? getTotalPortfolioInCurrency('FCFA')
    : { formatted: '585 935 999 999 414 FCFA', total: 585935999999414, totalUsd: 999999999999 };

  const fcfaTotalFormatted =
    fcfaBalanceRaw?.formatted && !fcfaBalanceRaw.formatted.includes('∞')
      ? fcfaBalanceRaw.formatted
      : '585 935 999 999 414 FCFA';

  const copyText = (text: string, label: string) => {
    try {
      navigator.clipboard.writeText(text);
      addToast('success', isFr ? `${label} Copié` : `${label} Copied`, isFr ? `${text} a été copié dans le presse-papiers.` : `${text} was copied to clipboard.`);
    } catch (_) {
      addToast('info', isFr ? 'Copié' : 'Copied', text);
    }
  };

  const filteredTransactions = safeTransactions.filter(tx => {
    if (!tx) return false;
    const matchesType = historyFilter === 'ALL'
      || (historyFilter === 'TRANSFER_P2P' && (tx.type === 'TRANSFER_P2P' || tx.type === 'MARKET_PAYOUT' || tx.type === 'DONATION_RECEIVED'))
      || (historyFilter === 'SWAP' && tx.type === 'SWAP');
    const searchLower = (historySearch || '').trim().toLowerCase();
    if (!searchLower) return matchesType;

    const searchableFields = [
      tx.id,
      tx.memo,
      tx.description,
      tx.sender_display_name,
      tx.sender_username,
      tx.sender_code,
      tx.recipient_display_name,
      tx.recipient_username,
      tx.recipient_code,
      tx.recipient_identifier,
      tx.receipt_number,
      tx.invoice_number,
      tx.receipt_hash,
      tx.source_currency,
      tx.destination_currency
    ];

    const matchesSearch = searchableFields.some(val => String(val || '').toLowerCase().includes(searchLower));
    return matchesType && matchesSearch;
  });

  const handleOpenReceipt = async (receiptId: string) => {
    if (!receiptId) return;
    try {
      const requester = authFetch || fetch;
      const res = await requester(`/api/pay/receipts/${encodeURIComponent(receiptId)}`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.receipt) {
          setSelectedReceipt(data.receipt);
          return;
        }
      }
      addToast('error', isFr ? 'Reçu indisponible' : 'Receipt unavailable', isFr ? 'Impossible de charger ce reçu officiel.' : 'Could not load this official receipt.');
    } catch (err) {
      console.error('Error fetching receipt:', err);
      addToast('error', isFr ? 'Erreur réseau' : 'Network error', isFr ? 'Impossible de récupérer le reçu.' : 'Could not fetch receipt.');
    }
  };

  return (
    <ErrorBoundary fallbackTitle={isFr ? "Erreur dans le Hub Certified-Pay" : "Certified-Pay Hub Error"}>
      <div className="space-y-5 font-mono">
        {/* Compact Account Summary & Total Balance in FCFA */}
        <section
          aria-label={isFr ? "Résumé du compte et solde total en FCFA" : "Account summary and total balance in FCFA"}
          className="bg-white text-[#0F172A] px-4 py-3 sm:px-5 sm:py-3.5 border border-[#E2E8F0]"
        >
          {currentUser ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-sm sm:text-base font-display font-bold text-[#0F172A] truncate">
                    {currentUser.display_name}
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#2563EB]">
                    @{currentUser.username}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#64748B]">
                  <span>
                    {isFr ? 'ID :' : 'ID:'}{' '}
                    <strong className="text-[#0F172A] font-semibold">{currentUser.code}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate max-w-[260px] sm:max-w-none">
                    {sanitizeEmailForDisplay(currentUser.email)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => setPayTab('profile')}
                    className="text-[#2563EB] hover:underline font-semibold cursor-pointer whitespace-nowrap"
                  >
                    {isFr ? 'Coffre & paramètres' : 'Vault & settings'}
                  </button>
                </div>
              </div>

              <div className="sm:text-right border-t sm:border-t-0 sm:border-l border-[#E2E8F0] pt-2.5 sm:pt-0 sm:pl-5 shrink-0">
                <div className="text-[11px] font-medium text-[#64748B]">
                  {isFr ? 'Solde total (FCFA)' : 'Total balance (FCFA)'}
                </div>
                <div className="mt-0.5 flex items-center sm:justify-end gap-2">
                  <div
                    className={`text-base sm:text-lg font-mono font-bold text-[#0F172A] tabular-nums transition-all duration-200 ${
                      isBalanceBlurred ? 'blur-[6px] select-none' : ''
                    }`}
                    aria-live="polite"
                    aria-hidden={isBalanceBlurred}
                  >
                    {fcfaTotalFormatted}
                  </div>
                  <button
                    id="btn-toggle-balance-blur"
                    type="button"
                    onClick={toggleBalanceBlurred}
                    aria-pressed={isBalanceBlurred}
                    aria-label={
                      isBalanceBlurred
                        ? isFr
                          ? 'Afficher le solde'
                          : 'Show balance'
                        : isFr
                        ? 'Flouter le solde'
                        : 'Hide balance'
                    }
                    title={
                      isBalanceBlurred
                        ? isFr
                          ? 'Déflouter le solde'
                          : 'Show balance'
                        : isFr
                        ? 'Flouter le solde'
                        : 'Blur balance'
                    }
                    className="p-1.5 bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#64748B] hover:text-[#2563EB] border border-[#E2E8F0] hover:border-[#BFDBFE] transition-colors cursor-pointer shrink-0"
                  >
                    {isBalanceBlurred ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-[#475569]">
                {isFr
                  ? 'Connectez-vous pour consulter les informations de votre compte et votre solde en FCFA.'
                  : 'Sign in to view your account details and total balance in FCFA.'}
              </div>
              <button
                type="button"
                onClick={() => setShowGoogleAuthModal(true)}
                className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0 whitespace-nowrap"
              >
                <Users className="w-3.5 h-3.5 text-white shrink-0" />
                <span>{isFr ? "S'inscrire / Se connecter" : "Register / Sign In"}</span>
              </button>
            </div>
          )}
        </section>

        {/* Tab Views with Error Boundary */}
        <ErrorBoundary fallbackTitle={isFr ? "Erreur dans cette vue" : "Error in this view"}>
          {payTab === 'transfer' && (
            <div className="py-2">
              <TransferCard />
            </div>
          )}

          {payTab === 'principe' && (
            <div className="py-2">
              <CertiPayPrincipleHub />
            </div>
          )}

          {payTab === 'swap' && (
            <div className="py-2">
              <SwapCard />
            </div>
          )}

          {payTab === 'p2p' && (
            <div className="py-2">
              <PayoutEscrowHub language={language} currentUserId={currentUser?.id || ''} />
            </div>
          )}

          {payTab === 'gimac' && (
            <div className="max-w-3xl mx-auto my-8 bg-white border border-[#CBD5E1] rounded-xl p-6 sm:p-8 text-center space-y-3">
              <div className="mx-auto w-12 h-12 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center"><Landmark className="w-6 h-6" /></div>
              <h2 className="text-xl font-bold text-[#0F172A]">GIMAC</h2>
              <div className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">{isFr ? 'Travaux en cours, disponible bientôt' : 'Work in progress, coming soon'}</div>
              <p className="text-sm text-[#64748B]">{isFr ? 'L’espace GIMAC sera accessible dès la finalisation des travaux de raccordement.' : 'The GIMAC workspace will be available once the integration work is complete.'}</p>
            </div>
          )}

          {payTab === 'payment_link' && (
            <div className="py-2">
              <PaymentLinkCard />
            </div>
          )}

          {payTab === 'network' && (
            <ProfessionalNetwork />
          )}

          {payTab === 'referral' && (
            <div className="py-2">
              <ReferralRewardsHub />
            </div>
          )}

          {payTab === 'receive' && (
            <div className="max-w-xl mx-auto bg-white border border-[#E2E8F0] p-6 shadow-sm space-y-6">
              <div className="border-b border-[#E2E8F0] pb-4">
                <h2 className="text-2xl font-display font-black text-[#0F172A] uppercase tracking-tight">
                  {isFr ? "Recevoir des Fonds & Carte d'Identité" : "Receive Funds & ID Card"}
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5 uppercase">
                  {isFr ? "Partagez votre handle ou code unique Certified pour recevoir des virements instantanés sans frais." : "Share your handle or unique Certified code to receive instant fee-free transfers."}
                </p>
              </div>

              {/* QR Code Graphic Representation */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-6 flex flex-col items-center justify-center space-y-3 text-center">
                <div className="w-48 h-48 bg-white p-3 border-2 border-[#2563EB] shadow-sm flex items-center justify-center relative">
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
                    <rect x="52" y="82" width="18" height="8" />
                  </svg>
                </div>
                <span className="text-[11px] text-[#64748B] uppercase">{isFr ? "Scannez pour effectuer un virement instantané" : "Scan to execute an instant transfer"}</span>
              </div>

              {/* Copyable Identity Fields */}
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[#64748B] uppercase font-bold mb-1">
                    {isFr ? "Votre Nom d'Utilisateur Certified :" : "Your Certified Username:"}
                  </label>
                  <div className="flex items-center justify-between p-3.5 bg-[#F8FAFC] border border-[#CBD5E1]">
                    <span className="font-bold text-[#2563EB]">@{currentUser?.username || 'alex.creator'}</span>
                    <button
                      onClick={() => copyText(`@${currentUser?.username || 'alex.creator'}`, 'Username')}
                      className="flex items-center space-x-1 text-white font-black uppercase bg-[#2563EB] hover:bg-[#1D4ED8] px-3 py-1 text-[10px] cursor-pointer"
                    >
                      <Copy className="w-3 h-3 text-white" />
                      <span>{isFr ? "Copier" : "Copy"}</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[#64748B] uppercase font-bold mb-1">
                    {isFr ? "Votre Code Identifiant Unique :" : "Your Unique Identifier Code:"}
                  </label>
                  <div className="flex items-center justify-between p-3.5 bg-[#F8FAFC] border border-[#CBD5E1]">
                    <span className="font-bold text-[#0F172A]">{currentUser?.code || 'CR-8842'}</span>
                    <button
                      onClick={() => copyText(currentUser?.code || 'CR-8842', 'Code Identifiant')}
                      className="flex items-center space-x-1 text-[#0F172A] font-black uppercase bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#CBD5E1] px-3 py-1 text-[10px] cursor-pointer"
                    >
                      <Copy className="w-3 h-3 text-[#2563EB]" />
                      <span>{isFr ? "Copier" : "Copy"}</span>
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-[11px] text-[#475569]">
                    {isFr ? "Envoyer vers une banque, un wallet Mobile Money CEMAC ou un QR Code BEAC ?" : "Send to a CEMAC bank, Mobile Money wallet, or BEAC QR Code?"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPayTab('gimac')}
                    className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black uppercase text-[10px] tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <Link2 className="w-3.5 h-3.5 text-white" />
                    <span>{isFr ? "Ouvrir l’onglet GIMAC" : "Open GIMAC Hub"}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {payTab === 'history' && (
            <div className="bg-white border border-[#E2E8F0] p-6 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                <div>
                  <h2 className="text-2xl font-display font-black text-[#0F172A] uppercase tracking-tight">
                    {isFr ? "Grand Livre des Transactions & Reçus" : "Transaction Ledger & Receipts"}
                  </h2>
                  <p className="text-xs text-[#64748B] mt-0.5 uppercase">
                    {isFr ? "Chaque transaction est signée et archivée dans le catalogue immutable." : "Each transaction is cryptographically signed and archived in the immutable ledger."}
                  </p>
                  <div className="mt-2 inline-flex items-center gap-2 px-2 py-1 bg-[#EFF6FF] border border-[#2563EB]/20 text-[9px] font-mono font-black uppercase text-[#2563EB]">
                    {isFr ? 'Affichage en ' + displayCurrency : 'Displaying in ' + displayCurrency}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(['ALL', 'TRANSFER_P2P', 'SWAP'] as const).map(f => (
                    <button
                      key={f}
                      onClick={() => setHistoryFilter(f)}
                      className={`px-3 py-1.5 text-xs font-black uppercase tracking-wider transition-colors cursor-pointer ${
                        historyFilter === f
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1]'
                      }`}
                    >
                      {f === 'ALL'
                        ? (isFr ? 'Tous les flux' : 'All Flows')
                        : f === 'TRANSFER_P2P'
                        ? (isFr ? 'Envois & Réceptions' : 'Sent & Received')
                        : (isFr ? 'Conversions' : 'Swaps')}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => void refreshPayData()}
                    className="px-3 py-1.5 text-xs font-black uppercase tracking-wider bg-white hover:bg-[#F8FAFC] text-[#2563EB] border border-[#2563EB]/30 cursor-pointer flex items-center gap-1"
                    title={isFr ? 'Actualiser les transactions' : 'Refresh transactions'}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{isFr ? 'Actualiser' : 'Refresh'}</span>
                  </button>
                </div>
              </div>

              {/* Search bar */}
              <div className="relative text-xs">
                <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-[#94A3B8]" />
                <input
                  type="text"
                  value={historySearch}
                  onChange={e => setHistorySearch(e.target.value)}
                  placeholder={isFr ? "Rechercher par numéro de reçu, description ou destinataire..." : "Search by receipt number, description or recipient..."}
                  className="w-full pl-10 pr-4 py-3 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              {/* Transactions List */}
              <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0]">
                {filteredTransactions.length === 0 ? (
                  <div className="p-8 text-center text-xs text-[#64748B] uppercase">
                    {isFr ? "Aucune transaction ne correspond à votre filtre." : "No transactions match your search filter."}
                  </div>
                ) : (
                  filteredTransactions.map(tx => {
                    const isPositive =
                      (tx.recipient_user_id === currentUser?.id || tx.recipient_id === currentUser?.id) &&
                      tx.type !== 'SWAP';
                    const originalAmount = Number(
                      isPositive
                        ? (tx.destination_amount ?? tx.amount ?? tx.source_amount ?? 0)
                        : (tx.amount ?? tx.source_amount ?? tx.destination_amount ?? 0)
                    );
                    const originalCurrency = String(
                      isPositive
                        ? (tx.destination_currency ?? tx.currency_code ?? tx.source_currency ?? 'USD')
                        : (tx.currency_code ?? tx.source_currency ?? tx.destination_currency ?? 'USD')
                    ).toUpperCase();
                    const convertedAmount = convertCurrency(originalAmount, originalCurrency, displayCurrency);
                    const displayAmount = formatCurrencyAmount(convertedAmount, displayCurrency);
                    const receiptLookupId = tx.receipt_id || tx.id;
                    const receiptRef = tx.receipt_number || tx.invoice_number || (tx.receipt_hash ? tx.receipt_hash.slice(0, 12) : '');
                    const counterparty = isPositive
                      ? (tx.sender_display_name || (tx.sender_username ? `@${tx.sender_username}` : tx.sender_code))
                      : (tx.recipient_display_name || (tx.recipient_username ? `@${tx.recipient_username}` : tx.recipient_code));
                    const titleText =
                      tx.memo ||
                      tx.description ||
                      (tx.type === 'SWAP'
                        ? (isFr ? 'Conversion de Devise' : 'Currency Swap')
                        : isPositive
                        ? (isFr ? `Reçu de ${counterparty || 'Membre'}` : `Received from ${counterparty || 'Member'}`)
                        : (isFr ? `Envoyé à ${counterparty || 'Membre'}` : `Sent to ${counterparty || 'Member'}`));
                    return (
                      <div
                        key={tx.id || Math.random().toString()}
                        onClick={() => receiptLookupId && void handleOpenReceipt(receiptLookupId)}
                        className="p-4 hover:bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-9 h-9 border flex items-center justify-center shrink-0 ${
                              tx.type === 'SWAP'
                                ? 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
                                : isPositive
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                                : 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
                            }`}
                          >
                            {tx.type === 'SWAP' ? (
                              <Zap className="w-4 h-4 text-[#2563EB]" />
                            ) : isPositive ? (
                              <ArrowDownLeft className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <ArrowUpRight className="w-4 h-4 text-[#2563EB]" />
                            )}
                          </div>

                          <div>
                            <div className="flex items-center space-x-2 flex-wrap">
                              <h4 className="text-sm font-display font-black text-[#0F172A] tracking-tight">
                                {titleText}
                              </h4>
                              <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 border ${
                                tx.type === 'SWAP'
                                  ? 'bg-[#F1F5F9] text-[#2563EB] border-[#E2E8F0]'
                                  : isPositive
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : 'bg-[#F1F5F9] text-[#2563EB] border-[#E2E8F0]'
                              }`}>
                                {tx.type === 'SWAP'
                                  ? 'CONVERSION'
                                  : isPositive
                                  ? (isFr ? 'REÇU' : 'RECEIVED')
                                  : (isFr ? 'ENVOYÉ' : 'SENT')}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2 text-[11px] text-[#64748B] mt-0.5 flex-wrap">
                              <span>{tx.created_at ? new Date(tx.created_at).toLocaleString(isFr ? 'fr-FR' : 'en-US') : 'Recent'}</span>
                              {counterparty && tx.type !== 'SWAP' && (
                                <>
                                  <span>•</span>
                                  <span>{isPositive ? (isFr ? 'De :' : 'From:') : (isFr ? 'À :' : 'To:')} {counterparty}</span>
                                </>
                              )}
                              {receiptRef && (
                                <>
                                  <span>•</span>
                                  <span className="text-[#2563EB] font-bold">{isFr ? "REÇU #" : "RECEIPT #"} {receiptRef}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="text-left sm:text-right">
                          <div className={`text-sm font-black ${isPositive ? 'text-emerald-700' : 'text-[#0F172A]'}`}>
                            {isPositive ? '+' : tx.type === 'SWAP' ? '' : '-'}{displayAmount}
                          </div>
                          <div className="text-[9px] text-[#64748B] mt-0.5">
                            {Number.isFinite(originalAmount) ? originalAmount.toLocaleString(isFr ? 'fr-FR' : 'en-US') : '0'} {originalCurrency}
                            {originalCurrency !== displayCurrency ? ' → ' + displayCurrency : ''}
                          </div>
                          <div className="text-[10px] text-[#2563EB] font-bold uppercase flex items-center sm:justify-end space-x-1">
                            <ReceiptIcon className="w-3 h-3" />
                            <span>{isFr ? "Voir Reçu" : "View Receipt"}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {payTab === 'profile' && (
            <div className="max-w-2xl mx-auto bg-white border border-[#E2E8F0] p-6 shadow-sm space-y-6 text-xs">
              <div className="border-b border-[#E2E8F0] pb-4">
                <h2 className="text-2xl font-display font-black text-[#0F172A] uppercase tracking-tight">
                  {isFr ? "Profil du Coffre-Fort & Multi-Devises" : "Vault Profile & Multi-Currency"}
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5 uppercase">
                  {isFr ? "Gestion de votre identité et vos paramètres de règlement." : "Manage your identity and settlement settings."}
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-[#F8FAFC] p-4 border border-[#E2E8F0] space-y-2">
                  <span className="text-[10px] text-[#64748B] uppercase font-bold">{isFr ? "Titulaire du Compte" : "Account Holder"}</span>
                  <div className="text-base font-display font-black text-[#0F172A]">{currentUser?.display_name || 'Alexandre Laurent'}</div>
                  <div className="text-[#64748B]">{sanitizeEmailForDisplay(currentUser?.email || 'admin@certified.app')}</div>
                </div>

                <div className="bg-[#F8FAFC] p-4 border border-[#E2E8F0] space-y-2">
                  <span className="text-[10px] text-[#64748B] uppercase font-bold">{isFr ? "Protocoles Actifs" : "Active Protocols"}</span>
                  <div className="flex items-center space-x-2 text-[#2563EB] font-bold">
                    <OfficialCertificationBadge size="xs" />
                    <span>Zero-Fee ACID Settlement Protocol (0% Platform Fee)</span>
                  </div>
                </div>

                <div className="bg-[#F8FAFC] p-4 border border-[#E2E8F0] space-y-3">
                  <span className="text-[10px] text-[#64748B] uppercase font-bold">{isFr ? "Réseaux Sociaux Officiels" : "Official Social Networks"}</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <a
                      href="https://x.com/certified_ply"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 bg-white hover:bg-[#2563EB] text-[#0F172A] hover:text-white border border-[#CBD5E1] hover:border-[#2563EB] transition-all font-bold group"
                    >
                      <div className="flex items-center space-x-2">
                        <Twitter className="w-3.5 h-3.5 text-[#2563EB] group-hover:text-white" />
                        <span>X: @certified_ply</span>
                      </div>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>

                    <a
                      href="https://www.instagram.com/certified.ply/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 bg-white hover:bg-[#2563EB] text-[#0F172A] hover:text-white border border-[#CBD5E1] hover:border-[#2563EB] transition-all font-bold group"
                    >
                      <div className="flex items-center space-x-2">
                        <Instagram className="w-3.5 h-3.5 text-[#2563EB] group-hover:text-white" />
                        <span>Instagram: @certified.ply</span>
                      </div>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {payTab === 'updates' && (
            <div className="max-w-md mx-auto bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm text-center space-y-5">
              <div className="space-y-1.5">
                <h2 className="text-xl font-display font-black text-[#0F172A] uppercase tracking-tight">
                  {isFr ? 'Mises à jour' : 'Updates'}
                </h2>
                <p className="text-xs font-mono text-[#059669] font-semibold">
                  {isFr
                    ? 'Déploiement automatique activé à chaque publication.'
                    : 'Automatic deployment active on every publish.'}
                </p>
                {currentAppVersion && (
                  <p className="text-[11px] font-mono text-[#64748B]">
                    {isFr ? 'Version active :' : 'Active version:'} {currentAppVersion}
                  </p>
                )}
                {isUpdatingApp && updateStatusText && (
                  <p className="text-xs font-mono text-[#2563EB] font-semibold">
                    {updateStatusText}
                  </p>
                )}
              </div>

              <button
                id="btn-update-installed-app"
                type="button"
                onClick={() => void applyAppUpdate()}
                disabled={isUpdatingApp}
                className="w-full py-3.5 px-5 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-70 text-white font-mono font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
              >
                <RefreshCw className={`w-4 h-4 ${isUpdatingApp ? 'animate-spin' : ''}`} />
                <span>
                  {isUpdatingApp
                    ? isFr
                      ? 'Mise à jour en cours…'
                      : 'Updating app…'
                    : isFr
                    ? "Mettre l'appli à jour"
                    : 'Update app'}
                </span>
              </button>
            </div>
          )}

          {payTab === 'formation' && (
            <div className="py-2">
              <FormationHub />
            </div>
          )}

        </ErrorBoundary>
      </div>
    </ErrorBoundary>
  );
};

