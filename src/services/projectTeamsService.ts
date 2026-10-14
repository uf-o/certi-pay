import { ProjectTeam, ProjectTeamMember, ProjectExpense, MAX_ACTIVE_PROJECTS } from '../types/projectTeams.js';
import { ProjectBrief, GeneratedOpportunity, Company } from '../types.js';

const STORAGE_KEY = 'certified_teams_and_projects_v2';

// Seed demo projects with dedicated operational budget and expenses
const SEED_PROJECT_TEAMS: ProjectTeam[] = [
  {
    id: 'team-proj-beyond-3d-audiovisual',
    projectId: 'proj-01-master-spot',
    projectTitle: 'Spot Cinématique 3D & Design Spatial',
    companyName: 'Eagle Sound & Visual Arts',
    companyId: 'comp-eagle-01',
    status: 'active',
    createdAt: '2026-09-24T10:00:00Z',
    inviteCode: 'JOIN-EAGLE-8842',
    leaderId: 'CR-8842',
    leaderName: 'Elena Vance',
    leaderHandle: '@elena_3d',
    budgetTotalUsd: 14400,
    allocatedOperationalBudgetUsd: 4500, // Budget de fonctionnement du projet (hors salaire)
    expenses: [
      {
        id: 'exp-01-render-gpu',
        projectId: 'team-proj-beyond-3d-audiovisual',
        amountUsd: 850,
        purpose: 'Ferme de rendu GPU cloud (passes 4K EXR temps réel)',
        category: 'equipment_render',
        recipientName: 'RenderForge Cloud SAS',
        recipientRoleOrService: 'Prestataire Hébergement GPU & Rendu',
        spentAt: '2026-09-25T16:20:00Z',
        spentBy: 'Elena Vance',
        spentByHandle: '@elena_3d',
        receiptReference: 'FAC-GPU-8841-A',
        paymentLinkCode: 'PAY-EXP-RN8841',
        paymentLinkUrl: 'https://certified.ai.studio/?validateExpense=PAY-EXP-RN8841',
        status: 'settled',
        validatedAt: '2026-09-25T16:45:00Z',
        validatedBy: 'Marc Dubois (RenderForge Support)'
      },
      {
        id: 'exp-02-binaural-vst',
        projectId: 'team-proj-beyond-3d-audiovisual',
        amountUsd: 420,
        purpose: 'Licence Plugin spatialisation audio binaurale Dolby Atmos',
        category: 'software_licenses',
        recipientName: 'SpatialAudio Labs Europe',
        recipientRoleOrService: 'Éditeur Audio Numérique',
        spentAt: '2026-09-26T11:45:00Z',
        spentBy: 'Malik Ndiaye',
        spentByHandle: '@malik_audio',
        receiptReference: 'FAC-AUDIO-9921-S',
        paymentLinkCode: 'PAY-EXP-AU9921',
        paymentLinkUrl: 'https://certified.ai.studio/?validateExpense=PAY-EXP-AU9921',
        status: 'settled',
        validatedAt: '2026-09-26T12:00:00Z',
        validatedBy: 'Billing SpatialAudio'
      },
      {
        id: 'exp-03-texture-pack',
        projectId: 'team-proj-beyond-3d-audiovisual',
        amountUsd: 280,
        purpose: 'Banque texturations procédurales PBR 8K certifiées',
        category: 'assets_audio',
        recipientName: 'TextureVault Studio',
        recipientRoleOrService: 'Banque de Textures PBR',
        spentAt: '2026-09-27T09:10:00Z',
        spentBy: 'Elena Vance',
        spentByHandle: '@elena_3d',
        receiptReference: 'FAC-PBR-4402-T',
        paymentLinkCode: 'PAY-EXP-TX4402',
        paymentLinkUrl: 'https://certified.ai.studio/?validateExpense=PAY-EXP-TX4402',
        status: 'settled',
        validatedAt: '2026-09-27T09:30:00Z',
        validatedBy: 'Claire Lefebvre'
      }
    ],
    brief: {
      title: 'Spot Cinématique 3D & Design Spatial pour Eagle Sound',
      description: 'Direction artistique, modélisation volumétrique 3D, rendu temps réel et composition sonore binaurale spatialisée pour le lancement international.',
      deliverablesCount: 3,
      hourlyRate: 120,
      totalHours: 120,
      specifications: [
        'Master vidéo 4K ProRes 422 HQ',
        'Mixage audio spatial 5.1 & binaural',
        'Package modèles 3D GLB & FBX haute définition'
      ]
    },
    members: [
      {
        id: 'member-lead-elena',
        name: 'Elena Vance',
        role: 'Chef de Projet & Artiste 3D Lead',
        email: 'elena.vance@certified.app',
        handle: '@elena_3d',
        avatarSeed: 'EV',
        joinedAt: '2026-09-24T10:00:00Z',
        status: 'accepted',
        isLead: true,
        payoutShareAmount: 4500, // Rémunération personnelle
        payoutShareCurrency: 'USD',
        payoutReceived: true
      },
      {
        id: 'member-sound-malik',
        name: 'Malik Ndiaye',
        role: 'Sound Designer & Ingénieur Spatial',
        email: 'malik.sound@certified.app',
        handle: '@malik_audio',
        avatarSeed: 'MN',
        joinedAt: '2026-09-25T14:30:00Z',
        status: 'accepted',
        isLead: false,
        payoutShareAmount: 2800, // Rémunération personnelle
        payoutShareCurrency: 'USD',
        payoutReceived: true
      },
      {
        id: 'member-brand-vanessa',
        name: 'Vanessa Fontaine',
        role: 'Directrice Artistique Branding',
        email: 'vanessa.fontaine@certified.app',
        handle: '@vanessa_art',
        avatarSeed: 'VF',
        joinedAt: '2026-09-26T09:15:00Z',
        status: 'accepted',
        isLead: false,
        payoutShareAmount: 2600, // Rémunération personnelle
        payoutShareCurrency: 'USD',
        payoutReceived: true
      }
    ]
  },
  {
    id: 'team-proj-monocoque-aerospace',
    projectId: 'proj-02-chassis-3d',
    projectTitle: 'Châssis Monocoque 3D & Simulateur PBR',
    companyName: 'WRLD Image School & Tech Lab',
    companyId: 'comp-wrld-02',
    status: 'completed',
    createdAt: '2026-09-18T08:00:00Z',
    completedAt: '2026-09-26T18:40:00Z',
    inviteCode: 'JOIN-WRLD-7104',
    leaderId: 'CR-7104',
    leaderName: 'Malik Ndiaye',
    leaderHandle: '@malik_hardmesh',
    budgetTotalUsd: 18500,
    allocatedOperationalBudgetUsd: 5500,
    expenses: [
      {
        id: 'exp-wrld-01',
        projectId: 'team-proj-monocoque-aerospace',
        amountUsd: 2100,
        purpose: 'Calcul de contraintes et simulations aérodynamiques CAD',
        category: 'software_licenses',
        recipientName: 'AeroCAD Dynamics',
        recipientRoleOrService: 'Laboratoire Simulation Mécanique',
        spentAt: '2026-09-20T14:00:00Z',
        spentBy: 'Alain Roussel',
        spentByHandle: '@alain_cad',
        receiptReference: 'FAC-CAD-1029',
        paymentLinkCode: 'PAY-EXP-CAD102',
        paymentLinkUrl: 'https://certified.ai.studio/?validateExpense=PAY-EXP-CAD102',
        status: 'settled',
        validatedAt: '2026-09-20T15:15:00Z',
        validatedBy: 'Ing. Pierre Moreau'
      },
      {
        id: 'exp-wrld-02',
        projectId: 'team-proj-monocoque-aerospace',
        amountUsd: 1450,
        purpose: 'Prototypes maillage volumétrique et tests d’assemblage 3D',
        category: 'testing_qa',
        recipientName: 'MeshTest Technologies',
        recipientRoleOrService: 'Contrôle Qualité & Tests Maillage',
        spentAt: '2026-09-22T10:30:00Z',
        spentBy: 'Malik Ndiaye',
        spentByHandle: '@malik_hardmesh',
        receiptReference: 'FAC-PROTO-5512',
        paymentLinkCode: 'PAY-EXP-PR5512',
        paymentLinkUrl: 'https://certified.ai.studio/?validateExpense=PAY-EXP-PR5512',
        status: 'settled',
        validatedAt: '2026-09-22T11:00:00Z',
        validatedBy: 'Lucie Bernard (QA Lead)'
      }
    ],
    brief: {
      title: 'Châssis Monocoque Aérospatial & Textures PBR 8K',
      description: 'Conception géométrique complète de la cellule pilote avec simulation de contraintes mécaniques et intégration dans le moteur 3D.',
      deliverablesCount: 2,
      hourlyRate: 150,
      totalHours: 123,
      specifications: [
        'Archives 3D .FBX et .BLEND subdivisées avec passes UV',
        'Textures 8K EXR roughness/metallic scellées'
      ]
    },
    deliverableFileId: 'deliv-seed-02-mesh-3d',
    deliverableFileName: 'VEHICLE_BEYOND_MONOCOQUE_HIGH_POLY_SUBD_PACK.zip',
    deliverableSealedAt: '2026-09-26T18:40:00Z',
    members: [
      {
        id: 'member-lead-malik-2',
        name: 'Malik Ndiaye',
        role: 'Lead 3D Hard-Surface & Architecte',
        email: 'malik.hardmesh@certified.app',
        handle: '@malik_hardmesh',
        avatarSeed: 'MN',
        joinedAt: '2026-09-18T08:00:00Z',
        status: 'accepted',
        isLead: true,
        payoutShareAmount: 7000,
        payoutShareCurrency: 'USD',
        payoutReceived: true
      },
      {
        id: 'member-alain-cad',
        name: 'Alain Roussel',
        role: 'Ingénieur CAD & Simulation Dynamique',
        email: 'alain.cad@certified.app',
        handle: '@alain_cad',
        avatarSeed: 'AR',
        joinedAt: '2026-09-19T11:20:00Z',
        status: 'accepted',
        isLead: false,
        payoutShareAmount: 6000,
        payoutShareCurrency: 'USD',
        payoutReceived: true
      }
    ]
  }
];

export const getStoredProjectTeams = (): ProjectTeam[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_PROJECT_TEAMS));
      return SEED_PROJECT_TEAMS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_PROJECT_TEAMS));
      return SEED_PROJECT_TEAMS;
    }
    // Normalize fields for older stored data
    return parsed.map((item: any) => ({
      ...item,
      allocatedOperationalBudgetUsd: typeof item.allocatedOperationalBudgetUsd === 'number'
        ? item.allocatedOperationalBudgetUsd
        : Math.round((item.budgetTotalUsd || 4000) * 0.3),
      expenses: Array.isArray(item.expenses)
        ? item.expenses.map((e: any) => {
            const code = e.paymentLinkCode || `PAY-EXP-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
            return {
              ...e,
              paymentLinkCode: code,
              paymentLinkUrl: e.paymentLinkUrl || `https://certified.ai.studio/?validateExpense=${code}`,
              status: e.status || 'settled'
            };
          })
        : []
    }));
  } catch (err) {
    console.error('[ProjectTeamsService] Failed to load teams:', err);
    return SEED_PROJECT_TEAMS;
  }
};

export const saveStoredProjectTeams = (teams: ProjectTeam[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(teams));
  } catch (err) {
    console.error('[ProjectTeamsService] Failed to save teams:', err);
  }
};

// Count currently active projects
export const getActiveProjectsCount = (): number => {
  const teams = getStoredProjectTeams();
  return teams.filter(t => t.status === 'active').length;
};

// Create or ensure project team upon applying/creating a brief
export const ensureProjectTeamFromBrief = (params: {
  brief: ProjectBrief;
  opportunity?: GeneratedOpportunity | null;
  company?: Company | null;
  currentUser?: any | null;
}): { team: ProjectTeam; isNew: boolean; error?: string } => {
  const { brief, opportunity, company, currentUser } = params;
  const teams = getStoredProjectTeams();

  // Check if a team already exists for this project/brief
  const existing = teams.find(t => t.projectId === brief.id || t.projectTitle.toLowerCase() === (brief.title || brief.project_title || '').toLowerCase());
  if (existing) {
    return { team: existing, isNew: false };
  }

  // Enforce rule: maximum 3 active projects at the same time
  const activeCount = teams.filter(t => t.status === 'active').length;
  if (activeCount >= MAX_ACTIVE_PROJECTS) {
    return {
      team: null as any,
      isNew: false,
      error: `Limite atteinte : Il peut y avoir au maximum ${MAX_ACTIVE_PROJECTS} projets actifs en même temps. Terminez ou archivez un projet en cours en déposant son livrable pour en démarrer un nouveau.`
    };
  }

  const teamId = `team-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
  const inviteCode = `CERT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  const leaderName = currentUser?.display_name || brief.creator_name || 'Chef de Projet';
  const leaderHandle = currentUser?.username ? `@${currentUser.username}` : (brief.creator_handle || '@leader');
  const leaderId = currentUser?.code || currentUser?.id || `CR-${Math.floor(1000 + Math.random() * 9000)}`;

  const totalBudget = brief.budget_fiat || ((brief.estimated_rate_per_hour || 100) * (brief.total_estimated_hours || 40)) || 4000;
  // Lead receives initial allocation
  const leadShare = Math.round(totalBudget * 0.6);

  const leaderMember: ProjectTeamMember = {
    id: `mem-lead-${Date.now()}`,
    name: leaderName,
    role: `Chef de Projet & Lead (${brief.creative_skill?.name || 'Direction Artistique'})`,
    email: currentUser?.email || 'leader@certified.app',
    handle: leaderHandle,
    avatarSeed: leaderName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) || 'CP',
    joinedAt: new Date().toISOString(),
    status: 'accepted',
    isLead: true,
    payoutShareAmount: leadShare,
    payoutShareCurrency: brief.budget_currency || 'USD',
    payoutReceived: true
  };

  const newTeam: ProjectTeam = {
    id: teamId,
    projectId: brief.id,
    projectTitle: brief.title || brief.project_title || opportunity?.name || 'Mission Créative Certifiée',
    companyName: company?.name || brief.company?.name || 'Entreprise Partenaire',
    companyId: company?.id || brief.company?.id,
    companyLogo: company?.logo_hint || (company as any)?.logo_url,
    status: 'active',
    createdAt: new Date().toISOString(),
    inviteCode,
    leaderId,
    leaderName,
    leaderHandle,
    budgetTotalUsd: totalBudget,
    allocatedOperationalBudgetUsd: Math.round(totalBudget * 0.3), // 30% alloué par défaut au fonctionnement du projet
    expenses: [], // Livre des comptes vierge au démarrage
    brief: {
      title: brief.title || brief.project_title || 'Brief Projet',
      description: brief.solution_statement || brief.mission_statement || brief.problem_statement || 'Cahier des charges et spécifications techniques certifiées.',
      deliverablesCount: brief.deliverables?.length || 1,
      hourlyRate: brief.estimated_rate_per_hour || 100,
      totalHours: brief.total_estimated_hours || 40,
      specifications: brief.deliverables?.map(d => `${d.title} (${d.format})`) || ['Livrable final certifié']
    },
    members: [leaderMember]
  };

  const updated = [newTeam, ...teams];
  saveStoredProjectTeams(updated);

  return { team: newTeam, isNew: true };
};

// Join a project team via invite code or direct link
export const joinProjectTeam = (params: {
  inviteCode: string;
  memberName: string;
  memberRole?: string;
  memberEmail?: string;
  memberHandle?: string;
}): { success: boolean; team?: ProjectTeam; error?: string; member?: ProjectTeamMember } => {
  const { inviteCode, memberName, memberRole, memberEmail, memberHandle } = params;
  const teams = getStoredProjectTeams();

  const normalizedCode = inviteCode.trim().toUpperCase();
  const teamIndex = teams.findIndex(t => t.inviteCode.toUpperCase() === normalizedCode || t.id === inviteCode);

  if (teamIndex === -1) {
    return { success: false, error: "Code d'invitation ou lien de projet invalide." };
  }

  const team = teams[teamIndex];

  if (team.status === 'completed') {
    return { success: false, error: "Ce projet est déjà terminé et scellé. Les inscriptions d'équipe sont closes." };
  }

  // Check if member already in team
  const alreadyMember = team.members.some(
    m => m.name.toLowerCase() === memberName.trim().toLowerCase() ||
         (memberEmail && m.email && m.email.toLowerCase() === memberEmail.trim().toLowerCase())
  );

  if (alreadyMember) {
    return { success: false, error: "Vous faites déjà partie de l'équipe de ce projet." };
  }

  // Calculate remuneration share for the joining member
  // Team pool: Remaining unallocated or balanced share
  const memberShare = Math.round(team.budgetTotalUsd / (team.members.length + 1));

  const newMember: ProjectTeamMember = {
    id: `mem-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    name: memberName.trim(),
    role: memberRole?.trim() || 'Co-créateur & Collaborateur Spécialisé',
    email: memberEmail?.trim(),
    handle: memberHandle?.trim() || `@${memberName.trim().toLowerCase().replace(/\s+/g, '_')}`,
    avatarSeed: memberName.trim().split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) || 'MB',
    joinedAt: new Date().toISOString(),
    status: 'accepted',
    isLead: false,
    payoutShareAmount: memberShare,
    payoutShareCurrency: 'USD',
    payoutReceived: true
  };

  team.members.push(newMember);
  teams[teamIndex] = team;
  saveStoredProjectTeams(teams);

  return { success: true, team, member: newMember };
};

// Mark project as completed when a deliverable is uploaded for it
export const markProjectCompletedWithDeliverable = (params: {
  projectIdOrTitle: string;
  deliverableFileId: string;
  deliverableFileName: string;
}): { success: boolean; team?: ProjectTeam } => {
  const { projectIdOrTitle, deliverableFileId, deliverableFileName } = params;
  const teams = getStoredProjectTeams();

  const lowerTarget = projectIdOrTitle.toLowerCase().trim();
  const teamIndex = teams.findIndex(
    t => t.id === projectIdOrTitle ||
         t.projectId === projectIdOrTitle ||
         t.projectTitle.toLowerCase().includes(lowerTarget) ||
         lowerTarget.includes(t.projectTitle.toLowerCase())
  );

  if (teamIndex === -1) {
    // If not found by exact title, mark the first active project as completed if deliverable deposited
    const firstActiveIdx = teams.findIndex(t => t.status === 'active');
    if (firstActiveIdx !== -1) {
      teams[firstActiveIdx].status = 'completed';
      teams[firstActiveIdx].completedAt = new Date().toISOString();
      teams[firstActiveIdx].deliverableFileId = deliverableFileId;
      teams[firstActiveIdx].deliverableFileName = deliverableFileName;
      teams[firstActiveIdx].deliverableSealedAt = new Date().toISOString();
      saveStoredProjectTeams(teams);
      return { success: true, team: teams[firstActiveIdx] };
    }
    return { success: false };
  }

  const team = teams[teamIndex];
  team.status = 'completed';
  team.completedAt = new Date().toISOString();
  team.deliverableFileId = deliverableFileId;
  team.deliverableFileName = deliverableFileName;
  team.deliverableSealedAt = new Date().toISOString();

  teams[teamIndex] = team;
  saveStoredProjectTeams(teams);

  return { success: true, team };
};

// Update project status manually (e.g. if user wants to toggle status or reopen)
export const updateProjectTeamStatus = (teamId: string, status: 'active' | 'completed'): { success: boolean; error?: string } => {
  const teams = getStoredProjectTeams();
  const idx = teams.findIndex(t => t.id === teamId);
  if (idx === -1) return { success: false, error: 'Projet introuvable.' };

  if (status === 'active') {
    const activeCount = teams.filter(t => t.status === 'active' && t.id !== teamId).length;
    if (activeCount >= MAX_ACTIVE_PROJECTS) {
      return {
        success: false,
        error: `Impossible de réactiver : il y a déjà ${MAX_ACTIVE_PROJECTS} projets actifs simultanés.`
      };
    }
  }

  teams[idx].status = status;
  if (status === 'completed') {
    teams[idx].completedAt = new Date().toISOString();
  } else {
    delete teams[idx].completedAt;
  }

  saveStoredProjectTeams(teams);
  return { success: true };
};

// Record an operational expense from the project budget (traces spent funds in project account book)
export const spendProjectBudget = (params: {
  teamId: string;
  amountUsd: number;
  purpose: string;
  category?: ProjectExpense['category'];
  spentBy: string;
  spentByHandle?: string;
  receiptReference?: string;
}): { success: boolean; team?: ProjectTeam; expense?: ProjectExpense; error?: string } => {
  const { teamId, amountUsd, purpose, category, spentBy, spentByHandle, receiptReference } = params;
  const teams = getStoredProjectTeams();
  const idx = teams.findIndex(t => t.id === teamId || t.projectId === teamId);
  if (idx === -1) {
    return { success: false, error: 'Projet introuvable.' };
  }

  const team = teams[idx];
  const currentTotalSpent = (team.expenses || []).reduce((acc, exp) => acc + (exp.amountUsd || 0), 0);
  const remainingBudget = (team.allocatedOperationalBudgetUsd || 0) - currentTotalSpent;

  if (amountUsd <= 0) {
    return { success: false, error: 'Le montant de la dépense doit être supérieur à zéro.' };
  }

  if (amountUsd > remainingBudget) {
    return {
      success: false,
      error: `Dépassement de budget : Le budget opérationnel restant est de $${remainingBudget.toLocaleString()} USD (Dépense demandée : $${amountUsd.toLocaleString()} USD).`
    };
  }

  const codeToken = `PAY-EXP-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  const newExpense: ProjectExpense = {
    id: `exp-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    projectId: team.id,
    projectTitle: team.projectTitle,
    companyName: team.companyName,
    amountUsd,
    purpose: purpose.trim(),
    category: category || 'other',
    spentAt: new Date().toISOString(),
    spentBy: spentBy.trim() || 'Lead Projet',
    spentByHandle: spentByHandle?.trim() || '@leader',
    receiptReference: receiptReference?.trim() || `DEP-${Math.floor(1000 + Math.random() * 9000)}`,
    paymentLinkCode: codeToken,
    paymentLinkUrl: `https://certified.ai.studio/?validateExpense=${codeToken}`,
    status: 'settled',
    validatedAt: new Date().toISOString(),
    validatedBy: spentBy.trim() || 'Lead Projet'
  };

  team.expenses = [newExpense, ...(team.expenses || [])];
  teams[idx] = team;
  saveStoredProjectTeams(teams);

  return { success: true, team, expense: newExpense };
};

// Update operational budget decided by project lead
export const updateAllocatedOperationalBudget = (params: {
  teamId: string;
  newBudgetUsd: number;
}): { success: boolean; team?: ProjectTeam; error?: string } => {
  const { teamId, newBudgetUsd } = params;
  const teams = getStoredProjectTeams();
  const idx = teams.findIndex(t => t.id === teamId || t.projectId === teamId);
  if (idx === -1) return { success: false, error: 'Projet introuvable.' };

  const team = teams[idx];
  if (newBudgetUsd < 0) return { success: false, error: 'Le budget ne peut pas être négatif.' };

  const currentTotalSpent = (team.expenses || []).reduce((acc, exp) => acc + (exp.amountUsd || 0), 0);
  if (newBudgetUsd < currentTotalSpent) {
    return {
      success: false,
      error: `Impossible de réduire le budget en dessous du montant déjà dépensé ($${currentTotalSpent.toLocaleString()} USD).`
    };
  }

  team.allocatedOperationalBudgetUsd = newBudgetUsd;
  teams[idx] = team;
  saveStoredProjectTeams(teams);

  return { success: true, team };
};
