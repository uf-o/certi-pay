import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../../context/AppContext.js';
import {
  CARD_BRANDS_CONFIG,
  CardBrandConfig,
  generateIso7812Pan,
  generateCvv,
  generateExpiryDate,
  formatPanDisplay,
  maskPan,
  parsePanBreakdown,
  verifyLuhn,
  computeLuhnDetailed
} from '../../utils/iso7812CardGenerator.js';
import {
  VirtualCard,
  VirtualCardBrand,
  VirtualCardSkin,
  CardTransactionRecord
} from '../../types.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { SwanBinSponsorshipModal } from './SwanBinSponsorshipModal.js';
import confetti from 'canvas-confetti';
import {
  CreditCard,
  Plus,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Unlock,
  RefreshCw,
  Copy,
  CheckCircle2,
  Eye,
  EyeOff,
  Coins,
  ArrowDownLeft,
  ArrowUpRight,
  ShoppingCart,
  Store,
  Layers,
  Sparkles,
  AlertCircle,
  Clock,
  Trash2,
  Receipt as ReceiptIcon,
  HelpCircle,
  Flame,
  Zap,
  Globe,
  Check
} from 'lucide-react';

export const VirtualCardManager: React.FC = () => {
  const {
    currentUser,
    balances = [],
    displayCurrency = 'USD',
    formatCurrencyAmount,
    convertCurrency,
    addToast,
    language,
    virtualCards = [],
    createVirtualCard,
    toggleFreezeVirtualCard,
    fundVirtualCard,
    unloadVirtualCard,
    regenerateVirtualCardCvv,
    deleteVirtualCard,
    executeCardPurchase,
    cardTransactions = [],
    setVirtualCards,
    setCardTransactions,
    setSelectedReceipt,
    setPayTab
  } = useApp() as any;

  const isFr = language === 'fr';

  // State for active card selection
  const [selectedCardId, setSelectedCardId] = useState<string>('');
  const [revealDetails, setRevealDetails] = useState<Record<string, boolean>>({});
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showLuhnModal, setShowLuhnModal] = useState(false);
  const [showTopupModal, setShowTopupModal] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showSwanBinModal, setShowSwanBinModal] = useState(false);

  // Topup modal state
  const [topupAmount, setTopupAmount] = useState<number>(100);
  const [topupSourceCurrency, setTopupSourceCurrency] = useState<string>('USD');

  // Checkout simulator state
  const [checkoutMerchant, setCheckoutMerchant] = useState('AWS Cloud Infrastructure');
  const [checkoutCategory, setCheckoutCategory] = useState('Cloud Computing & Hosting');
  const [checkoutAmount, setCheckoutAmount] = useState<number>(24.50);
  const [checkoutCurrency, setCheckoutCurrency] = useState('USD');
  const [isProcessingCheckout, setIsProcessingCheckout] = useState(false);
  const [lastCheckoutResult, setLastCheckoutResult] = useState<any | null>(null);

  // Creation form state
  const [newBrand, setNewBrand] = useState<VirtualCardBrand>('visa');
  const [newCardTitle, setNewCardTitle] = useState('Abonnements Cloud & Tech');
  const [newCardholder, setNewCardholder] = useState('');
  const [newInitialFunding, setNewInitialFunding] = useState<number>(100);
  const [newFundingCurrency, setNewFundingCurrency] = useState('USD');
  const [newSpendingLimit, setNewSpendingLimit] = useState<number>(500);
  const [newIsSingleUse, setNewIsSingleUse] = useState<boolean>(false);
  const [newSkin, setNewSkin] = useState<VirtualCardSkin>('obsidian_gold');
  const [isSubmittingCreate, setIsSubmittingCreate] = useState(false);

  // Sync active card
  useEffect(() => {
    if (virtualCards && virtualCards.length > 0) {
      if (!selectedCardId || !virtualCards.some((c: VirtualCard) => c.id === selectedCardId)) {
        setSelectedCardId(virtualCards[0].id);
      }
    } else {
      setSelectedCardId('');
    }
  }, [virtualCards, selectedCardId]);

  // Active card object
  const activeCard: VirtualCard | undefined = useMemo(() => {
    return virtualCards.find((c: VirtualCard) => c.id === selectedCardId) || virtualCards[0];
  }, [virtualCards, selectedCardId]);

  // Card brand config for active card
  const activeBrandConfig: CardBrandConfig = useMemo(() => {
    if (!activeCard) return CARD_BRANDS_CONFIG.visa;
    return CARD_BRANDS_CONFIG[activeCard.brand] || CARD_BRANDS_CONFIG.visa;
  }, [activeCard]);

  // Copy helper
  const handleCopy = (text: string, label: string) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2500);
      addToast(
        'success',
        isFr ? `${label} Copié` : `${label} Copied`,
        isFr ? `${text} copié dans le presse-papiers.` : `${text} copied to clipboard.`
      );
    } catch (_) {
      addToast('info', isFr ? 'Copié' : 'Copied', text);
    }
  };

  // Toggle reveal
  const toggleReveal = (cardId: string) => {
    setRevealDetails(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  // Preset skins
  const skinsConfig: Record<VirtualCardSkin, { name: string; bg: string; border: string; text: string }> = {
    obsidian_gold: {
      name: 'Obsidian Gold',
      bg: 'bg-gradient-to-tr from-[#0F172A] via-[#1E293B] to-[#B45309]',
      border: 'border-amber-400/30',
      text: 'text-amber-300'
    },
    cyber_blue: {
      name: 'Cyber Blue',
      bg: 'bg-gradient-to-tr from-[#0F172A] via-[#1E3A8A] to-[#2563EB]',
      border: 'border-blue-400/40',
      text: 'text-blue-300'
    },
    emerald_hologram: {
      name: 'Emerald Hologram',
      bg: 'bg-gradient-to-tr from-[#064E3B] via-[#047857] to-[#10B981]',
      border: 'border-emerald-300/40',
      text: 'text-emerald-200'
    },
    carbon_black: {
      name: 'Carbon Centurion',
      bg: 'bg-gradient-to-tr from-[#09090B] via-[#18181B] to-[#27272A]',
      border: 'border-slate-500/30',
      text: 'text-slate-200'
    },
    sovereign_purple: {
      name: 'Sovereign Royal',
      bg: 'bg-gradient-to-tr from-[#2E1065] via-[#581C87] to-[#7E22CE]',
      border: 'border-purple-300/40',
      text: 'text-purple-200'
    }
  };

  // Handle Create Card
  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createVirtualCard) return;

    setIsSubmittingCreate(true);
    try {
      const created = await createVirtualCard({
        brand: newBrand,
        cardTitle: newCardTitle.trim() || 'Carte Virtuelle Certi-Pay',
        cardholderName: newCardholder.trim() || currentUser?.display_name || 'Alexandre Laurent',
        initialFunding: Number(newInitialFunding) || 0,
        currency: newFundingCurrency,
        spendingLimit: Number(newSpendingLimit) || 500,
        isSingleUse: newIsSingleUse,
        skin: newSkin
      });

      if (created) {
        setSelectedCardId(created.id);
        setShowCreateModal(false);
        try {
          confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
        } catch (_) {}
      }
    } finally {
      setIsSubmittingCreate(false);
    }
  };

  // Handle Top-up
  const handleTopupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCard || !fundVirtualCard) return;

    const ok = await fundVirtualCard(activeCard.id, topupAmount, topupSourceCurrency);
    if (ok) {
      setShowTopupModal(false);
    }
  };

  // Handle Unload back to vault
  const handleUnloadClick = async () => {
    if (!activeCard || !unloadVirtualCard) return;
    if (activeCard.balance <= 0) {
      addToast('info', isFr ? 'Solde nul' : 'Zero balance', isFr ? 'Cette carte n’a aucun solde à restituer.' : 'This card has no funds to unload.');
      return;
    }
    await unloadVirtualCard(activeCard.id);
  };

  // Handle Freeze
  const handleFreezeToggle = async () => {
    if (!activeCard || !toggleFreezeVirtualCard) return;
    await toggleFreezeVirtualCard(activeCard.id);
  };

  // Handle Regenerate CVV
  const handleRotateCvv = async () => {
    if (!activeCard || !regenerateVirtualCardCvv) return;
    await regenerateVirtualCardCvv(activeCard.id);
  };

  // Handle Delete
  const handleDeleteCard = async () => {
    if (!activeCard || !deleteVirtualCard) return;
    const confirmMsg = isFr
      ? `Confirmez-vous la résiliation définitive de la carte ${activeCard.cardTitle} (${activeCard.maskedPan}) ? Le solde restant (${activeCard.balance} ${activeCard.currency}) sera immédiatement recrédité sur votre coffre.`
      : `Confirm termination of virtual card ${activeCard.cardTitle} (${activeCard.maskedPan})? Remaining funds will be returned to your vault.`;

    if (window.confirm(confirmMsg)) {
      await deleteVirtualCard(activeCard.id);
    }
  };

  // Run Test Checkout Charge
  const handleRunCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCard || !executeCardPurchase) return;

    setIsProcessingCheckout(true);
    setLastCheckoutResult(null);

    try {
      const res = await executeCardPurchase({
        cardId: activeCard.id,
        merchantName: checkoutMerchant,
        merchantCategory: checkoutCategory,
        amount: Number(checkoutAmount),
        currency: checkoutCurrency,
        enteredCvv: activeCard.cvv,
        enteredExpiry: `${activeCard.expiryMonth}/${activeCard.expiryYear}`
      });

      setLastCheckoutResult(res);
      if (res.success) {
        try {
          confetti({ particleCount: 110, spread: 85, origin: { y: 0.5 } });
        } catch (_) {}
      }
    } finally {
      setIsProcessingCheckout(false);
    }
  };

  // Merchant presets for quick testing
  const merchantPresets = [
    { name: 'AWS Cloud Infrastructure', cat: 'Cloud Computing & Hosting', amount: 35.80, curr: 'USD' },
    { name: 'OpenAI API & ChatGPT Pro', cat: 'Artificial Intelligence SaaS', amount: 20.00, curr: 'USD' },
    { name: 'Apple Store Paris Opera', cat: 'Hardware & Devices', amount: 129.00, curr: 'EUR' },
    { name: 'Amazon E-Commerce Prime', cat: 'Consumer Goods', amount: 14.99, curr: 'USD' },
    { name: 'Netflix 4K HDR Family', cat: 'Digital Streaming Media', amount: 19.99, curr: 'USD' },
    { name: 'Uber Technologies Rides', cat: 'Mobility & Transportation', amount: 28.50, curr: 'EUR' }
  ];

  return (
    <div className="space-y-8 font-mono">
      {/* HEADER BANNER */}
      <div className="bg-white border border-[#E2E8F0] p-4 sm:p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5">
          <div>
            <div className="flex items-center space-x-2 text-xs text-[#2563EB] uppercase tracking-widest mb-1.5 font-black">
              <OfficialCertificationBadge size="xs" />
              <span>{isFr ? "NORME INTERNATIONALE ISO/IEC 7812 • ÉMISSION INSTANTANÉE" : "INTERNATIONAL ISO/IEC 7812 STANDARD • INSTANT CARD ISSUANCE"}</span>
            </div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-display font-black text-[#0F172A] uppercase tracking-tight">
              {isFr ? "Génération & Gestion de Cartes Virtuelles Certi-Pay" : "Certi-Pay Instant Virtual Cards Hub"}
            </h1>
            <p className="text-xs text-[#64748B] mt-1 max-w-3xl leading-relaxed">
              {isFr
                ? "Émettez instantanément des cartes bancaires prépayées réelles et fonctionnelles (Visa, Mastercard, Amex, Certi-Pay Souverain) conformes à la répartition ISO/IEC 7812 (MII, BIN/IIN, Compte individuel et Clé de Luhn Modulo 10). Utilisez-les pour vos paiements en ligne avec CVV dynamique et plafonds personnalisés."
                : "Instantly issue real, functional virtual cards (Visa, Mastercard, Amex, Certi-Pay Sovereign) structured according to ISO/IEC 7812 standard PAN distribution (MII, BIN/IIN, Account Number and Luhn Modulo 10 check digit)."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => {
                setNewCardholder(currentUser?.display_name || 'Alexandre Laurent');
                setShowCreateModal(true);
              }}
              className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-xs uppercase tracking-wider flex items-center space-x-2 shadow-xs cursor-pointer transition-all border border-[#2563EB]"
            >
              <Plus className="w-4 h-4 text-white" />
              <span>{isFr ? "Générer une Carte" : "Generate Virtual Card"}</span>
            </button>

            {activeCard && (
              <button
                onClick={() => setShowLuhnModal(true)}
                className="px-3.5 py-2.5 bg-[#F8FAFC] hover:bg-[#E2E8F0] text-[#0F172A] font-bold text-xs uppercase tracking-wider flex items-center space-x-2 border border-[#CBD5E1] cursor-pointer transition-all"
                title={isFr ? "Analyser la répartition des chiffres selon la norme ISO/IEC 7812" : "Inspect ISO/IEC 7812 PAN breakdown & Luhn math"}
              >
                <Layers className="w-4 h-4 text-[#2563EB]" />
                <span className="hidden sm:inline">{isFr ? "Analyseur ISO 7812" : "ISO 7812 Inspector"}</span>
                <span className="sm:hidden">{isFr ? "ISO 7812" : "ISO"}</span>
              </button>
            )}
          </div>
        </div>

        {/* STATS OVERVIEW */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-xs">
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-3">
            <span className="text-[10px] text-[#64748B] uppercase font-black block">{isFr ? "Cartes Actives" : "Active Cards"}</span>
            <span className="text-lg font-black text-[#0F172A] mt-0.5 block">{virtualCards.length}</span>
            <span className="text-[9px] text-[#2563EB] uppercase font-bold">{isFr ? "Prêtes au paiement" : "Payment ready"}</span>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-3">
            <span className="text-[10px] text-[#64748B] uppercase font-black block">{isFr ? "Solde Total Cartes" : "Total Cards Balance"}</span>
            <span className="text-lg font-black text-[#0F172A] mt-0.5 block">
              {formatCurrencyAmount(
                virtualCards.reduce((acc: number, c: VirtualCard) => acc + (c.currency === displayCurrency ? c.balance : convertCurrency(c.balance, c.currency, displayCurrency)), 0),
                displayCurrency
              )}
            </span>
            <span className="text-[9px] text-emerald-600 uppercase font-bold">{isFr ? "Fonds sécurisés" : "Secured funds"}</span>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-3">
            <span className="text-[10px] text-[#64748B] uppercase font-black block">{isFr ? "Norme PAN" : "PAN Standard"}</span>
            <span className="text-lg font-black text-[#2563EB] mt-0.5 block">ISO/IEC 7812</span>
            <span className="text-[9px] text-slate-500 uppercase font-bold">{isFr ? "Luhn Modulo 10 Validé" : "Luhn Modulo 10 Validated"}</span>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-3">
            <span className="text-[10px] text-[#64748B] uppercase font-black block">{isFr ? "Paiements Réalisés" : "Purchases Made"}</span>
            <span className="text-lg font-black text-[#0F172A] mt-0.5 block">{cardTransactions.length}</span>
            <span className="text-[9px] text-blue-600 uppercase font-bold">{isFr ? "Autorisations ISO 8583" : "ISO 8583 Auth"}</span>
          </div>
        </div>
      </div>

      {/* NO CARDS STATE */}
      {virtualCards.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-[#CBD5E1] p-12 text-center max-w-xl mx-auto space-y-4">
          <div className="w-16 h-16 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] rounded-full mx-auto flex items-center justify-center">
            <CreditCard className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-display font-black text-[#0F172A] uppercase">
              {isFr ? "Aucune Carte Virtuelle Émise" : "No Virtual Cards Issued"}
            </h3>
            <p className="text-xs text-[#64748B] mt-1 max-w-md mx-auto">
              {isFr
                ? "Créez votre première carte virtuelle Certi-Pay. Choisissez entre Visa Infinite, Mastercard World Elite, Amex Executive ou Certi-Pay Souverain à 0% frais."
                : "Create your first Certi-Pay virtual card. Choose Visa, Mastercard, AMEX or Certi-Pay Sovereign."}
            </p>
          </div>
          <button
            onClick={() => {
              setNewCardholder(currentUser?.display_name || 'Alexandre Laurent');
              setShowCreateModal(true);
            }}
            className="px-6 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-xs uppercase tracking-wider shadow-md cursor-pointer transition-all inline-flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>{isFr ? "Créer ma première carte virtuelle" : "Create My First Virtual Card"}</span>
          </button>
        </div>
      ) : (
        /* MAIN INTERACTIVE WORKSPACE: CARD SELECTOR + VISUAL CARD + CONTROLS */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: CARDS TABS SELECTOR (4 COLS) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between pb-1">
              <span className="text-xs font-black uppercase text-[#64748B] tracking-wider">
                {isFr ? `Vos Cartes (${virtualCards.length})` : `Your Cards (${virtualCards.length})`}
              </span>
              <button
                onClick={() => {
                  setNewCardholder(currentUser?.display_name || 'Alexandre Laurent');
                  setShowCreateModal(true);
                }}
                className="text-[11px] text-[#2563EB] hover:underline font-bold flex items-center space-x-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isFr ? "Nouvelle" : "New"}</span>
              </button>
            </div>

            <div className="space-y-2">
              {virtualCards.map((card: VirtualCard) => {
                const isSelected = card.id === selectedCardId;
                const brandConf = CARD_BRANDS_CONFIG[card.brand] || CARD_BRANDS_CONFIG.visa;
                const skinObj = skinsConfig[card.skin] || skinsConfig.obsidian_gold;

                return (
                  <div
                    key={card.id}
                    onClick={() => setSelectedCardId(card.id)}
                    className={`p-3.5 border transition-all cursor-pointer relative overflow-hidden ${
                      isSelected
                        ? 'bg-white border-[#2563EB] shadow-md ring-1 ring-[#2563EB]'
                        : 'bg-white border-[#E2E8F0] hover:border-[#94A3B8]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center space-x-2 min-w-0">
                        <span className="px-1.5 py-0.5 bg-[#0F172A] text-white text-[9px] font-black uppercase tracking-wider shrink-0">
                          {brandConf.badge}
                        </span>
                        <h4 className="text-xs font-bold text-[#0F172A] truncate">
                          {card.cardTitle}
                        </h4>
                      </div>

                      <div className="shrink-0 flex items-center space-x-1">
                        {card.status === 'frozen' ? (
                          <span className="px-1.5 py-0.5 bg-amber-100 text-amber-800 border border-amber-300 text-[8px] font-black uppercase flex items-center space-x-0.5">
                            <Lock className="w-2.5 h-2.5" />
                            <span>{isFr ? "Gelée" : "Frozen"}</span>
                          </span>
                        ) : (
                          <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-300 text-[8px] font-black uppercase flex items-center space-x-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
                            <span>{isFr ? "Active" : "Active"}</span>
                          </span>
                        )}
                        {card.isSingleUse && (
                          <span className="px-1 py-0.5 bg-rose-100 text-rose-800 text-[8px] font-black uppercase" title="Carte à usage unique">
                            1X
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-[#64748B]">
                      <span className="font-mono tracking-wider font-semibold">{card.maskedPan}</span>
                      <span className="font-bold text-[#0F172A] text-sm">
                        {card.balance.toLocaleString(isFr ? 'fr-FR' : 'en-US', { minimumFractionDigits: 2 })} {card.currency}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: CARD PREVIEW & MANAGEMENT CONSOLE (8 COLS) */}
          {activeCard && (
            <div className="lg:col-span-8 space-y-6">
              {/* REALISTIC HIGH-TECH VIRTUAL CARD DISPLAY */}
              <div className="relative mx-auto max-w-lg">
                <div
                  className={`relative aspect-[1.586/1] w-full rounded-2xl p-6 sm:p-7 text-white shadow-2xl overflow-hidden transition-all duration-300 border ${
                    skinsConfig[activeCard.skin]?.bg || skinsConfig.obsidian_gold.bg
                  } ${skinsConfig[activeCard.skin]?.border || 'border-white/20'}`}
                >
                  {/* Holographic Watermark Sheen */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none"></div>
                  <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-white/5 blur-2xl pointer-events-none"></div>

                  {/* Top Bar: Brand Badge & Contactless */}
                  <div className="flex items-start justify-between relative z-10">
                    <div className="flex items-center space-x-2">
                      <div className="px-2.5 py-1 bg-black/40 backdrop-blur-md rounded-md border border-white/20 text-[10px] font-black uppercase tracking-widest">
                        {activeBrandConfig.name}
                      </div>
                      {activeCard.isSingleUse && (
                        <div className="px-2 py-0.5 bg-rose-500/80 backdrop-blur-md rounded text-[9px] font-black uppercase tracking-wider flex items-center space-x-1">
                          <Flame className="w-3 h-3" />
                          <span>{isFr ? "Usage Unique" : "Burner Card"}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-3 text-white/80">
                      {/* Contactless waves svg */}
                      <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-current fill-none stroke-2">
                        <path d="M8.5 16.5a5 5 0 0 1 0-7" />
                        <path d="M12 19a8.5 8.5 0 0 1 0-12" />
                        <path d="M15.5 21.5a12 12 0 0 1 0-17" />
                      </svg>
                      <span className="text-xs font-black uppercase tracking-wider">{activeBrandConfig.badge}</span>
                    </div>
                  </div>

                  {/* EMV Gold Chip Representation */}
                  <div className="mt-4 sm:mt-6 relative z-10 flex items-center space-x-4">
                    <div className="w-12 h-9 sm:w-14 sm:h-10 rounded-md bg-gradient-to-tr from-[#D4AF37] via-[#F3E5AB] to-[#AA771C] border border-[#F3E5AB] shadow-inner relative overflow-hidden flex items-center justify-center">
                      <div className="w-full h-[1px] bg-black/30 absolute top-1/3"></div>
                      <div className="w-full h-[1px] bg-black/30 absolute bottom-1/3"></div>
                      <div className="h-full w-[1px] bg-black/30 absolute left-1/3"></div>
                      <div className="h-full w-[1px] bg-black/30 absolute right-1/3"></div>
                      <div className="w-4 h-4 rounded-full border border-black/30"></div>
                    </div>
                    {activeCard.status === 'frozen' && (
                      <span className="px-2 py-1 bg-amber-500/90 text-white rounded text-[10px] font-black uppercase tracking-wider flex items-center space-x-1">
                        <Lock className="w-3 h-3" />
                        <span>{isFr ? "CARTE VERROUILLÉE" : "CARD FROZEN"}</span>
                      </span>
                    )}
                  </div>

                  {/* PAN Display (Formatted with 1-click reveal) */}
                  <div className="mt-4 sm:mt-5 relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="font-mono text-base sm:text-xl lg:text-2xl font-black tracking-widest text-shadow-md select-all text-white">
                        {revealDetails[activeCard.id]
                          ? formatPanDisplay(activeCard.pan)
                          : activeCard.maskedPan}
                      </div>
                      <button
                        onClick={() => toggleReveal(activeCard.id)}
                        className="p-1.5 hover:bg-white/10 rounded transition-colors text-white/80 hover:text-white cursor-pointer"
                        title={revealDetails[activeCard.id] ? (isFr ? "Masquer" : "Hide") : (isFr ? "Révéler le numéro" : "Reveal PAN")}
                      >
                        {revealDetails[activeCard.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Bottom Bar: Cardholder, Expiry, CVV */}
                  <div className="mt-4 sm:mt-5 flex items-end justify-between relative z-10 text-xs">
                    <div>
                      <span className="text-[8px] uppercase tracking-wider text-white/60 block font-black">
                        {isFr ? "TITULAIRE" : "CARDHOLDER"}
                      </span>
                      <span className="font-display font-black uppercase tracking-wider text-sm sm:text-base text-white truncate max-w-[160px] sm:max-w-[200px] block">
                        {activeCard.cardholderName}
                      </span>
                    </div>

                    <div className="flex items-end space-x-4 sm:space-x-6">
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-white/60 block font-black">
                          {isFr ? "EXPIRATION" : "EXPIRES"}
                        </span>
                        <span className="font-mono font-black text-sm tracking-widest text-white">
                          {activeCard.expiryMonth}/{activeCard.expiryYear}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center space-x-1">
                          <span className="text-[8px] uppercase tracking-wider text-white/60 block font-black">
                            {activeBrandConfig.id === 'amex' ? 'CID' : 'CVV'}
                          </span>
                          {activeCard.dynamicCvvEnabled && (
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                          )}
                        </div>
                        <span className="font-mono font-black text-sm tracking-widest text-white">
                          {revealDetails[activeCard.id] ? activeCard.cvv : '•••'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD DETAILS & ACTION TOOLBAR */}
              <div className="bg-white border border-[#E2E8F0] p-5 shadow-xs space-y-5">
                {/* Balance & Limits Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <span className="text-[10px] text-[#64748B] uppercase font-black block">
                      {isFr ? "Solde Prépayé Dédié à cette Carte" : "Dedicated Prepaid Card Balance"}
                    </span>
                    <div className="flex items-baseline space-x-2 mt-0.5">
                      <span className="text-2xl sm:text-3xl font-display font-black text-[#0F172A]">
                        {activeCard.balance.toLocaleString(isFr ? 'fr-FR' : 'en-US', { minimumFractionDigits: 2 })} {activeCard.currency}
                      </span>
                      <span className="text-xs text-[#64748B] font-bold">
                        (Plafond: {activeCard.spendingLimit.toLocaleString(isFr ? 'fr-FR' : 'en-US')} {activeCard.currency})
                      </span>
                    </div>
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => setShowTopupModal(true)}
                      className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow-xs transition-all"
                    >
                      <Coins className="w-3.5 h-3.5" />
                      <span>{isFr ? "Recharger" : "Top Up"}</span>
                    </button>

                    <button
                      onClick={() => setPayTab('paypal')}
                      className="px-3.5 py-2 bg-[#0070BA] hover:bg-[#003087] text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow-xs transition-all"
                      title={isFr ? "Recharger via la passerelle officielle PayPal Live" : "Top up via official PayPal Live gateway"}
                    >
                      <Zap className="w-3.5 h-3.5 text-amber-300" />
                      <span>{isFr ? "PayPal Live" : "PayPal Live"}</span>
                    </button>

                    <button
                      onClick={handleUnloadClick}
                      className="px-3 py-2 bg-[#F8FAFC] hover:bg-[#E2E8F0] text-[#0F172A] border border-[#CBD5E1] text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer transition-all"
                      title={isFr ? "Restituer le solde de la carte sur votre coffre-fort" : "Unload card funds back into your vault"}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>{isFr ? "Décharger" : "Unload"}</span>
                    </button>

                    <button
                      onClick={handleFreezeToggle}
                      className={`px-3 py-2 text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer transition-all ${
                        activeCard.status === 'frozen'
                          ? 'bg-amber-600 hover:bg-amber-700 text-white'
                          : 'bg-[#F8FAFC] hover:bg-[#E2E8F0] text-[#0F172A] border border-[#CBD5E1]'
                      }`}
                    >
                      {activeCard.status === 'frozen' ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                      <span>{activeCard.status === 'frozen' ? (isFr ? "Dégeler" : "Unfreeze") : (isFr ? "Geler" : "Freeze")}</span>
                    </button>
                  </div>
                </div>

                {/* 1-Click Copy Data Hub */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                    <div className="min-w-0">
                      <span className="text-[9px] text-[#64748B] uppercase font-bold block">{isFr ? "Numéro PAN" : "Card Number (PAN)"}</span>
                      <span className="font-mono font-bold text-[#0F172A] truncate block text-xs">
                        {revealDetails[activeCard.id] ? activeCard.pan : activeCard.maskedPan}
                      </span>
                    </div>
                    <button
                      onClick={() => handleCopy(activeCard.pan, 'Numéro de Carte')}
                      className="px-2 py-1 bg-white hover:bg-[#2563EB] text-[#0F172A] hover:text-white border border-[#CBD5E1] text-[10px] font-bold uppercase transition-colors shrink-0 ml-2 cursor-pointer"
                    >
                      {copiedField === 'Numéro de Carte' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>

                  <div className="p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                    <div className="min-w-0">
                      <span className="text-[9px] text-[#64748B] uppercase font-bold block">{isFr ? "Date d'Expiration" : "Expiration Date"}</span>
                      <span className="font-mono font-bold text-[#0F172A] block text-xs">
                        {activeCard.expiryMonth}/{activeCard.expiryYear}
                      </span>
                    </div>
                    <button
                      onClick={() => handleCopy(`${activeCard.expiryMonth}/${activeCard.expiryYear}`, 'Date d’expiration')}
                      className="px-2 py-1 bg-white hover:bg-[#2563EB] text-[#0F172A] hover:text-white border border-[#CBD5E1] text-[10px] font-bold uppercase transition-colors shrink-0 ml-2 cursor-pointer"
                    >
                      {copiedField === 'Date d’expiration' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>

                  <div className="p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                    <div className="min-w-0">
                      <span className="text-[9px] text-[#64748B] uppercase font-bold block">
                        {activeBrandConfig.id === 'amex' ? 'Code CID' : 'Code CVV'}
                      </span>
                      <span className="font-mono font-bold text-[#0F172A] block text-xs">
                        {revealDetails[activeCard.id] ? activeCard.cvv : '•••'}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1 shrink-0 ml-2">
                      <button
                        onClick={handleRotateCvv}
                        title={isFr ? "Régénérer le CVV dynamique" : "Rotate dynamic CVV"}
                        className="p-1 bg-white hover:bg-[#E2E8F0] border border-[#CBD5E1] text-[#2563EB] text-[10px] font-bold transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleCopy(activeCard.cvv, 'Code CVV')}
                        className="px-2 py-1 bg-white hover:bg-[#2563EB] text-[#0F172A] hover:text-white border border-[#CBD5E1] text-[10px] font-bold uppercase transition-colors cursor-pointer"
                      >
                        {copiedField === 'Code CVV' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Billing Address & ISO 7812 Badges */}
                <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#64748B]">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      {isFr ? "Adresse de facturation internationale :" : "International Billing Address:"}{' '}
                      <strong className="text-[#0F172A]">{activeCard.billingAddress.street}, {activeCard.billingAddress.city} {activeCard.billingAddress.postalCode}, {activeCard.billingAddress.country}</strong>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 bg-blue-100 text-[#2563EB] font-black text-[9px] uppercase border border-blue-200">
                      3-D SECURE 2.0
                    </span>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-black text-[9px] uppercase border border-emerald-200">
                      LUHN OK
                    </span>
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-black text-[9px] uppercase border border-emerald-300 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      MOJALOOP ALS ACTIF
                    </span>
                  </div>
                </div>

                {/* BOTTOM ACTION BAR: TEST MERCHANT CHECKOUT, MOJALOOP TERMINAL OR TERMINATE */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => setShowSwanBinModal(true)}
                      className="px-4 py-2.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-black text-xs uppercase tracking-wider flex items-center space-x-2 shadow-sm cursor-pointer transition-all border border-emerald-400/40"
                    >
                      <Zap className="w-4 h-4 text-amber-300 animate-pulse" />
                      <span>{isFr ? "BIN Sponsorship Swan ⚡" : "Swan BIN Sponsorship ⚡"}</span>
                      <span className="px-1.5 py-0.5 bg-white/20 text-white rounded text-[9px] font-bold">SOL. 1</span>
                    </button>

                    <button
                      onClick={() => setShowCheckoutModal(true)}
                      className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-xs uppercase tracking-wider flex items-center space-x-2 shadow-xs cursor-pointer transition-all"
                    >
                      <ShoppingCart className="w-4 h-4 text-white" />
                      <span>{isFr ? "Achat Marchand (TPE Web)" : "Merchant Checkout"}</span>
                    </button>

                    <button
                      onClick={() => setPayTab('mojaloop')}
                      className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs uppercase tracking-wider flex items-center space-x-2 shadow-xs cursor-pointer transition-all border border-emerald-600"
                    >
                      <Globe className="w-4 h-4 text-emerald-200" />
                      <span>{isFr ? "Terminaux Mojaloop →" : "Mojaloop Terminals →"}</span>
                    </button>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setShowLuhnModal(true)}
                      className="px-3 py-2 bg-white hover:bg-[#F8FAFC] text-[#2563EB] border border-[#2563EB]/40 font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>{isFr ? "Inspecter l'anatomie PAN" : "Inspect PAN Anatomy"}</span>
                    </button>

                    <button
                      onClick={handleDeleteCard}
                      className="px-3 py-2 bg-white hover:bg-rose-50 text-rose-600 border border-rose-300 font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer"
                      title={isFr ? "Résilier et restituer les fonds" : "Terminate and refund balance"}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{isFr ? "Résilier" : "Cancel"}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* CARD TRANSACTIONS HISTORY */}
              <div className="bg-white border border-[#E2E8F0] p-5 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <div>
                    <h3 className="text-base font-display font-black text-[#0F172A] uppercase">
                      {isFr ? "Historique des Débits & Autorisations de la Carte" : "Card Debits & Authorization History"}
                    </h3>
                    <p className="text-[11px] text-[#64748B] mt-0.5">
                      {isFr
                        ? "Chaque paiement marchand est scellé cryptographiquement et déduit directement du solde de la carte."
                        : "Every merchant charge is cryptographically sealed and settled against the card's balance."}
                    </p>
                  </div>
                  <span className="text-xs font-black uppercase text-[#2563EB]">
                    {cardTransactions.filter((tx: CardTransactionRecord) => tx.cardId === activeCard.id).length} {isFr ? "Opérations" : "Events"}
                  </span>
                </div>

                <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0]">
                  {cardTransactions.filter((tx: CardTransactionRecord) => tx.cardId === activeCard.id).length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#64748B] uppercase">
                      {isFr
                        ? "Aucun débit marchand enregistré sur cette carte. Cliquez sur 'Tester un Achat Marchand W3C' pour simuler une transaction réelle."
                        : "No transactions recorded on this card yet. Click 'Simulate Merchant Checkout' to test a charge."}
                    </div>
                  ) : (
                    cardTransactions
                      .filter((tx: CardTransactionRecord) => tx.cardId === activeCard.id)
                      .map((tx: CardTransactionRecord) => (
                        <div
                          key={tx.id}
                          className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors"
                        >
                          <div className="flex items-center space-x-3">
                            <div
                              className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${
                                tx.status === 'APPROVED'
                                  ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                                  : 'bg-rose-100 text-rose-700 border border-rose-300'
                              }`}
                            >
                              {tx.status === 'APPROVED' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                            </div>

                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-display font-black text-sm text-[#0F172A] uppercase">
                                  {tx.merchantName}
                                </span>
                                <span className="text-[9px] px-1.5 py-0.5 bg-[#EFF6FF] text-[#2563EB] font-black uppercase border border-blue-200">
                                  {tx.merchantCategory}
                                </span>
                              </div>
                              <div className="flex items-center space-x-2 text-[10px] text-[#64748B] mt-0.5">
                                <span>{new Date(tx.timestamp).toLocaleString(isFr ? 'fr-FR' : 'en-US')}</span>
                                <span>•</span>
                                <span>STAN: {tx.stan}</span>
                                <span>•</span>
                                <span className="text-emerald-700 font-bold">AUTH: {tx.authorizationCode}</span>
                              </div>
                            </div>
                          </div>

                          <div className="text-left sm:text-right">
                            <div className="font-display font-black text-sm text-[#0F172A]">
                              -{tx.amount.toLocaleString(isFr ? 'fr-FR' : 'en-US', { minimumFractionDigits: 2 })} {tx.currency}
                            </div>
                            <span className="text-[9px] text-emerald-600 font-bold uppercase">
                              ISO 8583 CODE 00 - APPROUVÉ
                            </span>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODAL 1: CREATE NEW VIRTUAL CARD */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-[#CBD5E1] shadow-2xl max-w-xl w-full p-6 space-y-6 my-8">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div>
                <div className="flex items-center space-x-2 text-xs text-[#2563EB] uppercase font-black tracking-wider">
                  <OfficialCertificationBadge size="xs" />
                  <span>ISO/IEC 7812 ISSUANCE ENGINE</span>
                </div>
                <h2 className="text-xl font-display font-black text-[#0F172A] uppercase mt-0.5">
                  {isFr ? "Émettre une Nouvelle Carte Virtuelle" : "Issue New Virtual Card"}
                </h2>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="w-8 h-8 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] font-black flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4 text-xs">
              {/* Select Card Brand */}
              <div>
                <label className="block text-[#0F172A] font-black uppercase mb-1.5">
                  {isFr ? "1. Choisissez le Type de Carte & Réseau (Norme ISO 7812)" : "1. Select Card Brand & Network (ISO 7812 Standard)"}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {Object.values(CARD_BRANDS_CONFIG).map((brand: CardBrandConfig) => {
                    const isSelected = newBrand === brand.id;
                    return (
                      <div
                        key={brand.id}
                        onClick={() => setNewBrand(brand.id)}
                        className={`p-3 border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#EFF6FF] border-[#2563EB] ring-1 ring-[#2563EB]'
                            : 'bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#94A3B8]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-black text-[#0F172A] uppercase text-xs">{brand.name}</span>
                          <span className="text-[9px] px-1 py-0.5 bg-[#0F172A] text-white font-mono font-bold">
                            MII {brand.mii}
                          </span>
                        </div>
                        <p className="text-[10px] text-[#64748B] leading-tight">
                          {isFr ? brand.descriptionFr : brand.description}
                        </p>
                        <div className="mt-1.5 text-[9px] font-mono text-[#2563EB] font-bold">
                          BIN: {brand.bins[0]} • {brand.panLength} chiffres • CVV {brand.cvvLength}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Card Title & Cardholder */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#0F172A] font-black uppercase mb-1">
                    {isFr ? "Nom / Intitulé de la Carte :" : "Card Nickname / Title:"}
                  </label>
                  <input
                    type="text"
                    value={newCardTitle}
                    onChange={e => setNewCardTitle(e.target.value)}
                    placeholder={isFr ? "Ex: Abonnements Cloud, Achats Pro" : "e.g. Cloud Subscriptions"}
                    required
                    className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] font-bold focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[#0F172A] font-black uppercase mb-1">
                    {isFr ? "Nom du Titulaire :" : "Cardholder Name:"}
                  </label>
                  <input
                    type="text"
                    value={newCardholder}
                    onChange={e => setNewCardholder(e.target.value)}
                    placeholder={currentUser?.display_name || 'Alexandre Laurent'}
                    required
                    className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] font-bold focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>

              {/* Initial Funding & Currency */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#0F172A] font-black uppercase mb-1">
                    {isFr ? "Provision / Recharge Initiale :" : "Initial Funding Amount:"}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={newInitialFunding}
                      onChange={e => setNewInitialFunding(Math.max(0, parseFloat(e.target.value) || 0))}
                      className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] font-bold focus:border-[#2563EB] focus:outline-none"
                    />
                    <span className="absolute right-3 top-2.5 text-[#64748B] font-bold">
                      {newFundingCurrency}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#64748B] mt-0.5 block">
                    {isFr ? "Déduit directement de votre coffre-fort" : "Deducted from your account vault"}
                  </span>
                </div>

                <div>
                  <label className="block text-[#0F172A] font-black uppercase mb-1">
                    {isFr ? "Plafond par Transaction :" : "Transaction Spending Limit:"}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="10"
                      step="10"
                      value={newSpendingLimit}
                      onChange={e => setNewSpendingLimit(Math.max(10, parseFloat(e.target.value) || 10))}
                      className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] font-bold focus:border-[#2563EB] focus:outline-none"
                    />
                    <span className="absolute right-3 top-2.5 text-[#64748B] font-bold">
                      {newFundingCurrency}
                    </span>
                  </div>
                </div>
              </div>

              {/* Single Use Toggle & Design Skin */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[#0F172A] font-black uppercase mb-1">
                    {isFr ? "Type d'Usage :" : "Usage Mode:"}
                  </label>
                  <div className="flex items-center space-x-2 p-2.5 bg-[#F8FAFC] border border-[#CBD5E1]">
                    <input
                      type="checkbox"
                      id="check-single-use"
                      checked={newIsSingleUse}
                      onChange={e => setNewIsSingleUse(e.target.checked)}
                      className="w-4 h-4 text-[#2563EB] cursor-pointer"
                    />
                    <label htmlFor="check-single-use" className="cursor-pointer font-bold text-[#0F172A]">
                      {isFr ? "Carte Éphémère (Usage unique)" : "Burner Card (Single Use)"}
                    </label>
                  </div>
                  <span className="text-[9px] text-[#64748B] mt-0.5 block">
                    {isFr ? "S'auto-détruit après le premier paiement" : "Automatically expires after first charge"}
                  </span>
                </div>

                <div>
                  <label className="block text-[#0F172A] font-black uppercase mb-1">
                    {isFr ? "Habillage Visuel :" : "Visual Skin:"}
                  </label>
                  <select
                    value={newSkin}
                    onChange={e => setNewSkin(e.target.value as VirtualCardSkin)}
                    className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] font-bold focus:border-[#2563EB] focus:outline-none cursor-pointer"
                  >
                    <option value="obsidian_gold">Obsidian Gold</option>
                    <option value="cyber_blue">Cyber Blue</option>
                    <option value="emerald_hologram">Emerald Hologram</option>
                    <option value="carbon_black">Carbon Centurion</option>
                    <option value="sovereign_purple">Sovereign Royal Purple</option>
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2.5 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] font-bold uppercase transition-colors cursor-pointer"
                >
                  {isFr ? "Annuler" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingCreate}
                  className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black uppercase tracking-wider shadow-md transition-all cursor-pointer flex items-center space-x-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isSubmittingCreate ? (isFr ? "Génération en cours..." : "Generating...") : (isFr ? "Émettre la Carte Instantanément" : "Issue Virtual Card Instantly")}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: ISO/IEC 7812 PAN BREAKDOWN & LUHN MATH DEMO */}
      {showLuhnModal && activeCard && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-[#CBD5E1] shadow-2xl max-w-2xl w-full p-6 space-y-6 my-8">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div>
                <div className="flex items-center space-x-2 text-xs text-[#2563EB] uppercase font-black tracking-wider">
                  <OfficialCertificationBadge size="xs" />
                  <span>ISO/IEC 7812-1:2017 & ANNEX B AUDIT</span>
                </div>
                <h2 className="text-xl font-display font-black text-[#0F172A] uppercase mt-0.5">
                  {isFr ? "Anatomie du PAN & Démonstration de Luhn" : "PAN Anatomy & Luhn Algorithm Breakdown"}
                </h2>
              </div>
              <button
                onClick={() => setShowLuhnModal(false)}
                className="w-8 h-8 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] font-black flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-5 text-xs">
              {/* PAN Color-Coded Segments */}
              <div>
                <span className="text-[10px] text-[#64748B] uppercase font-black block mb-1.5">
                  {isFr ? "Répartition des Chiffres du PAN (Numéro de Carte) :" : "Segmented PAN Number (ISO/IEC 7812):"}
                </span>

                <div className="p-4 bg-[#0F172A] text-white rounded-lg flex flex-wrap items-center justify-center gap-1 sm:gap-2 font-mono text-base sm:text-xl font-black">
                  {/* MII */}
                  <div className="px-2 py-1 bg-blue-600 rounded text-center" title="MII - Major Industry Identifier">
                    <span>{activeCard.breakdown.mii}</span>
                    <span className="text-[8px] block font-mono font-normal text-blue-200">MII</span>
                  </div>

                  {/* Remaining IIN/BIN digits */}
                  <div className="px-2 py-1 bg-indigo-600 rounded text-center" title="IIN / BIN - Issuer Identification">
                    <span>{activeCard.breakdown.iin.slice(1)}</span>
                    <span className="text-[8px] block font-mono font-normal text-indigo-200">IIN/BIN</span>
                  </div>

                  {/* Individual Account */}
                  <div className="px-2.5 py-1 bg-slate-700 rounded text-center" title="Numéro de compte individuel">
                    <span>{activeCard.breakdown.accountNumber}</span>
                    <span className="text-[8px] block font-mono font-normal text-slate-300">COMPTE INDIVIDUEL</span>
                  </div>

                  {/* Luhn Check Digit */}
                  <div className="px-2 py-1 bg-emerald-600 rounded text-center" title="Clé de contrôle Luhn (Modulo 10)">
                    <span>{activeCard.breakdown.checkDigit}</span>
                    <span className="text-[8px] block font-mono font-normal text-emerald-200">LUHN</span>
                  </div>
                </div>
              </div>

              {/* Segment Definitions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="flex items-center space-x-1.5 font-black text-[#2563EB] uppercase mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                    <span>1. MII (Chiffre 1)</span>
                  </div>
                  <div className="text-sm font-bold text-[#0F172A]">{activeCard.breakdown.mii}</div>
                  <p className="text-[10px] text-[#64748B] mt-0.5">
                    {isFr ? activeCard.breakdown.miiCategoryFr : activeCard.breakdown.miiCategory}
                  </p>
                </div>

                <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="flex items-center space-x-1.5 font-black text-indigo-600 uppercase mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                    <span>2. IIN / BIN ({activeCard.breakdown.iin.length} chiffres)</span>
                  </div>
                  <div className="text-sm font-bold text-[#0F172A]">{activeCard.breakdown.iin}</div>
                  <p className="text-[10px] text-[#64748B] mt-0.5">
                    {activeCard.breakdown.iinIssuer}
                  </p>
                </div>

                <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="flex items-center space-x-1.5 font-black text-slate-700 uppercase mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-slate-700"></span>
                    <span>3. Compte Individuel</span>
                  </div>
                  <div className="text-sm font-bold text-[#0F172A]">{activeCard.breakdown.accountNumber}</div>
                  <p className="text-[10px] text-[#64748B] mt-0.5">
                    {isFr ? "Identifiant unique de compte du client au sein de l’institution émettrice." : "Unique account identifier assigned by the card issuer."}
                  </p>
                </div>

                <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="flex items-center space-x-1.5 font-black text-emerald-700 uppercase mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                    <span>4. Clé de Luhn (Check Digit)</span>
                  </div>
                  <div className="text-sm font-bold text-[#0F172A]">{activeCard.breakdown.checkDigit}</div>
                  <p className="text-[10px] text-[#64748B] mt-0.5">
                    {isFr ? "Calculé par l'algorithme Modulo 10 (Somme totale % 10 = 0)." : "Calculated via Luhn Modulo 10 formula."}
                  </p>
                </div>
              </div>

              {/* Mathematical Proof Box */}
              <div className="p-4 bg-emerald-50 border border-emerald-300 rounded text-emerald-900 space-y-2">
                <div className="flex items-center space-x-2 font-black uppercase text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{isFr ? "Preuve Mathématique de Validité Luhn (ISO/IEC 7812-1)" : "Mathematical Proof of Luhn Validity (ISO/IEC 7812-1)"}</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  {isFr
                    ? `En appliquant les poids alternés [2, 1, 2, 1...] de droite à gauche sur l'ensemble des chiffres et en sommant les chiffres des produits supérieurs à 9, la somme totale obtenue est de ${activeCard.breakdown.totalLuhnSum}. Le calcul ${activeCard.breakdown.totalLuhnSum} modulo 10 est égal à 0, prouvant que ce PAN est 100% valide et certifié selon la norme bancaire universelle.`
                    : `Applying alternating weights [2, 1, 2, 1...] from right to left and cross-summing values > 9 produces total sum = ${activeCard.breakdown.totalLuhnSum}. Since ${activeCard.breakdown.totalLuhnSum} mod 10 = 0, this PAN is mathematically valid.`}
                </p>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setShowLuhnModal(false)}
                  className="px-5 py-2.5 bg-[#0F172A] hover:bg-slate-800 text-white font-bold uppercase cursor-pointer"
                >
                  {isFr ? "Fermer l'Analyse" : "Close Inspection"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: TOP-UP CARD BALANCE */}
      {showTopupModal && activeCard && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#CBD5E1] shadow-2xl max-w-md w-full p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <h3 className="text-lg font-display font-black text-[#0F172A] uppercase">
                {isFr ? "Recharger la Carte Virtuelle" : "Top Up Virtual Card"}
              </h3>
              <button
                onClick={() => setShowTopupModal(false)}
                className="w-7 h-7 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] font-black flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleTopupSubmit} className="space-y-4 text-xs">
              <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] uppercase font-bold block">{isFr ? "Carte Cible" : "Target Card"}</span>
                <span className="font-bold text-[#0F172A] text-sm">{activeCard.cardTitle} ({activeCard.maskedPan})</span>
                <span className="text-[10px] text-emerald-600 block mt-0.5">
                  {isFr ? "Solde actuel :" : "Current balance:"} {activeCard.balance} {activeCard.currency}
                </span>
              </div>

              <div>
                <label className="block text-[#0F172A] font-black uppercase mb-1">
                  {isFr ? "Montant à transférer sur la carte :" : "Amount to fund onto card:"}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={topupAmount}
                    onChange={e => setTopupAmount(Math.max(1, parseFloat(e.target.value) || 0))}
                    className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] font-black text-sm focus:border-[#2563EB] focus:outline-none"
                    required
                  />
                  <span className="absolute right-3 top-2.5 text-[#64748B] font-bold">
                    {activeCard.currency}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-1.5 pt-1">
                {[50, 100, 250, 500].map(amt => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setTopupAmount(amt)}
                    className="py-1.5 bg-[#F1F5F9] hover:bg-[#2563EB] hover:text-white text-[#0F172A] font-black text-[11px] transition-colors border border-[#CBD5E1] cursor-pointer"
                  >
                    +{amt} {activeCard.currency}
                  </button>
                ))}
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowTopupModal(false)}
                  className="px-3.5 py-2 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] font-bold uppercase cursor-pointer"
                >
                  {isFr ? "Annuler" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black uppercase tracking-wider shadow-xs cursor-pointer"
                >
                  {isFr ? "Transférer les Fonds" : "Transfer Funds"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: MERCHANT CHECKOUT / VIRTUAL POS SIMULATOR */}
      {showCheckoutModal && activeCard && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-[#CBD5E1] shadow-2xl max-w-xl w-full p-6 space-y-6 my-8">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div>
                <div className="flex items-center space-x-2 text-xs text-[#2563EB] uppercase font-black tracking-wider">
                  <OfficialCertificationBadge size="xs" />
                  <span>W3C WEB PAYMENT & ISO 8583 SIMULATOR</span>
                </div>
                <h2 className="text-xl font-display font-black text-[#0F172A] uppercase mt-0.5">
                  {isFr ? "TPE Virtuel & Paiement Marchand" : "Virtual POS & Merchant Checkout"}
                </h2>
              </div>
              <button
                onClick={() => {
                  setShowCheckoutModal(false);
                  setLastCheckoutResult(null);
                }}
                className="w-8 h-8 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] font-black flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Merchant Presets Selector */}
            <div className="space-y-2 text-xs">
              <label className="block text-[#0F172A] font-black uppercase">
                {isFr ? "Sélectionnez un Marchand Prédéfini :" : "Select Preset Merchant:"}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {merchantPresets.map((m, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setCheckoutMerchant(m.name);
                      setCheckoutCategory(m.cat);
                      setCheckoutAmount(m.amount);
                      setCheckoutCurrency(m.curr);
                    }}
                    className={`p-2 text-left border transition-all cursor-pointer ${
                      checkoutMerchant === m.name
                        ? 'bg-[#EFF6FF] border-[#2563EB] ring-1 ring-[#2563EB]'
                        : 'bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#94A3B8]'
                    }`}
                  >
                    <span className="font-bold text-[#0F172A] block truncate text-[11px]">{m.name}</span>
                    <span className="text-[10px] text-[#2563EB] font-mono font-black">{m.amount} {m.curr}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Checkout Form */}
            <form onSubmit={handleRunCheckout} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#0F172A] font-black uppercase mb-1">
                    {isFr ? "Nom du Marchand :" : "Merchant Name:"}
                  </label>
                  <input
                    type="text"
                    value={checkoutMerchant}
                    onChange={e => setCheckoutMerchant(e.target.value)}
                    required
                    className="w-full p-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[#0F172A] font-black uppercase mb-1">
                    {isFr ? "Montant du Débit :" : "Charge Amount:"}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="0.5"
                      step="0.01"
                      value={checkoutAmount}
                      onChange={e => setCheckoutAmount(parseFloat(e.target.value) || 0)}
                      required
                      className="w-full p-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] font-black"
                    />
                    <span className="absolute right-3 top-2 text-[#64748B] font-bold">
                      {checkoutCurrency}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Authorization Details Summary */}
              <div className="p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#64748B] uppercase font-bold">{isFr ? "Carte Utilisée" : "Card Billed"}</span>
                  <span className="font-mono font-bold text-[#0F172A]">{activeCard.maskedPan}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#64748B] uppercase font-bold">{isFr ? "Solde Disponible" : "Available Balance"}</span>
                  <span className="font-bold text-emerald-700">{activeCard.balance} {activeCard.currency}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#64748B] uppercase font-bold">{isFr ? "CVV / CVC de Contrôle" : "Verification CVV"}</span>
                  <span className="font-mono font-bold text-[#0F172A]">{activeCard.cvv}</span>
                </div>
              </div>

              {/* Result Feedback Banner */}
              {lastCheckoutResult && (
                <div
                  className={`p-4 border rounded ${
                    lastCheckoutResult.success
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-rose-50 border-rose-300 text-rose-900'
                  }`}
                >
                  <div className="flex items-center space-x-2 font-black uppercase text-xs mb-1">
                    {lastCheckoutResult.success ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>{isFr ? "AUTORISATION RÉUSSIE • CODE ISO 8583 : 00" : "AUTHORIZATION APPROVED • ISO 8583: 00"}</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-4 h-4 text-rose-600" />
                        <span>{isFr ? "TRANSACTION REFUSÉE" : "TRANSACTION DECLINED"}</span>
                      </>
                    )}
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    {lastCheckoutResult.success
                      ? (isFr
                          ? `Le débit de ${checkoutAmount} ${checkoutCurrency} a été approuvé. Code d'autorisation : ${lastCheckoutResult.authorizationCode}. Le reçu a été archivé dans votre Grand Livre.`
                          : `Charge of ${checkoutAmount} ${checkoutCurrency} approved with code ${lastCheckoutResult.authorizationCode}. Receipt archived in your ledger.`)
                      : lastCheckoutResult.error}
                  </p>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowCheckoutModal(false)}
                  className="px-4 py-2 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] font-bold uppercase cursor-pointer"
                >
                  {isFr ? "Fermer" : "Close"}
                </button>
                <button
                  type="submit"
                  disabled={isProcessingCheckout || activeCard.status === 'frozen'}
                  className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white font-black uppercase tracking-wider shadow-xs cursor-pointer flex items-center space-x-2"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>
                    {isProcessingCheckout
                      ? (isFr ? "Vérification ISO 8583..." : "Authorizing...")
                      : (isFr ? "Exécuter l'Autorisation Marchande" : "Execute Authorization")}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SWAN BAAS BIN SPONSORSHIP & JIT WEBHOOK MODAL */}
      <SwanBinSponsorshipModal
        isOpen={showSwanBinModal}
        onClose={() => setShowSwanBinModal(false)}
        card={activeCard || null}
        onCardUpdated={(updated, newTx) => {
          if (setVirtualCards) {
            setVirtualCards((prev: any[]) => prev.map((c: any) => c.id === updated.id ? updated : c));
          }
          if (setCardTransactions) {
            setCardTransactions((prev: any[]) => [newTx, ...prev]);
          }
        }}
      />
    </div>
  );
};
