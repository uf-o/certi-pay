import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  Store,
  Activity,
  Globe,
  CheckCircle2,
  AlertCircle,
  Copy,
  ExternalLink,
  RefreshCw,
  Search,
  Code2,
  Key,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Radio,
  Clock,
  Sparkles,
  ArrowRight,
  Filter
} from 'lucide-react';

interface MerchantRecord {
  id: string;
  domain: string;
  hostname: string;
  name: string;
  status: 'ACTIVE' | 'VERIFIED' | 'PENDING';
  sdk_version: string;
  w3c_supported: boolean;
  first_seen_at: string;
  last_ping_at: string;
  ping_count: number;
  session_count: number;
  transactions_count: number;
  total_volume_eur: number;
  api_key?: string;
  webhook_url?: string;
  category?: string;
}

interface MerchantStats {
  total_merchants: number;
  active_merchants: number;
  total_volume_eur: number;
  total_transactions: number;
  total_sessions: number;
}

export const MerchantTrackingPortal: React.FC = () => {
  const { addToast, language } = useApp();
  const isFr = language === 'fr';

  const [activeSubTab, setActiveSubTab] = useState<'tracking' | 'integration' | 'register'>('tracking');
  const [merchants, setMerchants] = useState<MerchantRecord[]>([]);
  const [stats, setStats] = useState<MerchantStats>({
    total_merchants: 0,
    active_merchants: 0,
    total_volume_eur: 0,
    total_transactions: 0,
    total_sessions: 0
  });
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'VERIFIED'>('ALL');

  // Verify domain tool state
  const [testDomain, setTestDomain] = useState('');
  const [verifyResult, setVerifyResult] = useState<{
    success: boolean;
    is_tracked: boolean;
    hostname?: string;
    status?: string;
    message?: string;
    merchant?: MerchantRecord;
  } | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // New merchant form state
  const [newStoreName, setNewStoreName] = useState('');
  const [newStoreDomain, setNewStoreDomain] = useState('');
  const [newStoreCategory, setNewStoreCategory] = useState('E-Commerce');
  const [newStoreEmail, setNewStoreEmail] = useState('');
  const [newStoreWebhook, setNewStoreWebhook] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [registeredResult, setRegisteredResult] = useState<any>(null);

  // Integration interactive playground state
  const [demoAmount, setDemoAmount] = useState('49.90');
  const [demoCurrency, setDemoCurrency] = useState('EUR');
  const [demoTheme, setDemoTheme] = useState<'dark' | 'light'>('dark');

  const copyToClipboard = (text: string, label: string) => {
    try {
      navigator.clipboard.writeText(text);
      addToast('success', isFr ? 'Copié' : 'Copied', isFr ? `${label} copié dans le presse-papiers.` : `${label} copied to clipboard.`);
    } catch (_) {
      addToast('info', isFr ? 'Copié' : 'Copied', text);
    }
  };

  const fetchMerchants = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/merchant/sites');
      if (res.ok) {
        const data = await res.json();
        if (data.merchants) setMerchants(data.merchants);
        if (data.stats) setStats(data.stats);
      }
    } catch (err) {
      console.error('Error fetching merchant telemetry:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMerchants();
    const interval = setInterval(fetchMerchants, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleVerifyDomain = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testDomain.trim()) return;

    setIsVerifying(true);
    setVerifyResult(null);

    try {
      const res = await fetch(`/api/merchant/verify-domain?domain=${encodeURIComponent(testDomain.trim())}`);
      const data = await res.json();
      setVerifyResult(data);
    } catch (err) {
      setVerifyResult({
        success: false,
        is_tracked: false,
        message: isFr ? 'Erreur de connexion au serveur.' : 'Server connection error.'
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const handleRegisterMerchant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStoreDomain.trim()) {
      addToast('error', isFr ? 'Domaine requis' : 'Domain required', isFr ? 'Veuillez saisir le nom de domaine de la boutique.' : 'Please enter the store domain name.');
      return;
    }

    setIsRegistering(true);
    setRegisteredResult(null);

    try {
      const res = await fetch('/api/merchant/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newStoreName.trim(),
          domain: newStoreDomain.trim(),
          category: newStoreCategory,
          email: newStoreEmail.trim(),
          webhook_url: newStoreWebhook.trim()
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setRegisteredResult(data);
        addToast('success', isFr ? 'Boutique Enregistrée' : 'Store Registered', isFr ? `La boutique ${newStoreName || newStoreDomain} est enregistrée et active pour le W3C.` : `Store registered successfully.`);
        fetchMerchants();
      } else {
        addToast('error', isFr ? 'Erreur' : 'Error', data.error || (isFr ? 'Impossible d\'enregistrer la boutique.' : 'Registration failed.'));
      }
    } catch (err) {
      addToast('error', isFr ? 'Erreur Réseau' : 'Network Error', isFr ? 'Vérifiez la connexion au serveur.' : 'Check connection.');
    } finally {
      setIsRegistering(false);
    }
  };

  const filteredMerchants = merchants.filter(m => {
    const matchesSearch = !searchTerm ||
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.hostname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (m.category && m.category.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'ALL' || m.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatRelativeTime = (isoString: string) => {
    try {
      const diffSec = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
      if (diffSec < 60) return isFr ? `il y a ${diffSec}s` : `${diffSec}s ago`;
      const diffMin = Math.floor(diffSec / 60);
      if (diffMin < 60) return isFr ? `il y a ${diffMin} min` : `${diffMin}m ago`;
      const diffHours = Math.floor(diffMin / 60);
      if (diffHours < 24) return isFr ? `il y a ${diffHours} h` : `${diffHours}h ago`;
      const diffDays = Math.floor(diffHours / 24);
      return isFr ? `il y a ${diffDays} j` : `${diffDays}d ago`;
    } catch (_) {
      return isoString;
    }
  };

  return (
    <div className="space-y-6 font-mono">
      {/* HEADER BANNER */}
      <div className="bg-white border border-[#E2E8F0] p-4 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5 mb-5">
          <div>
            <div className="flex items-center space-x-2 text-xs text-[#002470] font-black uppercase tracking-widest mb-1.5">
              <OfficialCertificationBadge size="xs" />
              <span>{isFr ? "PORTAIL MARCHANDS W3C WEB PAYMENTS & TÉLÉMÉTRIE" : "W3C WEB PAYMENTS MERCHANT PORTAL & TELEMETRY"}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-black text-[#0F172A] uppercase tracking-tight">
              {isFr ? "Traçabilité & Intégration Sites Marchands" : "Merchant Tracking & E-Commerce Integration"}
            </h1>
            <p className="text-xs text-[#64748B] mt-1 max-w-3xl leading-relaxed">
              {isFr
                ? "Gérez l'intégration de Certi-Pay sur les boutiques en ligne, générez vos balises SDK universelles et observez en temps réel les sites marchands où la solution est installée."
                : "Manage Certi-Pay integration on e-commerce stores, generate universal SDK tags, and track live merchant sites in real-time via W3C telemetry."}
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={fetchMerchants}
              disabled={isLoading}
              className="flex items-center space-x-1.5 px-3 py-2 bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] text-xs font-bold uppercase transition-all cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-[#002470]' : 'text-[#64748B]'}`} />
              <span>{isFr ? "Actualiser" : "Refresh"}</span>
            </button>
          </div>
        </div>

        {/* STATS TILES */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
            <div className="flex items-center justify-between text-[10px] text-[#64748B] uppercase font-bold">
              <span>{isFr ? "Sites Détectés" : "Detected Sites"}</span>
              <Store className="w-4 h-4 text-[#002470]" />
            </div>
            <div className="text-xl sm:text-2xl font-display font-black text-[#0F172A] mt-1">
              {stats.total_merchants}
            </div>
            <div className="text-[10px] text-emerald-600 font-bold mt-0.5 flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>{stats.active_merchants} {isFr ? "actifs en ligne" : "active online"}</span>
            </div>
          </div>

          <div className="bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
            <div className="flex items-center justify-between text-[10px] text-[#64748B] uppercase font-bold">
              <span>{isFr ? "Pings Télémétrie" : "Telemetry Pings"}</span>
              <Radio className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-xl sm:text-2xl font-display font-black text-[#0F172A] mt-1">
              {merchants.reduce((sum, m) => sum + m.ping_count, 0).toLocaleString()}
            </div>
            <div className="text-[10px] text-[#64748B] mt-0.5">
              {stats.total_sessions.toLocaleString()} {isFr ? "sessions acheteurs" : "buyer sessions"}
            </div>
          </div>

          <div className="bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
            <div className="flex items-center justify-between text-[10px] text-[#64748B] uppercase font-bold">
              <span>{isFr ? "Paiements W3C" : "W3C Transactions"}</span>
              <Activity className="w-4 h-4 text-[#2563EB]" />
            </div>
            <div className="text-xl sm:text-2xl font-display font-black text-[#0F172A] mt-1">
              {stats.total_transactions}
            </div>
            <div className="text-[10px] text-[#2563EB] font-bold mt-0.5">
              {isFr ? "Finalité instantanée 0%" : "Instant finality 0%"}
            </div>
          </div>

          <div className="bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
            <div className="flex items-center justify-between text-[10px] text-[#64748B] uppercase font-bold">
              <span>{isFr ? "Volume Marchand" : "Merchant Volume"}</span>
              <TrendingUp className="w-4 h-4 text-[#002470]" />
            </div>
            <div className="text-xl sm:text-2xl font-display font-black text-[#002470] mt-1">
              {stats.total_volume_eur.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
            </div>
            <div className="text-[10px] text-[#64748B] mt-0.5">
              {isFr ? "Règlements sans rétrofacturation" : "No chargeback settlements"}
            </div>
          </div>
        </div>

        {/* SUB-TABS NAVIGATION */}
        <div className="flex border-b border-[#E2E8F0] mt-6 gap-2">
          <button
            onClick={() => setActiveSubTab('tracking')}
            className={`pb-2.5 px-3 text-xs font-black uppercase tracking-wider transition-all border-b-2 cursor-pointer flex items-center space-x-1.5 ${
              activeSubTab === 'tracking'
                ? 'border-[#002470] text-[#002470]'
                : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{isFr ? "1. Traçabilité des Sites (Temps Réel)" : "1. Live Site Telemetry"}</span>
            <span className="ml-1 px-1.5 py-0.2 bg-[#EEF4FF] text-[#002470] text-[9px] font-black rounded-full">
              {merchants.length}
            </span>
          </button>

          <button
            onClick={() => setActiveSubTab('integration')}
            className={`pb-2.5 px-3 text-xs font-black uppercase tracking-wider transition-all border-b-2 cursor-pointer flex items-center space-x-1.5 ${
              activeSubTab === 'integration'
                ? 'border-[#002470] text-[#002470]'
                : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{isFr ? "2. Kit d'Intégration & Code SDK" : "2. Integration Kit & Drop-in SDK"}</span>
          </button>

          <button
            onClick={() => setActiveSubTab('register')}
            className={`pb-2.5 px-3 text-xs font-black uppercase tracking-wider transition-all border-b-2 cursor-pointer flex items-center space-x-1.5 ${
              activeSubTab === 'register'
                ? 'border-[#002470] text-[#002470]'
                : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>{isFr ? "3. Déclarer une Boutique & Clés API" : "3. Register Store & API Keys"}</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: LIVE TRACKING */}
      {activeSubTab === 'tracking' && (
        <div className="space-y-6">
          {/* DOMAIN VERIFICATION TOOL */}
          <div className="bg-white border border-[#E2E8F0] p-4 sm:p-5 shadow-sm">
            <div className="flex items-center space-x-2 text-xs font-black text-[#002470] uppercase tracking-wider mb-2">
              <Search className="w-4 h-4 text-[#002470]" />
              <span>{isFr ? "Tester & Vérifier l'installation sur un Domaine Marchand" : "Verify Live Installation on a Domain"}</span>
            </div>
            <p className="text-xs text-[#64748B] mb-3">
              {isFr
                ? "Saisissez l'adresse d'un site e-commerce partenaire pour vérifier s'il a correctement chargé le SDK Certi-Pay et s'il communique avec le réseau W3C."
                : "Enter the URL or domain of an e-commerce partner to check if the Certi-Pay SDK is installed and pinging the telemetry server."}
            </p>

            <form onSubmit={handleVerifyDomain} className="flex flex-col sm:flex-row gap-2 max-w-2xl">
              <input
                type="text"
                value={testDomain}
                onChange={(e) => setTestDomain(e.target.value)}
                placeholder="Ex: boutique-terroir.fr ou https://mon-eshop.com"
                className="flex-1 px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono text-[#0F172A] outline-none focus:border-[#002470]"
              />
              <button
                type="submit"
                disabled={isVerifying || !testDomain.trim()}
                className="px-4 py-2 bg-[#002470] hover:bg-[#001B54] text-white text-xs font-bold uppercase transition-all cursor-pointer flex items-center justify-center space-x-1.5 disabled:opacity-50"
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>{isFr ? "Vérification..." : "Checking..."}</span>
                  </>
                ) : (
                  <>
                    <Search className="w-3.5 h-3.5" />
                    <span>{isFr ? "Vérifier le Domaine" : "Verify Domain"}</span>
                  </>
                )}
              </button>
            </form>

            {verifyResult && (
              <div className={`mt-4 p-3.5 border text-xs flex items-start space-x-3 ${
                verifyResult.is_tracked
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-amber-50 border-amber-300 text-amber-900'
              }`}>
                {verifyResult.is_tracked ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="font-bold uppercase tracking-wider">
                    {verifyResult.is_tracked
                      ? (isFr ? `✓ Domaine Installé & Actif : ${verifyResult.hostname}` : `✓ Store Installed & Active: ${verifyResult.hostname}`)
                      : (isFr ? `Non Détecté : ${verifyResult.hostname}` : `Not Detected: ${verifyResult.hostname}`)}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed">
                    {verifyResult.message}
                  </p>
                  {verifyResult.merchant && (
                    <div className="mt-2 text-[10px] space-y-0.5 border-t border-emerald-200 pt-1.5">
                      <div>ID Marchand : <strong>{verifyResult.merchant.id}</strong></div>
                      <div>Dernier Ping reçu : <strong>{formatRelativeTime(verifyResult.merchant.last_ping_at)}</strong> ({verifyResult.merchant.ping_count} pings reçus)</div>
                      <div>Statut W3C : <strong>{verifyResult.merchant.w3c_supported ? "Compatible W3C Web Payments" : "Mode Fallback"}</strong></div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* TELEMETRY TABLE */}
          <div className="bg-white border border-[#E2E8F0] shadow-sm">
            <div className="p-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center space-x-2">
                <Store className="w-4 h-4 text-[#002470]" />
                <h3 className="font-display font-black text-sm uppercase text-[#0F172A]">
                  {isFr ? "Registre des Sites Marchands Détectés" : "Registry of Detected Merchant Sites"}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Search */}
                <div className="relative">
                  <Search className="w-3 h-3 absolute left-2.5 top-2.5 text-[#94A3B8]" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={isFr ? "Filtrer domaine ou nom..." : "Filter domain or name..."}
                    className="pl-7 pr-3 py-1 bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] text-[#0F172A] outline-none focus:border-[#002470] w-48"
                  />
                </div>

                {/* Filter */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-2 py-1 bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-bold text-[#0F172A] outline-none"
                >
                  <option value="ALL">{isFr ? "Tous les statuts" : "All statuses"}</option>
                  <option value="ACTIVE">{isFr ? "Actifs" : "Active"}</option>
                  <option value="VERIFIED">{isFr ? "Vérifiés" : "Verified"}</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] text-[#64748B] uppercase text-[10px] border-b border-[#E2E8F0]">
                  <tr>
                    <th className="p-3">Site / Boutique</th>
                    <th className="p-3">Domaine Officiel</th>
                    <th className="p-3">Statut & W3C</th>
                    <th className="p-3">Dernier Ping</th>
                    <th className="p-3 text-right">Sessions</th>
                    <th className="p-3 text-right">Transactions</th>
                    <th className="p-3 text-right">Volume</th>
                    <th className="p-3 text-center">ID Marchand</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {filteredMerchants.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-[#64748B]">
                        {isFr ? "Aucun site marchand correspondant au filtre." : "No matching merchant sites found."}
                      </td>
                    </tr>
                  ) : (
                    filteredMerchants.map((merchant) => (
                      <tr key={merchant.id} className="hover:bg-[#F8FAFC] transition-colors">
                        <td className="p-3">
                          <div className="font-bold text-[#0F172A] flex items-center space-x-1.5">
                            <span>{merchant.name}</span>
                          </div>
                          <div className="text-[10px] text-[#64748B]">
                            {merchant.category || 'E-Commerce'}
                          </div>
                        </td>

                        <td className="p-3">
                          <a
                            href={merchant.domain}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#002470] hover:underline font-bold flex items-center space-x-1 inline-flex"
                          >
                            <span>{merchant.hostname}</span>
                            <ExternalLink className="w-2.5 h-2.5 text-[#64748B]" />
                          </a>
                          <div className="text-[9px] text-[#94A3B8]">
                            SDK v{merchant.sdk_version}
                          </div>
                        </td>

                        <td className="p-3">
                          <div className="flex items-center space-x-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="px-1.5 py-0.2 bg-emerald-100 text-emerald-800 text-[9px] font-black uppercase">
                              {merchant.status}
                            </span>
                          </div>
                          <div className="text-[10px] text-[#64748B] mt-0.5">
                            {merchant.w3c_supported ? "W3C Natif" : "Fallback"}
                          </div>
                        </td>

                        <td className="p-3 text-[#0F172A]">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3 text-[#64748B]" />
                            <span className="font-bold">{formatRelativeTime(merchant.last_ping_at)}</span>
                          </div>
                          <div className="text-[10px] text-[#64748B]">
                            {merchant.ping_count} pings
                          </div>
                        </td>

                        <td className="p-3 text-right font-bold text-[#0F172A]">
                          {merchant.session_count.toLocaleString()}
                        </td>

                        <td className="p-3 text-right">
                          <span className="font-bold text-[#002470]">
                            {merchant.transactions_count}
                          </span>
                          <span className="text-[10px] text-[#64748B] block">
                            {isFr ? "réglés" : "settled"}
                          </span>
                        </td>

                        <td className="p-3 text-right">
                          <span className="font-black text-[#002470]">
                            {merchant.total_volume_eur.toFixed(2)} €
                          </span>
                        </td>

                        <td className="p-3 text-center">
                          <button
                            onClick={() => copyToClipboard(merchant.id, 'ID Marchand')}
                            className="px-2 py-0.5 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#002470] border border-[#BFDBFE] text-[10px] font-bold uppercase transition-all cursor-pointer inline-flex items-center space-x-1"
                            title={isFr ? "Copier l'identifiant" : "Copy ID"}
                          >
                            <span>{merchant.id}</span>
                            <Copy className="w-2.5 h-2.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: INTEGRATION KIT FOR MERCHANTS */}
      {activeSubTab === 'integration' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#E2E8F0] p-4 sm:p-6 shadow-sm space-y-6">
            <div>
              <div className="flex items-center space-x-2 text-xs font-black text-[#002470] uppercase tracking-wider mb-1">
                <Code2 className="w-4 h-4 text-[#002470]" />
                <span>{isFr ? "Kit d'Intégration Universel (Prêt à l'emploi)" : "Universal Drop-in Merchant SDK"}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-black text-[#0F172A] uppercase">
                {isFr ? "Comment mettre Certi-Pay sur un Site Marchand en 2 lignes" : "How to add Certi-Pay to any merchant in 2 lines"}
              </h2>
              <p className="text-xs text-[#64748B] mt-1 max-w-2xl">
                {isFr
                  ? "Les boutiques en ligne (WooCommerce, Shopify, PrestaShop, Magento ou sites sur-mesure) peuvent ajouter le moyen de paiement Certi-Pay en copiant simplement ce code dans leur page de panier ou de checkout."
                  : "Any e-commerce store can add the Certi-Pay payment method by simply pasting this snippet in their checkout or cart page."}
              </p>
            </div>

            {/* STEP 1: SCRIPT TAG */}
            <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#002470] uppercase">
                  {isFr ? "Étape 1 : Inclure le SDK Certi-Pay dans la page" : "Step 1: Include the Certi-Pay SDK in the page"}
                </span>
                <button
                  onClick={() => copyToClipboard('<script src="https://monetic.ai.studio/certipay-merchant-sdk.js" async></script>', 'Balise script')}
                  className="px-2.5 py-1 bg-white hover:bg-[#EEF4FF] text-[#002470] border border-[#CBD5E1] text-[10px] font-bold uppercase transition-all cursor-pointer flex items-center space-x-1"
                >
                  <Copy className="w-3 h-3" />
                  <span>{isFr ? "Copier le Script" : "Copy Script"}</span>
                </button>
              </div>
              <pre className="p-3 bg-[#0F172A] text-[#38BDF8] text-xs font-mono overflow-x-auto rounded-none border border-slate-700">
                <code>&lt;script src="https://monetic.ai.studio/certipay-merchant-sdk.js" async&gt;&lt;/script&gt;</code>
              </pre>
            </div>

            {/* STEP 2: BUTTON CONTAINER */}
            <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#002470] uppercase">
                  {isFr ? "Étape 2 : Placer le Bouton de Paiement" : "Step 2: Place the Checkout Button Container"}
                </span>
                <button
                  onClick={() => copyToClipboard(`<div id="certipay-button-container" data-amount="${demoAmount}" data-currency="${demoCurrency}" data-merchant-id="CPAY_M_VOTRE_BOUTIQUE"></div>`, 'Balise conteneur')}
                  className="px-2.5 py-1 bg-white hover:bg-[#EEF4FF] text-[#002470] border border-[#CBD5E1] text-[10px] font-bold uppercase transition-all cursor-pointer flex items-center space-x-1"
                >
                  <Copy className="w-3 h-3" />
                  <span>{isFr ? "Copier le Conteneur" : "Copy Container"}</span>
                </button>
              </div>
              <pre className="p-3 bg-[#0F172A] text-[#38BDF8] text-xs font-mono overflow-x-auto rounded-none border border-slate-700">
                <code>{`<div id="certipay-button-container" data-amount="${demoAmount}" data-currency="${demoCurrency}" data-merchant-id="CPAY_M_VOTRE_BOUTIQUE"></div>`}</code>
              </pre>
              <p className="text-[11px] text-[#64748B]">
                {isFr
                  ? "Le bouton se génère automatiquement avec le logo officiel Certi-Pay et le montant indiqué. Dès le clic de l'acheteur, le navigateur Chromium ouvre la fenêtre sécurisée W3C."
                  : "The button renders automatically with the official Certi-Pay badge and specified amount. On click, the browser opens the native W3C checkout pop-up."}
              </p>
            </div>

            {/* INTERACTIVE DEMO PLAYGROUND */}
            <div className="border border-[#BFDBFE] bg-[#EFF6FF]/40 p-4 sm:p-5 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-black text-[#002470] uppercase">
                <Sparkles className="w-4 h-4 text-[#002470]" />
                <span>{isFr ? "Simulateur Interactif du Bouton Marchand" : "Live Merchant Button Preview"}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#64748B] block mb-1">
                    {isFr ? "Montant à tester :" : "Test Amount:"}
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={demoAmount}
                    onChange={(e) => setDemoAmount(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-[#CBD5E1] text-xs font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-[#64748B] block mb-1">
                    {isFr ? "Devise :" : "Currency:"}
                  </label>
                  <select
                    value={demoCurrency}
                    onChange={(e) => setDemoCurrency(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-[#CBD5E1] text-xs font-mono font-bold"
                  >
                    <option value="EUR">EUR (€)</option>
                    <option value="USD">USD ($)</option>
                    <option value="XOF">XOF (FCFA)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="CTR">CTR (Points)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-[#64748B] block mb-1">
                    {isFr ? "Thème visuel :" : "Theme:"}
                  </label>
                  <select
                    value={demoTheme}
                    onChange={(e) => setDemoTheme(e.target.value as any)}
                    className="w-full px-2.5 py-1.5 bg-white border border-[#CBD5E1] text-xs font-mono font-bold"
                  >
                    <option value="dark">{isFr ? "Bleu Certi-Pay (#002470)" : "Certi-Pay Blue (#002470)"}</option>
                    <option value="light">{isFr ? "Blanc / Bordure bleue" : "White / Blue border"}</option>
                  </select>
                </div>
              </div>

              {/* RENDERED BUTTON PREVIEW */}
              <div className="bg-white p-6 border border-[#CBD5E1] flex flex-col items-center justify-center space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  {isFr ? "Aperçu en direct du bouton sur le site marchand :" : "Live button preview on merchant site:"}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    const checkoutUrl = `/checkout.html?amount=${encodeURIComponent(demoAmount)}&currency=${encodeURIComponent(demoCurrency)}`;
                    window.open(checkoutUrl, 'CertiPayDemo', 'width=450,height=650');
                  }}
                  className={`inline-flex items-center justify-center space-x-2.5 px-6 py-3 rounded-xl font-bold text-sm tracking-tight shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer ${
                    demoTheme === 'light'
                      ? 'bg-white text-[#002470] border-2 border-[#002470]'
                      : 'bg-[#002470] hover:bg-[#001B54] text-white border-none'
                  }`}
                >
                  <OfficialCertificationBadge size="xs" />
                  <span>{isFr ? "Payer avec" : "Pay with"} <strong>Certi-Pay</strong></span>
                  <span className="opacity-80 text-xs">({demoAmount} {demoCurrency})</span>
                </button>

                <span className="text-[10px] text-[#64748B]">
                  {isFr ? "Cliquez sur l'aperçu pour tester l'ouverture du tunnel de paiement" : "Click the preview to test opening the checkout tunnel"}
                </span>
              </div>
            </div>

            {/* ADVANCED JAVASCRIPT SPECIFICATIONS */}
            <div className="space-y-2">
              <span className="text-xs font-black text-[#002470] uppercase">
                {isFr ? "Option Avancée : Déclenchement Programmatique en JavaScript" : "Advanced Option: Programmatic JavaScript invocation"}
              </span>
              <pre className="p-4 bg-[#0F172A] text-slate-200 text-xs font-mono overflow-x-auto rounded-none border border-slate-700">
                <code>{`// Sur votre site marchand en JavaScript :
CertiPay.pay({
  amount: '${demoAmount}',
  currency: '${demoCurrency}',
  label: 'Commande #8921',
  merchantId: 'CPAY_M_VOTRE_BOUTIQUE',
  onSuccess: function(result) {
    console.log('Transaction validée :', result.transactionId);
    // Rediriger vers la page de confirmation de commande
    window.location.href = '/commande-confirmee?tx=' + result.transactionId;
  },
  onCancel: function() {
    console.log('Paiement annulé par le client');
  }
});`}</code>
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: REGISTER NEW STORE */}
      {activeSubTab === 'register' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#E2E8F0] p-4 sm:p-6 shadow-sm max-w-3xl space-y-5">
            <div>
              <div className="flex items-center space-x-2 text-xs font-black text-[#002470] uppercase tracking-wider mb-1">
                <Key className="w-4 h-4 text-[#002470]" />
                <span>{isFr ? "Déclarer un Site Marchand & Obtenir des Clés API" : "Register a Merchant Site & API Keys"}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-black text-[#0F172A] uppercase">
                {isFr ? "Enregistrement d'une Nouvelle Boutique" : "New Merchant Store Onboarding"}
              </h2>
              <p className="text-xs text-[#64748B] mt-1">
                {isFr
                  ? "Déclarez le domaine HTTPS de votre partenaire marchand pour activer son suivi télémétrique, générer sa clé d'API publique et le certifier sur le réseau W3C."
                  : "Register the partner store domain to enable telemetry tracking, generate public API keys, and certify on the W3C network."}
              </p>
            </div>

            <form onSubmit={handleRegisterMerchant} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#64748B] block mb-1">
                    {isFr ? "Nom de la Boutique :" : "Store Name:"}
                  </label>
                  <input
                    type="text"
                    value={newStoreName}
                    onChange={(e) => setNewStoreName(e.target.value)}
                    placeholder="Ex: Maison de la Sape & Créations"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono outline-none focus:border-[#002470]"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-[#64748B] block mb-1">
                    {isFr ? "Domaine Web Officiel (HTTPS) * :" : "Official Web Domain (HTTPS) *:"}
                  </label>
                  <input
                    type="text"
                    value={newStoreDomain}
                    onChange={(e) => setNewStoreDomain(e.target.value)}
                    required
                    placeholder="Ex: https://ma-boutique.com"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono outline-none focus:border-[#002470]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#64748B] block mb-1">
                    {isFr ? "Secteur d'Activité :" : "Category:"}
                  </label>
                  <select
                    value={newStoreCategory}
                    onChange={(e) => setNewStoreCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono outline-none focus:border-[#002470]"
                  >
                    <option value="E-Commerce">{isFr ? "E-Commerce Général" : "General E-Commerce"}</option>
                    <option value="Mode & Habillement">{isFr ? "Mode, Vêtements & Luxe" : "Fashion & Luxury"}</option>
                    <option value="Alimentation & Bio">{isFr ? "Alimentation, Bio & Terroir" : "Food & Organic"}</option>
                    <option value="High-Tech & Mobiles">{isFr ? "High-Tech & Mobiles" : "High-Tech & Electronics"}</option>
                    <option value="Services & Freelance">{isFr ? "Services & Prestataires" : "Services & Freelance"}</option>
                    <option value="Commerce International P2P">{isFr ? "Diaspora & Import/Export P2P" : "Diaspora & P2P Trade"}</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-[#64748B] block mb-1">
                    {isFr ? "Email du Responsable :" : "Contact Email:"}
                  </label>
                  <input
                    type="email"
                    value={newStoreEmail}
                    onChange={(e) => setNewStoreEmail(e.target.value)}
                    placeholder="contact@ma-boutique.com"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono outline-none focus:border-[#002470]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-[#64748B] block mb-1">
                  {isFr ? "URL de Webhook (optionnel, pour notifications de paiement) :" : "Webhook URL (optional, for payment notifications):"}
                </label>
                <input
                  type="url"
                  value={newStoreWebhook}
                  onChange={(e) => setNewStoreWebhook(e.target.value)}
                  placeholder="https://ma-boutique.com/api/certipay-webhook"
                  className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono outline-none focus:border-[#002470]"
                />
              </div>

              <button
                type="submit"
                disabled={isRegistering || !newStoreDomain.trim()}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#002470] hover:bg-[#001B54] text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-sm flex items-center justify-center space-x-2"
              >
                <Key className="w-3.5 h-3.5" />
                <span>{isRegistering ? (isFr ? "Génération en cours..." : "Generating...") : (isFr ? "Enregistrer la Boutique & Créer les Clés" : "Register Store & Generate Keys")}</span>
              </button>
            </form>

            {registeredResult && (
              <div className="mt-6 p-4 border border-emerald-300 bg-emerald-50 text-emerald-950 space-y-3">
                <div className="flex items-center space-x-2 text-xs font-black uppercase text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{isFr ? "Boutique Enregistrée avec Succès !" : "Store Registered Successfully!"}</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    ID Marchand Certifié : <strong>{registeredResult.merchant?.id}</strong>
                  </div>
                  <div>
                    Clé Publique d'Intégration : <code className="bg-white px-2 py-0.5 border border-emerald-200 font-bold">{registeredResult.merchant?.api_key}</code>
                  </div>
                </div>

                <div className="pt-2 border-t border-emerald-200">
                  <span className="text-[10px] uppercase font-bold text-emerald-800 block mb-1">
                    {isFr ? "Extrait HTML à fournir au webmaster de la boutique :" : "HTML snippet for webmaster:"}
                  </span>
                  <pre className="p-2 bg-white text-[#002470] border border-emerald-200 text-[11px] font-mono overflow-x-auto">
                    <code>{`${registeredResult.integration_snippet?.script_tag}\n${registeredResult.integration_snippet?.button_tag}`}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
