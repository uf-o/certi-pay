import React, { useState, useEffect } from 'react';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  Sparkles,
  Zap,
  Link2,
  Send,
  QrCode,
  History,
  User,
  ChevronRight,
  ChevronLeft,
  X,
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Wallet,
  Receipt,
  Check,
  CreditCard,
  Banknote,
  Coins
} from 'lucide-react';

export interface PayHubInteractiveTourProps {
  isFr: boolean;
  isOpen: boolean;
  onClose: () => void;
  onNavigateToTab?: (tab: 'swap' | 'payment_link' | 'referral' | 'transfer' | 'receive' | 'history' | 'profile') => void;
  currentActiveTab?: string;
}

export const PayHubInteractiveTour: React.FC<PayHubInteractiveTourProps> = ({
  isFr,
  isOpen,
  onClose,
  onNavigateToTab,
  currentActiveTab
}) => {
  const [currentStep, setCurrentStep] = useState<number>(0);

  useEffect(() => {
    if (isOpen) {
      // If opened from a specific tab, optionally start on that tab's step, or default to 0 (Overview)
      if (currentActiveTab) {
        const tabIndex = ['swap', 'payment_link', 'transfer', 'receive', 'history', 'profile'].indexOf(currentActiveTab);
        if (tabIndex !== -1) {
          setCurrentStep(tabIndex + 1);
        } else {
          setCurrentStep(0);
        }
      } else {
        setCurrentStep(0);
      }
    }
  }, [isOpen, currentActiveTab]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setCurrentStep(prev => Math.min(6, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentStep(prev => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const steps = [
    {
      step: 0,
      tabId: null,
      badge: isFr ? 'SECTION MONÉTIQUE OFFICIELLE' : 'OFFICIAL CASHLESS FINTECH HUB',
      title: isFr
        ? 'Le Pay Hub : La Section Monétique 100% Numérique'
        : 'The Pay Hub: 100% Digital Cashless Infrastructure',
      subtitle: isFr
        ? 'Envoyez, recevez et convertissez vos paiements sans jamais avoir besoin d’espèces physiques.'
        : 'Send, receive, and convert payments instantly with zero physical cash required.',
      icon: Wallet,
      iconColor: 'text-[#2563EB]',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      content: (
        <div className="space-y-4 text-xs leading-relaxed text-[#334155]">
          <div className="p-4 bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 text-white rounded-lg border border-blue-800 space-y-2">
            <div className="flex items-center space-x-2 text-[#38BDF8] font-bold text-[11px] uppercase tracking-wider">
              <Banknote className="w-4 h-4 text-[#38BDF8] shrink-0" />
              <span>{isFr ? 'Dématerialisation Totale du Paiement' : 'Total Cashless Settlement'}</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed font-sans">
              {isFr
                ? "Le pay Hub est la section monétique de l'application Certified. Elle permet d'effectuer des transactions sans avoir besoin d'espèces."
                : "The Pay Hub is the application's dedicated electronic money section. It allows you to carry out transactions without needing physical cash."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <div className="p-3 bg-white border border-[#E2E8F0] rounded-md space-y-1">
              <div className="font-bold text-[#0F172A] flex items-center space-x-1.5 text-[11px]">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>{isFr ? 'Zéro Manipulation d’Espèces' : 'Zero Physical Cash Handling'}</span>
              </div>
              <p className="text-[11px] text-[#64748B]">
                {isFr
                  ? 'Fini le risque de vol, de fausse monnaie ou de change physique au guichet.'
                  : 'Eliminates cash risk, counterfeit banknotes, and physical exchange booth delays.'}
              </p>
            </div>

            <div className="p-3 bg-white border border-[#E2E8F0] rounded-md space-y-1">
              <div className="font-bold text-[#0F172A] flex items-center space-x-1.5 text-[11px]">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>{isFr ? '0.00% Frais de Protocole' : '0.00% Transaction Fees'}</span>
              </div>
              <p className="text-[11px] text-[#64748B]">
                {isFr
                  ? '100% de la valeur monétaire nette vous revient sur chaque transaction.'
                  : '100% of your earnings arrive intact with no hidden processing cuts.'}
              </p>
            </div>
          </div>

          <div className="text-[11px] font-mono text-[#64748B] pt-1">
            {isFr
              ? '👉 Cliquez sur « Suivant » pour explorer le rôle de chacun des 6 onglets monétiques.'
              : '👉 Click "Next" to explore the exact role of each of the 6 financial tabs.'}
          </div>
        </div>
      )
    },
    {
      step: 1,
      tabId: 'swap' as const,
      badge: isFr ? 'ONGLET 1 • CONVERSION INSTANTANÉE' : 'TAB 1 • INSTANT CONVERSION',
      title: isFr ? '1. Instant Conversion (Conversion Instantanée)' : '1. Instant Conversion',
      subtitle: isFr
        ? 'Swappez vos devises en un clic au taux officiel sans commission de change'
        : 'Swap between currencies in 1-click at official rate with zero spread fee',
      icon: Zap,
      iconColor: 'text-[#2563EB]',
      bgColor: 'bg-[#EFF6FF]',
      borderColor: 'border-[#BFDBFE]',
      content: (
        <div className="space-y-3 text-xs leading-relaxed text-[#334155]">
          <div className="p-3 bg-white border border-[#E2E8F0] rounded-md space-y-1.5">
            <span className="font-bold text-[#0F172A] uppercase text-[11px] tracking-wide block">
              {isFr ? '🎯 Rôle Principal :' : '🎯 Primary Role:'}
            </span>
            <p className="text-[11px] text-[#475569] leading-relaxed">
              {isFr
                ? "Permet d'échanger instantanément vos fonds numériques entre devises mondiales ($ USD, € EUR, FCFA / XAF, £ GBP, Points CTR) avec exécution atomique immédiate."
                : 'Instantly exchange your digital funds between global fiat and protocol currencies ($ USD, € EUR, FCFA / XAF, £ GBP, CTR Points) with atomic execution.'}
            </p>
          </div>

          <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-md space-y-1 text-blue-950">
            <div className="font-bold text-[11px] flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>{isFr ? 'Pourquoi sans espèces ?' : 'Why Cashless?'}</span>
            </div>
            <p className="text-[11px] text-blue-900 leading-relaxed">
              {isFr
                ? "Vous n'avez pas besoin d'aller dans un bureau de change ni de manipuler des liasses de billets. Vos devises sont converties sur votre solde en temps réel au taux interbancaire certifié."
                : 'No need to visit physical exchange counters or carry banknote bundles. Your balances are converted in real-time at certified reference rates.'}
            </p>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono text-slate-700 flex items-center justify-between">
            <span>{isFr ? 'Devises supportées :' : 'Supported currencies:'}</span>
            <span className="font-bold text-[#0F172A]">USD • EUR • FCFA • GBP • CTR</span>
          </div>
        </div>
      )
    },
    {
      step: 2,
      tabId: 'payment_link' as const,
      badge: isFr ? 'ONGLET 2 • LIEN DE PAIEMENT' : 'TAB 2 • PAYMENT LINK',
      title: isFr ? '2. Payment Link (Lien de Paiement)' : '2. Payment Link',
      subtitle: isFr
        ? 'Facturez et encaissez vos clients à distance sans aucune manipulation physique'
        : 'Invoice and collect payments remotely without any cash exchange',
      icon: Link2,
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      content: (
        <div className="space-y-3 text-xs leading-relaxed text-[#334155]">
          <div className="p-3 bg-white border border-[#E2E8F0] rounded-md space-y-1.5">
            <span className="font-bold text-[#0F172A] uppercase text-[11px] tracking-wide block">
              {isFr ? '🎯 Rôle Principal :' : '🎯 Primary Role:'}
            </span>
            <p className="text-[11px] text-[#475569] leading-relaxed">
              {isFr
                ? "Permet de générer en quelques secondes un lien de règlement monétique unique. Vous définissez le montant, la devise et le libellé de la prestation, puis envoyez le lien à votre client."
                : 'Generate a unique electronic payment link in seconds. Specify the amount, currency, and deliverable note, then share the link directly with your client.'}
            </p>
          </div>

          <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-md space-y-1 text-blue-950">
            <div className="font-bold text-[11px] flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>{isFr ? 'Encaissement 100% Dématérialisé :' : '100% Cashless Collection:'}</span>
            </div>
            <p className="text-[11px] text-blue-900 leading-relaxed">
              {isFr
                ? "Le client règle le montant en ligne d'un simple clic. Les fonds sont immédiatement crédités sur votre compte Certified, accompagnés de votre facture proforma scellée."
                : 'The client completes payment digitally in one click. Net funds are instantly credited to your vault, accompanied by a cryptographically sealed invoice.'}
            </p>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono text-slate-700 flex items-center justify-between">
            <span>{isFr ? 'Partage instantané :' : 'Instant sharing:'}</span>
            <span className="font-bold text-[#0F172A]">URL directe • QR Code • Email • WhatsApp</span>
          </div>
        </div>
      )
    },
    {
      step: 3,
      tabId: 'transfer' as const,
      badge: isFr ? 'ONGLET 3 • VIREMENT P2P' : 'TAB 3 • P2P TRANSFER',
      title: isFr ? '3. P2P Transfer (Virement Instantané)' : '3. P2P Transfer',
      subtitle: isFr
        ? 'Transférez des fonds immédiatement à n’importe quel créateur grâce à son Code ID'
        : 'Send funds instantly to any creator using their unique Certified ID',
      icon: Send,
      iconColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      content: (
        <div className="space-y-3 text-xs leading-relaxed text-[#334155]">
          <div className="p-3 bg-white border border-[#E2E8F0] rounded-md space-y-1.5">
            <span className="font-bold text-[#0F172A] uppercase text-[11px] tracking-wide block">
              {isFr ? '🎯 Rôle Principal :' : '🎯 Primary Role:'}
            </span>
            <p className="text-[11px] text-[#475569] leading-relaxed">
              {isFr
                ? "Permet d'envoyer des fonds numériques de compte à compte en temps réel à vos collaborateurs, prestataires ou amis, simplement en saisissant leur Code Identifiant Certifié (ex: ID-7842)."
                : 'Send funds account-to-account in real-time to collaborators, contractors, or friends simply by entering their unique Certified ID (e.g., ID-7842).'}
            </p>
          </div>

          <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-md space-y-1 text-blue-950">
            <div className="font-bold text-[11px] flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>{isFr ? 'Règlement sans espèces :' : 'Zero Cash Settlement:'}</span>
            </div>
            <p className="text-[11px] text-blue-900 leading-relaxed">
              {isFr
                ? "Aucun échange de billets de main à main ni d'attente de virement bancaire interbancaire de 48 heures. Le virement est atomique, immédiat et garanti à 0% de frais."
                : 'No physical cash handoffs or 48-hour traditional interbank delays. Settlement is atomic, instant, and guaranteed at 0.00% fees.'}
            </p>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono text-slate-700 flex items-center justify-between">
            <span>{isFr ? 'Sécurité :' : 'Security:'}</span>
            <span className="font-bold text-[#0F172A]">Vérification du destinataire + Reçu scellé</span>
          </div>
        </div>
      )
    },
    {
      step: 4,
      tabId: 'receive' as const,
      badge: isFr ? 'ONGLET 4 • RECEVOIR & IDENTIFIANT' : 'TAB 4 • RECEIVE & ID',
      title: isFr ? '4. Receive & ID (Recevoir & Coordonnées)' : '4. Receive & ID',
      subtitle: isFr
        ? 'Votre QR Code de paiement officiel et votre identifiant monétique permanent'
        : 'Your official payment QR code and permanent electronic money identity',
      icon: QrCode,
      iconColor: 'text-violet-600',
      bgColor: 'bg-violet-50',
      borderColor: 'border-violet-200',
      content: (
        <div className="space-y-3 text-xs leading-relaxed text-[#334155]">
          <div className="p-3 bg-white border border-[#E2E8F0] rounded-md space-y-1.5">
            <span className="font-bold text-[#0F172A] uppercase text-[11px] tracking-wide block">
              {isFr ? '🎯 Rôle Principal :' : '🎯 Primary Role:'}
            </span>
            <p className="text-[11px] text-[#475569] leading-relaxed">
              {isFr
                ? "Affiche votre Identifiant Certifié Unique officiel (Code ID), vos coordonnées monétiques et votre QR Code dynamique haute résolution prêt à être scanné pour recevoir des règlements."
                : 'Displays your official permanent Certified ID code, electronic settlement coordinates, and dynamic scannable QR Code to receive instant incoming payments.'}
            </p>
          </div>

          <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-md space-y-1 text-blue-950">
            <div className="font-bold text-[11px] flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>{isFr ? 'Paiement sans contact sans liquide :' : 'Contactless Cash-Free Receiving:'}</span>
            </div>
            <p className="text-[11px] text-blue-900 leading-relaxed">
              {isFr
                ? "Présentez simplement votre écran de téléphone ou partagez votre identifiant par message. Votre débiteur n'a qu'à scanner le QR Code pour vous envoyer l'argent directement."
                : 'Simply show your screen or send your ID via message. The payer scans your QR Code or inputs your ID to credit your account immediately without touching cash.'}
            </p>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono text-slate-700 flex items-center justify-between">
            <span>{isFr ? 'Fonctionnalité 1-Clic :' : '1-Click Feature:'}</span>
            <span className="font-bold text-[#0F172A]">Copie de l'ID • Téléchargement du QR</span>
          </div>
        </div>
      )
    },
    {
      step: 5,
      tabId: 'history' as const,
      badge: isFr ? 'ONGLET 5 • GRAND LIVRE & REÇUS' : 'TAB 5 • LEDGER & RECEIPTS',
      title: isFr ? '5. Ledger & Receipts (Grand Livre Comptable)' : '5. Ledger & Receipts',
      subtitle: isFr
        ? 'Traçabilité immuable, audit complet et reçus juridiques scellés SHA-256'
        : 'Immutable audit trail and legally compliant receipts with SHA-256 seal',
      icon: History,
      iconColor: 'text-slate-700',
      bgColor: 'bg-slate-100',
      borderColor: 'border-slate-300',
      content: (
        <div className="space-y-3 text-xs leading-relaxed text-[#334155]">
          <div className="p-3 bg-white border border-[#E2E8F0] rounded-md space-y-1.5">
            <span className="font-bold text-[#0F172A] uppercase text-[11px] tracking-wide block">
              {isFr ? '🎯 Rôle Principal :' : '🎯 Primary Role:'}
            </span>
            <p className="text-[11px] text-[#475569] leading-relaxed">
              {isFr
                ? "Consigne chaque centime entrant, sortant ou converti dans un grand livre comptable immuable. Chaque transaction génère un reçu officiel doté d'une cocarde crantée et d'un hachage SHA-256 infalsifiable."
                : 'Records every single incoming, outgoing, or swapped cent in an immutable audit ledger. Every record produces an official receipt with certified cockade badge and tamper-proof SHA-256 hash.'}
            </p>
          </div>

          <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-md space-y-1 text-blue-950">
            <div className="font-bold text-[11px] flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>{isFr ? 'Justificatif fiscal sans papier :' : 'Paperless Tax & Accounting Proof:'}</span>
            </div>
            <p className="text-[11px] text-blue-900 leading-relaxed">
              {isFr
                ? "Remplace définitivement les tickets de caisse en papier et les carnets manuels. Les reçus Certified sont certifiés conformes pour vos déclarations comptables et fiscales."
                : 'Replaces paper receipts and manual register books. Certified digital receipts serve as verifiable audit proof for tax and accounting compliance.'}
            </p>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono text-slate-700 flex items-center justify-between">
            <span>{isFr ? 'Actions disponibles :' : 'Available actions:'}</span>
            <span className="font-bold text-[#0F172A]">Filtres de flux • Impression reçu • Export</span>
          </div>
        </div>
      )
    },
    {
      step: 6,
      tabId: 'profile' as const,
      badge: isFr ? 'ONGLET 6 • COFFRE MULTI-DEVISES' : 'TAB 6 • MULTI-CURRENCY VAULT',
      title: isFr ? '6. Multi-Currency Vault (Coffre-Fort Trésorerie)' : '6. Multi-Currency Vault',
      subtitle: isFr
        ? 'Gestion sécurisée de votre trésorerie globale et isolation des soldes'
        : 'Consolidated treasury management and isolated multi-currency balances',
      icon: User,
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      content: (
        <div className="space-y-3 text-xs leading-relaxed text-[#334155]">
          <div className="p-3 bg-white border border-[#E2E8F0] rounded-md space-y-1.5">
            <span className="font-bold text-[#0F172A] uppercase text-[11px] tracking-wide block">
              {isFr ? '🎯 Rôle Principal :' : '🎯 Primary Role:'}
            </span>
            <p className="text-[11px] text-[#475569] leading-relaxed">
              {isFr
                ? "Offre un tableau de bord panoramique de l'ensemble de votre trésorerie numérique : solde disponible par devise ($ USD, EUR, FCFA, GBP, CTR) et valeur globale consolidée."
                : 'Provides a comprehensive dashboard of your entire digital treasury: available balances per currency ($ USD, EUR, FCFA, GBP, CTR) and unified portfolio value.'}
            </p>
          </div>

          <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-md space-y-1 text-blue-950">
            <div className="font-bold text-[11px] flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>{isFr ? 'Trésorerie numérique souveraine :' : 'Sovereign Digital Treasury:'}</span>
            </div>
            <p className="text-[11px] text-blue-900 leading-relaxed">
              {isFr
                ? "Vos fonds numériques sont cloisonnés sous votre propre identité avec isolation cryptographique. Vous gardez le contrôle direct de vos réserves sans passer par des banques physiques multiples."
                : 'Your funds are cryptographically isolated under your identity. You maintain direct control over all balances without maintaining complex separate physical bank accounts.'}
            </p>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono text-slate-700 flex items-center justify-between">
            <span>{isFr ? 'Visibilité :' : 'Visibility:'}</span>
            <span className="font-bold text-[#0F172A]">Soldes temps réel • Statistiques • Clé ID</span>
          </div>
        </div>
      )
    }
  ];

  const currentStepData = steps[currentStep];
  const StepIcon = currentStepData.icon;

  const handleJumpToTab = (tabId: 'swap' | 'payment_link' | 'referral' | 'transfer' | 'receive' | 'history' | 'profile') => {
    if (onNavigateToTab) {
      onNavigateToTab(tabId);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div
        className="w-full max-w-2xl bg-white border-2 border-[#0F172A] shadow-2xl rounded-none flex flex-col overflow-hidden max-h-[92vh]"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#0F172A] text-white flex items-center justify-between border-b-2 border-[#2563EB]">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-[#2563EB] flex items-center justify-center text-white shrink-0 shadow-xs">
              <StepIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2 text-[10px] text-[#38BDF8] font-mono font-bold uppercase tracking-wider">
                <OfficialCertificationBadge size="xs" />
                <span>{currentStepData.badge}</span>
              </div>
              <h2 className="text-base sm:text-lg font-display font-black text-white uppercase tracking-tight">
                {isFr ? 'Guide Monétique du Pay Hub' : 'Pay Hub Interactive Guide'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title={isFr ? 'Fermer le tutoriel' : 'Close tutorial'}
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progression Pills */}
        <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] p-2 overflow-x-auto scrollbar-none flex items-center space-x-1 sm:space-x-1.5 text-xs font-mono">
          {steps.map(s => {
            const isCurrent = currentStep === s.step;
            const isCompleted = currentStep > s.step;
            const Icon = s.icon;
            return (
              <button
                key={s.step}
                onClick={() => setCurrentStep(s.step)}
                className={`px-2.5 py-1 text-[11px] font-bold uppercase transition-all flex items-center space-x-1.5 whitespace-nowrap cursor-pointer ${
                  isCurrent
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : isCompleted
                    ? 'bg-slate-200 text-[#0F172A] hover:bg-slate-300'
                    : 'bg-white text-slate-600 border border-[#E2E8F0] hover:bg-slate-50'
                }`}
                title={s.title}
              >
                <Icon className="w-3 h-3 shrink-0" />
                <span>{s.step === 0 ? (isFr ? 'Introduction' : 'Intro') : `${s.step}`}</span>
                {isCompleted && <Check className="w-2.5 h-2.5 ml-0.5 text-blue-600" />}
              </button>
            );
          })}
        </div>

        {/* Main Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-display font-black text-[#0F172A] uppercase tracking-tight">
              {currentStepData.title}
            </h3>
            <p className="text-xs text-[#2563EB] font-bold">
              {currentStepData.subtitle}
            </p>
          </div>

          {/* Dynamic Content */}
          <div className="pt-1">
            {currentStepData.content}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            {currentStepData.tabId && (
              <button
                onClick={() => {
                  handleJumpToTab(currentStepData.tabId as any);
                  onClose();
                }}
                className="px-3 py-1.5 bg-white border border-[#2563EB] text-[#2563EB] hover:bg-blue-50 text-[11px] font-mono font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer shadow-2xs"
              >
                <span>{isFr ? 'Aller sur cet onglet' : 'Jump to this tab'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              onClick={() => setCurrentStep(0)}
              className="px-2.5 py-1.5 text-slate-500 hover:text-slate-800 text-[11px] font-mono flex items-center space-x-1 cursor-pointer"
              title={isFr ? 'Recommencer' : 'Restart'}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isFr ? 'Début' : 'Start'}</span>
            </button>
          </div>

          <div className="flex items-center space-x-2 justify-end">
            <button
              disabled={currentStep === 0}
              onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
              className={`px-3 py-2 text-xs font-mono font-bold uppercase border transition-all flex items-center space-x-1 ${
                currentStep === 0
                  ? 'opacity-40 cursor-not-allowed bg-slate-100 text-slate-400 border-slate-200'
                  : 'bg-white text-[#0F172A] border-[#CBD5E1] hover:bg-slate-50 cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{isFr ? 'Précédent' : 'Back'}</span>
            </button>

            {currentStep < 6 ? (
              <button
                onClick={() => setCurrentStep(prev => Math.min(6, prev + 1))}
                className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-mono font-black uppercase tracking-wider shadow-xs flex items-center space-x-1.5 transition-all cursor-pointer"
              >
                <span>{isFr ? 'Suivant' : 'Next'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  if (onNavigateToTab) onNavigateToTab('swap');
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-mono font-black uppercase tracking-wider shadow-xs flex items-center space-x-1.5 transition-all cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>{isFr ? 'Compris & Terminer' : 'Done & Start Using'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
