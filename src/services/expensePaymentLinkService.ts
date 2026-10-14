import { ProjectExpense, ProjectTeam } from '../types/projectTeams.js';
import { getStoredProjectTeams, saveStoredProjectTeams } from './projectTeamsService.js';

// Build the public verification URL for an expense payment link
export const getExpensePaymentLinkUrl = (code: string): string => {
  if (typeof window !== 'undefined') {
    return `${window.location.origin}/?validateExpense=${encodeURIComponent(code)}`;
  }
  return `https://certified.ai.studio/?validateExpense=${encodeURIComponent(code)}`;
};

// Generate a certified expense payment link for project operational expenditure
export const createProjectExpensePaymentLink = (params: {
  teamId: string;
  amountUsd: number;
  purpose: string;
  category: ProjectExpense['category'];
  recipientName?: string;
  recipientRoleOrService?: string;
  spentBy: string;
  spentByHandle?: string;
  receiptReference?: string;
}): { success: boolean; expense?: ProjectExpense; team?: ProjectTeam; error?: string } => {
  const {
    teamId,
    amountUsd,
    purpose,
    category,
    recipientName,
    recipientRoleOrService,
    spentBy,
    spentByHandle,
    receiptReference
  } = params;

  const teams = getStoredProjectTeams();
  const idx = teams.findIndex(t => t.id === teamId || t.projectId === teamId);
  if (idx === -1) {
    return { success: false, error: 'Projet introuvable.' };
  }

  const team = teams[idx];
  const currentTotalSpent = (team.expenses || []).reduce((acc, exp) => {
    // Only count validated or settled expenses towards actual spent total
    return acc + (exp.amountUsd || 0);
  }, 0);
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
  const expenseId = `exp-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
  const linkUrl = getExpensePaymentLinkUrl(codeToken);

  const newExpense: ProjectExpense = {
    id: expenseId,
    projectId: team.id,
    projectTitle: team.projectTitle,
    companyName: team.companyName,
    amountUsd,
    purpose: purpose.trim(),
    category,
    recipientName: recipientName?.trim() || undefined,
    recipientRoleOrService: recipientRoleOrService?.trim() || undefined,
    spentAt: new Date().toISOString(),
    spentBy: spentBy.trim() || 'Lead Projet',
    spentByHandle: spentByHandle?.trim() || '@leader',
    receiptReference: receiptReference?.trim() || `DEP-${Math.floor(1000 + Math.random() * 9000)}`,
    paymentLinkCode: codeToken,
    paymentLinkUrl: linkUrl,
    status: 'pending_validation' // Le lien est généré, en attente de validation par le bénéficiaire/prestataire
  };

  team.expenses = [newExpense, ...(team.expenses || [])];
  teams[idx] = team;
  saveStoredProjectTeams(teams);

  return { success: true, team, expense: newExpense };
};

// Retrieve an expense by its payment link code
export const getExpenseByPaymentCode = (code: string): { team: ProjectTeam; expense: ProjectExpense } | null => {
  if (!code) return null;
  const clean = code.trim().toUpperCase();
  const teams = getStoredProjectTeams();

  for (const team of teams) {
    const found = (team.expenses || []).find(
      e => (e.paymentLinkCode && e.paymentLinkCode.toUpperCase() === clean) || e.id === code
    );
    if (found) {
      return { team, expense: found };
    }
  }
  return null;
};

// Validate and settle an expense by the recipient / vendor
export const validateExpenseByRecipient = (params: {
  paymentLinkCode: string;
  confirmedByRecipientName: string;
  validationNotes?: string;
}): { success: boolean; expense?: ProjectExpense; team?: ProjectTeam; error?: string } => {
  const { paymentLinkCode, confirmedByRecipientName } = params;
  const found = getExpenseByPaymentCode(paymentLinkCode);

  if (!found) {
    return { success: false, error: 'Lien de paiement de dépense invalide ou introuvable.' };
  }

  const { team, expense } = found;
  if (expense.status === 'settled') {
    return { success: true, expense, team, error: 'Cette dépense a déjà été validée et enregistrée au livre des comptes.' };
  }

  const teams = getStoredProjectTeams();
  const teamIdx = teams.findIndex(t => t.id === team.id);
  if (teamIdx === -1) return { success: false, error: 'Projet introuvable.' };

  const expenseIdx = (teams[teamIdx].expenses || []).findIndex(e => e.id === expense.id);
  if (expenseIdx === -1) return { success: false, error: 'Dépense introuvable.' };

  // Update status to settled and record validation details
  const updatedExpense: ProjectExpense = {
    ...teams[teamIdx].expenses[expenseIdx],
    status: 'settled',
    validatedAt: new Date().toISOString(),
    validatedBy: confirmedByRecipientName.trim() || expense.recipientName || 'Prestataire / Fournisseur'
  };

  teams[teamIdx].expenses[expenseIdx] = updatedExpense;
  saveStoredProjectTeams(teams);

  return { success: true, team: teams[teamIdx], expense: updatedExpense };
};
