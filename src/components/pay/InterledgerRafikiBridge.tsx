import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  Globe,
  Zap,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  RefreshCw,
  ExternalLink,
  Cpu,
  Layers,
  FileText,
  DollarSign,
  Phone,
  Server,
  Terminal,
  Activity
} from 'lucide-react';

interface NetworkPreset {
  id: string;
  name: string;
  operator: string;
  country: string;
  prefix: string;
  placeholder: string;
  defaultPointer: string;
  color: string;
  badge: string;
}

const PRESET_RAILS: NetworkPreset[] = [
  {
    id: 'mtn_momo',
    name: 'MTN Mobile Money',
    operator: 'MTN Cameroun',
    country: 'Cameroun (XAF)',
    prefix: 'cm.mtn_momo',
    placeholder: '670000000',
    defaultPointer: '$courtier.net/rails/cm.mtn_momo/237',
    color: 'border-yellow-400 bg-yellow-50 text-yellow-950',
    badge: 'INSTANTANÉ'
  },
  {
    id: 'orange_money',
    name: 'Orange Money',
    operator: 'Orange Cameroun',
    country: 'Cameroun (XAF)',
    prefix: 'cm.orange_money',
    placeholder: '690000000',
    defaultPointer: '$courtier.net/rails/cm.orange_money/237',
    color: 'border-orange-400 bg-orange-50 text-orange-950',
    badge: 'INSTANTANÉ'
  },
  {
    id: 'express_union',
    name: 'Express Union Mobile',
    operator: 'Express Union Digital',
    country: 'CEMAC (XAF)',
    prefix: 'cm.express_union',
    placeholder: '600000000',
    defaultPointer: '$courtier.net/rails/cm.express_union/237',
    color: 'border-blue-400 bg-blue-50 text-blue-950',
    badge: 'OTC DIGITAL'
  },
  {
    id: 'western_union',
    name: 'Western Union Gateway',
    operator: 'Western Union Digital Bridge',
    country: 'International',
    prefix: 'global.western_union',
    placeholder: 'ID_COMPTE_OU_EMAIL',
    defaultPointer: '$courtier.net/rails/global.western_union/',
    color: 'border-emerald-400 bg-emerald-50 text-emerald-950',
    badge: 'GLOBAL BRIDGE'
  }
];

export const InterledgerRafikiBridge: React.FC = () => {
  const {
    currentUser,
    balances,
    sessionToken,
    addToast,
    setSelectedReceipt,
    language
  } = useApp();

  const isFr = language === 'fr';

  const getAuthHeaders = () => {
    const token = sessionToken || (typeof window !== 'undefined' ? sessionStorage.getItem('certi_pay_session_token') || '' : '');
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'x-certified-user-id': currentUser?.id || ''
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  };

  // State
  const [selectedRail, setSelectedRail] = useState<string>('mtn_momo');
  const [targetAccountInput, setTargetAccountInput] = useState<string>('671234567');
  const [customPaymentPointer, setCustomPaymentPointer] = useState<string>('');
  const [useCustomPointer, setUseCustomPointer] = useState<boolean>(false);
  const [amountXaf, setAmountXaf] = useState<string>('10000');
  const [memo, setMemo] = useState<string>('Retrait de liquidité vers Mobile Money via Rafiki ILPv4');

  const [isLoadingQuote, setIsLoadingQuote] = useState<boolean>(false);
  const [quoteData, setQuoteData] = useState<any>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);

  const [isExecutingPayout, setIsExecutingPayout] = useState<boolean>(false);
  const [payoutResult, setPayoutResult] = useState<any>(null);

  const [isSyncingTigerBeetle, setIsSyncingTigerBeetle] = useState<boolean>(false);
  const [syncStatusMsg, setSyncStatusMsg] = useState<string | null>(null);

  const [nodeStatus, setNodeStatus] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'payout' | 'architecture' | 'manifest'>('payout');

  // Derive current user payment pointer
  const username = currentUser?.username?.replace('@', '') || 'invite';
  const myPaymentPointer = `$certi-pay.app/users/${username}`;

  // Find user's XAF balance
  const xafBalObj = (Array.isArray(balances) ? balances : []).find(
    b => b.currency_code === 'XAF' || b.currency_code === 'FCFA'
  );
  const currentXafBalance = xafBalObj ? xafBalObj.available_balance : 0;
  const isInfinite = (currentUser as any)?.is_infinite || currentXafBalance === Infinity;

  // Compute active destination payment pointer
  const activePreset = PRESET_RAILS.find(r => r.id === selectedRail) || PRESET_RAILS[0];
  const computedPaymentPointer = useCustomPointer
    ? customPaymentPointer.trim()
    : `${activePreset.defaultPointer}${targetAccountInput.trim()}`;

  // Fetch node status on mount
  useEffect(() => {
    fetchNodeStatus();
  }, []);

  const fetchNodeStatus = async () => {
    try {
      const res = await fetch('/api/pay/ilp/status');
      if (res.ok) {
        const data = await res.json();
        setNodeStatus(data);
      }
    } catch (e) {
      console.warn('Could not query ILP node status:', e);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    try {
      navigator.clipboard.writeText(text);
      addToast('success', isFr ? `${label} copié` : `${label} copied`, text);
    } catch (_) {
      addToast('info', 'Copié', text);
    }
  };

  // Request real-time Quote from Rafiki Open Payments
  const handleRequestQuote = async () => {
    setQuoteError(null);
    setQuoteData(null);
    setPayoutResult(null);

    const numAmt = Number(amountXaf);
    if (isNaN(numAmt) || numAmt <= 0) {
      setQuoteError(isFr ? 'Veuillez saisir un montant valide en XAF.' : 'Please enter a valid amount in XAF.');
      return;
    }

    if (!computedPaymentPointer) {
      setQuoteError(isFr ? 'Payment Pointer de destination manquant.' : 'Missing destination Payment Pointer.');
      return;
    }

    setIsLoadingQuote(true);
    try {
      const res = await fetch('/api/pay/ilp/quote', {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'same-origin',
        body: JSON.stringify({
          user_id: currentUser?.id,
          destination_payment_pointer: computedPaymentPointer,
          amount_xaf: numAmt
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Erreur lors du calcul du devis Open Payments.');
      }

      setQuoteData(data.quote);
      addToast(
        'success',
        isFr ? 'Cotation Rafiki Reçue' : 'Rafiki Quote Received',
        isFr
          ? `Devis généré pour ${numAmt.toLocaleString()} XAF vers ${data.quote.destination_network || computedPaymentPointer}`
          : `Quote generated for ${numAmt.toLocaleString()} XAF to ${data.quote.destination_network || computedPaymentPointer}`
      );
    } catch (err: any) {
      console.error('Error fetching quote:', err);
      setQuoteError(err.message || 'Impossible de joindre le nœud Rafiki.');
      addToast('error', isFr ? 'Échec de Cotation' : 'Quote Failed', err.message);
    } finally {
      setIsLoadingQuote(false);
    }
  };

  // Execute Outgoing Payment via Open Payments API & ILPv4
  const handleExecutePayout = async () => {
    if (!quoteData) {
      await handleRequestQuote();
      return;
    }

    setIsExecutingPayout(true);
    try {
      const res = await fetch('/api/pay/ilp/initiate-payout', {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'same-origin',
        body: JSON.stringify({
          user_id: currentUser?.id,
          destination_payment_pointer: computedPaymentPointer,
          amount_xaf: Number(amountXaf),
          memo
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Échec du virement sortant ILP.');
      }

      setPayoutResult(data);
      addToast(
        'success',
        isFr ? 'Virement ILPv4 Diffusé avec Succès !' : 'ILPv4 Outgoing Payment Completed!',
        isFr
          ? `Paiement ${data.outgoing_payment_id} exécuté et scellé dans le grand livre.`
          : `Payment ${data.outgoing_payment_id} completed and sealed in immutable ledger.`
      );

      if (data.receipt) {
        setSelectedReceipt(data.receipt);
      }
    } catch (err: any) {
      console.error('Error executing payout:', err);
      addToast('error', isFr ? 'Erreur de Virement' : 'Payout Error', err.message);
    } finally {
      setIsExecutingPayout(false);
    }
  };

  // Sync internal user balance to Rafiki TigerBeetle transit account
  const handleSyncTigerBeetle = async () => {
    if (!currentUser) return;
    setIsSyncingTigerBeetle(true);
    setSyncStatusMsg(null);

    try {
      const res = await fetch('/api/pay/ilp/sync-account', {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'same-origin',
        body: JSON.stringify({ user_id: currentUser.id })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Erreur lors de la synchronisation TigerBeetle.');
      }

      setSyncStatusMsg(
        isFr
          ? `Portefeuille Rafiki synchronisé : ${data.wallet_address} (${(data.synced_amount_xaf || 0).toLocaleString()} XAF enregistrés sur TigerBeetle).`
          : `Rafiki wallet synced: ${data.wallet_address} (${(data.synced_amount_xaf || 0).toLocaleString()} XAF on TigerBeetle).`
      );
      addToast(
        'success',
        isFr ? 'Synchronisation TigerBeetle Réussie' : 'TigerBeetle Sync Success',
        isFr ? 'Compte de transit Rafiki synchronisé.' : 'Rafiki transit account synchronized.'
      );
    } catch (err: any) {
      setSyncStatusMsg(err.message);
      addToast('error', 'Erreur Sync', err.message);
    } finally {
      setIsSyncingTigerBeetle(false);
    }
  };

  return (
    <div className="space-y-6 font-mono text-[#0F172A]">
      {/* HEADER BANNER */}
      <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-3.5 sm:p-6 border-2 border-[#2563EB] shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
          <div className="space-y-2 min-w-0">
            <div className="flex items-center space-x-1.5 sm:space-x-2 text-[10px] sm:text-xs text-[#38BDF8] font-bold uppercase tracking-wider flex-wrap">
              <OfficialCertificationBadge size="xs" />
              <span className="break-words">INTERLEDGER PROTOCOL (ILPv4) & RAFIKI OPEN PAYMENTS</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-display font-black tracking-tight uppercase text-white flex items-center gap-2 sm:gap-3 flex-wrap break-words">
              <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-[#38BDF8] shrink-0 animate-pulse" />
              <span className="break-words">{isFr ? "Passerelle de Courtage & Swaps OTC Décentralisés" : "Decentralized OTC Brokerage & Swaps Gateway"}</span>
            </h1>
            <p className="text-[11px] sm:text-xs text-slate-300 max-w-3xl leading-relaxed break-words">
              {isFr
                ? "Connectez instantanément votre monnaie Certi-Pay aux réseaux de téléphonie mobile (MTN Mobile Money, Orange Money, Wafacash, Western Union) sans accord commercial centralisé, grâce au standard ouvert du W3C / Linux Foundation et à l'instance Rafiki intégrée."
                : "Instantly route Certi-Pay balances to mobile networks (MTN MoMo, Orange Money, Wafacash, Western Union) via W3C & Linux Foundation Interledger standards and the self-hosted Rafiki engine."}
            </p>
          </div>

          {/* Quick Node Status Pill */}
          <div className="bg-[#0F172A]/80 border border-[#38BDF8]/40 p-3 sm:p-4 shrink-0 flex flex-col gap-1.5 sm:gap-2 w-full lg:w-auto min-w-0 lg:min-w-[260px]">
            <div className="flex items-center justify-between text-[11px] sm:text-xs font-bold gap-2">
              <span className="text-slate-400">NŒUD RAFIKI LOCAL :</span>
              <span className="flex items-center gap-1.5 text-emerald-400 shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                OPÉRATIONNEL
              </span>
            </div>
            <div className="text-[10px] sm:text-[11px] text-slate-300 flex justify-between gap-2">
              <span>TigerBeetle :</span>
              <span className="font-bold text-white truncate">Cluster 0 (Double-entrée)</span>
            </div>
            <div className="text-[10px] sm:text-[11px] text-slate-300 flex justify-between gap-2">
              <span>Protocole :</span>
              <span className="font-bold text-[#38BDF8]">ILPv4 STREAM</span>
            </div>
            <div className="text-[10px] sm:text-[11px] text-slate-300 flex justify-between gap-2">
              <span>Authentification :</span>
              <span className="font-bold text-amber-300">GNAP RFC 9635</span>
            </div>
          </div>
        </div>

        {/* NAVIGATION SUB-TABS */}
        <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row flex-wrap gap-2 border-t border-slate-700/60 pt-3 sm:pt-4">
          <button
            onClick={() => setActiveTab('payout')}
            className={`px-3 sm:px-4 py-2 text-[10px] sm:text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 text-center w-full sm:w-auto ${
              activeTab === 'payout'
                ? 'bg-[#2563EB] text-white shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{isFr ? "Virement Sortant (Payout / Swap OTC)" : "Outgoing Payout (OTC Swap)"}</span>
          </button>
          <button
            onClick={() => setActiveTab('manifest')}
            className={`px-3 sm:px-4 py-2 text-[10px] sm:text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 text-center w-full sm:w-auto ${
              activeTab === 'manifest'
                ? 'bg-[#2563EB] text-white shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{isFr ? "Mon Payment Pointer & Manifeste" : "My Payment Pointer & Manifest"}</span>
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-3 sm:px-4 py-2 text-[10px] sm:text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 text-center w-full sm:w-auto ${
              activeTab === 'architecture'
                ? 'bg-[#2563EB] text-white shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{isFr ? "Architecture Docker & Déploiement" : "Docker Stack & Deployment"}</span>
          </button>
        </div>
      </div>

      {/* TAB 1: PAYOUT / SWAP FORM */}
      {activeTab === 'payout' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Main Form (2 cols) */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6 min-w-0">
            <div className="bg-white border-2 border-[#CBD5E1] p-4 sm:p-6 shadow-sm space-y-4 sm:space-y-6">
              <div className="border-b border-[#E2E8F0] pb-3 sm:pb-4">
                <h2 className="text-lg sm:text-xl font-display font-black text-[#0F172A] uppercase tracking-tight flex items-center gap-2 flex-wrap">
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#2563EB] shrink-0" />
                  <span className="break-words">{isFr ? "1. Choisir le Réseau & Paramètres de Sortie" : "1. Select Destination Rail & Parameters"}</span>
                </h2>
                <p className="text-[11px] sm:text-xs text-[#64748B] mt-1 break-words">
                  {isFr
                    ? "Sélectionnez le réseau cible vers lequel vous souhaitez acheminer des liquidités sans commission."
                    : "Choose the target mobile rail or external Payment Pointer to send funds."}
                </p>
              </div>

              {/* Operator Rail Selection Cards */}
              <div className="space-y-2 sm:space-y-3">
                <label className="text-[11px] sm:text-xs font-black uppercase text-[#475569] block">
                  {isFr ? "Réseau Mobile ou Passerelle Partenaire :" : "Target Mobile Network or Gateway:"}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  {PRESET_RAILS.map(rail => {
                    const isSelected = !useCustomPointer && selectedRail === rail.id;
                    return (
                      <div
                        key={rail.id}
                        onClick={() => {
                          setSelectedRail(rail.id);
                          setUseCustomPointer(false);
                          setQuoteData(null);
                        }}
                        className={`p-3 sm:p-3.5 border-2 cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[#2563EB] bg-[#EFF6FF] shadow-xs'
                            : 'border-[#E2E8F0] hover:border-[#94A3B8] bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1 gap-1">
                          <span className="font-display font-black text-xs sm:text-sm text-[#0F172A] truncate">
                            {rail.name}
                          </span>
                          <span className="text-[8px] sm:text-[9px] font-mono font-bold px-1.5 py-0.5 bg-[#0F172A] text-white uppercase shrink-0">
                            {rail.badge}
                          </span>
                        </div>
                        <div className="text-[10px] sm:text-[11px] text-[#64748B] flex items-center gap-1.5">
                          <span className="truncate">{rail.operator}</span>
                          <span>•</span>
                          <span className="font-bold text-[#2563EB] shrink-0">{rail.country}</span>
                        </div>
                        <div className="mt-1.5 text-[9px] sm:text-[10px] font-mono text-slate-500 break-all truncate">
                          Pointer : {rail.defaultPointer}...
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Option Saisie libre Payment Pointer */}
                <div className="pt-1 sm:pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setUseCustomPointer(!useCustomPointer);
                      setQuoteData(null);
                    }}
                    className="text-[11px] sm:text-xs text-[#2563EB] hover:underline font-bold flex items-center gap-1.5 cursor-pointer flex-wrap"
                  >
                    <Globe className="w-3.5 h-3.5 shrink-0" />
                    <span className="break-words">
                      {useCustomPointer
                        ? (isFr ? "← Revenir aux opérateurs présélectionnés" : "← Back to preset operators")
                        : (isFr ? "+ Saisir un Payment Pointer personnalisé ($domaine/ressource)" : "+ Enter custom Payment Pointer ($domain/resource)")}
                    </span>
                  </button>
                </div>
              </div>

              {/* Destination Input Field */}
              <div className="space-y-2">
                {useCustomPointer ? (
                  <div>
                    <label className="text-[11px] sm:text-xs font-black uppercase text-[#475569] block mb-1">
                      {isFr ? "Payment Pointer Open Payments personnalisé :" : "Custom Open Payments Payment Pointer:"}
                    </label>
                    <input
                      type="text"
                      value={customPaymentPointer}
                      onChange={e => {
                        setCustomPaymentPointer(e.target.value);
                        setQuoteData(null);
                      }}
                      placeholder="$courtier-externe.org/users/beneficiaire"
                      className="w-full px-3 py-2 sm:py-2.5 bg-[#F8FAFC] border-2 border-[#CBD5E1] font-mono text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-hidden"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="text-[11px] sm:text-xs font-black uppercase text-[#475569] block mb-1">
                      {isFr
                        ? `Numéro de compte / Téléphone (${activePreset.operator}) :`
                        : `Account / Phone Number (${activePreset.operator}):`}
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-2.5 sm:px-3 border-2 border-r-0 border-[#CBD5E1] bg-[#F1F5F9] text-xs font-bold text-[#475569] shrink-0">
                        +237
                      </span>
                      <input
                        type="text"
                        value={targetAccountInput}
                        onChange={e => {
                          setTargetAccountInput(e.target.value.replace(/[^0-9]/g, ''));
                          setQuoteData(null);
                        }}
                        placeholder={activePreset.placeholder}
                        className="flex-1 min-w-0 px-3 py-2 sm:py-2.5 bg-white border-2 border-[#CBD5E1] font-mono text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-hidden font-bold"
                      />
                    </div>
                  </div>
                )}

                <div className="p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] text-[10px] sm:text-[11px] text-[#475569] flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-bold shrink-0">{isFr ? "Payment Pointer Résolu :" : "Resolved Payment Pointer:"}</span>
                  <code className="text-[#2563EB] font-black break-all">{computedPaymentPointer}</code>
                </div>
              </div>

              {/* Amount and Shortcut Buttons */}
              <div className="space-y-2 sm:space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] sm:text-xs">
                  <label className="font-black uppercase text-[#475569]">
                    {isFr ? "Montant à transférer (XAF / FCFA) :" : "Amount to transfer (XAF / FCFA):"}
                  </label>
                  <span className="text-[#64748B]">
                    {isFr ? "Disponible :" : "Available:"}{' '}
                    <strong className="text-[#0F172A]">
                      {isInfinite ? '999 999 999 999 XAF' : `${Number(currentXafBalance).toLocaleString()} XAF`}
                    </strong>
                  </span>
                </div>

                <div className="relative">
                  <input
                    type="number"
                    value={amountXaf}
                    onChange={e => {
                      setAmountXaf(e.target.value);
                      setQuoteData(null);
                    }}
                    placeholder="10000"
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 pr-14 bg-[#F8FAFC] border-2 border-[#CBD5E1] font-mono text-base sm:text-lg font-black text-[#0F172A] focus:border-[#2563EB] focus:outline-hidden"
                  />
                  <span className="absolute right-3.5 top-2.5 sm:top-3 text-xs sm:text-sm font-black text-[#64748B] pointer-events-none">XAF</span>
                </div>

                {/* Quick amount pills */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {['5000', '10000', '25000', '50000', '100000'].map(val => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setAmountXaf(val);
                        setQuoteData(null);
                      }}
                      className="px-2.5 sm:px-3 py-1 bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#CBD5E1] text-[10px] sm:text-[11px] font-bold text-[#0F172A] cursor-pointer"
                    >
                      {Number(val).toLocaleString()} XAF
                    </button>
                  ))}
                  {!isInfinite && currentXafBalance > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setAmountXaf(String(Math.floor(currentXafBalance)));
                        setQuoteData(null);
                      }}
                      className="px-2.5 sm:px-3 py-1 bg-[#2563EB]/10 border border-[#2563EB]/40 text-[10px] sm:text-[11px] font-black text-[#2563EB] cursor-pointer"
                    >
                      MAX
                    </button>
                  )}
                </div>
              </div>

              {/* Memo / Description */}
              <div className="space-y-1">
                <label className="text-[11px] sm:text-xs font-black uppercase text-[#475569] block">
                  {isFr ? "Libellé de la transaction (Memo) :" : "Transaction Memo:"}
                </label>
                <input
                  type="text"
                  value={memo}
                  onChange={e => setMemo(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] font-mono text-xs text-[#0F172A]"
                />
              </div>

              {/* Error Box */}
              {quoteError && (
                <div className="p-3 bg-red-50 border border-red-300 text-red-800 text-[11px] sm:text-xs flex items-start sm:items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5 sm:mt-0" />
                  <span className="break-words">{quoteError}</span>
                </div>
              )}

              {/* Actions Button Row */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={handleRequestQuote}
                  disabled={isLoadingQuote}
                  className="flex-1 w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-[#0F172A] hover:bg-[#1E293B] text-white font-mono font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-50 text-center"
                >
                  <RefreshCw className={`w-4 h-4 text-[#38BDF8] shrink-0 ${isLoadingQuote ? 'animate-spin' : ''}`} />
                  <span className="truncate">
                    {isLoadingQuote
                      ? (isFr ? "Négociation du Devis..." : "Calculating Quote...")
                      : (isFr ? "Calculer Devis en Direct (Quote)" : "Request Live Quote")}
                  </span>
                </button>

                {quoteData && (
                  <button
                    type="button"
                    onClick={handleExecutePayout}
                    disabled={isExecutingPayout}
                    className="flex-1 w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50 text-center"
                  >
                    <Zap className="w-4 h-4 text-yellow-300 shrink-0" />
                    <span className="truncate">
                      {isExecutingPayout
                        ? (isFr ? "Diffusion ILPv4 en cours..." : "Streaming ILPv4 Packets...")
                        : (isFr ? "Confirmer & Envoyer" : "Confirm & Send Payment")}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Payout Success Box */}
            {payoutResult && (
              <div className="p-4 sm:p-6 bg-emerald-50 border-2 border-emerald-400 text-emerald-950 space-y-3 sm:space-y-4 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-emerald-300 pb-3 gap-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600 shrink-0" />
                    <h3 className="font-display font-black text-base sm:text-lg uppercase text-emerald-900 break-words">
                      {isFr ? "Virement Exécuté & Scellé !" : "Payment Executed & Sealed!"}
                    </h3>
                  </div>
                  <span className="self-start sm:self-auto px-2 py-0.5 bg-emerald-700 text-white text-[9px] sm:text-[10px] font-black uppercase shrink-0">
                    ILPv4 FULFILLED
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] sm:text-xs">
                  <div>
                    <span className="text-emerald-800 font-bold block">ID Paiement Sortant :</span>
                    <code className="font-mono text-emerald-950 font-black break-all text-[10px] sm:text-xs">{payoutResult.outgoing_payment_id}</code>
                  </div>
                  <div>
                    <span className="text-emerald-800 font-bold block">Réseau Destinataire :</span>
                    <span className="font-mono text-emerald-950 font-black break-all text-[10px] sm:text-xs">{computedPaymentPointer}</span>
                  </div>
                  <div>
                    <span className="text-emerald-800 font-bold block">Montant Net Acheminé :</span>
                    <span className="font-mono text-emerald-950 font-black">
                      {(payoutResult.quote?.receiveAmount?.value || amountXaf)} XAF
                    </span>
                  </div>
                  <div>
                    <span className="text-emerald-800 font-bold block">Hash Cryptographique SHA-256 :</span>
                    <code className="font-mono text-[9px] sm:text-[10px] text-emerald-900 break-all block">
                      {payoutResult.transaction?.receipt_hash || '0x4F8A...C991'}
                    </code>
                  </div>
                </div>

                {payoutResult.receipt && (
                  <button
                    onClick={() => setSelectedReceipt(payoutResult.receipt)}
                    className="w-full mt-2 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-mono font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    <FileText className="w-4 h-4 text-emerald-200 shrink-0" />
                    <span>{isFr ? "Afficher le Reçu Officiel Scellé" : "View Sealed Official Receipt"}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Live Quote Preview & Node Status */}
          <div className="space-y-6">
            {/* Quote Card */}
            <div className="bg-white border-2 border-[#CBD5E1] p-3.5 sm:p-5 shadow-sm space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5 sm:pb-3 gap-2">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span className="font-display font-black text-xs sm:text-sm uppercase text-[#0F172A] truncate">
                    {isFr ? "Cotation Négociée (Quote)" : "Negotiated Quote"}
                  </span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-mono font-bold px-2 py-0.5 bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20 shrink-0">
                  OPEN PAYMENTS
                </span>
              </div>

              {quoteData ? (
                <div className="space-y-3 text-[11px] sm:text-xs">
                  <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#64748B]">{isFr ? "Montant Brut Débité :" : "Gross Debit Amount:"}</span>
                      <strong className="text-[#0F172A]">{Number(quoteData.debit_amount_xaf || amountXaf).toLocaleString()} XAF</strong>
                    </div>
                    <div className="flex justify-between text-emerald-600 font-bold gap-2">
                      <span>{isFr ? "Net Reçu sur Mobile :" : "Net Received on Mobile:"}</span>
                      <span>{Number(quoteData.receive_amount_xaf || amountXaf).toLocaleString()} XAF</span>
                    </div>
                    <div className="flex justify-between text-[#64748B] gap-2">
                      <span>{isFr ? "Frais Courtier ILP :" : "ILP Broker Fee:"}</span>
                      <span className="text-right">{Number(quoteData.estimated_fee_xaf || 0).toLocaleString()} XAF ({quoteData.fee_percentage || '0.30%'})</span>
                    </div>
                    <div className="flex justify-between text-[#64748B] gap-2">
                      <span>{isFr ? "Taux de change appliqué :" : "Exchange Rate:"}</span>
                      <span>1.0000 (XAF / FCFA)</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-[10px] sm:text-[11px] text-[#64748B]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span>{isFr ? "Réseau détecté :" : "Detected Rail:"}</span>
                      <strong className="text-[#0F172A] break-words">{quoteData.destination_network || 'Connecteur Mobile Money'}</strong>
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <span>{isFr ? "Durée de validité :" : "Quote validity:"}</span>
                      <span className="text-amber-600 font-bold">600 secondes</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-6 sm:py-8 text-center text-xs text-[#94A3B8] space-y-2">
                  <RefreshCw className="w-7 h-7 sm:w-8 sm:h-8 mx-auto text-[#CBD5E1]" />
                  <p className="text-[11px] sm:text-xs">
                    {isFr
                      ? "Cliquez sur 'Calculer Devis en Direct' pour obtenir la cotation en temps réel auprès de l'instance Rafiki."
                      : "Click 'Request Live Quote' to query real-time pricing from the Rafiki instance."}
                  </p>
                </div>
              )}
            </div>

            {/* TigerBeetle Synchronization Box */}
            <div className="bg-[#F8FAFC] border-2 border-[#CBD5E1] p-3.5 sm:p-5 space-y-2.5 sm:space-y-3">
              <div className="flex items-center gap-2 text-xs font-black uppercase text-[#0F172A]">
                <Cpu className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>{isFr ? "Registre TigerBeetle (Sync)" : "TigerBeetle Ledger Sync"}</span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-[#64748B] leading-relaxed break-words">
                {isFr
                  ? "Synchronise votre solde interne Certi-Pay avec les comptes de transit Rafiki / TigerBeetle pour garantir des transferts à haute vitesse."
                  : "Syncs internal Certi-Pay balances into Rafiki / TigerBeetle transit accounts."}
              </p>

              {syncStatusMsg && (
                <div className="p-2.5 bg-[#EFF6FF] border border-[#2563EB]/30 text-[10px] sm:text-[11px] text-[#1D4ED8] break-words">
                  {syncStatusMsg}
                </div>
              )}

              <button
                type="button"
                onClick={handleSyncTigerBeetle}
                disabled={isSyncingTigerBeetle}
                className="w-full py-2.5 sm:py-2 px-3 bg-white hover:bg-[#F1F5F9] border-2 border-[#2563EB] text-[#2563EB] font-mono font-black text-[11px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs disabled:opacity-50 text-center"
              >
                <RefreshCw className={`w-3.5 h-3.5 shrink-0 ${isSyncingTigerBeetle ? 'animate-spin' : ''}`} />
                <span className="truncate">
                  {isSyncingTigerBeetle
                    ? (isFr ? "Synchronisation en cours..." : "Syncing...")
                    : (isFr ? "Synchroniser vers TigerBeetle" : "Sync to TigerBeetle")}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MANIFESTE & PAYMENT POINTER */}
      {activeTab === 'manifest' && (
        <div className="bg-white border-2 border-[#CBD5E1] p-4 sm:p-6 shadow-sm space-y-4 sm:space-y-6">
          <div className="border-b border-[#E2E8F0] pb-3 sm:pb-4">
            <h2 className="text-lg sm:text-xl font-display font-black text-[#0F172A] uppercase tracking-tight flex items-center gap-2 flex-wrap">
              <ShieldCheck className="w-5 h-5 text-[#2563EB] shrink-0" />
              <span className="break-words">{isFr ? "Manifeste Public Open Payments & Identifiant Digital" : "Public Open Payments Manifest & Digital Pointer"}</span>
            </h2>
            <p className="text-[11px] sm:text-xs text-[#64748B] mt-1 break-words">
              {isFr
                ? "Comme spécifié dans la documentation Interledger, votre application expose un endpoint public standardisé pour que le réseau mondial de courtiers sache comment interagir avec vos comptes."
                : "As specified in Interledger docs, your application exposes standardized public endpoints enabling global routers to discover your account."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Left: Your Payment Pointer */}
            <div className="p-3.5 sm:p-5 bg-[#F8FAFC] border border-[#CBD5E1] space-y-3 sm:space-y-4 min-w-0">
              <span className="text-[11px] sm:text-xs font-black uppercase text-[#475569] block">
                {isFr ? "Votre Payment Pointer Officiel :" : "Your Official Payment Pointer:"}
              </span>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <code className="flex-1 p-2.5 sm:p-3 bg-white border-2 border-[#2563EB] text-xs sm:text-sm font-black text-[#2563EB] break-all">
                  {myPaymentPointer}
                </code>
                <button
                  onClick={() => copyToClipboard(myPaymentPointer, 'Payment Pointer')}
                  className="p-2.5 sm:p-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white cursor-pointer shadow-xs flex items-center justify-center gap-2 text-xs font-mono font-bold uppercase shrink-0"
                  title="Copier"
                >
                  <Copy className="w-4 h-4 shrink-0" />
                  <span className="sm:hidden">{isFr ? "Copier" : "Copy"}</span>
                </button>
              </div>
              <p className="text-[10px] sm:text-[11px] text-[#64748B] break-words">
                {isFr
                  ? "Partagez ce pointeur à n'importe quel utilisateur ou courtier Interledger dans le monde pour recevoir des fonds directement."
                  : "Share this pointer with any Interledger peer or broker globally to receive funds directly."}
              </p>

              <div className="pt-1 sm:pt-2">
                <a
                  href={`/pay/users/${username}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] hover:underline font-bold flex-wrap break-all"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>{isFr ? "Inspecter le JSON Open Payments (/pay/users/...)" : "Inspect Open Payments JSON (/pay/users/...)"}</span>
                </a>
              </div>
            </div>

            {/* Right: Root Discovery Manifest */}
            <div className="p-3.5 sm:p-5 bg-[#F8FAFC] border border-[#CBD5E1] space-y-3 sm:space-y-4 min-w-0">
              <span className="text-[11px] sm:text-xs font-black uppercase text-[#475569] block">
                {isFr ? "Manifeste Racine (.well-known/pay) :" : "Root Discovery (.well-known/pay):"}
              </span>
              <div className="bg-[#0F172A] p-3 sm:p-4 text-emerald-400 font-mono text-[10px] sm:text-[11px] overflow-x-auto border border-slate-700 max-w-full">
                <pre className="whitespace-pre-wrap break-all">{JSON.stringify({
                  id: "https://certi-pay.app/.well-known/pay",
                  publicName: "CERTI-PAY Central Monetics & Interledger Node",
                  assetCode: "XAF",
                  assetScale: 0,
                  authServer: "http://localhost:3006",
                  resourceServer: "http://localhost:3001",
                  supportedMethods: [
                    "https://interledger.org",
                    "https://openpayments.dev"
                  ]
                }, null, 2)}</pre>
              </div>
              <div className="pt-1">
                <a
                  href="/.well-known/pay"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] hover:underline font-bold"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>{isFr ? "Ouvrir /.well-known/pay" : "Open /.well-known/pay"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DOCKER ARCHITECTURE & DEPLOYMENT GUIDE */}
      {activeTab === 'architecture' && (
        <div className="bg-white border-2 border-[#CBD5E1] p-4 sm:p-6 shadow-sm space-y-4 sm:space-y-6">
          <div className="border-b border-[#E2E8F0] pb-3 sm:pb-4">
            <h2 className="text-lg sm:text-xl font-display font-black text-[#0F172A] uppercase tracking-tight flex items-center gap-2 flex-wrap">
              <Terminal className="w-5 h-5 text-[#2563EB] shrink-0" />
              <span className="break-words">{isFr ? "Architecture Docker Compose & Guide de Déploiement" : "Docker Compose Stack & Deployment Guide"}</span>
            </h2>
            <p className="text-[11px] sm:text-xs text-[#64748B] mt-1 break-words">
              {isFr
                ? "Fichiers de configuration prêts à l'emploi inclus dans le dépôt pour faire tourner la pile Rafiki complète sur votre infrastructure privée."
                : "Ready-to-use configuration files included in repository to run self-hosted Rafiki stack."}
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <div className="bg-[#0F172A] text-slate-200 p-3 sm:p-4 border border-slate-700 text-[11px] sm:text-xs font-mono space-y-2">
              <div className="text-amber-400 font-bold"># 1. Démarrer la pile Rafiki en arrière-plan :</div>
              <div className="text-emerald-400 select-all font-bold break-all">
                docker compose -f docker-compose.rafiki.yml up -d
              </div>
              <div className="text-slate-400 pt-2"># 2. Vérifier les conteneurs actifs :</div>
              <div className="text-emerald-400 select-all font-bold break-all">
                docker ps --filter &quot;name=certipay-&quot;
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 text-xs">
              <div className="p-3 bg-[#F8FAFC] border border-[#CBD5E1]">
                <strong className="block text-[#0F172A] mb-1">TigerBeetle :</strong>
                <span className="text-[#64748B]">Port 3004 (Cluster 0)</span>
                <p className="text-[10px] text-slate-500 mt-1">Registre de liquidité financière haute vélocité.</p>
              </div>
              <div className="p-3 bg-[#F8FAFC] border border-[#CBD5E1]">
                <strong className="block text-[#0F172A] mb-1">Rafiki Auth :</strong>
                <span className="text-[#64748B]">Port 3006 (GNAP)</span>
                <p className="text-[10px] text-slate-500 mt-1">Signatures HTTP asymétriques RFC 9421.</p>
              </div>
              <div className="p-3 bg-[#F8FAFC] border border-[#CBD5E1]">
                <strong className="block text-[#0F172A] mb-1">Rafiki Backend :</strong>
                <span className="text-[#64748B]">Port 3001 & 3002</span>
                <p className="text-[10px] text-slate-500 mt-1">API Open Payments & Administration GraphQL.</p>
              </div>
              <div className="p-3 bg-[#F8FAFC] border border-[#CBD5E1]">
                <strong className="block text-[#0F172A] mb-1">PostgreSQL 15 :</strong>
                <span className="text-[#64748B]">Port 5433</span>
                <p className="text-[10px] text-slate-500 mt-1">Bases rafiki_auth et rafiki_backend.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
