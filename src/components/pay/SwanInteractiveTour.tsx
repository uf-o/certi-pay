import React, { useState, useEffect } from 'react';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  Sparkles,
  ShieldCheck,
  CreditCard,
  Building2,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  X,
  RotateCcw,
  Smartphone,
  Check,
  Lock,
  HelpCircle,
  ExternalLink
} from 'lucide-react';

interface SwanInteractiveTourProps {
  isFr: boolean;
  isOpen: boolean;
  onClose: () => void;
  onNavigateToSwanTab?: () => void;
}

export const SwanInteractiveTour: React.FC<SwanInteractiveTourProps> = ({
  isFr,
  isOpen,
  onClose,
  onNavigateToSwanTab
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);

  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const totalSteps = 4;

  const tourSteps = [
    {
      step: 1,
      badge: isFr ? "ZÉRO CONFIGURATION & ZÉRO CONTACT" : "ZERO CONFIGURATION & ZERO CONTACT",
      title: isFr
        ? "Vous n'avez rien à configurer manuellement"
        : "No Manual Configuration or Prior Setup Required",
      icon: ShieldCheck,
      iconColor: "text-[#2563EB]",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      content: (
        <div className="space-y-3 text-xs leading-relaxed text-[#334155]">
          <p className="font-semibold text-[#0F172A]">
            {isFr
              ? "Vous n'avez rien à configurer manuellement dans cette application, et vous n'avez même pas besoin de contacter Swan au préalable."
              : "You have nothing to configure manually in this application, and you don't need to contact Swan beforehand."}
          </p>
          <div className="p-3 bg-white border border-[#E2E8F0] rounded-sm space-y-1.5">
            <div className="flex items-center space-x-2 text-[#2563EB] font-bold text-[11px] uppercase">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span>{isFr ? "Gestion 100% Autonome par Swan" : "100% Autonomous Management by Swan"}</span>
            </div>
            <p className="text-[11px] text-[#64748B]">
              {isFr
                ? "Tout est géré à 100 % de manière autonome par Swan directement dans le widget intégré. Vous pilotez votre compte et votre carte en toute simplicité et en direct."
                : "Everything is managed 100% autonomously by Swan directly inside the embedded widget. You manage your account and card directly and securely."}
            </p>
          </div>
        </div>
      )
    },
    {
      step: 2,
      badge: isFr ? "CRÉATION DU COMPTE (2 MINUTES)" : "ACCOUNT CREATION (2 MINUTES)",
      title: isFr
        ? "Comment créer votre compte et votre carte ?"
        : "How to Create Your Account & Mastercard?",
      icon: Sparkles,
      iconColor: "text-[#2563EB]",
      bgColor: "bg-[#EFF6FF]",
      borderColor: "border-[#BFDBFE]",
      content: (
        <div className="space-y-3 text-xs leading-relaxed text-[#334155]">
          <div className="space-y-2">
            <div className="flex items-start space-x-2">
              <div className="w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">1</div>
              <p>
                {isFr
                  ? "Cliquez simplement sur le bouton "
                  : "Simply click on the button "}
                <strong className="text-[#0F172A]">« Créer mon compte et ma carte »</strong>.
              </p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">2</div>
              <p>
                {isFr
                  ? "Le composant sécurisé officiel de Swan s'ouvre directement à l'écran."
                  : "The official secure Swan component opens directly on your screen."}
              </p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">3</div>
              <p>
                {isFr
                  ? "Vous y renseignez votre identité, validez votre pièce justificative (KYC) et signez votre contrat bancaire directement avec Swan."
                  : "Enter your identity, verify your ID document (KYC), and sign your agreement directly with Swan."}
              </p>
            </div>
          </div>

          <div className="p-2.5 bg-blue-50 border border-blue-200 text-blue-950 font-bold text-[11px] flex items-center space-x-2">
            <Lock className="w-4 h-4 text-blue-600 shrink-0" />
            <span>
              {isFr
                ? "Confidentialité totale : aucune de vos informations bancaires ou personnelles ne transite par les serveurs de l'application."
                : "Total privacy: none of your personal or banking data ever passes through the application's servers."}
            </span>
          </div>
        </div>
      )
    },
    {
      step: 3,
      badge: isFr ? "LIAISON AUTOMATIQUE DU COMPTE" : "AUTOMATIC ACCOUNT LINKING",
      title: isFr
        ? "Votre IBAN, carte et solde apparaissent automatiquement"
        : "Your IBAN, Card & Balance Appear Automatically",
      icon: CreditCard,
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      content: (
        <div className="space-y-3 text-xs leading-relaxed text-[#334155]">
          <p className="font-semibold text-[#0F172A]">
            {isFr
              ? "Dès que Swan valide votre dossier, Swan vous crée instantanément votre compte bancaire, votre IBAN français dédié et votre carte virtuelle Mastercard."
              : "As soon as Swan validates your profile, Swan instantly creates your bank account, dedicated French IBAN, and virtual Mastercard."}
          </p>

          <div className="p-3 bg-white border border-[#E2E8F0] space-y-2">
            <div className="flex items-center space-x-2 text-[11px] font-bold text-[#0F172A]">
              <Smartphone className="w-4 h-4 text-[#2563EB] shrink-0" />
              <span>
                {isFr
                  ? "Affichage direct et transparent :"
                  : "Direct & Transparent Rendering:"}
              </span>
            </div>
            <p className="text-[11px] text-[#64748B]">
              {isFr
                ? "Le widget Swan reconnaît automatiquement votre session et affiche votre propre carte Mastercard, votre solde réel en temps réel et votre IBAN directement dans votre interface, avec le bouton pour ajouter votre carte à Google Pay."
                : "The Swan widget automatically recognizes your session and displays your Mastercard, real-time balance, and French IBAN, along with the Google Pay push-provisioning button."}
            </p>
          </div>
        </div>
      )
    },
    {
      step: 4,
      badge: isFr ? "SUPPORT & CONFORMITÉ BANCAIRE" : "SUPPORT & BANKING COMPLIANCE",
      title: isFr
        ? "Une gestion bancaire et légale assurée à 100% par Swan"
        : "100% Banking & Regulatory Protection Provided by Swan",
      icon: Building2,
      iconColor: "text-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200",
      content: (
        <div className="space-y-3 text-xs leading-relaxed text-[#334155]">
          <p className="font-semibold text-[#0F172A]">
            {isFr
              ? "En cas de question ou de besoin d'assistance bancaire :"
              : "If you have questions or need banking assistance:"}
          </p>

          <div className="space-y-2">
            <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] space-y-1">
              <span className="font-bold text-[#0F172A] block">
                {isFr ? "🏛️ Support & Assistance Directe Swan :" : "🏛️ Direct Swan Support & Care:"}
              </span>
              <p className="text-[#64748B]">
                {isFr
                  ? "C'est Swan qui assure l'intégralité du support bancaire et réglementaire (blocage de carte en 1 clic, contestation de paiement, validation d'identité, plafonds, etc.)."
                  : "Swan provides full banking and regulatory support (1-click card freezing, payment disputes, identity verification, limits, etc.)."}
              </p>
            </div>

            <div className="p-3 bg-blue-50 border border-blue-200 text-[11px] space-y-1">
              <span className="font-bold text-[#1E3A8A] block">
                {isFr ? "⚖️ Agréments & Protection de Vos Fonds :" : "⚖️ Regulation & Fund Security:"}
              </span>
              <p className="text-[#1E3A8A]">
                {isFr
                  ? "Swan est un établissement de monnaie électronique agréé (supervisé par l'ACPR / Banque de France). Vous êtes client direct de Swan pour vos opérations bancaires, tandis que notre application agit simplement comme un pont technologique sans frais."
                  : "Swan is a licensed Electronic Money Institution (supervised by the ACPR / Banque de France). You are a direct Swan customer for your banking operations, while our app serves as a seamless fee-free technology bridge."}
              </p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const currentStepData = tourSteps[currentStep - 1];
  const StepIcon = currentStepData.icon;
  const progressPercent = ((currentStep) / totalSteps) * 100;

  return (
    <div className="fixed inset-0 z-[10000] bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn font-mono">
      <div className="bg-white border-2 border-[#2563EB] shadow-2xl max-w-xl w-full rounded-xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="bg-[#0F172A] text-white px-5 py-4 flex items-center justify-between border-b border-[#1E293B] shrink-0">
          <div className="flex items-center space-x-2.5">
            <OfficialCertificationBadge size="xs" />
            <div>
              <span className="text-[10px] text-[#38BDF8] font-black uppercase tracking-widest block">
                {isFr ? "GUIDE INTERACTIF • FINANCE EMBARQUÉE SWAN" : "INTERACTIVE GUIDE • SWAN EMBEDDED FINANCE"}
              </span>
              <h3 className="text-xs sm:text-sm font-display font-black uppercase tracking-tight text-white">
                {isFr ? "Comment fonctionne votre compte bancaire Swan ?" : "How does your Swan bank account work?"}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-white/10 hover:bg-white/20 text-white rounded-xs transition-colors cursor-pointer"
            title={isFr ? "Fermer le guide" : "Close guide"}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Tracker Bar */}
        <div className="w-full bg-[#E2E8F0] h-1.5 overflow-hidden shrink-0">
          <div
            className="bg-[#2563EB] h-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Step Indicator Header */}
        <div className="px-5 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 bg-[#2563EB] text-white text-[10px] font-black rounded-xs">
              {isFr ? `ÉTAPE ${currentStep} / ${totalSteps}` : `STEP ${currentStep} / ${totalSteps}`}
            </span>
            <span className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider">
              {currentStepData.badge}
            </span>
          </div>

          <div className="flex items-center space-x-1">
            {tourSteps.map((s) => (
              <button
                key={s.step}
                onClick={() => setCurrentStep(s.step)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  s.step === currentStep
                    ? 'bg-[#2563EB] scale-125'
                    : s.step < currentStep
                    ? 'bg-blue-500'
                    : 'bg-slate-300'
                }`}
                title={`Aller à l'étape ${s.step}`}
              />
            ))}
          </div>
        </div>

        {/* Body Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          <div className="flex items-start space-x-3.5">
            <div className={`p-3 rounded-lg ${currentStepData.bgColor} border ${currentStepData.borderColor} shrink-0`}>
              <StepIcon className={`w-6 h-6 ${currentStepData.iconColor}`} />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-display font-black text-[#0F172A] uppercase leading-snug">
                {currentStepData.title}
              </h4>
            </div>
          </div>

          <div className="pt-2">
            {currentStepData.content}
          </div>
        </div>

        {/* Footer Navigation Actions */}
        <div className="bg-[#F8FAFC] px-5 py-4 border-t border-[#E2E8F0] flex items-center justify-between shrink-0">
          <button
            onClick={onClose}
            className="text-[11px] text-[#64748B] hover:text-[#0F172A] font-bold uppercase tracking-wider underline-offset-2 hover:underline cursor-pointer"
          >
            {isFr ? "Passer le guide" : "Skip Guide"}
          </button>

          <div className="flex items-center space-x-2">
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
                className="px-3.5 py-2 bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{isFr ? "Précédent" : "Previous"}</span>
              </button>
            )}

            {currentStep < totalSteps ? (
              <button
                onClick={() => setCurrentStep((prev) => Math.min(totalSteps, prev + 1))}
                className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 shadow-xs transition-colors cursor-pointer"
              >
                <span>{isFr ? "Suivant" : "Next"}</span>
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  if (onNavigateToSwanTab) {
                    onNavigateToSwanTab();
                  }
                }}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 shadow-md transition-colors cursor-pointer"
              >
                <Check className="w-4 h-4 text-white" />
                <span>{isFr ? "Compris & Ouvrir Swan" : "Got it & Open Swan"}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
