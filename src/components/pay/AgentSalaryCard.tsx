import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import { Banknote, CalendarClock, CheckCircle2, Clock3, Loader2 } from 'lucide-react';

export const AgentSalaryCard: React.FC = () => {
  const { currentUser, language, agentSalaryStatus, agentSalaryStatusError, refreshAgentSalaryStatus, claimAgentSalary } = useApp();
  const [loading, setLoading] = useState(false);
  const isFr = language === 'fr';

  useEffect(() => {
    if (!currentUser) return;
    void refreshAgentSalaryStatus();
    const refreshTimer = window.setInterval(() => void refreshAgentSalaryStatus(), 60_000);
    const handleFocus = () => void refreshAgentSalaryStatus();
    window.addEventListener('focus', handleFocus);
    return () => {
      window.clearInterval(refreshTimer);
      window.removeEventListener('focus', handleFocus);
    };
  }, [currentUser?.id]);

  if (!currentUser) return null;

  const nextDate = agentSalaryStatus?.nextEligibleAt
    ? new Date(agentSalaryStatus.nextEligibleAt).toLocaleString(isFr ? 'fr-FR' : 'en-GB', {
        dateStyle: 'medium',
        timeStyle: 'short'
      })
    : null;

  const handleClaim = async () => {
    if (loading || !agentSalaryStatus?.eligible) return;
    setLoading(true);
    try {
      await claimAgentSalary();
    } finally {
      setLoading(false);
    }
  };

  const canClaim = Boolean(agentSalaryStatus?.eligible) && !loading;

  return (
    <section className="bg-white border border-[#BFDBFE] shadow-sm p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex items-start gap-3 min-w-0">
        <div className="w-11 h-11 shrink-0 bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center">
          <Banknote className="w-5 h-5 text-[#2563EB]" />
        </div>
        <div className="min-w-0">
          <div className="text-[10px] font-black uppercase tracking-widest text-[#2563EB]">
            {isFr ? 'Rémunération mensuelle agent' : 'Monthly agent salary'}
          </div>
          <h2 className="text-xl sm:text-2xl font-display font-black text-[#0F172A]">
            300 000 FCFA <span className="text-xs font-bold text-[#64748B]">/ {isFr ? 'mois' : 'month'}</span>
          </h2>
          <p className="text-[11px] text-[#64748B] mt-1 leading-relaxed">
            {isFr
              ? 'Réclamez votre crédit mensuel. Un nouveau crédit est disponible 30 jours après le précédent.'
              : 'Claim your monthly wallet credit. The next credit becomes available 30 days after the previous one.'}
          </p>
          {agentSalaryStatus?.nextEligibleAt && !agentSalaryStatus.eligible && (
            <div className="flex items-center gap-1.5 mt-2 text-[10px] font-bold text-[#64748B]">
              <CalendarClock className="w-3.5 h-3.5 shrink-0" />
              <span>{isFr ? 'Prochain crédit à partir du :' : 'Next credit available from:'} {nextDate}</span>
            </div>
          )}
          {agentSalaryStatus?.eligible && (
            <div className="flex items-center gap-1.5 mt-2 text-[10px] font-bold text-[#15803D]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isFr ? 'Votre crédit mensuel est disponible.' : 'Your monthly credit is available.'}
            </div>
          )}
          {agentSalaryStatusError && (
            <div className="mt-2 text-[10px] font-semibold text-red-600" role="alert">{agentSalaryStatusError}</div>
          )}
          {!agentSalaryStatus && !agentSalaryStatusError && (
            <div className="flex items-center gap-1.5 mt-2 text-[10px] text-[#64748B]">
              <Clock3 className="w-3.5 h-3.5" />
              {isFr ? 'Vérification de votre échéance…' : 'Checking your next eligible date…'}
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={agentSalaryStatusError && !agentSalaryStatus ? () => void refreshAgentSalaryStatus() : handleClaim}
        disabled={!canClaim && !(agentSalaryStatusError && !agentSalaryStatus)}
        className="w-full md:w-auto shrink-0 px-5 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#CBD5E1] disabled:text-[#64748B] text-white font-mono font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Banknote className="w-4 h-4" />}
        {loading
          ? (isFr ? 'Crédit en cours…' : 'Crediting…')
          : canClaim
            ? (isFr ? 'Recevoir 300 000 FCFA' : 'Claim 300,000 FCFA')
            : agentSalaryStatus === null
              ? (agentSalaryStatusError ? (isFr ? 'Réessayer la vérification' : 'Retry eligibility check') : (isFr ? 'Vérification…' : 'Checking…'))
              : (isFr ? 'Disponible dans 30 jours' : 'Available in 30 days')}
      </button>
    </section>
  );
};
