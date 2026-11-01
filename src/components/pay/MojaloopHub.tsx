import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../../context/AppContext.js';
import {
  CONNECTED_DFSPS,
  GLOBAL_TERMINALS,
  loadSwitchState,
  registerCardInAls,
  alsLookupParty,
  executeTerminalPayment,
  closeAndSettleWindow
} from '../../services/mojaloop/mojaloopSwitch.js';
import {
  DfspParticipant,
  GlobalTerminal,
  MojaloopParty,
  TerminalTransactionResult,
  MojaloopAuditMessage,
  MojaloopSettlementWindow
} from '../../services/mojaloop/mojaloopTypes.js';
import { VirtualCard } from '../../types.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import confetti from 'canvas-confetti';
import {
  Globe,
  CreditCard,
  Building2,
  Layers,
  ArrowRightLeft,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Search,
  RefreshCw,
  Terminal,
  FileText,
  Copy,
  Receipt as ReceiptIcon,
  Zap,
  Activity,
  AlertCircle,
  ExternalLink,
  Smartphone,
  Sliders,
  DollarSign,
  ArrowUpRight,
  ArrowDownLeft,
  Check,
  HelpCircle
} from 'lucide-react';

export const MojaloopHub: React.FC = () => {
  const {
    virtualCards = [],
    currentUser,
    displayCurrency = 'USD',
    formatCurrencyAmount,
    addToast,
    language,
    setPayTab
  } = useApp() as any;

  const isFr = language === 'fr';

  // Sub-tab navigation
  const [activeTab, setActiveTab] = useState<'terminals' | 'dfsps' | 'als' | 'clearing'>('terminals');

  // Switch State
  const [switchState, setSwitchState] = useState(loadSwitchState());

  // Terminal Simulator State
  const [selectedTerminalId, setSelectedTerminalId] = useState<string>(GLOBAL_TERMINALS[0].id);
  const [selectedCardId, setSelectedCardId] = useState<string>('');
  const [customPanInput, setCustomPanInput] = useState<string>('');
  const [customHolderInput, setCustomHolderInput] = useState<string>('Alexandre Laurent');
  const [customBrand, setCustomBrand] = useState<'visa' | 'mastercard' | 'amex' | 'certipay_sovereign' | 'carte_bancaire'>('certipay_sovereign');
  const [useCustomCard, setUseCustomCard] = useState<boolean>(false);
  const [paymentAmount, setPaymentAmount] = useState<number>(45.00);
  const [paymentCurrency, setPaymentCurrency] = useState<string>('USD');
  const [paymentMethod, setPaymentMethod] = useState<'NFC_CONTACTLESS' | 'CHIP_PIN' | 'ECOMMERCE'>('NFC_CONTACTLESS');
  const [isProcessingTx, setIsProcessingTx] = useState<boolean>(false);
  const [currentTxStep, setCurrentTxStep] = useState<number>(0);
  const [lastTxResult, setLastTxResult] = useState<TerminalTransactionResult | null>(null);
  const [showReceiptModal, setShowReceiptModal] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // ALS Query State
  const [alsSearchQuery, setAlsSearchQuery] = useState<string>('');
  const [alsQueryResult, setAlsQueryResult] = useState<any | null>(null);
  const [isSearchingAls, setIsSearchingAls] = useState<boolean>(false);

  // Audit Logs Filter
  const [selectedAuditLog, setSelectedAuditLog] = useState<MojaloopAuditMessage | null>(null);
  const [dfspFilter, setDfspFilter] = useState<string>('ALL');

  // Selected Terminal Object
  const selectedTerminal = useMemo(() => {
    return GLOBAL_TERMINALS.find(t => t.id === selectedTerminalId) || GLOBAL_TERMINALS[0];
  }, [selectedTerminalId]);

  // Sync selected card with virtualCards
  useEffect(() => {
    if (virtualCards && virtualCards.length > 0 && !selectedCardId) {
      setSelectedCardId(virtualCards[0].id);
    }
  }, [virtualCards, selectedCardId]);

  // Auto-register user cards into ALS
  useEffect(() => {
    if (virtualCards && virtualCards.length > 0) {
      virtualCards.forEach((c: VirtualCard) => {
        registerCardInAls(c, currentUser?.display_name);
      });
      setSwitchState(loadSwitchState());
    }
  }, [virtualCards, currentUser]);

  // Selected Virtual Card Object
  const activeCard: VirtualCard | undefined = useMemo(() => {
    return virtualCards.find((c: VirtualCard) => c.id === selectedCardId);
  }, [virtualCards, selectedCardId]);

  // Copy helper
  const handleCopy = (text: string, label: string) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedText(label);
      setTimeout(() => setCopiedText(null), 2000);
      addToast('success', isFr ? `${label} Copié` : `${label} Copied`, text);
    } catch (_) {}
  };

  // Execute Payment Handler
  const handleExecutePayment = async () => {
    let targetCard: VirtualCard;

    if (useCustomCard) {
      const cleanPan = (customPanInput || '9842100012345678').replace(/\s+/g, '');
      targetCard = {
        id: `card_custom_${Date.now()}`,
        userId: currentUser?.id || 'usr_temp',
        brand: customBrand,
        cardTitle: 'Carte Externe ISO 7812',
        cardholderName: customHolderInput || 'Alexandre Laurent',
        pan: cleanPan,
        maskedPan: `${cleanPan.slice(0, 4)} •••• •••• ${cleanPan.slice(-4)}`,
        cvv: '884',
        dynamicCvvEnabled: false,
        expiryMonth: '12',
        expiryYear: '28',
        balance: 2500,
        currency: paymentCurrency,
        spendingLimit: 5000,
        status: 'active',
        isSingleUse: false,
        skin: 'obsidian_gold',
        billingAddress: { street: '12 Rue Royale', city: 'Paris', postalCode: '75008', country: 'FR' },
        createdAt: new Date().toISOString(),
        transactionsCount: 0,
        breakdown: {
          fullPan: cleanPan,
          formattedPan: cleanPan,
          mii: cleanPan[0],
          miiCategory: 'Banking and financial',
          miiCategoryFr: 'Institutions bancaires et financières',
          iin: cleanPan.slice(0, 6),
          iinIssuer: 'Certi-Pay Network',
          accountNumber: cleanPan.slice(6, -1),
          checkDigit: cleanPan.slice(-1),
          isLuhnValid: true,
          totalLuhnSum: 60
        }
      };
    } else {
      if (!activeCard) {
        addToast('error', isFr ? 'Aucune carte sélectionnée' : 'No card selected', isFr ? 'Veuillez émettre une carte dans l’onglet Cartes.' : 'Please issue a card first.');
        return;
      }
      targetCard = activeCard;
    }

    setIsProcessingTx(true);
    setCurrentTxStep(1);

    // Step 1: Terminal Reading & Acquiring DFSP
    await new Promise(r => setTimeout(r, 450));
    setCurrentTxStep(2);

    // Step 2: ALS Lookup (GET /parties/PAN/{pan})
    await new Promise(r => setTimeout(r, 550));
    setCurrentTxStep(3);

    // Step 3: Quoting & ILP packet generation (POST /quotes)
    await new Promise(r => setTimeout(r, 600));
    setCurrentTxStep(4);

    // Step 4: Central Ledger Transfer Reservation & Settlement
    const result = await executeTerminalPayment({
      terminal: selectedTerminal,
      card: targetCard,
      amount: paymentAmount,
      currency: paymentCurrency,
      paymentMethod
    });

    await new Promise(r => setTimeout(r, 500));
    setLastTxResult(result);
    setSwitchState(loadSwitchState());
    setIsProcessingTx(false);
    setCurrentTxStep(5);

    if (result.success) {
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (_) {}

      addToast(
        'success',
        isFr ? 'Paiement Interbancaire Mojaloop Validé !' : 'Mojaloop Interbank Payment Authorized!',
        isFr
          ? `Autorisation ${result.authorizationCode} validée par le Hub Central pour ${paymentAmount} ${paymentCurrency}.`
          : `Authorization ${result.authorizationCode} settled via Mojaloop Hub.`
      );
    } else {
      addToast(
        'error',
        isFr ? 'Refus Interbancaire' : 'Interbank Decline',
        result.error || 'Transaction refusée par le DFSP émetteur.'
      );
    }
  };

  // ALS Query Handler
  const handleQueryAls = async () => {
    if (!alsSearchQuery.trim()) return;
    setIsSearchingAls(true);
    const res = await alsLookupParty(alsSearchQuery.trim());
    setAlsQueryResult(res);
    setIsSearchingAls(false);
  };

  // Close & Settle Window Handler
  const handleSettleWindow = () => {
    const { closedWindow } = closeAndSettleWindow();
    setSwitchState(loadSwitchState());
    addToast(
      'success',
      isFr ? 'Fenêtre de Compensation Clôturée' : 'Settlement Window Closed',
      isFr
        ? `La fenêtre ${closedWindow.windowId} a été soldée avec succès auprès de la banque centrale.`
        : `Window ${closedWindow.windowId} has been multilateral net settled.`
    );
  };

  return (
    <div className="space-y-6 font-mono text-[#0F172A]">
      {/* HEADER HERO: MOJALOOP INTERBANK SWITCH */}
      <div className="bg-white border border-[#E2E8F0] p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#E2E8F0] pb-6">
          <div>
            <div className="flex items-center space-x-2 text-xs text-[#2563EB] uppercase tracking-widest font-black mb-1.5">
              <OfficialCertificationBadge size="xs" />
              <span>{isFr ? "INFRASTRUCTURE DE COMPENSATION INTERBANCAIRE OPEN SOURCE" : "OPEN SOURCE INTERBANK CLEARING INFRASTRUCTURE"}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-black text-[#0F172A] uppercase tracking-tight flex items-center gap-3">
              <span>MOJALOOP NETWORK SWITCH</span>
              <span className="px-2.5 py-1 text-xs bg-emerald-100 text-emerald-800 border border-emerald-300 font-mono font-bold tracking-normal rounded-xs">
                FSPIOP v1.1
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B] mt-2 max-w-3xl leading-relaxed">
              {isFr
                ? "Connexion multilatérale en temps réel entre banques centrales, banques commerciales, portefeuilles électroniques (M-Pesa, Orange Money) et émetteurs de cartes prépayées ISO/IEC 7812. Routage par BIN, résolution d'annuaire (ALS) et règlement brut/net immédiat avec finalité cryptographique Interledger (ILP)."
                : "Real-time multilateral interoperability connecting central banks, commercial banks, e-wallets (M-Pesa, Orange Money), and ISO/IEC 7812 card issuers. BIN routing, Central Directory (ALS) discovery, and cryptographic Interledger (ILP) settlement."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <button
              onClick={() => setPayTab('cards')}
              className="px-4 py-2.5 bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-colors"
            >
              <CreditCard className="w-4 h-4 text-[#2563EB]" />
              <span>{isFr ? "Mes Cartes ISO 7812" : "My ISO 7812 Cards"}</span>
            </button>
            <button
              onClick={handleSettleWindow}
              className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-sm transition-colors"
            >
              <RefreshCw className="w-4 h-4 text-white" />
              <span>{isFr ? "Clôturer Fenêtre Netting" : "Settle Net Window"}</span>
            </button>
          </div>
        </div>

        {/* METRICS STRIP */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
            <div className="text-[10px] text-[#64748B] uppercase font-bold flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{isFr ? "Institutions Connectées" : "Connected DFSPs"}</span>
            </div>
            <div className="text-xl sm:text-2xl font-black text-[#0F172A] mt-1">10 DFSPs</div>
            <div className="text-[10px] text-emerald-600 font-bold mt-0.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>{isFr ? "100% Opérationnels" : "100% Operational"}</span>
            </div>
          </div>

          <div className="bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
            <div className="text-[10px] text-[#64748B] uppercase font-bold flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{isFr ? "Cartes dans l'Annuaire (ALS)" : "ALS Registered Cards"}</span>
            </div>
            <div className="text-xl sm:text-2xl font-black text-[#0F172A] mt-1">
              {Object.keys(switchState.alsRegistry).length || virtualCards.length || 5} PANs
            </div>
            <div className="text-[10px] text-[#2563EB] font-bold mt-0.5">
              {isFr ? "Norme ISO/IEC 7812" : "ISO/IEC 7812 Compliant"}
            </div>
          </div>

          <div className="bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
            <div className="text-[10px] text-[#64748B] uppercase font-bold flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{isFr ? "Fenêtre de Compensation" : "Settlement Window"}</span>
            </div>
            <div className="text-sm sm:text-base font-black text-[#0F172A] mt-1.5 truncate">
              {switchState.currentWindow.windowId}
            </div>
            <div className="text-[10px] text-emerald-600 font-bold mt-0.5">
              {switchState.currentWindow.totalTransfers} {isFr ? "virements en attente" : "transfers queued"}
            </div>
          </div>

          <div className="bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
            <div className="text-[10px] text-[#64748B] uppercase font-bold flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{isFr ? "Volume Compensé" : "Settled Volume"}</span>
            </div>
            <div className="text-xl sm:text-2xl font-black text-[#0F172A] mt-1">
              {switchState.currentWindow.totalVolume.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} $
            </div>
            <div className="text-[10px] text-[#64748B] font-bold mt-0.5">
              {isFr ? "Finalité Atomique Multilatérale" : "Multilateral Atomic Netting"}
            </div>
          </div>
        </div>
      </div>

      {/* SUB-TABS NAVIGATION */}
      <div className="flex border-b border-[#CBD5E1] bg-white overflow-x-auto no-scrollbar">
        {[
          { id: 'terminals', label: isFr ? 'Terminaux Mondiaux & TPE' : 'Global POS & Terminals', icon: Terminal, count: GLOBAL_TERMINALS.length },
          { id: 'dfsps', label: isFr ? 'Banques & DFSPs Connectés' : 'Connected Banks & DFSPs', icon: Building2, count: 10 },
          { id: 'als', label: isFr ? 'Annuaire ALS & Routage BIN' : 'ALS Directory & BIN Routing', icon: Search },
          { id: 'clearing', label: isFr ? 'Grand Livre & Compensation' : 'Ledger & Net Settlement', icon: ArrowRightLeft }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 sm:px-6 py-3.5 text-xs font-black uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-[#2563EB] text-[#2563EB] bg-[#EFF6FF]'
                  : 'border-transparent text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className={`px-1.5 py-0.2 text-[10px] rounded-xs font-bold ${
                  isActive ? 'bg-[#2563EB] text-white' : 'bg-[#E2E8F0] text-[#475569]'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: TERMINAUX MONDIAUX & TPE VIRTUEL                                    */}
      {/* ========================================================================= */}
      {activeTab === 'terminals' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: TERMINAL CONTROLS & CARD INPUT */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-[#E2E8F0] p-5 sm:p-6 shadow-xs space-y-5">
              <div className="border-b border-[#E2E8F0] pb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-display font-black text-[#0F172A] uppercase tracking-tight flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#2563EB]" />
                    <span>{isFr ? "Simulateur de Terminal Marchand (TPE / E-Commerce)" : "Merchant Terminal Simulator (POS / E-Commerce)"}</span>
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {isFr
                      ? "Passez votre carte ISO/IEC 7812 sur n'importe quel terminal mondial raccordé au réseau Mojaloop."
                      : "Swipe or tap your ISO/IEC 7812 card on any global terminal wired into the Mojaloop switch."}
                  </p>
                </div>
              </div>

              {/* 1. SELECT TARGET TERMINAL */}
              <div>
                <label className="block text-xs font-bold text-[#0F172A] uppercase mb-2">
                  {isFr ? "1. Choisir le Terminal Mondial :" : "1. Select Global Terminal:"}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {GLOBAL_TERMINALS.map(t => {
                    const isSelected = selectedTerminalId === t.id;
                    return (
                      <div
                        key={t.id}
                        onClick={() => setSelectedTerminalId(t.id)}
                        className={`p-3 border text-xs cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#EFF6FF] border-[#2563EB] shadow-xs ring-1 ring-[#2563EB]'
                            : 'bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#94A3B8]'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold">
                          <span className="flex items-center gap-1.5 truncate">
                            <span className="text-base">{t.countryFlag}</span>
                            <span className="truncate">{t.name}</span>
                          </span>
                          <span className="text-[10px] text-[#2563EB] shrink-0 font-mono">{t.currency}</span>
                        </div>
                        <div className="text-[11px] text-[#64748B] mt-1 truncate">{t.location}</div>
                        <div className="text-[10px] text-[#475569] mt-1.5 flex items-center justify-between pt-1 border-t border-[#E2E8F0]">
                          <span className="font-mono">TID: {t.tid}</span>
                          <span className="uppercase font-bold text-[#2563EB]">Acq: {t.acquirerFspId.replace('_DFSP', '')}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2. SELECT CARD OR CUSTOM INPUT */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-[#0F172A] uppercase">
                    {isFr ? "2. Sélectionner la Carte Prépayée ISO/IEC 7812 :" : "2. Select ISO/IEC 7812 Prepaid Card:"}
                  </label>
                  <button
                    onClick={() => setUseCustomCard(!useCustomCard)}
                    className="text-[11px] text-[#2563EB] font-bold hover:underline cursor-pointer"
                  >
                    {useCustomCard
                      ? (isFr ? "← Utiliser mes cartes Certi-Pay" : "← Use my Certi-Pay cards")
                      : (isFr ? "+ Saisir un PAN externe personnalisé" : "+ Enter custom external PAN")}
                  </button>
                </div>

                {!useCustomCard ? (
                  virtualCards && virtualCards.length > 0 ? (
                    <div className="space-y-2">
                      <select
                        value={selectedCardId}
                        onChange={e => setSelectedCardId(e.target.value)}
                        className="w-full p-3 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-bold text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                      >
                        {virtualCards.map((c: VirtualCard) => (
                          <option key={c.id} value={c.id}>
                            {c.cardTitle} ({c.brand.toUpperCase()}) — •••• {c.pan.slice(-4)} — Dispo: {c.balance} {c.currency}
                          </option>
                        ))}
                      </select>

                      {activeCard && (
                        <div className="p-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-xs flex items-center justify-between text-xs">
                          <div>
                            <div className="text-[10px] text-slate-400 uppercase tracking-wider">{activeCard.brand.toUpperCase()} PREPAID</div>
                            <div className="text-sm font-black tracking-widest mt-0.5 font-mono">{activeCard.maskedPan}</div>
                            <div className="text-[10px] text-slate-300 mt-1">
                              EXP: {activeCard.expiryMonth}/{activeCard.expiryYear} • CVV: {activeCard.cvv} • {activeCard.cardholderName}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-[10px] text-slate-400 uppercase">{isFr ? "Solde Carte" : "Card Balance"}</div>
                            <div className="text-base font-black text-emerald-400">{activeCard.balance.toFixed(2)} {activeCard.currency}</div>
                            <span className="inline-block mt-1 px-1.5 py-0.5 bg-blue-500/20 text-blue-300 text-[9px] font-bold border border-blue-400/30">
                              ALS REGISTERED
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-4 bg-[#F8FAFC] border border-dashed border-[#CBD5E1] text-center space-y-2">
                      <div className="text-xs text-[#64748B]">
                        {isFr ? "Aucune carte générée sur votre profil." : "No cards generated yet on your profile."}
                      </div>
                      <button
                        onClick={() => setPayTab('cards')}
                        className="px-3.5 py-2 bg-[#2563EB] text-white text-xs font-black uppercase cursor-pointer"
                      >
                        {isFr ? "Générer une Carte Immédiate →" : "Generate Virtual Card →"}
                      </button>
                    </div>
                  )
                ) : (
                  <div className="space-y-3 p-3.5 bg-[#F8FAFC] border border-[#CBD5E1]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-[#64748B] uppercase mb-1">Réseau / Marque</label>
                        <select
                          value={customBrand}
                          onChange={e => setCustomBrand(e.target.value as any)}
                          className="w-full p-2 bg-white border border-[#CBD5E1] text-xs font-bold"
                        >
                          <option value="certipay_sovereign">Certi-Pay Sovereign (MII 9 - 0% Frais)</option>
                          <option value="visa">Visa International (MII 4)</option>
                          <option value="mastercard">Mastercard World (MII 5)</option>
                          <option value="amex">American Express (MII 3)</option>
                          <option value="carte_bancaire">Carte Bancaire SEPA (MII 4)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#64748B] uppercase mb-1">Titulaire</label>
                        <input
                          type="text"
                          value={customHolderInput}
                          onChange={e => setCustomHolderInput(e.target.value)}
                          className="w-full p-2 bg-white border border-[#CBD5E1] text-xs font-bold"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#64748B] uppercase mb-1">
                        Numéro PAN (15 ou 16 chiffres conforme ISO/IEC 7812)
                      </label>
                      <input
                        type="text"
                        value={customPanInput}
                        onChange={e => setCustomPanInput(e.target.value)}
                        placeholder="ex: 9842 1045 8891 0024 ou 4532 0188 9912 3456"
                        className="w-full p-2.5 bg-white border border-[#CBD5E1] text-xs font-mono font-bold tracking-widest text-[#0F172A]"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 3. TRANSACTION DETAILS: AMOUNT & METHOD */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0F172A] uppercase mb-1.5">
                    {isFr ? "3. Montant à Payer :" : "3. Amount to Pay:"}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      min="0.50"
                      value={paymentAmount}
                      onChange={e => setPaymentAmount(Math.max(0.01, parseFloat(e.target.value) || 0))}
                      className="w-full p-3 pl-8 bg-[#F8FAFC] border border-[#CBD5E1] text-sm font-black text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                    />
                    <DollarSign className="w-4 h-4 text-[#64748B] absolute left-2.5 top-3.5" />
                    <div className="absolute right-3 top-3 text-xs font-bold text-[#2563EB]">
                      {paymentCurrency}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0F172A] uppercase mb-1.5">
                    {isFr ? "Mode d'Interaction Terminal :" : "Terminal Interaction Mode:"}
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={e => setPaymentMethod(e.target.value as any)}
                    className="w-full p-3 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-bold text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                  >
                    <option value="NFC_CONTACTLESS">Sans Contact NFC (Tap & Pay)</option>
                    <option value="CHIP_PIN">Insertion Puce EMV & Code PIN</option>
                    <option value="ECOMMERCE">Passerelle Web E-Commerce (W3C)</option>
                  </select>
                </div>
              </div>

              {/* EXECUTE ACTION BUTTON */}
              <button
                onClick={handleExecutePayment}
                disabled={isProcessingTx}
                className={`w-full py-4 text-xs font-black uppercase tracking-wider text-white shadow-md transition-all flex items-center justify-center gap-3 cursor-pointer ${
                  isProcessingTx
                    ? 'bg-slate-400 cursor-not-allowed'
                    : 'bg-[#2563EB] hover:bg-[#1D4ED8]'
                }`}
              >
                {isProcessingTx ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{isFr ? "Routage & Compensation Interbancaire en cours..." : "Routing & Mojaloop Clearing in progress..."}</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 text-amber-300" />
                    <span>{isFr ? `Autoriser & Payer ${paymentAmount} ${paymentCurrency} sur le TPE Mojaloop` : `Authorize & Settle ${paymentAmount} ${paymentCurrency} via Mojaloop`}</span>
                  </>
                )}
              </button>
            </div>

            {/* LIVE FSPIOP PROTOCOL PIPELINE MONITOR */}
            <div className="bg-white border border-[#E2E8F0] p-5 shadow-xs">
              <div className="text-xs font-black text-[#0F172A] uppercase tracking-wider mb-4 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#2563EB]" />
                  <span>{isFr ? "Pipeline d'Exécution FSPIOP v1.1 en Temps Réel" : "Real-time FSPIOP v1.1 Execution Pipeline"}</span>
                </span>
                <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 border border-emerald-200">
                  ACID SETTLEMENT
                </span>
              </div>

              <div className="space-y-3 text-xs">
                {/* Step 1 */}
                <div className={`p-3 border flex items-center justify-between transition-colors ${
                  currentTxStep >= 1 ? 'bg-blue-50/70 border-[#2563EB]' : 'bg-[#F8FAFC] border-[#E2E8F0] opacity-60'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black ${
                      currentTxStep >= 1 ? 'bg-[#2563EB] text-white' : 'bg-slate-200 text-slate-600'
                    }`}>
                      1
                    </div>
                    <div>
                      <div className="font-bold text-[#0F172A]">Terminal / Acquéreur Marchand</div>
                      <div className="text-[10px] text-[#64748B]">Lecture ISO 7812 & transmission au DFSP Acquéreur ({selectedTerminal.acquirerFspId})</div>
                    </div>
                  </div>
                  {currentTxStep >= 1 && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>

                {/* Step 2 */}
                <div className={`p-3 border flex items-center justify-between transition-colors ${
                  currentTxStep >= 2 ? 'bg-blue-50/70 border-[#2563EB]' : 'bg-[#F8FAFC] border-[#E2E8F0] opacity-60'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black ${
                      currentTxStep >= 2 ? 'bg-[#2563EB] text-white' : 'bg-slate-200 text-slate-600'
                    }`}>
                      2
                    </div>
                    <div>
                      <div className="font-bold text-[#0F172A]">Découverte & Routage ALS (GET /parties/PAN)</div>
                      <div className="text-[10px] text-[#64748B]">Résolution de l'institution émettrice via la table de routage BIN Mojaloop</div>
                    </div>
                  </div>
                  {currentTxStep >= 2 && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>

                {/* Step 3 */}
                <div className={`p-3 border flex items-center justify-between transition-colors ${
                  currentTxStep >= 3 ? 'bg-blue-50/70 border-[#2563EB]' : 'bg-[#F8FAFC] border-[#E2E8F0] opacity-60'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black ${
                      currentTxStep >= 3 ? 'bg-[#2563EB] text-white' : 'bg-slate-200 text-slate-600'
                    }`}>
                      3
                    </div>
                    <div>
                      <div className="font-bold text-[#0F172A]">Cotation Interbancaire & Paquet ILP (POST /quotes)</div>
                      <div className="text-[10px] text-[#64748B]">Calcul des frais d'interchange (0% Souverain) et empreinte SHA-256 de la condition</div>
                    </div>
                  </div>
                  {currentTxStep >= 3 && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>

                {/* Step 4 */}
                <div className={`p-3 border flex items-center justify-between transition-colors ${
                  currentTxStep >= 4 ? 'bg-blue-50/70 border-[#2563EB]' : 'bg-[#F8FAFC] border-[#E2E8F0] opacity-60'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black ${
                      currentTxStep >= 4 ? 'bg-[#2563EB] text-white' : 'bg-slate-200 text-slate-600'
                    }`}>
                      4
                    </div>
                    <div>
                      <div className="font-bold text-[#0F172A]">Grand Livre Central & Règlement Net (POST /transfers)</div>
                      <div className="text-[10px] text-[#64748B]">Réservation des positions, déblocage par Fulfillment cryptographique et compensation</div>
                    </div>
                  </div>
                  {currentTxStep >= 4 && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: TERMINAL RECEIPT & TRANSACTION AUDIT */}
          <div className="lg:col-span-5 space-y-6">
            {lastTxResult ? (
              <div className="bg-white border-2 border-[#2563EB] p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span className="font-black text-sm uppercase text-[#0F172A]">
                      {isFr ? "Ticket TPE & Preuve Cryptographique" : "POS Ticket & Cryptographic Proof"}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy(lastTxResult.receiptText, 'Ticket TPE')}
                    className="p-1.5 hover:bg-[#F1F5F9] text-[#2563EB] text-xs font-bold cursor-pointer"
                    title={isFr ? "Copier le ticket" : "Copy ticket"}
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                {/* THERMAL PAPER RECEIPT DISPLAY */}
                <div className="bg-slate-50 border border-slate-300 p-4 font-mono text-[11px] leading-tight text-slate-800 shadow-inner rounded-xs whitespace-pre overflow-x-auto">
                  {lastTxResult.receiptText}
                </div>

                {/* CRYPTOGRAPHIC AUDIT EXPANSION */}
                <div className="space-y-2 pt-2 border-t border-[#E2E8F0] text-xs">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#64748B] uppercase font-bold">Code Autorisation :</span>
                    <span className="font-black text-[#2563EB]">{lastTxResult.authorizationCode}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#64748B] uppercase font-bold">STAN / RRN :</span>
                    <span className="font-mono text-[#0F172A]">{lastTxResult.stan} / {lastTxResult.rrn}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#64748B] uppercase font-bold">Fenêtre de Netting :</span>
                    <span className="font-mono text-emerald-700 font-bold">{lastTxResult.settlementWindowId}</span>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#64748B] uppercase font-bold mb-0.5">Condition ILP (SHA-256) :</div>
                    <div className="p-2 bg-[#F8FAFC] border border-[#CBD5E1] font-mono text-[9px] break-all text-slate-700">
                      {lastTxResult.ilpCondition}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#64748B] uppercase font-bold mb-0.5">Fulfillment Interledger (Secret) :</div>
                    <div className="p-2 bg-[#F8FAFC] border border-[#CBD5E1] font-mono text-[9px] break-all text-emerald-700">
                      {lastTxResult.ilpFulfillment}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-[#E2E8F0] p-8 text-center space-y-4 shadow-xs">
                <div className="w-14 h-14 mx-auto bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] flex items-center justify-center">
                  <Terminal className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-[#0F172A] uppercase">
                    {isFr ? "Prêt pour une Transaction sur TPE" : "Ready for POS Terminal Payment"}
                  </h4>
                  <p className="text-xs text-[#64748B] mt-1 max-w-xs mx-auto">
                    {isFr
                      ? "Sélectionnez votre terminal marchand et lancez l'autorisation pour observer le routage interbancaire et générer le ticket de caisse certifié."
                      : "Select your merchant terminal and trigger authorization to watch the live interbank routing."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: INSTITUTIONS & DFSPS CONNECTÉS                                      */}
      {/* ========================================================================= */}
      {activeTab === 'dfsps' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#E2E8F0] p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-black text-[#0F172A] uppercase tracking-tight">
                {isFr ? "Répertoire des 10 Institutions Financières Membres du Hub" : "Directory of 10 Connected Financial Institutions"}
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                {isFr
                  ? "Chaque participant (DFSP) maintient un compte de règlement et un plafond net de débit auprès de Mojaloop."
                  : "Each participant (DFSP) maintains a continuous clearing position and net debit cap in the Hub."}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[#64748B] font-bold uppercase">{isFr ? "Filtrer :" : "Filter:"}</span>
              {(['ALL', 'COMMERCIAL_BANK', 'MOBILE_MONEY', 'CARD_ISSUER', 'MERCHANT_ACQUIRER'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setDfspFilter(f)}
                  className={`px-2.5 py-1 text-[11px] font-bold uppercase cursor-pointer border transition-colors ${
                    dfspFilter === f
                      ? 'bg-[#2563EB] text-white border-[#2563EB]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:bg-[#F1F5F9]'
                  }`}
                >
                  {f === 'ALL' ? (isFr ? 'Tous' : 'All') : f.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CONNECTED_DFSPS.filter(d => dfspFilter === 'ALL' || d.type === dfspFilter).map(dfsp => {
              const position = switchState.currentWindow.netPositions[dfsp.id] || 0;
              const isPositive = position >= 0;
              return (
                <div key={dfsp.id} className="bg-white border border-[#E2E8F0] p-4 shadow-xs space-y-3">
                  <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-2xl shrink-0">{dfsp.logo}</span>
                      <div className="min-w-0">
                        <h4 className="text-xs font-black text-[#0F172A] uppercase truncate">{dfsp.name}</h4>
                        <div className="text-[10px] text-[#2563EB] font-bold uppercase">{dfsp.typeFr}</div>
                      </div>
                    </div>
                    <span className="px-1.5 py-0.5 text-[9px] bg-emerald-100 text-emerald-800 font-bold border border-emerald-300 rounded-xs shrink-0">
                      {dfsp.status}
                    </span>
                  </div>

                  <p className="text-[11px] text-[#64748B] leading-relaxed line-clamp-2">
                    {isFr ? dfsp.descriptionFr : dfsp.description}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-[#E2E8F0] text-[11px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[#64748B]">{isFr ? "Territoire :" : "Country:"}</span>
                      <span className="font-bold text-[#0F172A]">{dfsp.country}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#64748B]">{isFr ? "Plafond Net Débit :" : "Net Debit Cap:"}</span>
                      <span className="font-mono font-bold text-[#0F172A]">{(dfsp.netDebitCap).toLocaleString('fr-FR')} {dfsp.currency}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#64748B]">{isFr ? "Position Actuelle :" : "Net Position:"}</span>
                      <span className={`font-mono font-black ${isPositive ? 'text-emerald-600' : 'text-blue-600'}`}>
                        {isPositive ? '+' : ''}{position.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} $
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[#64748B]">{isFr ? "Préfixes BIN routés :" : "Routing BINs:"}</span>
                      <span className="font-mono text-[10px] text-[#2563EB] font-bold">
                        {dfsp.routingBins.join(', ')}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: ANNUAIRE CENTRALISÉ ALS & ROUTAGE BIN                               */}
      {/* ========================================================================= */}
      {activeTab === 'als' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* SEARCH & QUERY TOOL */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#E2E8F0] p-5 shadow-xs space-y-4">
              <div className="border-b border-[#E2E8F0] pb-3">
                <h3 className="text-base font-black text-[#0F172A] uppercase tracking-tight flex items-center gap-2">
                  <Search className="w-4 h-4 text-[#2563EB]" />
                  <span>{isFr ? "Interrogation de l'Annuaire Centralisé (ALS)" : "Central Directory Query (ALS)"}</span>
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {isFr
                    ? "Résolvez en temps réel le DFSP de destination pour n'importe quel numéro de carte PAN conforme ISO/IEC 7812."
                    : "Lookup destination DFSP for any ISO/IEC 7812 Primary Account Number (PAN)."}
                </p>
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-bold text-[#0F172A] uppercase">
                  {isFr ? "Saisir un PAN ou Numéro de Carte :" : "Enter PAN / Card Number:"}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={alsSearchQuery}
                    onChange={e => setAlsSearchQuery(e.target.value)}
                    placeholder="ex: 9842 1000 1234 5678"
                    className="flex-1 p-3 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono font-bold tracking-widest text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                  />
                  <button
                    onClick={handleQueryAls}
                    disabled={isSearchingAls}
                    className="px-5 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider cursor-pointer shadow-xs"
                  >
                    {isSearchingAls ? (isFr ? "Recherche..." : "Querying...") : (isFr ? "Résoudre" : "Lookup")}
                  </button>
                </div>
              </div>

              {alsQueryResult && (
                <div className="p-4 bg-blue-50/60 border border-[#BFDBFE] space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-blue-200 pb-2">
                    <span className="font-black text-[#2563EB] uppercase">
                      {isFr ? "Résultat d'Annuaire Mojaloop" : "Mojaloop ALS Lookup Result"}
                    </span>
                    <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-1.5 py-0.5">
                      200 OK ({alsQueryResult.audit.latencyMs}ms)
                    </span>
                  </div>

                  <div className="space-y-1.5 text-[11px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[#64748B]">{isFr ? "Titulaire Résolu :" : "Resolved Party:"}</span>
                      <span className="font-bold text-[#0F172A]">{alsQueryResult.party?.name}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#64748B]">{isFr ? "DFSP Responsable :" : "Target DFSP:"}</span>
                      <span className="font-bold text-[#2563EB]">{alsQueryResult.dfsp?.name}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#64748B]">{isFr ? "Endpoint FSPIOP :" : "FSPIOP Endpoint:"}</span>
                      <span className="font-mono text-[10px] text-[#0F172A]">{alsQueryResult.dfsp?.endpoint}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#64748B]">{isFr ? "Niveau KYC :" : "KYC Tier:"}</span>
                      <span className="font-bold text-emerald-700">{alsQueryResult.party?.personalInfo?.kycTier}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* REGISTERED USER CARDS TABLE */}
            <div className="bg-white border border-[#E2E8F0] p-5 shadow-xs space-y-4">
              <h4 className="text-xs font-black text-[#0F172A] uppercase tracking-wider">
                {isFr ? "Vos Cartes Certi-Pay Actives Enregistrées dans l'ALS" : "Your Active Cards Registered in Mojaloop ALS"}
              </h4>
              <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] text-xs">
                {virtualCards && virtualCards.length > 0 ? (
                  virtualCards.map((c: VirtualCard) => (
                    <div key={c.id} className="p-3 hover:bg-[#F8FAFC] flex items-center justify-between">
                      <div>
                        <div className="font-bold text-[#0F172A]">{c.cardTitle}</div>
                        <div className="text-[10px] text-[#64748B] font-mono mt-0.5">{c.maskedPan} • {c.brand.toUpperCase()}</div>
                      </div>
                      <div className="text-right">
                        <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-300">
                          ACTIF SUR MOJALOOP
                        </span>
                        <div className="text-[10px] text-[#64748B] mt-0.5">{c.balance} {c.currency}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-[#64748B] uppercase text-[11px]">
                    {isFr ? "Aucune carte enregistrée." : "No cards registered."}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: BIN ROUTING TABLE */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#E2E8F0] p-5 shadow-xs space-y-4">
              <div className="border-b border-[#E2E8F0] pb-3">
                <h3 className="text-base font-black text-[#0F172A] uppercase tracking-tight">
                  {isFr ? "Table de Routage Interbancaire ISO/IEC 7812" : "ISO/IEC 7812 Interbank Routing Table"}
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {isFr
                    ? "Règles de routage automatique des préfixes IIN/BIN vers les institutions financières membres du Hub."
                    : "Routing table mapping IIN/BIN ranges to member financial institutions."}
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border border-[#E2E8F0]">
                  <thead className="bg-[#F8FAFC] border-b border-[#CBD5E1] text-[10px] text-[#475569] uppercase font-black">
                    <tr>
                      <th className="p-2.5">MII / BIN</th>
                      <th className="p-2.5">{isFr ? "Catégorie Réseau" : "Network Category"}</th>
                      <th className="p-2.5">{isFr ? "DFSP Destinataire" : "Destination DFSP"}</th>
                      <th className="p-2.5">{isFr ? "Frais Scheme" : "Scheme Fee"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] text-[11px]">
                    <tr className="bg-blue-50/50">
                      <td className="p-2.5 font-mono font-black text-[#2563EB]">984210, 940088</td>
                      <td className="p-2.5 font-bold">Certi-Pay Sovereign Network</td>
                      <td className="p-2.5 font-bold">CERTIPAY_ISSUER_DFSP</td>
                      <td className="p-2.5 font-black text-emerald-700">0.00% (GRATUIT)</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-bold">453201, 542418</td>
                      <td className="p-2.5">Visa / Mastercard Pan-Africa</td>
                      <td className="p-2.5">ECOBANK_PANAFRICA_DFSP</td>
                      <td className="p-2.5 text-[#64748B]">0.15%</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-bold">402400, 521140</td>
                      <td className="p-2.5">Citibank Global Cross-Border</td>
                      <td className="p-2.5">CITIBANK_GLOBAL_DFSP</td>
                      <td className="p-2.5 text-[#64748B]">0.15%</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-bold">491688, 552300</td>
                      <td className="p-2.5">Standard Chartered Bank EMEA</td>
                      <td className="p-2.5">STANDARD_CHARTERED_DFSP</td>
                      <td className="p-2.5 text-[#64748B]">0.15%</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-bold">497871, 497010</td>
                      <td className="p-2.5">Carte Bancaire (CB) SEPA</td>
                      <td className="p-2.5">SWAN_SEPA_DFSP</td>
                      <td className="p-2.5 text-[#64748B]">0.10%</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-mono font-bold">378282, 341234</td>
                      <td className="p-2.5">American Express Executive</td>
                      <td className="p-2.5">JPMORGAN_CHASE_DFSP</td>
                      <td className="p-2.5 text-[#64748B]">0.25%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: GRAND LIVRE CENTRAL & RÈGLEMENT NET                                */}
      {/* ========================================================================= */}
      {activeTab === 'clearing' && (
        <div className="space-y-6">
          {/* SETTLEMENT WINDOW STATUS BANNER */}
          <div className="bg-white border border-[#E2E8F0] p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#2563EB] uppercase font-black">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{isFr ? "Fenêtre de Compensation Ouverte" : "Open Settlement Window"}</span>
              </div>
              <h3 className="text-xl font-display font-black text-[#0F172A] uppercase mt-0.5">
                {switchState.currentWindow.windowId}
              </h3>
              <p className="text-xs text-[#64748B] mt-1">
                {isFr
                  ? `Ouverte le ${new Date(switchState.currentWindow.openedAt).toLocaleString('fr-FR')} • ${switchState.currentWindow.totalTransfers} opérations pour un volume brut de ${switchState.currentWindow.totalVolume.toFixed(2)} $ USD`
                  : `Opened at ${new Date(switchState.currentWindow.openedAt).toLocaleString('en-US')} • ${switchState.currentWindow.totalTransfers} transfers, ${switchState.currentWindow.totalVolume.toFixed(2)} USD volume`}
              </p>
            </div>

            <button
              onClick={handleSettleWindow}
              className="px-5 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-sm transition-colors shrink-0"
            >
              <RefreshCw className="w-4 h-4 text-white" />
              <span>{isFr ? "Clôturer & Régler la Fenêtre" : "Close & Settle Window"}</span>
            </button>
          </div>

          {/* NETTING MATRIX TABLE */}
          <div className="bg-white border border-[#E2E8F0] p-5 shadow-xs space-y-4">
            <h4 className="text-xs font-black text-[#0F172A] uppercase tracking-wider">
              {isFr ? "Matrice de Compensation Multilatérale Nette par DFSP" : "Multilateral Net Settlement Matrix per DFSP"}
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-[#E2E8F0]">
                <thead className="bg-[#F8FAFC] border-b border-[#CBD5E1] text-[10px] text-[#475569] uppercase font-black">
                  <tr>
                    <th className="p-3">{isFr ? "Institution Financière (DFSP)" : "Financial Institution"}</th>
                    <th className="p-3">{isFr ? "Rôle Interbancaire" : "Role"}</th>
                    <th className="p-3">{isFr ? "Plafond Net de Débit" : "Net Debit Cap"}</th>
                    <th className="p-3">{isFr ? "Position Nette dans le Hub" : "Net Clearing Position"}</th>
                    <th className="p-3">{isFr ? "Action de Règlement" : "Settlement Action"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {CONNECTED_DFSPS.map(dfsp => {
                    const pos = switchState.currentWindow.netPositions[dfsp.id] || 0;
                    const isPositive = pos >= 0;
                    return (
                      <tr key={dfsp.id} className="hover:bg-[#F8FAFC]">
                        <td className="p-3">
                          <div className="font-bold text-[#0F172A] flex items-center gap-2">
                            <span>{dfsp.logo}</span>
                            <span>{dfsp.name}</span>
                          </div>
                          <div className="text-[10px] text-[#64748B] font-mono mt-0.5">{dfsp.id}</div>
                        </td>
                        <td className="p-3 font-bold text-[#2563EB] text-[11px] uppercase">
                          {dfsp.typeFr}
                        </td>
                        <td className="p-3 font-mono text-[11px]">
                          {(dfsp.netDebitCap).toLocaleString('fr-FR')} {dfsp.currency}
                        </td>
                        <td className="p-3">
                          <span className={`font-mono font-black text-xs ${isPositive ? 'text-emerald-700' : 'text-blue-700'}`}>
                            {isPositive ? '+' : ''}{pos.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} $
                          </span>
                        </td>
                        <td className="p-3 text-[11px]">
                          {pos === 0 ? (
                            <span className="text-[#64748B] font-bold">Équilibré (0.00 $)</span>
                          ) : isPositive ? (
                            <span className="text-emerald-700 font-bold flex items-center gap-1">
                              <ArrowDownLeft className="w-3.5 h-3.5" />
                              <span>Crédit Banque Centrale</span>
                            </span>
                          ) : (
                            <span className="text-blue-700 font-bold flex items-center gap-1">
                              <ArrowUpRight className="w-3.5 h-3.5" />
                              <span>Débit Compte Réserve</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* REAL-TIME AUDIT LOGS INSPECTOR */}
          <div className="bg-white border border-[#E2E8F0] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black text-[#0F172A] uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#2563EB]" />
                <span>{isFr ? "Journal des Messages FSPIOP v1.1 (Inspection Technique)" : "FSPIOP v1.1 Message Log (Technical Inspector)"}</span>
              </h4>
              <span className="text-[10px] text-[#64748B] font-mono">
                {switchState.auditLogs.length} messages capturés
              </span>
            </div>

            <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] max-h-96 overflow-y-auto">
              {switchState.auditLogs.length > 0 ? (
                switchState.auditLogs.map((log: MojaloopAuditMessage) => (
                  <div
                    key={log.id}
                    onClick={() => setSelectedAuditLog(selectedAuditLog?.id === log.id ? null : log)}
                    className="p-3 hover:bg-[#F8FAFC] text-xs cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`px-1.5 py-0.5 text-[9px] font-mono font-black rounded-xs ${
                          log.method === 'GET'
                            ? 'bg-blue-100 text-blue-800'
                            : log.method === 'POST'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {log.method}
                        </span>
                        <span className="font-mono text-[#0F172A] font-bold truncate">{log.path}</span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-[10px] text-emerald-600 font-bold">{log.statusCode}</span>
                        <span className="text-[10px] text-[#64748B] font-mono">{log.latencyMs}ms</span>
                        <span className="text-[10px] text-[#64748B]">{new Date(log.timestamp).toLocaleTimeString()}</span>
                      </div>
                    </div>

                    {selectedAuditLog?.id === log.id && (
                      <div className="mt-3 p-3 bg-slate-900 text-slate-100 font-mono text-[10px] rounded-xs space-y-2">
                        <div className="text-slate-400">TRACE ID: {log.traceId} • FROM: {log.fromFsp} → TO: {log.toFsp}</div>
                        <div>
                          <div className="text-slate-400 mb-1">REQUEST PAYLOAD:</div>
                          <pre className="text-emerald-400 overflow-x-auto">{JSON.stringify(log.requestPayload, null, 2)}</pre>
                        </div>
                        <div>
                          <div className="text-slate-400 mb-1">RESPONSE PAYLOAD:</div>
                          <pre className="text-cyan-300 overflow-x-auto">{JSON.stringify(log.responsePayload, null, 2)}</pre>
                        </div>
                        {log.cryptographicCondition && (
                          <div className="text-amber-300 break-all">
                            ILP CONDITION: {log.cryptographicCondition}
                          </div>
                        )}
                        {log.cryptographicFulfillment && (
                          <div className="text-emerald-300 break-all">
                            ILP FULFILLMENT: {log.cryptographicFulfillment}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-xs text-[#64748B] uppercase">
                  {isFr ? "Aucun message FSPIOP capturé pour l'instant. Lancez une transaction sur un TPE." : "No FSPIOP messages logged yet. Run a payment on the POS terminal."}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
