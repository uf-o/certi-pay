import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Users,
  ShieldCheck,
  RefreshCw,
  Search,
  Download,
  Copy,
  Check,
  Mail,
  Lock,
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  UserCheck,
  SlidersHorizontal,
  ChevronDown,
  ArrowUpDown,
  Coins,
  Wallet
} from 'lucide-react';

export interface DirectoryUserBalance {
  currency_code: string;
  balance_minor: number;
  balance_formatted?: string;
  available_balance?: number;
}

export interface DirectoryUser {
  id: string;
  username: string;
  display_name: string;
  email: string;
  code: string;
  avatar_url?: string;
  is_verified: boolean;
  is_superadmin: boolean;
  is_infinite: boolean;
  role: string;
  status: string;
  created_at: string;
  updated_at: string;
  balances: DirectoryUserBalance[];
}

export interface DirectoryStats {
  total_users: number;
  verified_users: number;
  active_users: number;
  superadmins: number;
  currencies_supported: number;
  total_reserves: {
    fcfa_minor: number;
    usd_minor: number;
    eur_minor: number;
    ctr_points: number;
  };
}

interface AdminUsersDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  adminToken?: string;
  adminPassword?: string;
}

export const AdminUsersDirectoryModal: React.FC<AdminUsersDirectoryModalProps> = ({
  isOpen,
  onClose,
  adminToken,
  adminPassword
}) => {
  const [users, setUsers] = useState<DirectoryUser[]>([]);
  const [stats, setStats] = useState<DirectoryStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Auto-refresh control state
  const [autoRefreshInterval, setAutoRefreshInterval] = useState<number>(15); // in seconds: 10, 15, 30, 60, or 0 (paused)
  const [countdown, setCountdown] = useState<number>(15);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filter & Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'superadmin' | 'verified' | 'creator'>('all');
  const [sortBy, setSortBy] = useState<'created_desc' | 'created_asc' | 'name_asc' | 'code_asc'>('created_desc');

  // Copy feedback state
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const fetchUsersDirectory = useCallback(async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    setIsRefreshing(true);
    setError(null);

    try {
      const headers: Record<string, string> = {
        'Accept': 'application/json'
      };

      if (adminToken) {
        headers['Authorization'] = `Bearer ${adminToken}`;
      }
      if (adminPassword) {
        headers['x-admin-key'] = adminPassword;
      }

      const queryParam = adminPassword ? `?password=${encodeURIComponent(adminPassword)}` : '';
      const response = await fetch(`/api/admin/users-directory${queryParam}`, {
        method: 'GET',
        headers
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || `Erreur serveur (${response.status})`);
      }

      const data = await response.json();
      if (data.success && Array.isArray(data.users)) {
        setUsers(data.users);
        setStats(data.stats);
        setLastUpdated(new Date());
      } else {
        throw new Error('Format de données inattendu reçu du serveur.');
      }
    } catch (err: any) {
      console.error('[AdminUsersDirectory] Fetch error:', err);
      setError(err.message || 'Impossible de charger l\'annuaire des utilisateurs.');
    } finally {
      if (!isSilent) setLoading(false);
      setIsRefreshing(false);
    }
  }, [adminToken, adminPassword]);

  // Initial fetch on open
  useEffect(() => {
    if (isOpen) {
      fetchUsersDirectory(false);
      setCountdown(autoRefreshInterval > 0 ? autoRefreshInterval : 15);
    }
  }, [isOpen, fetchUsersDirectory, autoRefreshInterval]);

  // Live Auto-Refresh Interval + Countdown Timer
  useEffect(() => {
    if (!isOpen || autoRefreshInterval <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Trigger background refresh
          fetchUsersDirectory(true);
          return autoRefreshInterval;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, autoRefreshInterval, fetchUsersDirectory]);

  const handleCopy = (text: string, key: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  const handleExportCsv = () => {
    if (filteredUsers.length === 0) return;

    const headers = [
      'ID',
      'Display Name',
      'Username',
      'Email',
      'Certified Code',
      'Role',
      'Verified',
      'Status',
      'FCFA Balance',
      'USD Balance',
      'EUR Balance',
      'CTR Balance',
      'Created At'
    ];

    const rows = filteredUsers.map((u) => {
      const fcfaEntry = u.balances?.find((b) => b.currency_code === 'FCFA' || b.currency_code === 'XAF');
      const fcfaBal = fcfaEntry?.available_balance ?? fcfaEntry?.balance_minor ?? 0;
      const usdBal = (u.balances?.find((b) => b.currency_code === 'USD')?.balance_minor || 0) / 100;
      const eurBal = (u.balances?.find((b) => b.currency_code === 'EUR')?.balance_minor || 0) / 100;
      const ctrBal = u.balances?.find((b) => b.currency_code === 'CTR')?.balance_minor || 0;

      return [
        `"${u.id}"`,
        `"${u.display_name.replace(/"/g, '""')}"`,
        `"${u.username.replace(/"/g, '""')}"`,
        `"${u.email.replace(/"/g, '""')}"`,
        `"${u.code}"`,
        `"${u.is_superadmin ? 'SUPERADMIN' : u.role}"`,
        u.is_verified ? 'YES' : 'NO',
        `"${u.status}"`,
        fcfaBal.toFixed(0),
        usdBal.toFixed(2),
        eurBal.toFixed(2),
        ctrBal,
        `"${u.created_at}"`
      ].join(',');
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `certipay-users-export-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportJson = () => {
    if (filteredUsers.length === 0) return;
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(
        {
          export_date: new Date().toISOString(),
          total_records: filteredUsers.length,
          stats,
          users: filteredUsers
        },
        null,
        2
      )
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `certipay-users-export-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Filter and sort users
  const filteredUsers = useMemo(() => {
    let result = [...users];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (u) =>
          u.display_name.toLowerCase().includes(q) ||
          u.username.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.code.toLowerCase().includes(q) ||
          u.id.toLowerCase().includes(q)
      );
    }

    // Role filter
    if (roleFilter === 'superadmin') {
      result = result.filter((u) => u.is_superadmin || u.role === 'SUPERADMIN');
    } else if (roleFilter === 'verified') {
      result = result.filter((u) => u.is_verified);
    } else if (roleFilter === 'creator') {
      result = result.filter((u) => !u.is_superadmin && u.role !== 'SUPERADMIN');
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'created_desc') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
      if (sortBy === 'created_asc') {
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      }
      if (sortBy === 'name_asc') {
        return a.display_name.localeCompare(b.display_name);
      }
      if (sortBy === 'code_asc') {
        return a.code.localeCompare(b.code);
      }
      return 0;
    });

    return result;
  }, [users, searchQuery, roleFilter, sortBy]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-directory-title"
      className="fixed inset-0 z-70 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 font-mono animate-in fade-in duration-200"
    >
      <div className="bg-slate-900 border border-slate-700 shadow-2xl max-w-6xl w-full h-[94vh] flex flex-col rounded-xl overflow-hidden text-slate-100">
        {/* Header */}
        <div className="bg-slate-950 p-4 sm:p-5 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 shrink-0">
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 bg-blue-600/20 text-blue-400 border border-blue-500/40 rounded-lg flex items-center justify-center font-bold shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 id="admin-directory-title" className="text-base sm:text-lg font-bold text-white tracking-tight font-display">
                  Annuaire des Utilisateurs • Console Admin
                </h2>
                <span className="px-2 py-0.5 bg-blue-500/20 text-blue-300 border border-blue-400/30 text-[10px] font-bold rounded uppercase">
                  Accès Habilité
                </span>
              </div>
              <p className="text-xs text-slate-400 flex items-center space-x-1 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Base de données ACID Certi-Pay • Conformité CEMAC & W3C</span>
              </p>
            </div>
          </div>

          {/* Top Actions: Refresh Controls & Close */}
          <div className="flex items-center flex-wrap gap-2">
            {/* Auto-refresh indicator & interval selector */}
            <div className="flex items-center bg-slate-900 border border-slate-700/80 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 gap-2">
              <div className="flex items-center space-x-1.5">
                <span className={`w-2 h-2 rounded-full ${autoRefreshInterval > 0 ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                <span className="text-[11px] text-slate-300 font-medium">
                  {autoRefreshInterval > 0 ? (
                    <>Synchro auto : <strong className="text-white">{countdown}s</strong></>
                  ) : (
                    'Synchro en pause'
                  )}
                </span>
              </div>

              {/* Interval selector */}
              <select
                value={autoRefreshInterval}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setAutoRefreshInterval(val);
                  setCountdown(val > 0 ? val : 0);
                }}
                className="bg-slate-800 text-[11px] text-slate-200 border border-slate-700 rounded px-1.5 py-0.5 focus:outline-none cursor-pointer"
                title="Intervalle de rafraîchissement automatique"
              >
                <option value={10}>10s</option>
                <option value={15}>15s (Défaut)</option>
                <option value={30}>30s</option>
                <option value={60}>60s</option>
                <option value={0}>Pause</option>
              </select>
            </div>

            {/* Manual Refresh Button */}
            <button
              type="button"
              id="btn-admin-manual-refresh"
              onClick={() => {
                setCountdown(autoRefreshInterval > 0 ? autoRefreshInterval : 15);
                fetchUsersDirectory(false);
              }}
              disabled={isRefreshing}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm disabled:opacity-50"
              title="Rafraîchir immédiatement la liste des utilisateurs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Actualisation...' : 'Actualiser'}</span>
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              aria-label="Fermer l'annuaire"
              title="Fermer l'annuaire"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* KPI / Metrics Row */}
        <div className="bg-slate-900/90 border-b border-slate-800 p-3 sm:p-4 grid grid-cols-2 md:grid-cols-4 gap-3 shrink-0">
          {/* Card 1: Total Users Count (PROMINENTLY DISPLAYED AS REQUESTED) */}
          <div className="bg-slate-950/70 border border-blue-500/30 rounded-lg p-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">
                Total Utilisateurs
              </span>
              <Users className="w-4 h-4 text-blue-400" />
            </div>
            <div className="mt-1.5 flex items-baseline space-x-2">
              <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {stats?.total_users ?? users.length}
              </span>
              <span className="text-[11px] text-slate-400 font-medium">inscrits</span>
            </div>
            <div className="mt-1 text-[10px] text-slate-400 flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
              <span>Base active temps réel</span>
            </div>
          </div>

          {/* Card 2: Verified Users */}
          <div className="bg-slate-950/70 border border-emerald-500/30 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                Utilisateurs Vérifiés
              </span>
              <UserCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="mt-1.5 flex items-baseline space-x-2">
              <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {stats?.verified_users ?? users.filter((u) => u.is_verified).length}
              </span>
              <span className="text-[11px] text-emerald-400/90 font-medium">
                {users.length > 0
                  ? `(${Math.round(((stats?.verified_users ?? users.filter((u) => u.is_verified).length) / users.length) * 100)}%)`
                  : '0%'}
              </span>
            </div>
            <div className="mt-1 text-[10px] text-slate-400">
              Conformité KYC / Certifiée
            </div>
          </div>

          {/* Card 3: SuperAdmins & Privileged Accounts */}
          <div className="bg-slate-950/70 border border-purple-500/30 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">
                SuperAdmins & Régie
              </span>
              <Lock className="w-4 h-4 text-purple-400" />
            </div>
            <div className="mt-1.5 flex items-baseline space-x-2">
              <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {stats?.superadmins ?? users.filter((u) => u.is_superadmin).length}
              </span>
              <span className="text-[11px] text-purple-400 font-medium">opérateurs</span>
            </div>
            <div className="mt-1 text-[10px] text-slate-400">
              Privilèges d'administration totale
            </div>
          </div>

          {/* Card 4: Global Reserve (FCFA) */}
          <div className="bg-slate-950/70 border border-amber-500/30 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                Dernière Actualisation
              </span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="mt-1.5 flex items-baseline space-x-1.5">
              <span className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {lastUpdated ? lastUpdated.toLocaleTimeString('fr-FR') : '--:--:--'}
              </span>
            </div>
            <div className="mt-1 text-[10px] text-emerald-400 flex items-center space-x-1">
              <CheckCircle2 className="w-3 h-3 inline" />
              <span>Données synchronisées</span>
            </div>
          </div>
        </div>

        {/* Toolbar: Search, Filters, and Exports */}
        <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 shrink-0">
          {/* Search bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="input-admin-search-users"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher par nom, email, @username, code CR-..."
              className="w-full pl-9 pr-8 py-2 bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filters & Export */}
          <div className="flex items-center flex-wrap gap-2 text-xs">
            {/* Filter pills */}
            <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => setRoleFilter('all')}
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                  roleFilter === 'all' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Tous ({users.length})
              </button>
              <button
                type="button"
                onClick={() => setRoleFilter('verified')}
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                  roleFilter === 'verified' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Vérifiés
              </button>
              <button
                type="button"
                onClick={() => setRoleFilter('superadmin')}
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                  roleFilter === 'superadmin' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Admins
              </button>
              <button
                type="button"
                onClick={() => setRoleFilter('creator')}
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                  roleFilter === 'creator' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Créateurs
              </button>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg px-2 py-1">
              <ArrowUpDown className="w-3 h-3 text-slate-400 mr-1.5" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-[11px] text-slate-300 focus:outline-none cursor-pointer"
              >
                <option value="created_desc" className="bg-slate-900">Plus récents</option>
                <option value="created_asc" className="bg-slate-900">Plus anciens</option>
                <option value="name_asc" className="bg-slate-900">Nom (A-Z)</option>
                <option value="code_asc" className="bg-slate-900">Code (CR-...)</option>
              </select>
            </div>

            {/* Export Buttons */}
            <div className="flex items-center space-x-1.5">
              <button
                type="button"
                id="btn-admin-export-csv"
                onClick={handleExportCsv}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] font-medium border border-slate-700 transition-colors flex items-center space-x-1 cursor-pointer"
                title="Exporter l'annuaire au format CSV (Excel)"
              >
                <Download className="w-3 h-3 text-emerald-400" />
                <span>CSV</span>
              </button>

              <button
                type="button"
                id="btn-admin-export-json"
                onClick={handleExportJson}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] font-medium border border-slate-700 transition-colors flex items-center space-x-1 cursor-pointer"
                title="Exporter l'annuaire au format JSON"
              >
                <Download className="w-3 h-3 text-blue-400" />
                <span>JSON</span>
              </button>
            </div>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3 bg-red-950/70 border-b border-red-800/80 text-red-300 text-xs flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => fetchUsersDirectory(false)}
              className="underline text-red-200 hover:text-white cursor-pointer ml-4 font-bold"
            >
              Réessayer
            </button>
          </div>
        )}

        {/* Scrollable Table Content */}
        <div className="flex-1 overflow-auto bg-slate-900/60 divide-y divide-slate-800/60">
          {loading && users.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 space-y-3 text-slate-400">
              <RefreshCw className="w-8 h-8 animate-spin text-blue-500" />
              <p className="text-xs">Chargement sécurisé de l'annuaire des utilisateurs...</p>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 space-y-2 text-slate-400 p-6 text-center">
              <Users className="w-10 h-10 text-slate-600 mb-1" />
              <p className="text-sm font-bold text-slate-300">Aucun utilisateur trouvé</p>
              <p className="text-xs text-slate-500 max-w-sm">
                Aucun compte ne correspond à vos filtres ou au terme de recherche « {searchQuery} ».
              </p>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-2 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-xs text-blue-400 rounded cursor-pointer"
                >
                  Effacer la recherche
                </button>
              )}
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-slate-950/90 sticky top-0 z-10 border-b border-slate-800 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                <tr>
                  <th className="py-3 px-3 sm:px-4">Utilisateur</th>
                  <th className="py-3 px-3 sm:px-4">Code Certifié</th>
                  <th className="py-3 px-3 sm:px-4">Adresse Email</th>
                  <th className="py-3 px-3 sm:px-4">Statut & Rôle</th>
                  <th className="py-3 px-3 sm:px-4">Soldes Principaux</th>
                  <th className="py-3 px-3 sm:px-4 text-right">Inscription</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredUsers.map((user) => {
                  const fcfaEntry = user.balances?.find((b) => b.currency_code === 'FCFA' || b.currency_code === 'XAF');
                  const fcfaBal = fcfaEntry?.available_balance ?? fcfaEntry?.balance_minor ?? 0;
                  const ctrBal = user.balances?.find((b) => b.currency_code === 'CTR')?.balance_minor || 0;
                  const usdBal = (user.balances?.find((b) => b.currency_code === 'USD')?.balance_minor || 0) / 100;
                  const eurBal = (user.balances?.find((b) => b.currency_code === 'EUR')?.balance_minor || 0) / 100;

                  const isCopiedEmail = copiedKey === `email_${user.id}`;
                  const isCopiedCode = copiedKey === `code_${user.id}`;

                  return (
                    <tr
                      key={user.id}
                      className="hover:bg-slate-800/40 transition-colors group"
                    >
                      {/* User display & username */}
                      <td className="py-3 px-3 sm:px-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={user.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                            alt={user.display_name}
                            className="w-9 h-9 rounded-full object-cover border border-slate-700 shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center space-x-1.5">
                              <span className="font-bold text-slate-100 truncate block">
                                {user.display_name}
                              </span>
                              {user.is_superadmin && (
                                <span className="px-1.5 py-0.2 bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[9px] font-bold rounded">
                                  ADMIN
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-400 block truncate font-mono">
                              @{user.username}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Certified Code */}
                      <td className="py-3 px-3 sm:px-4 whitespace-nowrap">
                        <div className="flex items-center space-x-1.5">
                          <span className="font-mono font-bold text-blue-400 bg-blue-950/60 border border-blue-900/60 px-2 py-0.5 rounded text-[11px]">
                            {user.code}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(user.code, `code_${user.id}`)}
                            className="p-1 text-slate-400 hover:text-white transition-colors cursor-pointer rounded hover:bg-slate-800"
                            title="Copier le code certifié"
                          >
                            {isCopiedCode ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>

                      {/* Real unmasked email address (AS REQUESTED) */}
                      <td className="py-3 px-3 sm:px-4">
                        <div className="flex items-center space-x-1.5 group/email">
                          <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="text-slate-200 font-mono text-[11px] truncate max-w-[220px]">
                            {user.email}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(user.email, `email_${user.id}`)}
                            className="p-1 text-slate-400 hover:text-white transition-colors cursor-pointer rounded hover:bg-slate-800 opacity-80 group-hover/email:opacity-100"
                            title="Copier l'adresse email"
                          >
                            {isCopiedEmail ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>

                      {/* Status & Badges */}
                      <td className="py-3 px-3 sm:px-4 whitespace-nowrap">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-1.5">
                            <span
                              className={`w-2 h-2 rounded-full ${
                                user.status === 'active' ? 'bg-emerald-400' : 'bg-red-400'
                              }`}
                            />
                            <span className="text-[11px] font-medium text-slate-300 capitalize">
                              {user.status}
                            </span>
                            {user.is_verified && (
                              <span className="px-1.5 py-0.2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-bold rounded flex items-center space-x-0.5">
                                <CheckCircle2 className="w-2.5 h-2.5" />
                                <span>Vérifié</span>
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono block">
                            Rôle : {user.is_superadmin ? 'SuperAdmin' : user.role}
                          </span>
                        </div>
                      </td>

                      {/* Balances */}
                      <td className="py-3 px-3 sm:px-4 whitespace-nowrap">
                        <div className="font-mono text-[11px] space-y-0.5">
                          <div className="text-emerald-400 font-bold flex items-center space-x-1">
                            <span>{fcfaBal.toLocaleString('fr-FR')} FCFA</span>
                          </div>
                          <div className="text-slate-400 text-[10px] flex items-center space-x-2">
                            <span>{ctrBal.toLocaleString()} CTR</span>
                            <span>•</span>
                            <span>${usdBal.toLocaleString()}</span>
                            <span>•</span>
                            <span>€{eurBal.toLocaleString()}</span>
                          </div>
                        </div>
                      </td>

                      {/* Created date */}
                      <td className="py-3 px-3 sm:px-4 text-right whitespace-nowrap font-mono text-[10px] text-slate-400">
                        <div>
                          {new Date(user.created_at).toLocaleDateString('fr-FR', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric'
                          })}
                        </div>
                        <div className="text-slate-500 text-[9px]">
                          {new Date(user.created_at).toLocaleTimeString('fr-FR', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Footer with summary & legal note */}
        <div className="bg-slate-950 p-3 sm:p-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2 shrink-0">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-[11px]">
              Affichage de <strong className="text-white">{filteredUsers.length}</strong> sur <strong className="text-white">{users.length}</strong> utilisateurs
            </span>
          </div>

          <div className="flex items-center space-x-4 text-[10px] text-slate-500 font-mono">
            <span>Certi-Pay Ledger Engine v4.2</span>
            <span>•</span>
            <span>Séquestre & Transactions P2P Régulées</span>
          </div>
        </div>
      </div>
    </div>
  );
};
