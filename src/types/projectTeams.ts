import { Company, GeneratedOpportunity, ProjectBrief } from '../types.js';

export type ProjectExpenseCategory =
  | 'food_catering'
  | 'transport_travel'
  | 'equipment_render'
  | 'software_licenses'
  | 'assets_audio'
  | 'testing_qa'
  | 'logistics'
  | 'other';

export interface ProjectExpense {
  id: string;
  projectId: string;
  projectTitle?: string;
  companyName?: string;
  amountUsd: number;
  purpose: string;
  category: ProjectExpenseCategory;
  recipientName?: string;
  recipientRoleOrService?: string;
  spentAt: string;
  spentBy: string;
  spentByHandle?: string;
  receiptReference?: string;
  paymentLinkCode: string;
  paymentLinkUrl: string;
  status: 'pending_validation' | 'settled' | 'rejected';
  validatedAt?: string;
  validatedBy?: string;
}

export interface ProjectTeamMember {
  id: string;
  name: string;
  role: string;
  email?: string;
  handle?: string;
  avatarSeed: string;
  joinedAt: string;
  status: 'active' | 'pending' | 'accepted';
  isLead: boolean;
  payoutShareAmount: number; // in USD (salaires / rémunération personnelle)
  payoutShareCurrency: string;
  payoutReceived: boolean;
}

export interface ProjectTeam {
  id: string; // e.g. team-proj-123
  projectId: string; // matches brief or opp id
  projectTitle: string;
  companyName: string;
  companyId?: string;
  companyLogo?: string;
  status: 'active' | 'completed';
  createdAt: string;
  completedAt?: string;
  inviteCode: string; // token for invite link
  leaderId: string;
  leaderName: string;
  leaderHandle?: string;
  budgetTotalUsd: number; // Budget global du contrat (rémunérations + fonctionnement)
  allocatedOperationalBudgetUsd: number; // Budget alloué au fonctionnement du projet (décidé par le Lead, hors salaire)
  expenses: ProjectExpense[]; // Livre des comptes / traçabilité des dépenses du projet
  brief: {
    title: string;
    description: string;
    deliverablesCount: number;
    hourlyRate?: number;
    totalHours?: number;
    targetDate?: string;
    specifications?: string[];
  };
  members: ProjectTeamMember[];
  deliverableFileId?: string;
  deliverableFileName?: string;
  deliverableSealedAt?: string;
}

export const MAX_ACTIVE_PROJECTS = 3;

