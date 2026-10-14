import React, { useState } from 'react';
import {
  FolderGit2,
  DollarSign,
  TrendingDown,
  Building2,
  CheckCircle2,
  Clock,
  Search,
  Filter,
  Users,
  FileText,
  Calendar,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Receipt,
  Download,
  Copy,
  Link2,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { ProjectTeam, ProjectExpense } from '../../types/projectTeams.js';
import { getStoredProjectTeams } from '../../services/projectTeamsService.js';
import { RecipientExpenseValidationModal } from '../market/RecipientExpenseValidationModal.js';

interface AdminProjectAuditViewProps {
  onSelectProject?: (projectId: string) => void;
}

export const AdminProjectAuditView: React.FC<AdminProjectAuditViewProps> = ({
  onSelectProject
}) => {
  const { language, addToast } = useApp();
  const isFr = language === 'fr';

  const [teams, setTeams] = useState<ProjectTeam[]>(() => getStoredProjectTeams());
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [validatingCode, setValidatingCode] = useState<string | null>(null);

  const refreshTeams = () => {
    setTeams(getStoredProjectTeams());
  };

  // Global metrics across all projects
  const totalContractsBudget = teams.reduce((acc, t) => acc + (t.budgetTotalUsd || 0), 0);
  const totalOperationalAllocated = teams.reduce((acc, t) => acc + (t.allocatedOperationalBudgetUsd || 0), 0);
  const totalExpensesLogged = teams.reduce(
    (acc, t) => acc + (t.expenses || []).reduce((subAcc, exp) => subAcc + (exp.amountUsd || 0), 0),
    0
  );
  const totalSalariesPaid = teams.reduce(
    (acc, t) => acc + (t.members || []).reduce((subAcc, m) => subAcc + (m.payoutShareAmount || 0), 0),
    0
  );

  const filteredTeams = teams.filter(t => {
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    const matchesSearch =
      search === '' ||
      t.projectTitle.toLowerCase().includes(search.toLowerCase()) ||
      t.companyName.toLowerCase().includes(search.toLowerCase()) ||
      t.leaderName.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const activeProject = teams.find(t => t.id === selectedProjectId) || filteredTeams[0] || null;

  const handleExportAuditJson = () => {
    const auditData = {
      exportedAt: new Date().toISOString(),
      platform: 'CERTIFIED OFFICIAL WORKSPACE',
      summary: {
        totalProjects: teams.length,
        activeProjects: teams.filter(t => t.status === 'active').length,
        completedProjects: teams.filter(t => t.status === 'completed').length,
        totalContractsBudgetUSD: totalContractsBudget,
        totalOperationalAllocatedUSD: totalOperationalAllocated,
        totalOperationalExpensesSpentUSD: totalExpensesLogged,
        totalSalariesPaidUSD: totalSalariesPaid
      },
      projects: teams
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(auditData, null, 2));
    const a = document.createElement('a');
    a.href = dataStr;
    a.download = `CERTIFIED_ADMIN_PROJECTS_AUDIT_LEDGER_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    addToast('success', isFr ? 'Audit Téléchargé' : 'Audit Downloaded', isFr ? 'Grand livre des projets et dépenses exporté.' : 'Projects audit exported.');
  };

  return (
    <div className="space-y-6 font-mono text-xs">
      {/* Top Audit Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-3.5 space-y-1">
          <span className="text-[10px] text-[#64748B] uppercase font-bold block">
            {isFr ? 'Budget Global Contrats' : 'Total Contracts Budget'}
          </span>
          <div className="text-base sm:text-lg font-black text-[#0F172A]">
            ${totalContractsBudget.toLocaleString()} <span className="text-xs font-normal text-[#64748B]">USD</span>
          </div>
          <div className="text-[10px] text-[#2563EB]">
            {teams.length} {isFr ? 'projets archivés & en cours' : 'total projects'}
          </div>
        </div>

        <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-3.5 space-y-1">
          <span className="text-[10px] text-[#2563EB] uppercase font-black block">
            {isFr ? 'Budgets Opérationnels Alloués' : 'Allocated Project Budgets'}
          </span>
          <div className="text-base sm:text-lg font-black text-[#2563EB]">
            ${totalOperationalAllocated.toLocaleString()} <span className="text-xs font-normal text-[#64748B]">USD</span>
          </div>
          <div className="text-[10px] text-[#1E3A8A]">
            {isFr ? 'Décidés par les Leads (hors salaire)' : 'Set by leads (excl. salary)'}
          </div>
        </div>

        <div className="bg-red-50/70 border border-red-200 p-3.5 space-y-1">
          <span className="text-[10px] text-red-700 uppercase font-black block">
            {isFr ? 'Dépenses Opérationnelles Réalisées' : 'Total Spent on Projects'}
          </span>
          <div className="text-base sm:text-lg font-black text-red-600">
            -${totalExpensesLogged.toLocaleString()} <span className="text-xs font-normal text-[#64748B]">USD</span>
          </div>
          <div className="text-[10px] text-red-700">
            {teams.reduce((acc, t) => acc + (t.expenses || []).length, 0)} {isFr ? 'écritures au grand livre' : 'recorded expense entries'}
          </div>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 p-3.5 space-y-1">
          <span className="text-[10px] text-emerald-800 uppercase font-black block">
            {isFr ? 'Rémunérations Membres Versées' : 'Total Member Payouts'}
          </span>
          <div className="text-base sm:text-lg font-black text-emerald-700">
            ${totalSalariesPaid.toLocaleString()} <span className="text-xs font-normal text-[#64748B]">USD</span>
          </div>
          <div className="text-[10px] text-emerald-700">
            {teams.reduce((acc, t) => acc + (t.members || []).length, 0)} {isFr ? 'membres rémunérés' : 'paid team members'}
          </div>
        </div>
      </div>

      {/* Control bar: search, status filter and JSON export */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#F8FAFC] p-3 border border-[#CBD5E1]">
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isFr ? "Rechercher un projet, client, lead..." : "Search project, client, lead..."}
              className="w-full pl-9 pr-3 py-1.5 border border-[#CBD5E1] bg-white text-xs outline-none focus:border-[#2563EB]"
            />
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`px-2.5 py-1.5 text-[10px] font-bold uppercase border cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                  : 'bg-white text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
              }`}
            >
              {isFr ? 'Tous' : 'All'} ({teams.length})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('active')}
              className={`px-2.5 py-1.5 text-[10px] font-bold uppercase border cursor-pointer ${
                statusFilter === 'active'
                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                  : 'bg-white text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
              }`}
            >
              {isFr ? 'En Cours' : 'Active'} ({teams.filter(t => t.status === 'active').length})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('completed')}
              className={`px-2.5 py-1.5 text-[10px] font-bold uppercase border cursor-pointer ${
                statusFilter === 'completed'
                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                  : 'bg-white text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
              }`}
            >
              {isFr ? 'Terminés' : 'Completed'} ({teams.filter(t => t.status === 'completed').length})
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleExportAuditJson}
          className="px-3.5 py-1.5 bg-white hover:bg-slate-100 text-[#0F172A] border border-[#CBD5E1] font-bold uppercase text-[10px] flex items-center space-x-1.5 cursor-pointer shadow-2xs self-end sm:self-auto shrink-0"
        >
          <Download className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>{isFr ? 'Exporter Grand Livre JSON' : 'Export Audit JSON'}</span>
        </button>
      </div>

      {/* Main Table & Details Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Table of all projects */}
        <div className="lg:col-span-7 space-y-2">
          <div className="text-[10px] font-black uppercase text-[#64748B] flex items-center justify-between">
            <span>{isFr ? 'Historique des Projets' : 'Projects History'} ({filteredTeams.length})</span>
            <span>{isFr ? 'Cliquez sur une ligne pour voir le grand livre détaillé' : 'Click a row to inspect ledger'}</span>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {filteredTeams.map((team) => {
              const isSelected = activeProject?.id === team.id;
              const teamSpent = (team.expenses || []).reduce((acc, e) => acc + (e.amountUsd || 0), 0);
              const teamAllocated = team.allocatedOperationalBudgetUsd || 0;
              const remaining = teamAllocated - teamSpent;
              const percentUsed = teamAllocated > 0 ? Math.min(100, Math.round((teamSpent / teamAllocated) * 100)) : 0;

              return (
                <div
                  key={team.id}
                  onClick={() => setSelectedProjectId(team.id)}
                  className={`p-3.5 border transition-all cursor-pointer bg-white ${
                    isSelected
                      ? 'border-[#2563EB] ring-2 ring-[#2563EB]/20 bg-[#EFF6FF]/20'
                      : 'border-[#CBD5E1] hover:border-[#2563EB]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span
                          className={`px-1.5 py-0.2 text-[8px] font-black uppercase border ${
                            team.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                              : 'bg-[#F1F5F9] text-[#64748B] border-[#CBD5E1]'
                          }`}
                        >
                          {team.status === 'active' ? (isFr ? 'EN COURS' : 'ACTIVE') : (isFr ? 'TERMINÉ' : 'COMPLETED')}
                        </span>
                        <h4 className="font-display font-black text-sm text-[#0F172A] line-clamp-1">
                          {team.projectTitle}
                        </h4>
                      </div>
                      <div className="text-[11px] text-[#64748B] mt-0.5">
                        {team.companyName} • Lead : <strong className="text-[#0F172A]">{team.leaderName}</strong> ({team.members.length} {isFr ? 'membres' : 'members'})
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-black text-[#0F172A] text-xs">
                        ${team.budgetTotalUsd.toLocaleString()} USD
                      </div>
                      <div className="text-[10px] text-[#64748B]">
                        {isFr ? 'Budget Contrat' : 'Contract Total'}
                      </div>
                    </div>
                  </div>

                  {/* Operational Budget Gauge */}
                  <div className="mt-3 pt-2 border-t border-[#F1F5F9] grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px]">
                    <div>
                      <span className="text-[#64748B] block">{isFr ? 'Budget Opérationnel :' : 'Operational Budget:'}</span>
                      <strong className="text-[#2563EB]">${teamAllocated.toLocaleString()} USD</strong>
                    </div>

                    <div>
                      <span className="text-[#64748B] block">{isFr ? 'Dépensé Traçé :' : 'Spent & Traced:'}</span>
                      <strong className="text-red-600">-${teamSpent.toLocaleString()} USD ({percentUsed}%)</strong>
                    </div>

                    <div>
                      <span className="text-[#64748B] block">{isFr ? 'Solde Restant :' : 'Remaining Balance:'}</span>
                      <strong className={remaining >= 0 ? 'text-emerald-700' : 'text-red-700'}>
                        ${remaining.toLocaleString()} USD
                      </strong>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Project Full Ledger & Expenses Book */}
        <div className="lg:col-span-5">
          {activeProject ? (
            <div className="bg-[#F8FAFC] border-2 border-[#CBD5E1] p-5 space-y-5">
              <div className="border-b border-[#E2E8F0] pb-3">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black uppercase text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 border border-[#BFDBFE]">
                    {isFr ? 'GRAND LIVRE DU PROJET' : 'PROJECT ACCOUNT BOOK'}
                  </span>
                  <span className="text-[10px] text-[#64748B]">
                    ID: {activeProject.id}
                  </span>
                </div>
                <h3 className="font-display font-black text-base text-[#0F172A] uppercase mt-1">
                  {activeProject.projectTitle}
                </h3>
                <div className="text-[11px] text-[#64748B]">
                  Client : <strong className="text-[#0F172A]">{activeProject.companyName}</strong> • Lead : {activeProject.leaderName}
                </div>
              </div>

              {/* Financial Balance Summary Card */}
              <div className="bg-white border border-[#CBD5E1] p-3.5 space-y-2 text-xs">
                <div className="flex justify-between items-center text-[#64748B]">
                  <span>{isFr ? 'Budget Total du Projet :' : 'Total Project Budget:'}</span>
                  <strong className="text-[#0F172A]">${activeProject.budgetTotalUsd.toLocaleString()} USD</strong>
                </div>

                <div className="flex justify-between items-center text-[#2563EB]">
                  <span>{isFr ? 'Budget Opérationnel (Décidé par Lead) :' : 'Operational Budget (Decided by Lead):'}</span>
                  <strong className="font-black">${(activeProject.allocatedOperationalBudgetUsd || 0).toLocaleString()} USD</strong>
                </div>

                <div className="flex justify-between items-center text-red-600">
                  <span>{isFr ? 'Total des Dépenses Réalisées :' : 'Total Operational Expenses:'}</span>
                  <strong>-${(activeProject.expenses || []).reduce((acc, e) => acc + (e.amountUsd || 0), 0).toLocaleString()} USD</strong>
                </div>

                <div className="pt-2 border-t border-[#E2E8F0] flex justify-between items-center text-[#0F172A] font-bold">
                  <span>{isFr ? 'Budget de Fonctionnement Restant :' : 'Remaining Operational Balance:'}</span>
                  <span className="font-black text-emerald-600">
                    ${((activeProject.allocatedOperationalBudgetUsd || 0) - (activeProject.expenses || []).reduce((acc, e) => acc + (e.amountUsd || 0), 0)).toLocaleString()} USD
                  </span>
                </div>
              </div>

              {/* List of Traced Expenses in the Project Account Book */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[10px] font-black uppercase text-[#0F172A]">
                  <span className="flex items-center space-x-1">
                    <Receipt className="w-3 h-3 text-[#2563EB]" />
                    <span>{isFr ? 'Écritures du Livre des Comptes' : 'Expenses Tracing Book'} ({(activeProject.expenses || []).length})</span>
                  </span>
                  <span className="text-[#64748B]">{isFr ? 'Enregistré & Immuable' : 'Recorded'}</span>
                </div>

                {(activeProject.expenses || []).length === 0 ? (
                  <div className="bg-white border border-[#CBD5E1] p-6 text-center text-[#64748B] text-xs">
                    {isFr ? 'Aucune dépense enregistrée sur ce projet.' : 'No expenses recorded for this project.'}
                  </div>
                ) : (
                  <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                    {(activeProject.expenses || []).map((exp: ProjectExpense) => (
                      <div
                        key={exp.id}
                        className="bg-white border border-[#CBD5E1] p-3 space-y-1.5 text-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-bold text-[#0F172A] leading-snug">
                                {exp.purpose}
                              </span>
                              <span className="px-1.5 py-0.2 bg-[#F1F5F9] border border-[#CBD5E1] uppercase text-[9px]">
                                {exp.category}
                              </span>
                              {exp.status === 'pending_validation' ? (
                                <span className="px-1.5 py-0.2 bg-blue-50 text-blue-800 text-[8px] font-black uppercase border border-blue-300">
                                  {isFr ? 'EN ATTENTE VALIDATION' : 'PENDING'}
                                </span>
                              ) : (
                                <span className="px-1.5 py-0.2 bg-emerald-50 text-emerald-800 text-[8px] font-black uppercase border border-emerald-300">
                                  {isFr ? 'VALIDÉ & SCELLÉ' : 'SETTLED'}
                                </span>
                              )}
                            </div>
                            {exp.recipientName && (
                              <div className="text-[10px] text-[#64748B] mt-0.5">
                                {isFr ? 'Prestataire :' : 'Recipient:'} <strong className="text-[#0F172A]">{exp.recipientName}</strong>
                              </div>
                            )}
                          </div>

                          <div className="text-right shrink-0">
                            <span className="font-black text-red-600 block">
                              -${exp.amountUsd.toLocaleString()} USD
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#64748B] pt-1 border-t border-[#F1F5F9]">
                          <div className="flex items-center space-x-1.5">
                            <span>{exp.spentBy} ({exp.spentByHandle || '@member'})</span>
                            <span>•</span>
                            <span>{new Date(exp.spentAt).toLocaleDateString(isFr ? 'fr-FR' : 'en-US')}</span>
                            {exp.receiptReference && (
                              <>
                                <span>•</span>
                                <code className="text-[#2563EB]">{exp.receiptReference}</code>
                              </>
                            )}
                          </div>

                          <div className="flex items-center space-x-1">
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard.writeText(exp.paymentLinkUrl || `https://certified.app/?validateExpense=${exp.paymentLinkCode}`);
                                addToast('success', isFr ? 'Lien de Dépense Copié' : 'Expense Link Copied', exp.paymentLinkCode);
                              }}
                              className="px-2 py-0.5 bg-[#F8FAFC] hover:bg-slate-200 text-[#2563EB] border border-[#CBD5E1] text-[9px] font-bold uppercase flex items-center space-x-1 cursor-pointer"
                              title={isFr ? "Copier le lien à envoyer au prestataire" : "Copy link for recipient"}
                            >
                              <Copy className="w-2.5 h-2.5" />
                              <span>{isFr ? 'Lien' : 'Link'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setValidatingCode(exp.paymentLinkCode)}
                              className={`px-2 py-0.5 text-[9px] font-black uppercase flex items-center space-x-1 cursor-pointer ${
                                exp.status === 'pending_validation'
                                  ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                                  : 'bg-[#0F172A] hover:bg-black text-white'
                              }`}
                            >
                              <ExternalLink className="w-2.5 h-2.5" />
                              <span>{exp.status === 'pending_validation' ? (isFr ? 'Valider' : 'Validate') : (isFr ? 'Reçu' : 'View')}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Members Payout Breakdown (Salaries) */}
              <div className="bg-white border border-[#CBD5E1] p-3.5 space-y-2">
                <span className="text-[10px] font-black uppercase text-[#64748B] block">
                  {isFr ? 'Rémunérations Individuelles Versées (Hors Budget Opérationnel)' : 'Individual Team Member Payouts'}
                </span>
                <div className="space-y-1 text-xs">
                  {(activeProject.members || []).map(m => (
                    <div key={m.id} className="flex justify-between items-center text-[#334155]">
                      <span>{m.name} <span className="text-[10px] text-[#64748B]">({m.role})</span></span>
                      <strong className="text-emerald-700">+${m.payoutShareAmount.toLocaleString()} USD</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 border-2 border-dashed border-[#CBD5E1] text-center text-[#64748B]">
              {isFr ? 'Sélectionnez un projet pour consulter son grand livre.' : 'Select a project to inspect its ledger.'}
            </div>
          )}
        </div>
      </div>

      {validatingCode && (
        <RecipientExpenseValidationModal
          paymentCode={validatingCode}
          onClose={() => setValidatingCode(null)}
          onSuccess={() => {
            refreshTeams();
          }}
        />
      )}
    </div>
  );
};
