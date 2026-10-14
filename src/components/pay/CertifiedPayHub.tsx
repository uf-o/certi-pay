import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext.js';
import { SwapCard } from './SwapCard.js';
import { PaymentLinkCard } from './PaymentLinkCard.js';
import { TransferCard } from './TransferCard.js';
import { ExpensePaymentCard } from './ExpensePaymentCard.js';
import { ProfessionalNetwork } from './ProfessionalNetwork.js';
import { ReferralRewardsHub } from './ReferralRewardsHub.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { sanitizeEmailForDisplay } from '../../utils/sanitizeEmail.js';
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
  CreditCard,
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
  Coins,
  Twitter,
  Instagram,
  HelpCircle,
  Sparkles,
  Banknote,
  Users
} from 'lucide-react';
import { Transaction } from '../../types.js';

export const CertifiedPayHub: React.FC = () => {
  const {
    payTab = 'swap',
    setPayTab,
    currentUser,
    balances = [],
    currencies = [],
    transactions = [],
    displayCurrency = 'USD',
    setDisplayCurrency,
    convertCurrency,
    formatCurrencyAmount,
    setSelectedReceipt,
    setShowGoogleAuthModal,
    addToast,
    t,
    language
  } = useApp();

  const isFr = language === 'fr';

  // Fallback to 'swap' if payTab was previously saved as one of the retired tabs
  useEffect(() => {
    if (['swan', 'offramp', 'guarantee', 'swan_guide'].includes(payTab as string)) {
      setPayTab('swap');
    }
  }, [payTab, setPayTab]);

  const [historyFilter, setHistoryFilter] = useState<'ALL' | 'SWAP' | 'TRANSFER_P2P'>('ALL');
  const [historySearch, setHistorySearch] = useState('');

  const safeBalances = Array.isArray(balances) ? balances : [];
  const safeTransactions = Array.isArray(transactions) ? transactions : [];

  const ctrBalance = safeBalances.find(b => b?.currency_code === 'CTR')?.balance_formatted || '12,450';
  const usdBalance = safeBalances.find(b => b?.currency_code === 'USD')?.balance_formatted || '4,850.00';
  const fcfaBalance = safeBalances.find(b => b?.currency_code === 'FCFA' || b?.currency_code === 'XAF')?.balance_formatted || '2,500,000';
  const eurBalance = safeBalances.find(b => b?.currency_code === 'EUR')?.balance_formatted || '1,200.00';
  const gbpBalance = safeBalances.find(b => b?.currency_code === 'GBP')?.balance_formatted || '850.00';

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
      || (historyFilter === 'TRANSFER_P2P' && (tx.type === 'TRANSFER_P2P' || tx.type === 'MARKET_PAYOUT'))
      || (historyFilter === 'SWAP' && tx.type === 'SWAP');
    const searchLower = (historySearch || '').trim().toLowerCase();
    if (!searchLower) return matchesType;

    const idMatch = (tx.id || '').toLowerCase().includes(searchLower);
    const descMatch = (tx.description || '').toLowerCase().includes(searchLower);
    const recipMatch = (tx.recipient_identifier || '').toLowerCase().includes(searchLower);
    const receiptMatch = (tx.receipt_number || '').toLowerCase().includes(searchLower);

    return matchesType && (idMatch || descMatch || recipMatch || receiptMatch);
  });

  const handleOpenReceipt = async (receiptId: string) => {
    if (!receiptId) return;
    try {
      const res = await fetch(`/api/pay/receipts/${receiptId}`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.receipt) {
          setSelectedReceipt(data.receipt);
        }
      }
    } catch (err) {
      console.error('Error fetching receipt:', err);
    }
  };

  return (
    <ErrorBoundary fallbackTitle={isFr ? "Erreur dans le Hub Certified-Pay" : "Certified-Pay Hub Error"}>
      <div className="space-y-8 font-mono">
        {/* Balances & Vault Header Matrix */}
        <div className="bg-white text-[#0F172A] p-4 sm:p-6 lg:p-8 shadow-sm border border-[#E2E8F0]">
          {currentUser ? (
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#E2E8F0] pb-6 mb-6">
              <div>
                <div className="flex items-center space-x-2 text-xs text-[#2563EB] uppercase tracking-widest mb-1.5 font-black">
                  <OfficialCertificationBadge size="xs" />
                  <span>{isFr ? "GRAND LIVRE MULTI-DEVISES & SETTLEMENT CERTIFIED-PAY" : "MULTI-CURRENCY LEDGER & CERTIFIED-PAY SETTLEMENT"}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-black text-[#0F172A] uppercase tracking-tighter">
                    {currentUser.display_name}
                  </h1>
                  <span className="px-2.5 py-0.5 bg-[#2563EB]/10 text-[#2563EB] border border-[#2563EB]/30 text-xs font-black uppercase">
                    @{currentUser.username}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] mt-1.5 uppercase">
                  <span>{isFr ? "IDENTIFIANT CERTIFIED :" : "CERTIFIED ID:"} <strong className="text-[#0F172A] font-bold">{currentUser.code}</strong></span>
                  <span>•</span>
                  <span>{sanitizeEmailForDisplay(currentUser.email)}</span>
                  <span>•</span>
                  <span className="text-[#2563EB] font-black">{isFr ? "VÉRIFIÉ ACID TIER 1" : "ACID TIER 1 VERIFIED"}</span>
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] p-3 flex items-center gap-3">
                <div className="min-w-0">
                  <div className="text-[9px] font-black uppercase tracking-widest text-[#64748B]">
                    {isFr ? "Monnaie d'affichage" : "Display Currency"}
                  </div>
                  <div className="text-[10px] font-mono text-[#2563EB] font-black uppercase">
                    {isFr ? "Tous les montants du grand livre" : "All ledger amounts"}
                  </div>
                </div>
                <select
                  value={displayCurrency}
                  onChange={(e) => setDisplayCurrency(e.target.value)}
                  className="min-w-[150px] max-w-[220px] px-2.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-black text-[#0F172A] outline-none focus:border-[#2563EB] cursor-pointer"
                  aria-label={isFr ? "Monnaie d'affichage" : "Display currency"}
                >
                  {currencies.map((currency) => (
                    <option key={currency.code} value={currency.code}>
                      {currency.code} — {currency.name}
                    </option>
                  ))}
                </select>
              </div>
              {/* Guaranteed Fee Badge */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex items-center space-x-4">
                <OfficialCertificationBadge size="md" />
                <div>
                  <div className="text-xs font-black text-[#0F172A] uppercase tracking-wider">{isFr ? "GARANTIE CERTIFIED" : "CERTIFIED GUARANTEE"}</div>
                  <p className="text-[11px] text-[#64748B] leading-tight uppercase">
                    {isFr ? "0.00% Frais de Transaction • Finalité Instantanée" : "0.00% Transaction Fees • Instant Finality"}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="border-b border-[#E2E8F0] pb-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#F8FAFC] border border-[#E2E8F0] p-4 sm:p-6">
                <div>
                  <div className="flex items-center space-x-2 text-xs text-slate-500 uppercase tracking-widest mb-1.5 font-bold">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
                    <span>{isFr ? "SESSION DÉCONNECTÉE • COMPTE CERTIFIED-PAY" : "LOGGED OUT • CERTIFIED-PAY VAULT"}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-display font-black text-[#0F172A] uppercase">
                    {isFr ? "Créez ou connectez votre compte pour activer vos fonds" : "Register or sign-in to activate your funds"}
                  </h2>
                  <p className="text-xs text-[#64748B] mt-1 max-w-2xl">
                    {isFr
                      ? "Accédez à votre coffre multi-devises personnalisé, recevez directement les règlements P2P de vos projets créatifs sans commission et effectuez vos transferts en temps réel."
                      : "Access your personalized multi-currency vault, receive creative project P2P settlements with zero commission, and transfer funds in real time."}
                  </p>
                </div>

                <button
                  onClick={() => setShowGoogleAuthModal(true)}
                  className="px-5 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center space-x-2.5 cursor-pointer shrink-0"
                >
                  <Users className="w-4 h-4 text-white shrink-0" />
                  <span>{isFr ? "S'inscrire / Se connecter" : "Register / Sign-In"}</span>
                </button>
              </div>
            </div>
          )}

          {/* Currency Balances Bento Matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <div className="bg-[#F8FAFC] p-4 border border-[#2563EB]/40 shadow-xs">
              <div className="text-[10px] text-[#2563EB] uppercase font-black">{isFr ? "Points Natifs (CTR)" : "Native Points (CTR)"}</div>
              <div className="text-2xl font-display font-black text-[#2563EB] mt-1">
                {ctrBalance} <span className="text-xs text-[#2563EB]/70 font-normal">CTR</span>
              </div>
              <span className="text-[9px] text-[#2563EB] uppercase font-bold">1 CTR = 1 000 FCFA</span>
            </div>

            <div className="bg-[#F8FAFC] p-4 border border-[#2563EB]/30 bg-blue-50/20 shadow-xs">
              <div className="text-[10px] text-[#2563EB] uppercase font-black">Franc CFA (FCFA)</div>
              <div className="text-2xl font-display font-black text-[#0F172A] mt-1">
                {fcfaBalance} <span className="text-xs text-[#2563EB] font-normal">FCFA</span>
              </div>
              <span className="text-[9px] text-[#64748B] uppercase font-semibold">{isFr ? "Zone Franc CFA (0% frais)" : "CFA Franc Zone (0% fee)"}</span>
            </div>

            <div className="bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
              <div className="text-[10px] text-[#64748B] uppercase font-black">US Dollar (USD)</div>
              <div className="text-2xl font-display font-black text-[#0F172A] mt-1">
                ${usdBalance}
              </div>
              <span className="text-[9px] text-[#64748B] uppercase font-semibold">{isFr ? "Réserve Principale" : "Primary Vault"}</span>
            </div>

            <div className="bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
              <div className="text-[10px] text-[#64748B] uppercase font-black">Euro (EUR)</div>
              <div className="text-2xl font-display font-black text-[#0F172A] mt-1">
                €{eurBalance}
              </div>
              <span className="text-[9px] text-[#64748B] uppercase font-semibold">{isFr ? "SEPA Instantané" : "Instant SEPA"}</span>
            </div>

            <div className="bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
              <div className="text-[10px] text-[#64748B] uppercase font-black">British Pound (GBP)</div>
              <div className="text-2xl font-display font-black text-[#0F172A] mt-1">
                £{gbpBalance}
              </div>
              <span className="text-[9px] text-[#64748B] uppercase font-semibold">FPS Settlement</span>
            </div>
          </div>

          {/* Cashless Electronic Money Division Quick Banner */}
          <div className="mt-4 p-3.5 bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white border border-[#334155] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-[#2563EB]/25 border border-[#2563EB] flex items-center justify-center shrink-0">
                <Banknote className="w-4 h-4 text-[#38BDF8]" />
              </div>
              <div>
                <div className="flex items-center space-x-2 text-[10px] text-[#38BDF8] font-mono font-bold uppercase tracking-wider">
                  <OfficialCertificationBadge size="xs" />
                  <span>{isFr ? "INFRASTRUCTURE MONÉTIQUE SANS ESPÈCES" : "CASHLESS ELECTRONIC MONEY DIVISION"}</span>
                </div>
                <div className="text-xs font-bold text-slate-100">
                  {isFr
                    ? "Plateforme monétique officielle Certified : effectuez vos virements P2P, conversions instantanées et émissions de liens de paiement sans frais."
                    : "Official Certified electronic money platform: carry out fee-free P2P transfers, instant forex conversions, and payment links."}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certified-Pay Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#E2E8F0] pb-3">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'swap', label: isFr ? 'Conversion Instantanée' : 'Instant Conversion', icon: Zap },
              { id: 'payment_link', label: isFr ? 'Lien de Paiement' : 'Payment Link', icon: Link2 },
              { id: 'budget', label: isFr ? 'Budget projet' : 'Project Budget', icon: Banknote, isBudget: true },
              { id: 'network', label: isFr ? 'Réseau pro & Chat' : 'Pro Network & Chat', icon: Users, isNetwork: true },
              { id: 'referral', label: isFr ? 'Parrainage & Récompenses' : 'Referral & Rewards', icon: Gift, isReferral: true },
              { id: 'transfer', label: isFr ? 'Virement P2P' : 'P2P Transfer', icon: Send },
              { id: 'receive', label: isFr ? 'Recevoir & ID' : 'Receive & ID', icon: QrCode },
              { id: 'history', label: isFr ? 'Grand Livre & Reçus' : 'Ledger & Receipts', icon: History },
              { id: 'profile', label: isFr ? 'Coffre Multi-Devises' : 'Multi-Currency Vault', icon: User }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = payTab === tab.id;
              const isPaymentLink = tab.id === 'payment_link';
              const isReferral = (tab as any).isReferral;
              const isBudget = (tab as any).isBudget;
              const isNetwork = (tab as any).isNetwork;

              let tabClasses = 'bg-white text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] border border-[#E2E8F0]';
              let iconClasses = 'text-[#2563EB]';

              if (isActive) {
                tabClasses = 'bg-[#2563EB] text-white shadow-xs font-black';
                iconClasses = 'text-white';
              } else if (isBudget || isNetwork || isReferral || isPaymentLink) {
                tabClasses = 'bg-[#EFF6FF] text-[#2563EB] hover:bg-[#DBEAFE] border border-[#BFDBFE] font-black';
                iconClasses = 'text-[#2563EB]';
              }

              return (
                <button
                  key={tab.id}
                  id={`pay-tab-${tab.id}`}
                  onClick={() => setPayTab(tab.id as any)}
                  className={`flex items-center space-x-2 px-3 sm:px-4 py-2 sm:py-2.5 text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${tabClasses}`}
                >
                  <Icon className={`w-3.5 h-3.5 ${iconClasses}`} />
                  <span>{tab.label}</span>
                  {isReferral && (
                    <span
                      className={`text-[9px] px-1.5 py-0.2 font-mono font-black uppercase tracking-wider border ml-0.5 ${
                        isActive
                          ? 'bg-[#1D4ED8] text-white border-[#1E40AF]'
                          : 'bg-[#2563EB] text-white border-[#1D4ED8]'
                      }`}
                    >
                      {isFr ? '3 MISSIONS 24H' : '3 MISSIONS'}
                    </span>
                  )}
                  {isBudget && (
                    <span className="text-[9px] px-1.5 py-0.2 font-mono font-black uppercase tracking-wider border ml-0.5 bg-[#2563EB] text-white border-[#1D4ED8]">
                      {isFr ? 'PROJET' : 'PROJECT'}
                    </span>
                  )}
                  {isPaymentLink && (
                    <span
                      className={`text-[9px] px-1.5 py-0.2 font-mono font-black uppercase tracking-wider border ml-0.5 ${
                        isActive
                          ? 'bg-[#1D4ED8] text-white border-[#1E40AF]'
                          : 'bg-[#2563EB] text-white border-[#1D4ED8]'
                      }`}
                    >
                      {isFr ? 'LIEN RAPIDE' : 'QUICK LINK'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Views with Error Boundary */}
        <ErrorBoundary fallbackTitle={isFr ? "Erreur dans cette vue" : "Error in this view"}>
          {payTab === 'swap' && (
            <div className="py-2">
              <SwapCard />
            </div>
          )}

          {payTab === 'payment_link' && (
            <div className="py-2">
              <PaymentLinkCard />
            </div>
          )}

          {payTab === 'budget' && (
            <ExpensePaymentCard />
          )}

          {payTab === 'network' && (
            <ProfessionalNetwork />
          )}

          {payTab === 'referral' && (
            <div className="py-2">
              <ReferralRewardsHub />
            </div>
          )}

          {payTab === 'transfer' && (
            <div className="py-2">
              <TransferCard />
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
                        ? (isFr ? 'Tous les flux P2P' : 'All P2P Flows')
                        : f === 'TRANSFER_P2P'
                        ? (isFr ? 'Virements P2P' : 'P2P Transfers')
                        : (isFr ? 'Conversions Multi-Devises' : 'Currency Swaps')}
                    </button>
                  ))}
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
                    const isPositive = tx.recipient_id === currentUser?.id && tx.type !== 'SWAP';
                    const originalAmount = Number(tx.amount ?? tx.source_amount ?? tx.destination_amount ?? 0);
                    const originalCurrency = String(tx.currency_code ?? tx.source_currency ?? tx.destination_currency ?? 'USD').toUpperCase();
                    const convertedAmount = convertCurrency(originalAmount, originalCurrency, displayCurrency);
                    const displayAmount = formatCurrencyAmount(convertedAmount, displayCurrency);
                    return (
                      <div
                        key={tx.id || Math.random().toString()}
                        onClick={() => tx.receipt_id && handleOpenReceipt(tx.receipt_id)}
                        className="p-4 hover:bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-9 h-9 border flex items-center justify-center shrink-0 ${
                              tx.type === 'SWAP'
                                ? 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
                                : isPositive
                                ? 'bg-blue-50 text-blue-700 border-blue-300'
                                : 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
                            }`}
                          >
                            {tx.type === 'SWAP' ? (
                              <Zap className="w-4 h-4 text-[#2563EB]" />
                            ) : isPositive ? (
                              <ArrowDownLeft className="w-4 h-4 text-blue-600" />
                            ) : (
                              <ArrowUpRight className="w-4 h-4 text-[#2563EB]" />
                            )}
                          </div>

                          <div>
                            <div className="flex items-center space-x-2 flex-wrap">
                              <h4 className="text-sm font-display font-black text-[#0F172A] uppercase tracking-tight">
                                {tx.description || (tx.type === 'SWAP' ? 'Conversion de Devise' : 'Virement P2P')}
                              </h4>
                              <span className="text-[9px] uppercase bg-[#F1F5F9] text-[#2563EB] font-bold px-1.5 py-0.5 border border-[#E2E8F0]">
                                {tx.type === 'SWAP' ? 'CONVERSION' : 'P2P DIRECT'}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2 text-[11px] text-[#64748B] mt-0.5 flex-wrap">
                              <span>{tx.created_at ? new Date(tx.created_at).toLocaleString(isFr ? 'fr-FR' : 'en-US') : 'Recent'}</span>
                              {tx.receipt_number && (
                                <>
                                  <span>•</span>
                                  <span className="text-[#2563EB] font-bold">{isFr ? "REÇU #" : "RECEIPT #"} {tx.receipt_number}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="text-left sm:text-right">
                          <div className={`text-sm font-black ${isPositive ? 'text-blue-600' : 'text-[#0F172A]'}`}>
                            {isPositive ? '+' : ''}{displayAmount}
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
        </ErrorBoundary>
      </div>
    </ErrorBoundary>
  );
};

