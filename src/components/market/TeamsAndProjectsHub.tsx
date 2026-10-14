import React, { useState, useEffect } from 'react';
import {
  Users,
  Briefcase,
  Share2,
  CheckCircle2,
  Clock,
  Copy,
  Plus,
  ArrowRight,
  ShieldCheck,
  Building2,
  Coins,
  Check,
  AlertTriangle,
  FolderCheck,
  FolderGit2,
  UserPlus,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Lock,
  FileText,
  DollarSign,
  Receipt,
  TrendingDown,
  SlidersHorizontal,
  Wallet,
  Link2,
  Utensils,
  Car,
  Send
} from 'lucide-react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { ProjectTeam, ProjectTeamMember, ProjectExpense, MAX_ACTIVE_PROJECTS } from '../../types/projectTeams.js';
import {
  getStoredProjectTeams,
  joinProjectTeam,
  updateProjectTeamStatus,
  spendProjectBudget,
  updateAllocatedOperationalBudget
} from '../../services/projectTeamsService.js';
import {
  createProjectExpensePaymentLink
} from '../../services/expensePaymentLinkService.js';
import {
  RecipientExpenseValidationModal
} from './RecipientExpenseValidationModal.js';

interface TeamsAndProjectsHubProps {
  onGoToDeliverables?: () => void;
  onGoToWorkflow?: () => void;
}

export const TeamsAndProjectsHub: React.FC<TeamsAndProjectsHubProps> = ({
  onGoToDeliverables,
  onGoToWorkflow
}) => {
  const {
    currentUser,
    setMarketView,
    addToast,
    language
  } = useApp();

  const isFr = language === 'fr';

  const [teams, setTeams] = useState<ProjectTeam[]>(() => getStoredProjectTeams());
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'completed'>('all');
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);

  // Invite modal state
  const [inviteModalTeam, setInviteModalTeam] = useState<ProjectTeam | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  // Join modal state (allows simulating joining as a collaborator)
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [joinInviteCode, setJoinInviteCode] = useState('');
  const [joinMemberName, setJoinMemberName] = useState(currentUser?.display_name || '');
  const [joinMemberRole, setJoinMemberRole] = useState('');
  const [joinMemberHandle, setJoinMemberHandle] = useState(currentUser?.username ? `@${currentUser.username}` : '');
  const [joinError, setJoinError] = useState<string | null>(null);
  const [previewTeamForJoin, setPreviewTeamForJoin] = useState<ProjectTeam | null>(null);

  // Spend budget modal state
  const [showSpendModal, setShowSpendModal] = useState(false);
  const [spendAmount, setSpendAmount] = useState<number | ''>('');
  const [spendPurpose, setSpendPurpose] = useState('');
  const [spendCategory, setSpendCategory] = useState<ProjectExpense['category']>('equipment_render');
  const [spendRecipientName, setSpendRecipientName] = useState('');
  const [spendRecipientRole, setSpendRecipientRole] = useState('');
  const [spendReceiptRef, setSpendReceiptRef] = useState('');
  const [spendError, setSpendError] = useState<string | null>(null);

  // Success Link Generated Modal (allows copying and previewing validation)
  const [generatedExpenseLink, setGeneratedExpenseLink] = useState<ProjectExpense | null>(null);
  const [copiedExpenseUrl, setCopiedExpenseUrl] = useState(false);

  // Recipient validation modal (can be opened by recipient or from the team table)
  const [validatingExpenseCode, setValidatingExpenseCode] = useState<string | null>(null);

  // Edit allocated operational budget state (decided by lead)
  const [showEditBudgetModal, setShowEditBudgetModal] = useState(false);
  const [newBudgetVal, setNewBudgetVal] = useState<number | ''>('');
  const [editBudgetError, setEditBudgetError] = useState<string | null>(null);

  const refreshTeams = () => {
    const list = getStoredProjectTeams();
    setTeams(list);
    if (!selectedTeamId && list.length > 0) {
      setSelectedTeamId(list[0].id);
    }
  };

  useEffect(() => {
    refreshTeams();
  }, []);

  const activeTeamsCount = teams.filter(t => t.status === 'active').length;
  const completedTeamsCount = teams.filter(t => t.status === 'completed').length;

  const filteredTeams = teams.filter(t => {
    if (filterStatus === 'all') return true;
    return t.status === filterStatus;
  });

  const selectedTeam = teams.find(t => t.id === selectedTeamId) || filteredTeams[0] || teams[0] || null;

  // Handle invite link generation
  const handleOpenInviteModal = (team: ProjectTeam) => {
    setInviteModalTeam(team);
    setCopiedLink(false);
    setCopiedCode(false);
  };

  const getInviteUrl = (code: string) => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/?joinProject=${code}`;
    }
    return `https://certified.ai.studio/?joinProject=${code}`;
  };

  const handleCopyInviteLink = (code: string) => {
    const url = getInviteUrl(code);
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
    addToast('success', isFr ? 'Lien d’invitation copié' : 'Invite link copied', isFr ? 'Partagez ce lien à vos collaborateurs pour intégrer l’équipe.' : 'Share this link to invite team members.');
  };

  const handleCopyInviteCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
    addToast('success', isFr ? 'Code copié' : 'Code copied', `${code}`);
  };

  // Preview project when user types an invite code in Join Modal
  useEffect(() => {
    if (!joinInviteCode.trim()) {
      setPreviewTeamForJoin(null);
      setJoinError(null);
      return;
    }
    const clean = joinInviteCode.trim().toUpperCase();
    const found = teams.find(t => t.inviteCode.toUpperCase() === clean || t.id === clean);
    if (found) {
      setPreviewTeamForJoin(found);
      setJoinError(null);
    } else {
      setPreviewTeamForJoin(null);
    }
  }, [joinInviteCode, teams]);

  const handleExecuteJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinInviteCode.trim() || !joinMemberName.trim()) {
      setJoinError(isFr ? "Veuillez renseigner le code d'invitation et votre nom." : "Please enter the invite code and your name.");
      return;
    }

    const res = joinProjectTeam({
      inviteCode: joinInviteCode,
      memberName: joinMemberName,
      memberRole: joinMemberRole,
      memberHandle: joinMemberHandle,
      memberEmail: currentUser?.email
    });

    if (!res.success) {
      setJoinError(res.error || (isFr ? "Impossible de rejoindre l'équipe." : "Unable to join team."));
      return;
    }

    refreshTeams();
    if (res.team) {
      setSelectedTeamId(res.team.id);
    }
    setShowJoinModal(false);
    setJoinInviteCode('');
    setJoinMemberRole('');
    setJoinError(null);

    addToast(
      'success',
      isFr ? 'Équipe Rejointe & Rémunération Attribuée !' : 'Team Joined & Payout Granted!',
      isFr
        ? `Vous êtes maintenant membre de « ${res.team?.projectTitle} » avec une quote-part de rémunération de $${res.member?.payoutShareAmount} USD créditée.`
        : `You are now a team member of "${res.team?.projectTitle}" with a $${res.member?.payoutShareAmount} USD remuneration share granted.`
    );
  };

  const handleToggleStatus = (teamId: string, currentStatus: 'active' | 'completed') => {
    const nextStatus = currentStatus === 'active' ? 'completed' : 'active';
    const res = updateProjectTeamStatus(teamId, nextStatus);
    if (!res.success) {
      addToast('error', isFr ? 'Action Refusée' : 'Action Denied', res.error || '');
      return;
    }
    refreshTeams();
    addToast(
      'info',
      isFr ? 'Statut du Projet Mis à Jour' : 'Project Status Updated',
      nextStatus === 'completed'
        ? (isFr ? 'Le projet est maintenant marqué comme terminé.' : 'The project is now marked as completed.')
        : (isFr ? 'Le projet a été réactivé.' : 'The project has been reactivated.')
    );
  };

  // Handle generating the expense payment link for the recipient
  const handleExecuteSpend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTeam) return;

    const numAmount = Number(spendAmount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setSpendError(isFr ? 'Veuillez saisir un montant valide supérieur à 0.' : 'Please enter a valid amount.');
      return;
    }
    if (!spendPurpose.trim()) {
      setSpendError(isFr ? 'Veuillez renseigner le but précis de la dépense.' : 'Please specify the expense purpose.');
      return;
    }

    const res = createProjectExpensePaymentLink({
      teamId: selectedTeam.id,
      amountUsd: numAmount,
      purpose: spendPurpose,
      category: spendCategory,
      recipientName: spendRecipientName,
      recipientRoleOrService: spendRecipientRole,
      spentBy: currentUser?.display_name || selectedTeam.leaderName || 'Lead Projet',
      spentByHandle: currentUser?.username ? `@${currentUser.username}` : (selectedTeam.leaderHandle || '@leader'),
      receiptReference: spendReceiptRef
    });

    if (!res.success || !res.expense) {
      setSpendError(res.error || (isFr ? 'Erreur lors de la création du lien.' : 'Error generating payment link.'));
      return;
    }

    refreshTeams();
    setShowSpendModal(false);
    setSpendAmount('');
    setSpendPurpose('');
    setSpendRecipientName('');
    setSpendRecipientRole('');
    setSpendReceiptRef('');
    setSpendError(null);

    // Open Generated Link modal so user can copy and send link to recipient
    setGeneratedExpenseLink(res.expense);
    setCopiedExpenseUrl(false);

    addToast(
      'success',
      isFr ? 'Lien de Paiement de Dépense Prêt' : 'Expense Payment Link Ready',
      isFr
        ? `Lien généré pour $${numAmount.toLocaleString()} USD. Transmettez-le au prestataire pour validation.`
        : `Payment link created for $${numAmount.toLocaleString()} USD. Send to recipient to validate.`
    );
  };

  // Handle project leader changing the allocated operational budget
  const handleSaveOperationalBudget = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTeam) return;

    const numVal = Number(newBudgetVal);
    if (isNaN(numVal) || numVal < 0) {
      setEditBudgetError(isFr ? 'Veuillez indiquer un budget valide.' : 'Please enter a valid budget.');
      return;
    }

    const res = updateAllocatedOperationalBudget({
      teamId: selectedTeam.id,
      newBudgetUsd: numVal
    });

    if (!res.success) {
      setEditBudgetError(res.error || (isFr ? 'Erreur de mise à jour.' : 'Error updating budget.'));
      return;
    }

    refreshTeams();
    setShowEditBudgetModal(false);
    setNewBudgetVal('');
    setEditBudgetError(null);

    addToast(
      'success',
      isFr ? 'Budget Opérationnel Réévalué' : 'Operational Budget Updated',
      isFr
        ? `Nouveau budget de fonctionnement : $${numVal.toLocaleString()} USD fixé par le lead.`
        : `New operational budget: $${numVal.toLocaleString()} USD.`
    );
  };

  return (
    <div className="space-y-6 font-mono">
      {/* ------------------------------------------------------------- */}
      {/* HEADER BANNER: RULE 3 MAX ACTIVE PROJECTS & WORKSPACE STATUS */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-white border-2 border-[#CBD5E1] p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F1F5F9] pb-4 mb-4">
          <div>
            <div className="flex items-center space-x-2">
              <OfficialCertificationBadge size="xs" />
              <span className="text-[10px] font-black uppercase tracking-widest text-[#2563EB]">
                {isFr ? 'COLLABORATION & CANDIDATURES CERTIFIED' : 'CERTIFIED COLLABORATION & TEAMS'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-black text-[#0F172A] uppercase tracking-tight mt-1">
              {isFr ? 'Équipes & Projets Collaboratifs' : 'Project Teams & Collaboration'}
            </h1>
            <p className="text-xs text-[#64748B] mt-0.5">
              {isFr
                ? "Dès la candidature à un projet, l'équipe se crée automatiquement. Le chef de projet peut inviter des membres qui reçoivent leur brief et leur rémunération."
                : "Upon project candidacy, the team is automatically formed. The project leader can invite members who access the brief and receive their payout."}
            </p>
          </div>

          {/* Quick Action Buttons: Join with Link + Active Slots Gauge */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                {[1, 2, 3].map((slot) => (
                  <span
                    key={slot}
                    className={`w-3 h-3 border ${
                      slot <= activeTeamsCount
                        ? 'bg-[#2563EB] border-[#1D4ED8]'
                        : 'bg-white border-[#CBD5E1]'
                    }`}
                    title={
                      slot <= activeTeamsCount
                        ? (isFr ? `Slot ${slot} : Projet Actif` : `Slot ${slot}: Active Project`)
                        : (isFr ? `Slot ${slot} : Disponible` : `Slot ${slot}: Available`)
                    }
                  />
                ))}
              </div>
              <span className="text-xs font-black text-[#0F172A]">
                {activeTeamsCount}/{MAX_ACTIVE_PROJECTS} {isFr ? 'Actifs Max' : 'Active Max'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowJoinModal(true);
                setJoinError(null);
              }}
              className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 shadow-2xs transition-all cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>{isFr ? 'Rejoindre une Équipe' : 'Join a Team'}</span>
            </button>
          </div>
        </div>

        {/* Rule Highlight Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-3 text-[#1E3A8A] flex items-start space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
            <div>
              <span className="font-black uppercase text-[10px] block">
                {isFr ? 'Règle des 3 Projets Actifs' : '3 Active Projects Rule'}
              </span>
              <p className="text-[11px] leading-tight text-[#334155] mt-0.5">
                {isFr
                  ? 'Maximum 3 projets en simultané. Le dépôt du livrable final bascule le projet en mode « Terminé ».'
                  : 'Strict maximum of 3 concurrent projects. Deliverable upload marks the project as "Completed".'}
              </p>
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-3 text-[#0F172A] flex items-start space-x-2">
            <Share2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
            <div>
              <span className="font-black uppercase text-[10px] block">
                {isFr ? 'Lien d’Invitation Chef de Projet' : 'Leader Invitation Link'}
              </span>
              <p className="text-[11px] leading-tight text-[#475569] mt-0.5">
                {isFr
                  ? 'Celui qui candidate devient le chef d’équipe et peut partager un lien direct à ses co-équipiers.'
                  : 'The applicant becomes project leader and can dispatch an invitation link to recruit collaborators.'}
              </p>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 p-3 text-emerald-950 flex items-start space-x-2">
            <Coins className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-black uppercase text-[10px] text-emerald-900 block">
                {isFr ? 'Rémunération & Accès au Brief' : 'Remuneration & Brief Access'}
              </span>
              <p className="text-[11px] leading-tight text-emerald-800 mt-0.5">
                {isFr
                  ? 'Tout membre qui rejoint l’équipe accède au brief et touche sa rémunération P2P 0% frais.'
                  : 'Every joining member unlocks the brief specifications and receives their dedicated remuneration share.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* FILTER & TABS STRIP */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white border border-[#CBD5E1] p-2">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase">
          <button
            type="button"
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1.5 border transition-colors cursor-pointer ${
              filterStatus === 'all'
                ? 'bg-[#2563EB] text-white border-[#2563EB]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
            }`}
          >
            {isFr ? 'Tous les Projets' : 'All Projects'} ({teams.length})
          </button>

          <button
            type="button"
            onClick={() => setFilterStatus('active')}
            className={`px-3 py-1.5 border transition-colors cursor-pointer flex items-center space-x-1.5 ${
              filterStatus === 'active'
                ? 'bg-[#2563EB] text-white border-[#2563EB]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{isFr ? 'En Cours' : 'Active'} ({activeTeamsCount}/3)</span>
          </button>

          <button
            type="button"
            onClick={() => setFilterStatus('completed')}
            className={`px-3 py-1.5 border transition-colors cursor-pointer ${
              filterStatus === 'completed'
                ? 'bg-[#2563EB] text-white border-[#2563EB]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
            }`}
          >
            {isFr ? 'Terminés' : 'Completed'} ({completedTeamsCount})
          </button>
        </div>

        <div className="text-[11px] text-[#64748B] flex items-center space-x-2 px-2">
          <span>{isFr ? 'Passer un projet en mode terminé :' : 'Complete a project:'}</span>
          <button
            type="button"
            onClick={() => {
              if (onGoToDeliverables) onGoToDeliverables();
              else if (setMarketView) setMarketView('deliverables');
            }}
            className="text-[#2563EB] hover:underline font-black uppercase text-[10px] cursor-pointer"
          >
            {isFr ? 'Déposer son Livrable →' : 'Deposit Deliverable →'}
          </button>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* MAIN TWO-COLUMN WORKSPACE: PROJECTS LIST (LEFT) & DETAIL (RIGHT) */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Projects Cards */}
        <div className="lg:col-span-5 space-y-3">
          {filteredTeams.length === 0 ? (
            <div className="bg-white border-2 border-[#CBD5E1] p-8 text-center space-y-3">
              <FolderGit2 className="w-10 h-10 text-[#94A3B8] mx-auto" />
              <div className="font-display font-black text-sm uppercase text-[#0F172A]">
                {isFr ? 'Aucun projet dans cette catégorie' : 'No projects in this category'}
              </div>
              <p className="text-xs text-[#64748B]">
                {isFr
                  ? 'Sélectionnez un concept dans l’étape 02 pour créer un projet et former son équipe.'
                  : 'Select a concept in step 02 to launch a project and assemble a team.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  if (onGoToWorkflow) onGoToWorkflow();
                  else if (setMarketView) setMarketView('workflow');
                }}
                className="px-4 py-2 bg-[#2563EB] text-white text-xs font-black uppercase cursor-pointer"
              >
                {isFr ? 'Voir les Opportunités (Job)' : 'Browse Job Opportunities'}
              </button>
            </div>
          ) : (
            filteredTeams.map((team) => {
              const isSelected = selectedTeam?.id === team.id;
              const isActive = team.status === 'active';

              return (
                <div
                  key={team.id}
                  onClick={() => setSelectedTeamId(team.id)}
                  className={`border-2 p-4 transition-all cursor-pointer bg-white relative ${
                    isSelected
                      ? 'border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-xs'
                      : 'border-[#CBD5E1] hover:border-[#2563EB]'
                  }`}
                >
                  {/* Status Tag */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`px-2 py-0.5 text-[9px] font-black uppercase border flex items-center space-x-1 ${
                        isActive
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : 'bg-[#F1F5F9] text-[#64748B] border-[#CBD5E1]'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                      <span>{isActive ? (isFr ? 'EN COURS (ACTIF)' : 'ACTIVE') : (isFr ? 'TERMINÉ' : 'COMPLETED')}</span>
                    </span>

                    <span className="text-[10px] text-[#2563EB] font-black">
                      ${team.budgetTotalUsd.toLocaleString()} USD
                    </span>
                  </div>

                  <h3 className="font-display font-black text-sm text-[#0F172A] uppercase line-clamp-1">
                    {team.projectTitle}
                  </h3>

                  <div className="flex items-center space-x-1 text-xs text-[#64748B] mt-0.5">
                    <Building2 className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span className="font-bold text-[#0F172A]">{team.companyName}</span>
                  </div>

                  {/* Team Members Badges Preview */}
                  <div className="mt-3 pt-2.5 border-t border-[#F1F5F9] flex items-center justify-between text-xs text-[#64748B]">
                    <div className="flex items-center space-x-1.5">
                      <div className="flex -space-x-1.5 overflow-hidden">
                        {team.members.map((m) => (
                          <div
                            key={m.id}
                            className="w-5 h-5 rounded-none border border-white bg-[#2563EB] text-white flex items-center justify-center text-[9px] font-black uppercase"
                            title={`${m.name} (${m.role})`}
                          >
                            {m.avatarSeed}
                          </div>
                        ))}
                      </div>
                      <span className="text-[11px] font-bold text-[#0F172A]">
                        {team.members.length} {isFr ? 'membre(s)' : 'member(s)'}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1 text-[10px] text-[#2563EB] font-bold">
                      <span>{isFr ? 'Voir équipe' : 'View team'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Column: Active Team Dossier & Members List */}
        <div className="lg:col-span-7">
          {selectedTeam ? (
            <div className="bg-white border-2 border-[#CBD5E1] p-6 shadow-xs space-y-6">
              {/* Project Title & Management Header */}
              <div className="border-b border-[#E2E8F0] pb-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-black uppercase border ${
                        selectedTeam.status === 'active'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : 'bg-[#F1F5F9] text-[#64748B] border-[#CBD5E1]'
                      }`}
                    >
                      {selectedTeam.status === 'active'
                        ? (isFr ? 'PROJET EN COURS' : 'ACTIVE PROJECT')
                        : (isFr ? 'PROJET TERMINÉ' : 'COMPLETED PROJECT')}
                    </span>
                    <span className="text-[10px] text-[#64748B]">
                      {isFr ? 'Créé le :' : 'Created:'}{' '}
                      {new Date(selectedTeam.createdAt).toLocaleDateString(isFr ? 'fr-FR' : 'en-US')}
                    </span>
                  </div>

                  {/* Toggle Complete / Reactivate Button */}
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(selectedTeam.id, selectedTeam.status)}
                      className={`px-3 py-1 text-[10px] font-black uppercase border transition-colors cursor-pointer ${
                        selectedTeam.status === 'active'
                          ? 'bg-white hover:bg-slate-50 text-[#0F172A] border-[#CBD5E1]'
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
                      }`}
                    >
                      {selectedTeam.status === 'active'
                        ? (isFr ? 'Basculer en Terminé' : 'Mark as Completed')
                        : (isFr ? 'Réactiver le Projet' : 'Reactivate Project')}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenInviteModal(selectedTeam)}
                      className="px-3 py-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[10px] font-black uppercase flex items-center space-x-1 cursor-pointer shadow-2xs"
                    >
                      <Share2 className="w-3 h-3" />
                      <span>{isFr ? 'Inviter un Membre' : 'Invite Member'}</span>
                    </button>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl sm:text-2xl font-display font-black text-[#0F172A] uppercase tracking-tight">
                    {selectedTeam.projectTitle}
                  </h2>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] mt-1">
                    <span className="font-bold text-[#0F172A]">
                      {selectedTeam.companyName}
                    </span>
                    <span>•</span>
                    <span>
                      {isFr ? 'Chef d’équipe :' : 'Project Lead:'}{' '}
                      <strong className="text-[#2563EB]">{selectedTeam.leaderName}</strong> ({selectedTeam.leaderHandle || '@leader'})
                    </span>
                    <span>•</span>
                    <span className="font-black text-emerald-600">
                      Budget : ${selectedTeam.budgetTotalUsd.toLocaleString()} USD
                    </span>
                  </div>
                </div>
              </div>

              {/* Deliverable Status Banner if Completed */}
              {selectedTeam.status === 'completed' && (
                <div className="p-3.5 bg-emerald-50 border-2 border-emerald-300 text-emerald-950 text-xs flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-black uppercase text-[10px] text-emerald-900 block">
                      {isFr ? 'Livrable Officiel Envoyé — Projet Terminé' : 'Official Deliverable Submitted — Project Completed'}
                    </span>
                    <p className="text-[11px] text-emerald-800 mt-0.5">
                      {selectedTeam.deliverableFileName
                        ? `${isFr ? 'Fichier scellé :' : 'Sealed file:'} ${selectedTeam.deliverableFileName}`
                        : (isFr ? 'Le travail créatif a été finalisé et archivé avec succès.' : 'Creative work has been finalized and archived.')}
                    </p>
                  </div>
                </div>
              )}

              {/* Brief Summary Box */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                  <span className="font-black uppercase text-[#2563EB] text-[10px] flex items-center space-x-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{isFr ? 'Cahier des Charges & Brief du Projet' : 'Project Brief & Specifications'}</span>
                  </span>
                  <span className="text-[10px] text-[#64748B]">
                    {selectedTeam.brief.deliverablesCount} {isFr ? 'livrable(s) attendu(s)' : 'deliverables'}
                  </span>
                </div>
                <p className="text-[#334155] leading-relaxed">
                  {selectedTeam.brief.description}
                </p>
                {selectedTeam.brief.specifications && selectedTeam.brief.specifications.length > 0 && (
                  <div className="pt-2">
                    <span className="text-[10px] font-bold text-[#0F172A] uppercase block mb-1">
                      {isFr ? 'Spécifications techniques :' : 'Technical specs:'}
                    </span>
                    <ul className="space-y-1">
                      {selectedTeam.brief.specifications.map((spec, sIdx) => (
                        <li key={sIdx} className="flex items-center space-x-2 text-[11px] text-[#475569]">
                          <Check className="w-3 h-3 text-[#2563EB] shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* ------------------------------------------------------------- */}
              {/* SECTION BUDGET DU PROJET & LIVRE DES COMPTES */}
              {/* ------------------------------------------------------------- */}
              {(() => {
                const totalExpenses = (selectedTeam.expenses || []).reduce((acc, exp) => acc + (exp.amountUsd || 0), 0);
                const operationalBudget = selectedTeam.allocatedOperationalBudgetUsd || 0;
                const remainingBudget = operationalBudget - totalExpenses;
                const budgetPercentUsed = operationalBudget > 0 ? Math.min(100, Math.round((totalExpenses / operationalBudget) * 100)) : 0;

                return (
                  <div className="border-2 border-[#CBD5E1] bg-white p-5 space-y-4 shadow-xs">
                    {/* Header with Title and Spend Button */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F1F5F9] pb-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] flex items-center justify-center shrink-0">
                          <Wallet className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-display font-black text-sm uppercase text-[#0F172A]">
                              {isFr ? 'Budget Opérationnel du Projet' : 'Project Operational Budget'}
                            </h3>
                            <span className="px-2 py-0.2 bg-emerald-50 text-emerald-700 text-[9px] font-black uppercase border border-emerald-300">
                              {isFr ? 'HORS SALAIRE' : 'EXCL. SALARY'}
                            </span>
                          </div>
                          <p className="text-[10px] text-[#64748B]">
                            {isFr
                              ? "Ce budget ne va pas dans le compte d'un membre. Il finance le bon déroulement du projet et chaque dépense est tracée."
                              : "This budget remains locked to project operations. All spendings are traced in the account book."}
                          </p>
                        </div>
                      </div>

                      {/* CTA Buttons: Depenser le Budget + Ajuster Budget (Lead) */}
                      <div className="flex items-center space-x-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setNewBudgetVal(operationalBudget);
                            setEditBudgetError(null);
                            setShowEditBudgetModal(true);
                          }}
                          className="px-2.5 py-1.5 bg-white hover:bg-slate-50 text-[#0F172A] border border-[#CBD5E1] text-[10px] font-bold uppercase flex items-center space-x-1 cursor-pointer"
                          title={isFr ? "Ajuster le budget opérationnel (décidé par le lead)" : "Adjust operational budget"}
                        >
                          <SlidersHorizontal className="w-3 h-3 text-[#2563EB]" />
                          <span>{isFr ? 'Fixer Budget' : 'Set Budget'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSpendAmount('');
                            setSpendPurpose('');
                            setSpendReceiptRef('');
                            setSpendError(null);
                            setShowSpendModal(true);
                          }}
                          className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                        >
                          <TrendingDown className="w-3.5 h-3.5" />
                          <span>{isFr ? 'Dépenser le Budget' : 'Spend Budget'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Operational Budget Balance Bar */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
                      <div>
                        <span className="text-[10px] text-[#64748B] uppercase font-bold block">
                          {isFr ? 'Budget Alloué Décidé par le Lead :' : 'Allocated Budget:'}
                        </span>
                        <div className="text-base font-black text-[#2563EB]">
                          ${operationalBudget.toLocaleString()} <span className="text-[10px] text-[#64748B]">USD</span>
                        </div>
                        <span className="text-[9px] text-[#64748B]">
                          {isFr ? 'Dédié au déroulement du projet' : 'Project operations fund'}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] text-[#64748B] uppercase font-bold block">
                          {isFr ? 'Dépenses Tracées au Grand Livre :' : 'Recorded Expenses:'}
                        </span>
                        <div className="text-base font-black text-red-600">
                          -${totalExpenses.toLocaleString()} <span className="text-[10px] text-[#64748B]">USD ({budgetPercentUsed}%)</span>
                        </div>
                        <span className="text-[9px] text-red-700">
                          {(selectedTeam.expenses || []).length} {isFr ? 'dépenses enregistrées' : 'traced expenses'}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] text-[#64748B] uppercase font-bold block">
                          {isFr ? 'Budget Restant Disponible :' : 'Remaining Available:'}
                        </span>
                        <div className={`text-base font-black ${remainingBudget >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                          ${remainingBudget.toLocaleString()} <span className="text-[10px] text-[#64748B]">USD</span>
                        </div>
                        <span className="text-[9px] text-emerald-800">
                          {remainingBudget > 0 ? (isFr ? 'Fonds opérationnels actifs' : 'Active project funds') : (isFr ? 'Budget épuisé' : 'Depleted')}
                        </span>
                      </div>
                    </div>

                    {/* Gauge Progress Bar */}
                    <div className="w-full bg-[#E2E8F0] h-1.5 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${budgetPercentUsed > 85 ? 'bg-red-500' : 'bg-[#2563EB]'}`}
                        style={{ width: `${budgetPercentUsed}%` }}
                      />
                    </div>

                    {/* Livre des comptes / Traces of Expenses Table */}
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center justify-between text-[11px] font-black uppercase text-[#0F172A]">
                        <span className="flex items-center space-x-1.5">
                          <Receipt className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>{isFr ? 'Livre des Comptes du Projet (Traçabilité)' : 'Project Account Book'}</span>
                        </span>
                        <span className="text-[10px] text-[#64748B]">
                          {(selectedTeam.expenses || []).length} {isFr ? 'écriture(s)' : 'entries'}
                        </span>
                      </div>

                      {(selectedTeam.expenses || []).length === 0 ? (
                        <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] text-center text-[#64748B] text-xs">
                          {isFr
                            ? 'Aucune dépense enregistrée pour le moment. Cliquez sur « Dépenser le Budget » pour consigner une dépense.'
                            : 'No expenses recorded yet. Click "Spend Budget" to trace an expenditure.'}
                        </div>
                      ) : (
                        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                          {(selectedTeam.expenses || []).map((exp) => (
                            <div
                              key={exp.id}
                              className="p-3 bg-[#F8FAFC] border border-[#CBD5E1] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                            >
                              <div className="space-y-1 flex-1">
                                <div className="font-bold text-[#0F172A] flex flex-wrap items-center gap-1.5">
                                  <span>{exp.purpose}</span>
                                  <span className="px-1.5 py-0.2 bg-[#EFF6FF] text-[#2563EB] text-[8px] font-black uppercase border border-[#BFDBFE]">
                                    {exp.category}
                                  </span>
                                  {exp.status === 'pending_validation' ? (
                                    <span className="px-1.5 py-0.2 bg-blue-50 text-blue-800 text-[8px] font-black uppercase border border-blue-300 flex items-center space-x-1">
                                      <Clock className="w-2.5 h-2.5 text-[#2563EB]" />
                                      <span>{isFr ? 'EN ATTENTE VALIDATION PRESTATAIRE' : 'PENDING RECIPIENT'}</span>
                                    </span>
                                  ) : (
                                    <span className="px-1.5 py-0.2 bg-emerald-50 text-emerald-800 text-[8px] font-black uppercase border border-emerald-300 flex items-center space-x-1">
                                      <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                                      <span>{isFr ? 'VALIDÉ & SCELLÉ' : 'SETTLED & SEALED'}</span>
                                    </span>
                                  )}
                                </div>

                                <div className="text-[10px] text-[#64748B] flex flex-wrap items-center gap-1.5">
                                  {exp.recipientName && (
                                    <>
                                      <span>{isFr ? 'Prestataire :' : 'Recipient:'} <strong className="text-[#0F172A]">{exp.recipientName}</strong></span>
                                      <span>•</span>
                                    </>
                                  )}
                                  <span>{isFr ? 'Engagé par :' : 'By:'} <strong className="text-[#0F172A]">{exp.spentBy}</strong></span>
                                  <span>•</span>
                                  <span>{new Date(exp.spentAt).toLocaleDateString(isFr ? 'fr-FR' : 'en-US')}</span>
                                  {exp.receiptReference && (
                                    <>
                                      <span>•</span>
                                      <span>Réf : {exp.receiptReference}</span>
                                    </>
                                  )}
                                </div>
                              </div>

                              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1.5 shrink-0">
                                <span className="font-black text-red-600 text-xs sm:text-sm">
                                  -${exp.amountUsd.toLocaleString()} USD
                                </span>

                                <div className="flex items-center space-x-1.5">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      navigator.clipboard.writeText(exp.paymentLinkUrl || `https://certified.ai.studio/?validateExpense=${exp.paymentLinkCode}`);
                                      addToast('success', isFr ? 'Lien de Dépense Copié' : 'Expense Link Copied', exp.paymentLinkCode);
                                    }}
                                    className="px-2 py-0.5 bg-white hover:bg-slate-100 text-[#2563EB] border border-[#CBD5E1] text-[9px] font-bold uppercase flex items-center space-x-1 cursor-pointer"
                                    title={isFr ? "Copier le lien à envoyer au prestataire" : "Copy link for recipient"}
                                  >
                                    <Copy className="w-2.5 h-2.5" />
                                    <span>{isFr ? 'Lien' : 'Link'}</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => setValidatingExpenseCode(exp.paymentLinkCode)}
                                    className={`px-2 py-0.5 text-[9px] font-black uppercase flex items-center space-x-1 cursor-pointer ${
                                      exp.status === 'pending_validation'
                                        ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                                        : 'bg-[#0F172A] hover:bg-black text-white'
                                    }`}
                                  >
                                    <ExternalLink className="w-2.5 h-2.5" />
                                    <span>{exp.status === 'pending_validation' ? (isFr ? 'Valider' : 'Validate') : (isFr ? 'Voir Reçu' : 'View')}</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* ------------------------------------------------------------- */}
              {/* MEMBERS LIST & REMUNERATION REPARTITION */}
              {/* ------------------------------------------------------------- */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-[#2563EB]" />
                    <h3 className="font-display font-black text-sm uppercase text-[#0F172A]">
                      {isFr ? 'Membres de l’Équipe' : 'Team Members'} ({selectedTeam.members.length})
                    </h3>
                  </div>

                  <span className="text-[10px] text-[#64748B] uppercase">
                    {isFr ? 'Rémunération 0% frais garantie' : 'Guaranteed 0% fee payout'}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {selectedTeam.members.map((member, idx) => (
                    <div
                      key={member.id || idx}
                      className="bg-[#F8FAFC] border border-[#CBD5E1] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-[#2563EB] text-white flex items-center justify-center font-display font-black text-xs uppercase shrink-0">
                          {member.avatarSeed}
                        </div>

                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-[#0F172A] text-sm">
                              {member.name}
                            </span>
                            {member.isLead && (
                              <span className="px-1.5 py-0.2 bg-[#2563EB] text-white text-[8px] font-black uppercase">
                                {isFr ? 'CHEF DE PROJET' : 'LEAD'}
                              </span>
                            )}
                            <span className="text-[#64748B] text-[11px]">
                              {member.handle}
                            </span>
                          </div>
                          <div className="text-[11px] text-[#475569] mt-0.5">
                            {member.role}
                          </div>
                        </div>
                      </div>

                      {/* Remuneration Share Box */}
                      <div className="flex items-center space-x-3 self-end sm:self-auto">
                        <div className="text-right">
                          <span className="text-[9px] text-[#64748B] uppercase block">
                            {isFr ? 'Rémunération Reçue' : 'Remuneration'}
                          </span>
                          <span className="font-black text-emerald-600 text-xs sm:text-sm">
                            +${member.payoutShareAmount.toLocaleString()} {member.payoutShareCurrency}
                          </span>
                        </div>

                        <div className="w-6 h-6 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-700" title={isFr ? "Rémunération confirmée" : "Remuneration confirmed"}>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions: Upload Deliverable or Open Invite Modal */}
              <div className="pt-3 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-[11px] text-[#64748B]">
                  {isFr
                    ? "Besoin de renfort ? Envoyez le lien d'invitation à un collègue."
                    : "Need more hands? Dispatch the invite link to recruit a peer."}
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => handleOpenInviteModal(selectedTeam)}
                    className="flex-1 sm:flex-none px-3.5 py-2 bg-white hover:bg-[#F8FAFC] text-[#2563EB] border border-[#2563EB] text-xs font-black uppercase flex items-center justify-center space-x-1.5 cursor-pointer shadow-2xs"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{isFr ? 'Lien d’Invitation' : 'Invite Link'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (onGoToDeliverables) onGoToDeliverables();
                      else if (setMarketView) setMarketView('deliverables');
                    }}
                    className="flex-1 sm:flex-none px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase flex items-center justify-center space-x-1.5 cursor-pointer shadow-2xs"
                  >
                    <span>{isFr ? 'Déposer le Livrable (1 Go)' : 'Submit Deliverable (1 GB)'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-[#CBD5E1] p-10 text-center text-xs text-[#64748B]">
              {isFr ? 'Sélectionnez un projet pour afficher ses membres.' : 'Select a project to view its team.'}
            </div>
          )}
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* MODAL 1: SHARE INVITE LINK MODAL */}
      {/* ------------------------------------------------------------- */}
      {inviteModalTeam && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-100">
          <div className="bg-white border-2 border-[#2563EB] max-w-lg w-full p-6 shadow-2xl space-y-5 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center space-x-2">
                <Share2 className="w-4 h-4 text-[#2563EB]" />
                <h3 className="font-display font-black text-sm uppercase text-[#0F172A]">
                  {isFr ? 'Inviter à Rejoindre l’Équipe' : 'Invite to Project Team'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInviteModalTeam(null)}
                className="text-[#94A3B8] hover:text-[#0F172A] font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-[#2563EB] font-black uppercase">
                {isFr ? 'PROJET CONCERNÉ :' : 'PROJECT:'}
              </span>
              <div className="font-bold text-sm text-[#0F172A]">
                {inviteModalTeam.projectTitle}
              </div>
              <p className="text-[11px] text-[#64748B]">
                {isFr
                  ? "Envoyez ce lien ou ce code à la personne de votre choix. Dès qu'elle rejoint l'équipe, elle aura accès au brief et touchera sa rémunération."
                  : "Send this link or code to your collaborator. Once they accept, they will access the brief and receive their remuneration share."}
              </p>
            </div>

            {/* Link Box */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-[#0F172A] uppercase">
                {isFr ? 'Lien d’Invitation Direct' : 'Direct Invitation Link'}
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  readOnly
                  value={getInviteUrl(inviteModalTeam.inviteCode)}
                  className="flex-1 p-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-mono outline-none text-[#0F172A]"
                />
                <button
                  type="button"
                  onClick={() => handleCopyInviteLink(inviteModalTeam.inviteCode)}
                  className="px-3 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black uppercase text-[10px] flex items-center space-x-1 cursor-pointer shrink-0"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? (isFr ? 'Copié !' : 'Copied!') : (isFr ? 'Copier' : 'Copy')}</span>
                </button>
              </div>
            </div>

            {/* Code Box */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-[#0F172A] uppercase">
                {isFr ? 'Code d’Équipe' : 'Team Invite Code'}
              </label>
              <div className="flex items-center gap-1.5">
                <span className="flex-1 p-2 bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-black text-[#2563EB] tracking-widest text-center">
                  {inviteModalTeam.inviteCode}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyInviteCode(inviteModalTeam.inviteCode)}
                  className="px-3 py-2 bg-white hover:bg-[#F8FAFC] text-[#2563EB] border border-[#CBD5E1] font-black uppercase text-[10px] flex items-center space-x-1 cursor-pointer shrink-0"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5 text-[#2563EB]" />}
                  <span>{copiedCode ? (isFr ? 'Copié !' : 'Copied!') : (isFr ? 'Copier' : 'Copy')}</span>
                </button>
              </div>
            </div>

            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] space-y-1">
              <span className="font-black uppercase block">
                {isFr ? '✓ Rémunération Automatique :' : '✓ Automated Payout:'}
              </span>
              <p>
                {isFr
                  ? `Chaque nouveau membre intègre l'équipe et reçoit automatiquement une quote-part du budget total ($${inviteModalTeam.budgetTotalUsd.toLocaleString()} USD) sans aucun frais déduit.`
                  : `Each new member gets registered and automatically receives a share of the $${inviteModalTeam.budgetTotalUsd.toLocaleString()} USD budget with zero platform fees.`}
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setInviteModalTeam(null)}
                className="px-4 py-2 bg-[#0F172A] hover:bg-black text-white text-xs font-black uppercase cursor-pointer"
              >
                {isFr ? 'Fermer' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL 2: JOIN TEAM MODAL */}
      {/* ------------------------------------------------------------- */}
      {showJoinModal && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-100">
          <form
            onSubmit={handleExecuteJoin}
            className="bg-white border-2 border-[#2563EB] max-w-lg w-full p-6 shadow-2xl space-y-4 font-mono text-xs"
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center space-x-2">
                <UserPlus className="w-4 h-4 text-[#2563EB]" />
                <h3 className="font-display font-black text-sm uppercase text-[#0F172A]">
                  {isFr ? 'Rejoindre une Équipe de Projet' : 'Join a Project Team'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowJoinModal(false)}
                className="text-[#94A3B8] hover:text-[#0F172A] font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            {joinError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{joinError}</span>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
                {isFr ? 'Code d’invitation reçu' : 'Invitation Code'} *
              </label>
              <input
                type="text"
                required
                value={joinInviteCode}
                onChange={(e) => setJoinInviteCode(e.target.value)}
                placeholder="Ex: JOIN-EAGLE-8842 ou CERT-XXXX"
                className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white uppercase"
              />
            </div>

            {/* Preview of the project if invite code matched */}
            {previewTeamForJoin && (
              <div className="p-3 bg-[#EFF6FF] border border-[#BFDBFE] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-[#2563EB] uppercase">
                    {isFr ? 'PROJET TROUVÉ :' : 'PROJECT FOUND:'}
                  </span>
                  <span className="text-[10px] font-black text-emerald-600">
                    Budget Total : ${previewTeamForJoin.budgetTotalUsd.toLocaleString()} USD
                  </span>
                </div>
                <div className="font-bold text-[#0F172A]">
                  {previewTeamForJoin.projectTitle}
                </div>
                <div className="text-[11px] text-[#475569]">
                  {previewTeamForJoin.companyName} • {previewTeamForJoin.members.length} {isFr ? 'membre(s) actuel(s)' : 'current member(s)'}
                </div>
                <div className="text-[10px] text-[#2563EB] font-bold pt-1 border-t border-[#BFDBFE]">
                  {isFr
                    ? `✓ En validant, vous accéderez au brief et recevrez ~$${Math.round(previewTeamForJoin.budgetTotalUsd / (previewTeamForJoin.members.length + 1)).toLocaleString()} USD.`
                    : `✓ Upon joining, you unlock the brief and receive ~$${Math.round(previewTeamForJoin.budgetTotalUsd / (previewTeamForJoin.members.length + 1)).toLocaleString()} USD.`}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
                  {isFr ? 'Votre Nom & Prénom' : 'Your Name'} *
                </label>
                <input
                  type="text"
                  required
                  value={joinMemberName}
                  onChange={(e) => setJoinMemberName(e.target.value)}
                  placeholder="Ex: Sophie Martin"
                  className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
                  {isFr ? 'Votre Spécialité / Rôle' : 'Specialty / Role'}
                </label>
                <input
                  type="text"
                  value={joinMemberRole}
                  onChange={(e) => setJoinMemberRole(e.target.value)}
                  placeholder="Ex: Motion Designer / Sound Editor"
                  className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
                {isFr ? 'Identifiant (@handle)' : 'Handle (@handle)'}
              </label>
              <input
                type="text"
                value={joinMemberHandle}
                onChange={(e) => setJoinMemberHandle(e.target.value)}
                placeholder="@votre_pseudo"
                className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white"
              />
            </div>

            <div className="pt-2 flex items-center justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowJoinModal(false)}
                className="px-3.5 py-2 bg-white hover:bg-slate-100 text-[#475569] border border-[#CBD5E1] text-xs font-bold uppercase cursor-pointer"
              >
                {isFr ? 'Annuler' : 'Cancel'}
              </button>

              <button
                type="submit"
                className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow-sm"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isFr ? 'Accepter le Projet & Rejoindre' : 'Accept Project & Join'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL 3: SPEND PROJECT BUDGET MODAL */}
      {/* ------------------------------------------------------------- */}
      {showSpendModal && selectedTeam && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-100 font-mono">
          <form
            onSubmit={handleExecuteSpend}
            className="bg-white border-2 border-[#2563EB] max-w-lg w-full p-6 shadow-2xl space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 bg-red-50 text-red-600 border border-red-200 flex items-center justify-center">
                  <TrendingDown className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-black text-sm uppercase text-[#0F172A]">
                    {isFr ? 'Dépenser le Budget du Projet' : 'Spend Project Budget'}
                  </h3>
                  <span className="text-[10px] text-[#64748B]">
                    {selectedTeam.projectTitle}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowSpendModal(false)}
                className="text-[#94A3B8] hover:text-[#0F172A] font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Remaining budget notice */}
            {(() => {
              const spent = (selectedTeam.expenses || []).reduce((acc, e) => acc + (e.amountUsd || 0), 0);
              const remaining = (selectedTeam.allocatedOperationalBudgetUsd || 0) - spent;
              return (
                <div className="p-3 bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-between">
                  <span className="text-[11px] text-[#1E3A8A]">
                    {isFr ? 'Budget Opérationnel Disponible :' : 'Available Operational Budget:'}
                  </span>
                  <span className="font-black text-base text-[#2563EB]">
                    ${remaining.toLocaleString()} USD
                  </span>
                </div>
              );
            })()}

            {spendError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{spendError}</span>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
                {isFr ? 'Montant de la dépense ($ USD)' : 'Amount ($ USD)'} *
              </label>
              <input
                type="number"
                min="1"
                step="1"
                required
                value={spendAmount}
                onChange={(e) => setSpendAmount(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="Ex: 450"
                className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-mono font-bold outline-none focus:border-[#2563EB] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
                {isFr ? 'But précis de la dépense' : 'Purpose of the expenditure'} *
              </label>
              <textarea
                required
                rows={2}
                value={spendPurpose}
                onChange={(e) => setSpendPurpose(e.target.value)}
                placeholder={isFr ? "Ex: Rendu ferme cloud GPU pour passes 4K / Licence sonore exclusive" : "E.g.: Cloud GPU render farm / audio sound license"}
                className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
                  {isFr ? 'Catégorie de la dépense' : 'Expense Category'} *
                </label>
                <select
                  value={spendCategory}
                  onChange={(e) => setSpendCategory(e.target.value as any)}
                  className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-2 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white"
                >
                  <option value="food_catering">{isFr ? '🍔 Alimentation & Restauration' : 'Food & Catering'}</option>
                  <option value="transport_travel">{isFr ? '🚗 Déplacement & Transport' : 'Transport & Travel'}</option>
                  <option value="equipment_render">{isFr ? '💻 Ferme Rendu / Matériel 3D' : 'Render Farm / Hardware'}</option>
                  <option value="software_licenses">{isFr ? '🔑 Licences Logiciels / Plugins' : 'Software Licenses'}</option>
                  <option value="assets_audio">{isFr ? '🎵 Assets & Banques Audio / 3D' : 'Assets & Audio'}</option>
                  <option value="testing_qa">{isFr ? '🧪 Tests & Assurance Qualité' : 'Testing & QA'}</option>
                  <option value="logistics">{isFr ? '📦 Logistique / Serveurs' : 'Logistics / Servers'}</option>
                  <option value="other">{isFr ? '📋 Autre motif de projet' : 'Other'}</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
                  {isFr ? 'Réf / Numéro de facture (optionnel)' : 'Receipt / Invoice Ref'}
                </label>
                <input
                  type="text"
                  value={spendReceiptRef}
                  onChange={(e) => setSpendReceiptRef(e.target.value)}
                  placeholder="Ex: FAC-MEAL-2026"
                  className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white uppercase"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
                  {isFr ? 'Nom du Prestataire / Fournisseur' : 'Recipient / Vendor Name'}
                </label>
                <input
                  type="text"
                  value={spendRecipientName}
                  onChange={(e) => setSpendRecipientName(e.target.value)}
                  placeholder={isFr ? "Ex: Traiteur Équipe / Chauffeur Uber / AWS GPU" : "E.g.: Catering Service / Transport Driver"}
                  className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
                  {isFr ? 'Service / Activité' : 'Service / Role'}
                </label>
                <input
                  type="text"
                  value={spendRecipientRole}
                  onChange={(e) => setSpendRecipientRole(e.target.value)}
                  placeholder={isFr ? "Ex: Déjeuner tournage / Navette studio" : "E.g.: Team catering / Shuttle"}
                  className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white"
                />
              </div>
            </div>

            <div className="p-3 bg-blue-50/80 border border-blue-200 text-blue-950 text-[10px] space-y-1">
              <span className="font-black uppercase block flex items-center space-x-1.5">
                <Link2 className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>{isFr ? 'Génération du Lien de Paiement Prestataire :' : 'Recipient Payment Link Generation:'}</span>
              </span>
              <p>
                {isFr
                  ? "Dès la confirmation, un lien de paiement unique sera généré. Vous pourrez le copier et l'envoyer directement au prestataire (restauration, transport, matériel, etc.) pour qu'il valide et encaisse la dépense."
                  : "Upon submission, a unique payment link is generated for the recipient (catering, travel, hardware) to validate and settle the expense."}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowSpendModal(false)}
                className="px-3.5 py-2 bg-white hover:bg-slate-100 text-[#475569] border border-[#CBD5E1] text-xs font-bold uppercase cursor-pointer"
              >
                {isFr ? 'Annuler' : 'Cancel'}
              </button>

              <button
                type="submit"
                className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow-sm"
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>{isFr ? 'Générer le Lien de Paiement' : 'Generate Payment Link'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL 4: EDIT ALLOCATED OPERATIONAL BUDGET (LEAD) */}
      {/* ------------------------------------------------------------- */}
      {showEditBudgetModal && selectedTeam && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-100 font-mono">
          <form
            onSubmit={handleSaveOperationalBudget}
            className="bg-white border-2 border-[#2563EB] max-w-md w-full p-6 shadow-2xl space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center space-x-2">
                <SlidersHorizontal className="w-4 h-4 text-[#2563EB]" />
                <h3 className="font-display font-black text-sm uppercase text-[#0F172A]">
                  {isFr ? 'Fixer le Budget Opérationnel' : 'Set Operational Budget'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowEditBudgetModal(false)}
                className="text-[#94A3B8] hover:text-[#0F172A] font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] text-[#2563EB] font-black uppercase">
                {isFr ? 'DÉCIDÉ PAR LE LEAD DE L’ÉQUIPE' : 'DECIDED BY PROJECT LEAD'}
              </span>
              <p className="text-[11px] text-[#64748B]">
                {isFr
                  ? "Ce montant constitue l'enveloppe réservée aux achats et outils indispensables à l'exécution du projet (en dehors du salaire des membres)."
                  : "This envelope is reserved exclusively for project tools and execution expenses."}
              </p>
            </div>

            {editBudgetError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{editBudgetError}</span>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
                {isFr ? 'Budget Opérationnel Alloué ($ USD)' : 'Operational Budget ($ USD)'} *
              </label>
              <input
                type="number"
                min="0"
                step="50"
                required
                value={newBudgetVal}
                onChange={(e) => setNewBudgetVal(e.target.value === '' ? '' : Number(e.target.value))}
                className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-base font-mono font-black outline-none focus:border-[#2563EB] focus:bg-white"
              />
            </div>

            <div className="text-[10px] text-[#64748B]">
              {isFr ? 'Budget global du contrat :' : 'Total contract budget:'}{' '}
              <strong className="text-[#0F172A]">${selectedTeam.budgetTotalUsd.toLocaleString()} USD</strong>
            </div>

            <div className="pt-2 flex items-center justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowEditBudgetModal(false)}
                className="px-3.5 py-2 bg-white hover:bg-slate-100 text-[#475569] border border-[#CBD5E1] text-xs font-bold uppercase cursor-pointer"
              >
                {isFr ? 'Annuler' : 'Cancel'}
              </button>

              <button
                type="submit"
                className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider cursor-pointer shadow-sm"
              >
                {isFr ? 'Enregistrer le Budget' : 'Save Budget'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL 5: EXPENSE PAYMENT LINK GENERATED (SEND TO RECIPIENT) */}
      {/* ------------------------------------------------------------- */}
      {generatedExpenseLink && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-100 font-mono">
          <div className="bg-white border-2 border-[#2563EB] max-w-lg w-full p-6 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center space-x-2">
                <OfficialCertificationBadge size="xs" />
                <h3 className="font-display font-black text-sm uppercase text-[#0F172A]">
                  {isFr ? 'Lien de Paiement de Dépense Créé' : 'Expense Payment Link Generated'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setGeneratedExpenseLink(null)}
                className="text-[#94A3B8] hover:text-[#0F172A] font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-3 bg-[#F8FAFC] border border-[#CBD5E1] space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase text-[#2563EB]">
                  {isFr ? 'DÉPENSE OPÉRATIONNELLE :' : 'OPERATIONAL EXPENSE:'}
                </span>
                <span className="font-black text-sm text-[#2563EB]">
                  ${generatedExpenseLink.amountUsd.toLocaleString()} USD
                </span>
              </div>
              <div className="font-bold text-[#0F172A] text-xs">
                {generatedExpenseLink.purpose}
              </div>
              {generatedExpenseLink.recipientName && (
                <div className="text-[11px] text-[#64748B]">
                  {isFr ? 'Destinataire / Prestataire :' : 'Recipient:'}{' '}
                  <strong className="text-[#0F172A]">{generatedExpenseLink.recipientName}</strong>
                </div>
              )}
            </div>

            {/* Direct Link Box */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-[#0F172A] uppercase">
                {isFr ? 'Lien de Paiement à envoyer au prestataire' : 'Payment Link for Recipient'}
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  readOnly
                  value={generatedExpenseLink.paymentLinkUrl}
                  className="flex-1 p-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-mono outline-none text-[#0F172A]"
                />
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(generatedExpenseLink.paymentLinkUrl);
                    setCopiedExpenseUrl(true);
                    setTimeout(() => setCopiedExpenseUrl(false), 2000);
                    addToast('success', isFr ? 'Lien copié' : 'Link copied', generatedExpenseLink.paymentLinkCode);
                  }}
                  className="px-3 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black uppercase text-[10px] flex items-center space-x-1 cursor-pointer shrink-0"
                >
                  {copiedExpenseUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedExpenseUrl ? (isFr ? 'Copié !' : 'Copied!') : (isFr ? 'Copier' : 'Copy')}</span>
                </button>
              </div>
            </div>

            {/* Code Box */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-[#0F172A] uppercase">
                {isFr ? 'Code de Validation' : 'Validation Code'}
              </label>
              <div className="p-2 bg-[#EFF6FF] border border-[#BFDBFE] text-center font-black text-xs text-[#2563EB] tracking-widest">
                {generatedExpenseLink.paymentLinkCode}
              </div>
            </div>

            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-950 text-[11px] space-y-1">
              <span className="font-black uppercase block">
                {isFr ? '✓ Procédure de validation :' : '✓ Validation Workflow:'}
              </span>
              <p>
                {isFr
                  ? "Envoyez ce lien au prestataire (traiteur, transporteur, studio). En ouvrant le lien, il confirmera la réception de la dépense, ce qui l'inscrira officiellement comme validée au grand livre du projet."
                  : "Send this link to the recipient (catering, driver, studio). Opening the link allows them to confirm and seal the expense in the account book."}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  const code = generatedExpenseLink.paymentLinkCode;
                  setGeneratedExpenseLink(null);
                  setValidatingExpenseCode(code);
                }}
                className="px-3.5 py-2 bg-white hover:bg-slate-100 text-[#2563EB] border border-[#CBD5E1] text-[10px] font-bold uppercase flex items-center space-x-1 cursor-pointer"
              >
                <ExternalLink className="w-3 h-3" />
                <span>{isFr ? 'Tester la Validation Immédiate' : 'Test Validation Page'}</span>
              </button>

              <button
                type="button"
                onClick={() => setGeneratedExpenseLink(null)}
                className="px-5 py-2 bg-[#0F172A] hover:bg-black text-white text-xs font-black uppercase cursor-pointer"
              >
                {isFr ? 'Terminer' : 'Done'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL 6: RECIPIENT EXPENSE VALIDATION MODAL */}
      {/* ------------------------------------------------------------- */}
      {validatingExpenseCode && (
        <RecipientExpenseValidationModal
          paymentCode={validatingExpenseCode}
          onClose={() => setValidatingExpenseCode(null)}
          onSuccess={() => {
            refreshTeams();
          }}
        />
      )}
    </div>
  );
};
