import React, { useCallback, useEffect, useState } from 'react';
import { useApp } from '../context/AppContext.js';
import { Activity, CheckCircle2, AlertTriangle, XCircle, RefreshCw, CreditCard } from 'lucide-react';

interface NexusHealthState {
  configured: boolean;
  connected: boolean;
  cardsOperational: boolean;
  environment: 'production' | 'sandbox';
  baseUrl: string;
  databaseConnected: boolean;
  missingSecrets: string[];
  nationalitiesCount: number;
  latencyMs: number | null;
  httpStatus: number | null;
  errorMessage?: string;
  checkedAt: string;
}

export const NexusApiStatusIndicator: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { language, setPayTab } = useApp() as any;
  const isFr = language === 'fr';

  const [health, setHealth] = useState<NexusHealthState | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [openDetails, setOpenDetails] = useState<boolean>(false);

  const checkApiStatus = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/nexus/health', { cache: 'no-store' });
      const data = await res.json();
      setHealth(data);
    } catch (err: any) {
      setHealth({
        configured: false,
        connected: false,
        cardsOperational: false,
        environment: 'production',
        baseUrl: 'https://api.neero.tech/baas-gateway',
        databaseConnected: false,
        missingSecrets: ['NEXUS_SECRET_KEY', 'NEXUS_MERCHANT_KEY', 'NEXUS_WEBHOOK_SECRET', 'DATABASE_URL'],
        nationalitiesCount: 0,
        latencyMs: null,
        httpStatus: null,
        errorMessage: err?.message || (isFr ? 'Serveur inaccessible' : 'Server unreachable'),
        checkedAt: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  }, [isFr]);

  useEffect(() => {
    void checkApiStatus();
  }, [checkApiStatus]);

  const isOperational = Boolean(health?.cardsOperational);
  const isPartial = Boolean(health?.connected && !health?.cardsOperational);

  const statusTone = loading
    ? 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1]'
    : isOperational
      ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
      : isPartial
        ? 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100'
        : 'bg-rose-50 text-rose-800 border-rose-300 hover:bg-rose-100';

  const shortLabel = loading
    ? (isFr ? 'API Cartes...' : 'Cards API...')
    : isOperational
      ? (isFr ? 'Cartes API OK' : 'Cards API OK')
      : isPartial
        ? (isFr ? 'API Partielle' : 'API Partial')
        : (isFr ? 'API Cartes Off' : 'Cards API Off');

  return (
    <div className="relative font-mono">
      <button
        id={compact ? 'btn-nexus-api-status-mobile' : 'btn-nexus-api-status'}
        type="button"
        onClick={() => setOpenDetails(prev => !prev)}
        className={`inline-flex items-center gap-1.5 px-2 py-1 border text-[10px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[30px] ${statusTone}`}
        title={
          isFr
            ? 'Vérifier la connexion en direct à l’API Nexus Cartes BaaS'
            : 'Check live connection to Nexus BaaS Cards API'
        }
      >
        {loading ? (
          <RefreshCw className="w-3 h-3 animate-spin shrink-0 text-[#2563EB]" />
        ) : isOperational ? (
          <CheckCircle2 className="w-3 h-3 shrink-0 text-emerald-600" />
        ) : isPartial ? (
          <AlertTriangle className="w-3 h-3 shrink-0 text-amber-600" />
        ) : (
          <XCircle className="w-3 h-3 shrink-0 text-rose-600" />
        )}
        <span className={compact ? 'hidden xs:inline' : ''}>{shortLabel}</span>
      </button>

      {openDetails && (
        <div
          id="nexus-api-status-popover"
          className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-[#CBD5E1] shadow-xl p-4 z-50 text-xs text-[#0F172A] space-y-3"
        >
          <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
            <div>
              <div className="flex items-center gap-1.5 font-display font-bold text-sm text-[#0F172A]">
                <Activity className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>{isFr ? 'Statut API Cartes Nexus' : 'Nexus Cards API Status'}</span>
              </div>
              <p className="text-[11px] text-[#64748B] mt-0.5">
                {health?.environment === 'sandbox' ? 'Sandbox' : 'Production'} ·{' '}
                {health?.latencyMs !== null && health?.latencyMs !== undefined
                  ? `${health.latencyMs} ms`
                  : isFr ? 'Non mesuré' : 'Not measured'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void checkApiStatus()}
              disabled={loading}
              className="px-2.5 py-1 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] border border-[#BFDBFE] font-bold text-[10px] inline-flex items-center gap-1 cursor-pointer shrink-0"
            >
              <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
              <span>{isFr ? 'Tester' : 'Re-test'}</span>
            </button>
          </div>

          <div className="space-y-2 text-[11px]">
            <div className="flex items-center justify-between py-1 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">{isFr ? 'Passerelle Nexus BaaS' : 'Nexus BaaS Gateway'}</span>
              <span className={`font-bold ${health?.connected ? 'text-emerald-700' : 'text-rose-700'}`}>
                {health?.connected
                  ? (isFr ? `Connectée (HTTP ${health.httpStatus || 200})` : `Connected (HTTP ${health.httpStatus || 200})`)
                  : (isFr ? 'Déconnectée' : 'Disconnected')}
              </span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">{isFr ? 'Émission Cartes & KYC' : 'Cards & KYC Operational'}</span>
              <span className={`font-bold ${isOperational ? 'text-emerald-700' : 'text-amber-700'}`}>
                {isOperational
                  ? (isFr ? 'Opérationnel' : 'Operational')
                  : (isFr ? 'Non opérationnel' : 'Not operational')}
              </span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-[#F1F5F9]">
              <span className="text-[#64748B]">{isFr ? 'Base PostgreSQL' : 'PostgreSQL DB'}</span>
              <span className={`font-bold ${health?.databaseConnected ? 'text-emerald-700' : 'text-rose-700'}`}>
                {health?.databaseConnected
                  ? (isFr ? 'Connectée' : 'Connected')
                  : (isFr ? 'Indisponible' : 'Unavailable')}
              </span>
            </div>

            {health && health.nationalitiesCount > 0 && (
              <div className="flex items-center justify-between py-1 border-b border-[#F1F5F9]">
                <span className="text-[#64748B]">{isFr ? 'Pays KYC éligibles' : 'Eligible KYC countries'}</span>
                <span className="font-bold text-[#0F172A] tabular-nums">{health.nationalitiesCount}</span>
              </div>
            )}
          </div>

          {health?.missingSecrets && health.missingSecrets.length > 0 && (
            <div className="p-2.5 bg-amber-50 border border-amber-200 text-amber-900 text-[11px] space-y-1">
              <div className="font-bold">
                {isFr ? 'Secrets serveur manquants :' : 'Missing server secrets:'}
              </div>
              <div className="font-mono text-[10px] break-all">
                {health.missingSecrets.join(' · ')}
              </div>
            </div>
          )}

          {health?.errorMessage && (
            <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-800 text-[11px] leading-relaxed">
              {health.errorMessage}
            </div>
          )}

          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setOpenDetails(false);
                setPayTab('cards');
              }}
              className="flex-1 py-2 px-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-[11px] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>{isFr ? 'Ouvrir l’espace Cartes' : 'Open Cards Workspace'}</span>
            </button>
            <button
              type="button"
              onClick={() => setOpenDetails(false)}
              className="py-2 px-3 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#475569] font-bold text-[11px] cursor-pointer"
            >
              {isFr ? 'Fermer' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
