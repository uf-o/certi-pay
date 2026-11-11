import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  CreditCard,
  Plus,
  ShieldCheck,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Copy,
  Check,
  Zap,
  Globe,
  RefreshCw,
  AlertCircle,
  Sparkles,
  ShoppingBag,
  CheckCircle2,
  Receipt as ReceiptIcon
} from 'lucide-react';

export interface NexusCard {
  id: string;
  brand: 'visa' | 'mastercard';
  cardType: string;
  cardholderName: string;
  panMasked: string;
  last4: string;
  expiryMonth: string;
  expiryYear: string;
  balanceFcfa: number;
  spendingLimitFcfa: number;
  currency: string;
  status: 'ACTIVE' | 'FROZEN' | 'TERMINATED';
  createdAt: string;
}

export const NexusVirtualCardsHub: React.FC = () => {
  const {
    currentUser,
    balances = [],
    setShowGoogleAuthModal,
    addToast,
    setSelectedReceipt,
    language
  } = useApp() as any;

  const isFr = language === 'fr';

  const [cards, setCards] = useState<NexusCard[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal: Create New Card
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [brand, setBrand] = useState<'visa' | 'mastercard'>('visa');
  const [cardholderName, setCardholderName] = useState(currentUser?.display_name || '');
  const [cardType, setCardType] = useState<'virtual_reloadable' | 'virtual_single_use'>('virtual_reloadable');
  const [spendingLimit, setSpendingLimit] = useState('500000');
  const [initialFunding, setInitialFunding] = useState('5000');
  const [isCreating, setIsCreating] = useState(false);

  // Modal: Secure Details (PCI-DSS Tokenized Reveal)
  const [secureCardDetails, setSecureCardDetails] = useState<{
    cardId: string;
    pan: string;
    cvv: string;
    expiry: string;
    cardholderName: string;
  } | null>(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Modal: Fund Card
  const [fundingCard, setFundingCard] = useState<NexusCard | null>(null);
  const [fundAmount, setFundAmount] = useState('10000');
  const [isFunding, setIsFunding] = useState(false);

  // Balances
  const fcfaBalance = (balances || []).find((b: any) => b.currency_code === 'FCFA' || b.currency_code === 'XAF');
  const availableFcfa = fcfaBalance ? (fcfaBalance.balance_minor / 100) : 0;

  // Fetch cards
  const fetchCards = async () => {
    if (!currentUser) {
      setLoading(false);
      return;
    }
    try {
      const res = await fetch(`/api/nexus/cards?user_id=${encodeURIComponent(currentUser.id)}`);
      const data = await res.json();
      if (res.ok && data.success && Array.isArray(data.cards)) {
        setCards(data.cards);
      }
    } catch (err) {
      console.error('Fetch cards error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCards();
  }, [currentUser]);

  // Create Card
  const handleCreateCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setShowGoogleAuthModal(true);
      return;
    }

    setIsCreating(true);
    try {
      const res = await fetch('/api/nexus/cards/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: currentUser.id,
          brand,
          cardholderName: cardholderName.trim() || currentUser.display_name,
          cardType,
          spendingLimitFcfa: Number(spendingLimit) || 500000,
          initialFundingFcfa: Number(initialFunding) || 0
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        addToast('success', isFr ? 'Carte Émise !' : 'Card Issued!', data.message);
        setShowCreateModal(false);
        fetchCards();
      } else {
        addToast('error', isFr ? 'Échec d\'Émission' : 'Issuance Failed', data.error || 'Erreur lors de la création.');
      }
    } catch (err: any) {
      addToast('error', isFr ? 'Erreur Réseau' : 'Network Error', err.message);
    } finally {
      setIsCreating(false);
    }
  };

  // Toggle Freeze Card
  const handleToggleFreeze = async (cardId: string, currentStatus: string) => {
    if (!currentUser) return;
    const shouldFreeze = currentStatus === 'ACTIVE';

    try {
      const res = await fetch(`/api/nexus/cards/${cardId}/freeze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: currentUser.id,
          freeze: shouldFreeze
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        addToast('info', shouldFreeze ? (isFr ? 'Carte Gelée' : 'Card Frozen') : (isFr ? 'Carte Réactivée' : 'Card Activated'), data.message);
        setCards(prev => prev.map(c => c.id === cardId ? { ...c, status: shouldFreeze ? 'FROZEN' : 'ACTIVE' } : c));
      }
    } catch (err: any) {
      addToast('error', isFr ? 'Erreur' : 'Error', err.message);
    }
  };

  // Reveal Secure Card Details
  const handleRevealDetails = async (cardId: string) => {
    if (!currentUser) return;
    setIsLoadingDetails(true);
    try {
      const res = await fetch(`/api/nexus/cards/${cardId}/details?user_id=${encodeURIComponent(currentUser.id)}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setSecureCardDetails(data);
      } else {
        addToast('error', isFr ? 'Accès Refusé' : 'Access Denied', data.error || 'Impossible de révéler les détails sécurisés.');
      }
    } catch (err: any) {
      addToast('error', isFr ? 'Erreur' : 'Error', err.message);
    } finally {
      setIsLoadingDetails(false);
    }
  };

  // Fund Card
  const handleFundCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !fundingCard) return;

    setIsFunding(true);
    try {
      const res = await fetch(`/api/nexus/cards/${fundingCard.id}/fund`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: currentUser.id,
          amountFcfa: Number(fundAmount)
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        addToast('success', isFr ? 'Carte Rechargée !' : 'Card Funded!', data.message);
        setFundingCard(null);
        fetchCards();
      } else {
        addToast('error', isFr ? 'Échec' : 'Failed', data.error);
      }
    } catch (err: any) {
      addToast('error', isFr ? 'Erreur' : 'Error', err.message);
    } finally {
      setIsFunding(false);
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
    addToast('success', isFr ? 'Copié' : 'Copied', text);
  };

  return (
    <div className="space-y-6 font-mono text-[#0F172A] animate-in fade-in duration-200">
      {/* HEADER BANNER */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white p-5 sm:p-7 rounded-xl border border-indigo-500/30 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-xs text-blue-300 font-bold uppercase tracking-widest mb-1.5">
              <OfficialCertificationBadge size="xs" />
              <span>{isFr ? "NEXUS BAAS • CARTES BANCAIRES VIRTUELLES VISA & MASTERCARD" : "NEXUS BAAS VIRTUAL CARDS GATEWAY"}</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-black text-white uppercase tracking-tight">
              {isFr ? "Cartes Virtuelles Internationales" : "International Virtual Cards"}
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
              {isFr
                ? "Émettez instantanément des cartes bancaires virtuelles Visa ou Mastercard rechargeables en FCFA. Payez vos abonnements en ligne (Netflix, Amazon, Facebook Ads, Google Play, Apple Store) avec protection 3D Secure et contrôle des plafonds."
                : "Instant international Visa/Mastercard virtual cards reloadable in FCFA. Pay online for Netflix, Amazon, Meta Ads, and SaaS with full 3D Secure protection."}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                if (!currentUser) setShowGoogleAuthModal(true);
                else setShowCreateModal(true);
              }}
              className="px-4 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-md transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isFr ? "Créer une Carte" : "Issue New Card"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* COMPATIBILITY LOGOS BANNER */}
      <div className="bg-white border border-[#E2E8F0] p-4 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center space-x-2">
          <Globe className="w-4 h-4 text-blue-600" />
          <span className="font-bold text-[#0F172A] uppercase">{isFr ? "Paiements Internationaux Acceptés :" : "Accepted Worldwide on:"}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-slate-700 font-bold text-[11px]">
          <span className="px-2 py-0.5 bg-slate-100 rounded">Netflix</span>
          <span className="px-2 py-0.5 bg-slate-100 rounded">Amazon</span>
          <span className="px-2 py-0.5 bg-slate-100 rounded">Facebook / Meta Ads</span>
          <span className="px-2 py-0.5 bg-slate-100 rounded">Google Workspace</span>
          <span className="px-2 py-0.5 bg-slate-100 rounded">Apple Store & iCloud</span>
          <span className="px-2 py-0.5 bg-slate-100 rounded">ChatGPT / OpenAI</span>
        </div>
      </div>

      {/* CARDS LISTING GRID */}
      {loading ? (
        <div className="py-12 text-center text-xs text-slate-400">
          <RefreshCw className="w-6 h-6 animate-spin mx-auto text-blue-600 mb-2" />
          <span>{isFr ? "Chargement de vos cartes bancaires..." : "Loading virtual cards..."}</span>
        </div>
      ) : cards.length === 0 ? (
        <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl p-10 text-center space-y-3">
          <CreditCard className="w-12 h-12 mx-auto text-slate-300" />
          <h4 className="font-bold text-base text-slate-700 uppercase">
            {isFr ? "Vous n'avez pas encore de carte virtuelle" : "No virtual cards yet"}
          </h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {isFr
              ? "Créez votre première carte virtuelle Visa ou Mastercard pour commencer vos achats en ligne internationaux en toute sécurité."
              : "Issue your first virtual Visa or Mastercard to start international online purchases securely."}
          </p>
          <button
            onClick={() => {
              if (!currentUser) setShowGoogleAuthModal(true);
              else setShowCreateModal(true);
            }}
            className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase rounded-lg cursor-pointer"
          >
            {isFr ? "Émettre ma première carte" : "Issue my first card"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map(card => {
            const isFrozen = card.status === 'FROZEN';
            const isVisa = card.brand === 'visa';

            return (
              <div
                key={card.id}
                className={`rounded-2xl p-6 shadow-xl border relative overflow-hidden transition-all flex flex-col justify-between min-h-[240px] ${
                  isFrozen
                    ? 'bg-slate-800 text-slate-300 border-slate-700 opacity-90'
                    : isVisa
                    ? 'bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-950 text-white border-blue-400/30'
                    : 'bg-gradient-to-br from-slate-900 via-orange-950 to-red-950 text-white border-orange-400/30'
                }`}
              >
                {/* Chip & Status */}
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center space-x-2">
                    {/* Golden EMV Chip representation */}
                    <div className="w-9 h-7 rounded bg-gradient-to-br from-amber-300 to-amber-500 border border-amber-600 shadow-inner flex items-center justify-center">
                      <div className="w-5 h-4 border border-amber-800/40 rounded-xs" />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-300">
                      VIRTUAL TIER-1
                    </span>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                    isFrozen ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  }`}>
                    {card.status}
                  </span>
                </div>

                {/* Card Number & Balance */}
                <div className="my-4 relative z-10 space-y-1">
                  <div className="text-lg sm:text-xl font-mono tracking-widest font-black">
                    {card.panMasked}
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>Exp: {card.expiryMonth}/{card.expiryYear}</span>
                    <span>Solde : <strong className="text-white">{card.balanceFcfa.toLocaleString('fr-FR')} FCFA</strong></span>
                  </div>
                </div>

                {/* Cardholder & Brand Logo */}
                <div className="flex items-end justify-between relative z-10 border-t border-white/10 pt-3">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-slate-400 block">CARDHOLDER</span>
                    <span className="text-xs font-bold uppercase tracking-wide truncate max-w-[160px] block">
                      {card.cardholderName}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-lg font-black tracking-tighter uppercase font-display">
                      {card.brand.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Card Management Action Buttons */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2 relative z-10 text-[11px]">
                  <button
                    onClick={() => handleRevealDetails(card.id)}
                    className="px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded font-bold uppercase flex items-center space-x-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{isFr ? "Détails PCI" : "Details"}</span>
                  </button>

                  <button
                    onClick={() => setFundingCard(card)}
                    className="px-2.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded font-bold uppercase flex items-center space-x-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isFr ? "Recharger" : "Fund"}</span>
                  </button>

                  <button
                    onClick={() => handleToggleFreeze(card.id, card.status)}
                    className={`p-1.5 rounded cursor-pointer ${
                      isFrozen ? 'bg-emerald-600 hover:bg-emerald-500 text-white' : 'bg-red-600/30 hover:bg-red-600 text-red-200 hover:text-white'
                    }`}
                    title={isFrozen ? (isFr ? 'Dégeler la carte' : 'Unfreeze') : (isFr ? 'Geler la carte' : 'Freeze')}
                  >
                    {isFrozen ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL: CREATE VIRTUAL CARD */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 font-mono animate-in fade-in duration-150">
          <div className="bg-white border-2 border-[#2563EB] shadow-2xl max-w-md w-full p-6 space-y-4 rounded-xl text-[#0F172A]">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#0F172A] uppercase font-display">
                    {isFr ? "Émettre une Carte Virtuelle" : "Issue Virtual Card"}
                  </h4>
                  <p className="text-[10px] text-[#2563EB] uppercase font-bold tracking-wider">
                    BaaS Gateway • 3D Secure
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateCard} className="space-y-3.5 text-xs">
              {/* Brand Selector */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                  {isFr ? "Réseau Bancaire" : "Card Brand"}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setBrand('visa')}
                    className={`p-2.5 rounded border font-bold uppercase text-xs cursor-pointer ${
                      brand === 'visa' ? 'bg-blue-50 border-[#2563EB] text-[#2563EB] ring-2 ring-[#2563EB]/20' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    VISA INTERNATIONALE
                  </button>
                  <button
                    type="button"
                    onClick={() => setBrand('mastercard')}
                    className={`p-2.5 rounded border font-bold uppercase text-xs cursor-pointer ${
                      brand === 'mastercard' ? 'bg-orange-50 border-orange-500 text-orange-600 ring-2 ring-orange-500/20' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    MASTERCARD
                  </button>
                </div>
              </div>

              {/* Cardholder Name */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                  {isFr ? "Nom du Porteur de Carte" : "Cardholder Name"} *
                </label>
                <input
                  type="text"
                  required
                  value={cardholderName}
                  onChange={e => setCardholderName(e.target.value)}
                  placeholder="Ex: JEAN DUPONT"
                  className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded text-[#0F172A] font-mono text-xs focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              {/* Initial Funding from Certi-Pay Balance */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-[10px] font-bold uppercase text-[#64748B]">
                    {isFr ? "Recharge Initiale (FCFA)" : "Initial Funding (FCFA)"}
                  </label>
                  <span className="text-[10px] text-slate-400">
                    Dispo: {availableFcfa.toLocaleString()} FCFA
                  </span>
                </div>
                <input
                  type="number"
                  min={0}
                  value={initialFunding}
                  onChange={e => setInitialFunding(e.target.value)}
                  placeholder="Ex: 10000"
                  className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded text-[#0F172A] font-mono text-sm font-bold focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              {/* Spending Limit */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                  {isFr ? "Plafond Mensuel de Dépenses (FCFA)" : "Monthly Spending Limit"}
                </label>
                <input
                  type="number"
                  min={10000}
                  value={spendingLimit}
                  onChange={e => setSpendingLimit(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded text-[#0F172A] font-mono text-xs focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-2.5 border border-slate-300 text-slate-700 rounded text-xs font-bold uppercase cursor-pointer hover:bg-slate-50"
                >
                  {isFr ? "Annuler" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="flex-1 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded text-xs font-bold uppercase cursor-pointer transition-all shadow-md disabled:opacity-50"
                >
                  {isCreating ? (isFr ? "Émission en cours..." : "Issuing...") : (isFr ? "Émettre la Carte" : "Issue Card")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: SECURE PCI-DSS TOKENIZED REVEAL */}
      {secureCardDetails && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 font-mono animate-in fade-in duration-150">
          <div className="bg-slate-900 border-2 border-emerald-500 shadow-2xl max-w-md w-full p-6 space-y-4 rounded-xl text-white">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>{isFr ? "Détails Sécurisés PCI-DSS (Éphémère)" : "Secure PCI-DSS Details"}</span>
              </div>
              <button
                type="button"
                onClick={() => setSecureCardDetails(null)}
                className="text-slate-400 hover:text-white cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              {isFr
                ? "Ces coordonnées bancaires sécurisées permettent d'effectuer vos achats en ligne. Ne partagez jamais votre code CVV."
                : "Copy your card PAN and CVV to enter them on merchant websites."}
            </p>

            <div className="space-y-3 bg-slate-950 p-4 rounded-lg border border-slate-800 text-xs">
              {/* PAN Full */}
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                  Numéro de Carte (PAN 16 Chiffres)
                </span>
                <div className="flex items-center justify-between bg-slate-900 px-3 py-2 rounded border border-slate-700">
                  <span className="font-mono text-base font-black tracking-widest text-emerald-400">
                    {secureCardDetails.pan}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(secureCardDetails.pan, 'pan')}
                    className="p-1 text-slate-400 hover:text-white cursor-pointer"
                  >
                    {copiedField === 'pan' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Expiry & CVV */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Date d'Expiration</span>
                  <div className="bg-slate-900 px-3 py-2 rounded border border-slate-700 font-mono text-sm font-bold text-white">
                    {secureCardDetails.expiry}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Code CVV / CVC</span>
                  <div className="flex items-center justify-between bg-slate-900 px-3 py-2 rounded border border-slate-700">
                    <span className="font-mono text-sm font-black text-amber-400">
                      {secureCardDetails.cvv}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(secureCardDetails.cvv, 'cvv')}
                      className="p-1 text-slate-400 hover:text-white cursor-pointer"
                    >
                      {copiedField === 'cvv' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Nom du Titulaire</span>
                <div className="bg-slate-900 px-3 py-2 rounded border border-slate-700 font-bold uppercase text-slate-200">
                  {secureCardDetails.cardholderName}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSecureCardDetails(null)}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-bold uppercase cursor-pointer"
            >
              {isFr ? "Fermer la vue sécurisée" : "Close secure view"}
            </button>
          </div>
        </div>
      )}

      {/* MODAL: FUND CARD */}
      {fundingCard && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 font-mono animate-in fade-in duration-150">
          <div className="bg-white border-2 border-blue-600 shadow-2xl max-w-sm w-full p-6 space-y-4 rounded-xl text-[#0F172A]">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
              <h4 className="font-bold text-sm uppercase font-display">
                {isFr ? "Recharger la Carte" : "Fund Card"}
              </h4>
              <button
                type="button"
                onClick={() => setFundingCard(null)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-500">
              {isFr
                ? `Alimenter votre carte ${fundingCard.brand.toUpperCase()} (${fundingCard.panMasked}) depuis votre solde Certi-Pay :`
                : `Transfer funds from your Certi-Pay balance into this card:`}
            </p>

            <form onSubmit={handleFundCard} className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">
                  Montant à Recharger (FCFA)
                </label>
                <input
                  type="number"
                  min={100}
                  required
                  value={fundAmount}
                  onChange={e => setFundAmount(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded font-bold font-mono text-sm focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setFundingCard(null)}
                  className="flex-1 py-2 border border-slate-300 rounded text-xs font-bold uppercase cursor-pointer hover:bg-slate-50"
                >
                  {isFr ? "Annuler" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={isFunding}
                  className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold uppercase cursor-pointer disabled:opacity-50"
                >
                  {isFunding ? (isFr ? "Recharge..." : "Funding...") : (isFr ? "Confirmer" : "Confirm")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
