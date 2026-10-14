import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  Building2,
  Calendar,
  UserCheck,
  Clock,
  AlertCircle,
  FileText,
  Utensils,
  Car,
  Cpu,
  Receipt,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { ProjectExpense, ProjectTeam } from '../../types/projectTeams.js';
import {
  getExpenseByPaymentCode,
  validateExpenseByRecipient
} from '../../services/expensePaymentLinkService.js';

interface RecipientExpenseValidationModalProps {
  paymentCode: string;
  onClose: () => void;
  onSuccess?: () => void;
}

export const RecipientExpenseValidationModal: React.FC<RecipientExpenseValidationModalProps> = ({
  paymentCode,
  onClose,
  onSuccess
}) => {
  const { language, addToast } = useApp();
  const isFr = language === 'fr';

  const [foundData, setFoundData] = useState<{ team: ProjectTeam; expense: ProjectExpense } | null>(null);
  const [recipientInputName, setRecipientInputName] = useState('');
  const [validationNotes, setValidationNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alreadySettled, setAlreadySettled] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!paymentCode) return;
    const res = getExpenseByPaymentCode(paymentCode);
    if (res) {
      setFoundData(res);
      setRecipientInputName(res.expense.recipientName || '');
      if (res.expense.status === 'settled') {
        setAlreadySettled(true);
      }
    }
  }, [paymentCode]);

  if (!foundData) {
    return (
      <div className="fixed inset-0 z-50 bg-[#0F172A]/70 backdrop-blur-xs flex items-center justify-center p-4 font-mono">
        <div className="bg-white border-2 border-red-500 max-w-md w-full p-6 text-center space-y-4 shadow-2xl">
          <AlertCircle className="w-12 h-12 text-red-600 mx-auto" />
          <h3 className="font-display font-black text-lg text-[#0F172A] uppercase">
            {isFr ? 'Lien de Dépense Invalide' : 'Invalid Expense Link'}
          </h3>
          <p className="text-xs text-[#64748B]">
            {isFr
              ? "Le code de paiement de la dépense est introuvable ou a expiré."
              : "This expense payment link code cannot be found or has expired."}
          </p>
          <div className="pt-2">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-[#0F172A] text-white text-xs font-bold uppercase cursor-pointer"
            >
              {isFr ? 'Fermer' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { team, expense } = foundData;

  const getCategoryDetails = (cat: ProjectExpense['category']) => {
    switch (cat) {
      case 'food_catering':
        return {
          icon: <Utensils className="w-4 h-4 text-[#2563EB]" />,
          label: isFr ? 'Alimentation & Restauration' : 'Food & Catering',
          bg: 'bg-blue-50 text-blue-800 border-blue-300'
        };
      case 'transport_travel':
        return {
          icon: <Car className="w-4 h-4 text-blue-600" />,
          label: isFr ? 'Déplacement & Transport' : 'Transport & Travel',
          bg: 'bg-blue-50 text-blue-800 border-blue-300'
        };
      case 'equipment_render':
        return {
          icon: <Cpu className="w-4 h-4 text-purple-600" />,
          label: isFr ? 'Matériel & Rendu Cloud' : 'Hardware & Render',
          bg: 'bg-purple-50 text-purple-800 border-purple-300'
        };
      default:
        return {
          icon: <Receipt className="w-4 h-4 text-emerald-600" />,
          label: isFr ? 'Fourniture / Autre Motif' : 'Supplies / Other Purpose',
          bg: 'bg-slate-50 text-slate-800 border-slate-300'
        };
    }
  };

  const catDetails = getCategoryDetails(expense.category);

  const handleConfirmValidation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientInputName.trim()) {
      addToast(
        'error',
        isFr ? 'Nom requis' : 'Name required',
        isFr ? 'Veuillez saisir votre nom ou celui de votre établissement.' : 'Please enter your name or business name.'
      );
      return;
    }

    setIsSubmitting(true);
    const res = validateExpenseByRecipient({
      paymentLinkCode: expense.paymentLinkCode,
      confirmedByRecipientName: recipientInputName,
      validationNotes
    });

    setIsSubmitting(false);

    if (res.success && res.expense) {
      setFoundData({ team: res.team!, expense: res.expense });
      setAlreadySettled(true);
      addToast(
        'success',
        isFr ? 'Dépense Validée & Scellée !' : 'Expense Validated & Sealed!',
        isFr
          ? `La dépense de $${expense.amountUsd.toLocaleString()} USD pour « ${expense.purpose} » est officiellement inscrite au livre des comptes du projet.`
          : `Expense of $${expense.amountUsd.toLocaleString()} USD for "${expense.purpose}" is officially confirmed and recorded.`
      );
      if (onSuccess) onSuccess();
    } else {
      addToast('error', isFr ? 'Erreur de validation' : 'Validation Error', res.error || '');
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(expense.paymentLinkUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
    addToast('success', isFr ? 'Lien copié' : 'Link copied', expense.paymentLinkUrl);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0F172A]/70 backdrop-blur-xs flex items-center justify-center p-4 font-mono animate-in fade-in duration-100">
      <div className="bg-white border-2 border-[#2563EB] max-w-lg w-full p-6 shadow-2xl space-y-5 text-xs">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center space-x-2">
            <OfficialCertificationBadge size="xs" />
            <h3 className="font-display font-black text-sm uppercase text-[#0F172A]">
              {isFr ? 'Validation du Règlement de Dépense' : 'Expense Payment Validation'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#94A3B8] hover:text-[#0F172A] font-bold text-sm cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Project & Client Identity Strip */}
        <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-3.5 space-y-1">
          <span className="text-[9px] text-[#2563EB] uppercase font-black tracking-wider block">
            {isFr ? 'PROJET & CADRE BUDGÉTAIRE :' : 'PROJECT & BUDGET:'}
          </span>
          <div className="font-display font-black text-sm text-[#0F172A]">
            {team.projectTitle}
          </div>
          <div className="text-[11px] text-[#64748B]">
            {team.companyName} • {isFr ? 'Émis par le Lead :' : 'Issued by lead:'} <strong>{expense.spentBy}</strong> ({expense.spentByHandle || '@leader'})
          </div>
        </div>

        {/* Expense Card Breakdown */}
        <div className="border border-[#CBD5E1] p-4 bg-white space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className={`inline-flex items-center space-x-1.5 px-2 py-0.5 border text-[9px] font-black uppercase mb-1.5 ${catDetails.bg}`}>
                {catDetails.icon}
                <span>{catDetails.label}</span>
              </span>
              <h4 className="font-bold text-[#0F172A] text-sm leading-snug">
                {expense.purpose}
              </h4>
            </div>

            <div className="text-right shrink-0">
              <span className="text-[9px] text-[#64748B] uppercase block">
                {isFr ? 'Montant Prévu' : 'Allocated Amount'}
              </span>
              <span className="font-black text-xl text-[#2563EB]">
                ${expense.amountUsd.toLocaleString()} <span className="text-xs">USD</span>
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-[#F1F5F9] grid grid-cols-2 gap-2 text-[10px] text-[#64748B]">
            <div>
              <span>{isFr ? 'Code Règlement :' : 'Payment Code:'}</span>{' '}
              <strong className="text-[#0F172A] font-mono">{expense.paymentLinkCode}</strong>
            </div>
            <div>
              <span>{isFr ? 'Réf Pièce / Facture :' : 'Invoice Ref:'}</span>{' '}
              <strong className="text-[#0F172A] font-mono">{expense.receiptReference || 'REF-STD'}</strong>
            </div>
          </div>
        </div>

        {/* Status Banner */}
        {alreadySettled ? (
          <div className="p-4 bg-emerald-50 border-2 border-emerald-300 text-emerald-950 space-y-1.5">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-black uppercase text-xs text-emerald-900">
                {isFr ? '✓ DÉPENSE VALIDÉE & ENREGISTRÉE AU LIVRE DES COMPTES' : '✓ EXPENSE VALIDATED & RECORDED'}
              </span>
            </div>
            <p className="text-[11px] text-emerald-800">
              {isFr
                ? `Validé le ${new Date(expense.validatedAt || new Date()).toLocaleString(isFr ? 'fr-FR' : 'en-US')} par ${expense.validatedBy || recipientInputName}. L'opération est scellée.`
                : `Validated on ${new Date(expense.validatedAt || new Date()).toLocaleString(isFr ? 'fr-FR' : 'en-US')} by ${expense.validatedBy || recipientInputName}. Operation sealed.`}
            </p>
          </div>
        ) : (
          /* Validation Form for the recipient/vendor */
          <form onSubmit={handleConfirmValidation} className="space-y-3 pt-1">
            <div className="p-3 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] text-[11px] leading-relaxed">
              <strong>{isFr ? 'Vous recevez cette dépense de projet :' : 'You are receiving this project payment:'}</strong>{' '}
              {isFr
                ? "Confirmez ci-dessous la fourniture de la prestation (repas, transport, service ou matériel) pour débloquer le règlement et l'inscrire au livre comptable."
                : "Confirm reception of this expense below (catering, transport, services, or hardware) to validate and settle the expenditure."}
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
                {isFr ? 'Votre Nom / Raison Sociale du Prestataire' : 'Recipient / Business Name'} *
              </label>
              <input
                type="text"
                required
                value={recipientInputName}
                onChange={(e) => setRecipientInputName(e.target.value)}
                placeholder={isFr ? "Ex: Brasserie Le Marais / Chauffeur Uber / Studio Son" : "E.g.: Catering Service / Transport / Sound Lab"}
                className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
                {isFr ? 'Remarques ou Note de Prestation (Optionnel)' : 'Service Notes (Optional)'}
              </label>
              <input
                type="text"
                value={validationNotes}
                onChange={(e) => setValidationNotes(e.target.value)}
                placeholder={isFr ? "Ex: Déplacement équipe A/R effectué / Déjeuner 4 personnes" : "E.g.: Team travel confirmed / Catering completed"}
                className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-3 py-2 bg-white hover:bg-slate-100 text-[#2563EB] border border-[#CBD5E1] font-bold uppercase text-[10px] flex items-center space-x-1 cursor-pointer"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? (isFr ? 'Copié' : 'Copied') : (isFr ? 'Copier le lien' : 'Copy link')}</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow-sm disabled:opacity-50"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {isSubmitting
                    ? (isFr ? 'Enregistrement...' : 'Recording...')
                    : (isFr ? 'Valider & Encaisser la Dépense' : 'Validate & Accept Expense')}
                </span>
              </button>
            </div>
          </form>
        )}

        {/* Footer Close */}
        <div className="pt-2 border-t border-[#E2E8F0] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#0F172A] hover:bg-black text-white text-xs font-black uppercase cursor-pointer"
          >
            {isFr ? 'Fermer' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
