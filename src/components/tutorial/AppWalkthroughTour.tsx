import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useApp } from '../../context/AppContext.js';
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
  Zap,
  CheckCircle2,
  HelpCircle,
  Eye,
  Layers,
  ArrowRight,
  Compass,
  Check,
  MousePointerClick,
  Info,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import confetti from 'canvas-confetti';

interface WalkthroughStepConfig {
  step: number;
  phaseCode: string;
  phaseRoman: string;
  targetId: string;
  targetFallbackId?: string;
  requiredModule: 'market' | 'pay' | 'tutorial';
  requiredMarketPhase?: 0 | 1 | 2 | 3 | 4 | 5;
  titleEn: string;
  titleFr: string;
  subtitleEn: string;
  subtitleFr: string;
  descriptionEn: string;
  descriptionFr: string;
  highlightActionEn: string;
  highlightActionFr: string;
  actionCallback?: (app: any) => void;
  positionPreference?: 'bottom' | 'top' | 'left' | 'right' | 'center';
}

const TOUR_STEPS: WalkthroughStepConfig[] = [
  {
    step: 1,
    phaseCode: 'AUTH',
    phaseRoman: '00',
    targetId: 'btn-header-google-login',
    requiredModule: 'market',
    titleEn: '1. Log in using Google',
    titleFr: '1. Connexion via Google SSO',
    subtitleEn: 'Establish your isolated cryptographic profile & creator wallet',
    subtitleFr: 'Créez votre profil cryptographique et votre compte de trésorerie',
    descriptionEn:
      'Click the Google Auth button in the top navigation bar to authenticate. This generates an isolated cryptographic session, connects your 0.00% zero-fee treasury balance, and unlocks personalized catalog storage.',
    descriptionFr:
      'Cliquez sur le bouton Google Auth dans la barre supérieure. Cela génère une session sécurisée isolée, connecte votre solde sans frais et active votre catalogue de dossiers personnalisés.',
    highlightActionEn: 'Open Login Modal',
    highlightActionFr: 'Ouvrir la Fenêtre de Connexion',
    actionCallback: (app) => app.setShowGoogleAuthModal(true),
    positionPreference: 'bottom'
  },
  {
    step: 2,
    phaseCode: 'MODES',
    phaseRoman: '00',
    targetId: 'nav-tab-market',
    targetFallbackId: 'certified-master-header',
    requiredModule: 'market',
    titleEn: '2. Switch Platform Modes',
    titleFr: '2. Modes de Navigation de la Plateforme',
    subtitleEn: 'Toggle between Studio Market, Certified-Pay Ledger & Tutorial',
    subtitleFr: 'Basculez entre le Studio Market, le Grand Livre Pay et le Guide',
    descriptionEn:
      'Use the master navigation bar to switch between the Market Studio (5 sequential creative phases), Certified-Pay (zero-fee swap & P2P transfers), and the 12-Step Tutorial.',
    descriptionFr:
      'Utilisez la barre de navigation principale pour basculer entre le Market Studio (les 5 phases séquentielles créatives), Certified-Pay (swaps & transferts sans frais) et le Tutoriel officiel.',
    highlightActionEn: 'View Market Studio',
    highlightActionFr: 'Afficher le Market Studio',
    actionCallback: (app) => {
      app.setModule('market');
      app.setMarketPhase(1);
    },
    positionPreference: 'bottom'
  },
  {
    step: 3,
    phaseCode: 'PHASE 01',
    phaseRoman: '01',
    targetId: 'tab-catalog-companies',
    targetFallbackId: 'btn-phase1-goto-how-to-use',
    requiredModule: 'market',
    requiredMarketPhase: 1,
    titleEn: '3. Load 1,000 Verified Commercial Rows',
    titleFr: '3. Charger 1 000 Entreprises Vérifiées',
    subtitleEn: 'Access the pre-populated enterprise database across 195 nations',
    subtitleFr: 'Explorez la base mondiale d’entreprises sur 195 pays',
    descriptionEn:
      'In Phase 1 (Discovery), browse the global enterprise registry. Each enterprise dossier includes financial metrics, operational bottlenecks, and creative transformation potential.',
    descriptionFr:
      'En Phase 1 (Découverte), parcourez le registre mondial d’entreprises. Chaque dossier intègre des métriques financières, les goulots d’étranglement et le potentiel créatif.',
    highlightActionEn: 'Inspect Catalog Tab',
    highlightActionFr: 'Consulter l’Onglet Cartographie',
    actionCallback: (app) => {
      app.setModule('market');
      app.setMarketPhase(1);
    },
    positionPreference: 'bottom'
  },
  {
    step: 4,
    phaseCode: 'PHASE 01',
    phaseRoman: '01',
    targetId: 'phase1-search-filters-bar',
    targetFallbackId: 'tab-catalog-companies',
    requiredModule: 'market',
    requiredMarketPhase: 1,
    titleEn: '4. Filter by Sector, Country & Skill',
    titleFr: '4. Filtrer par Secteur, Pays & Métier',
    subtitleEn: 'Narrow down from 38 global industries and 195 countries',
    subtitleFr: 'Affinez parmi 38 secteurs mondiaux et 195 nations',
    descriptionEn:
      'Filter enterprises by Industry Sector (Energy, Healthcare, Luxury, Tech, Aerospace), Country, or Creative Skill. Instant search helps you locate ideal client prospects.',
    descriptionFr:
      'Filtrez les entreprises par Secteur d’Activité (Énergie, Santé, Luxe, Tech, Aérospatial), Pays ou Métier Créatif. La recherche instantanée cible vos futurs clients idéaux.',
    highlightActionEn: 'Focus Search Filters',
    highlightActionFr: 'Activer les Filtres',
    positionPreference: 'bottom'
  },
  {
    step: 5,
    phaseCode: 'PHASE 01',
    phaseRoman: '01',
    targetId: 'phase1-company-grid',
    targetFallbackId: 'tab-catalog-companies',
    requiredModule: 'market',
    requiredMarketPhase: 1,
    titleEn: '5. Select an Enterprise Dossier',
    titleFr: '5. Choisir une Entreprise & Passer en Phase 2',
    subtitleEn: 'Choose a company (e.g. Orbital Energy UA) to unlock Ideas Generation',
    subtitleFr: 'Sélectionnez une entreprise pour débloquer la Phase 2 (Idées)',
    descriptionEn:
      'Click on any enterprise card to view its diagnostic details. Click "Passer à la Phase 2 : Générer 7 Concepts" to transition to the Ideas Generator.',
    descriptionFr:
      'Cliquez sur une entreprise pour consulter son diagnostic complet. Cliquez ensuite sur "Passer à la Phase 2 : Générer 7 Concepts" pour lancer la création.',
    highlightActionEn: 'Select First Company',
    highlightActionFr: 'Choisir la 1ère Entreprise',
    actionCallback: (app) => {
      if (app.companies && app.companies.length > 0) {
        app.setSelectedCompany(app.companies[0]);
        app.setMarketPhase(2);
      }
    },
    positionPreference: 'top'
  },
  {
    step: 6,
    phaseCode: 'PHASE 02',
    phaseRoman: '02',
    targetId: 'phase2-skill-selection-grid',
    targetFallbackId: 'phase2-ideas-container',
    requiredModule: 'market',
    requiredMarketPhase: 2,
    titleEn: '6. Select your Digital Skill (91 Digital Matrix)',
    titleFr: '6. Sélectionner votre Métier Digital (91 Métiers)',
    subtitleEn: 'Choose your profession: Front-End, Back-End, Product Designer IoT, SEO...',
    subtitleFr: 'Choisissez votre métier : Développeur Front-End, Back-End, Product Designer IoT, SEO...',
    descriptionEn:
      'The platform structures proposals using the international 91 Digital Skills matrix. Click any skill chip to tailor the AI concept synthesis.',
    descriptionFr:
      'La plateforme structure les propositions selon la matrice officielle des 91 Métiers Digitaux. Cliquez sur un métier pour adapter la synthèse d’opportunités.',
    highlightActionEn: 'Select Digital Skill',
    highlightActionFr: 'Sélectionner un Métier Digital',
    actionCallback: (app) => {
      if (app.skills && app.skills.length > 0) {
        app.setSelectedSkill(app.skills[0]);
      }
    },
    positionPreference: 'bottom'
  },
  {
    step: 7,
    phaseCode: 'PHASE 02',
    phaseRoman: '02',
    targetId: 'btn-resynthesize-opps',
    targetFallbackId: 'btn-download-ideas-pdf-main',
    requiredModule: 'market',
    requiredMarketPhase: 2,
    titleEn: '7. Synthesize 7 Strategic Concepts',
    titleFr: '7. Générer les 7 Concepts & Exporter le PDF',
    subtitleEn: 'Bespoke product and service opportunities solving real bottlenecks',
    subtitleFr: '7 opportunités produits & services sur-mesure prêtes pour le client',
    descriptionEn:
      'The synthesis engine generates 7 high-value concepts. You can also click "Download Ideas (PDF)" to get a clear, multi-page client presentation document.',
    descriptionFr:
      'Le moteur génère 7 concepts à haute valeur ajoutée. Vous pouvez également cliquer sur "Télécharger les Idées (PDF)" pour obtenir une présentation client claire et complète.',
    highlightActionEn: 'Synthesize Concepts',
    highlightActionFr: 'Régénérer les 7 Concepts',
    actionCallback: (app) => {
      app.generateOpportunities();
    },
    positionPreference: 'top'
  },
  {
    step: 8,
    phaseCode: 'PHASE 02',
    phaseRoman: '02',
    targetId: 'phase2-opportunities-list',
    targetFallbackId: 'btn-resynthesize-opps',
    requiredModule: 'market',
    requiredMarketPhase: 2,
    titleEn: '8. Choose your Preferred Opportunity',
    titleFr: '8. Choisir votre Opportunité & Lancer le Brief',
    subtitleEn: 'Select the concept to convert into a formalized project brief',
    subtitleFr: 'Sélectionnez le concept pour générer le brief contractuel Phase 3',
    descriptionEn:
      'Review the 7 opportunities with their timeline, deliverables, and estimated budgets ($3,500 - $8,500). Click "Formuler le Brief de Projet" to proceed.',
    descriptionFr:
      'Consultez les 7 opportunités avec leurs délais, livrables et budgets ($3 500 - $8 500). Cliquez sur "Formuler le Brief de Projet" pour continuer.',
    highlightActionEn: 'Select Opportunity',
    highlightActionFr: 'Sélectionner l’Opportunité',
    actionCallback: (app) => {
      if (app.generatedOpportunities && app.generatedOpportunities.length > 0) {
        app.loadProjectBrief(app.generatedOpportunities[0]);
      }
    },
    positionPreference: 'top'
  },
  {
    step: 9,
    phaseCode: 'PHASE 03',
    phaseRoman: '03',
    targetId: 'btn-proceed-to-phase4',
    targetFallbackId: 'phase3-brief-card',
    requiredModule: 'market',
    requiredMarketPhase: 3,
    titleEn: '9. Validate the Project Brief & Budget',
    titleFr: '9. Valider le Brief de Projet & le Budget',
    subtitleEn: 'Confirm Work Packages (WP1, WP2, WP3) and standardized $4,500 fee',
    subtitleFr: 'Validez les lots de travail (WP1, WP2, WP3) et la rémunération',
    descriptionEn:
      'Phase 3 consolidates the commercial project scope, milestones, and deliverables. Click "Valider & Ouvrir le Post Studio" to lock in the production scope.',
    descriptionFr:
      'La Phase 3 consolide le périmètre contractuel, les jalons et livrables. Cliquez sur "Valider & Ouvrir le Post Studio" pour verrouiller le projet.',
    highlightActionEn: 'Validate Brief',
    highlightActionFr: 'Valider le Brief',
    actionCallback: (app) => {
      app.setMarketPhase(4);
    },
    positionPreference: 'top'
  },
  {
    step: 10,
    phaseCode: 'PHASE 04',
    phaseRoman: '04',
    targetId: 'btn-approve-proceed-phase5',
    targetFallbackId: 'post-studio-svg-canvas',
    requiredModule: 'market',
    requiredMarketPhase: 4,
    titleEn: '10. Review & Seal in Post Studio',
    titleFr: '10. Sceller dans Post Studio & Préparer le Règlement',
    subtitleEn: 'Consolidate visual campaign identity (social post on X is optional)',
    subtitleFr: 'Consolidez l’identité visuelle (le partage sur X est facultatif)',
    descriptionEn:
      'In Phase 4 (Post Studio), check the visual creative summary and campaign deliverables. Click "Valider & Réclamer le Règlement P2P (Phase 5)" to unlock instant P2P settlement in Pay Hub.',
    descriptionFr:
      'En Phase 4 (Post Studio), vérifiez le récapitulatif visuel et les livrables. Cliquez sur "Valider & Réclamer le Règlement P2P (Phase 5)" pour débloquer le virement P2P instantané.',
    highlightActionEn: 'Seal in Post Studio',
    highlightActionFr: 'Sceller dans Post Studio',
    actionCallback: (app) => {
      app.setMarketPhase(5);
    },
    positionPreference: 'top'
  },
  {
    step: 11,
    phaseCode: 'PHASE 05',
    phaseRoman: '05',
    targetId: 'btn-claim-market-payout',
    targetFallbackId: 'phase5-settlement-card',
    requiredModule: 'market',
    requiredMarketPhase: 5,
    titleEn: '11. Claim P2P Settlement Before Starting Work',
    titleFr: '11. Valider le Règlement P2P Avant de Commencer',
    subtitleEn: '0.00% zero-fee settlement instantly credited to your Pay Hub wallet',
    subtitleFr: 'Règlement P2P garanti 0% frais crédité immédiatement sur votre portefeuille Pay Hub',
    descriptionEn:
      'In Phase 5, select your preferred currency (USD, EUR, CTR, etc.) and click "Réclamer le Règlement P2P". Funds are immediately deposited into your Pay Hub wallet with 0.00% platform commission.',
    descriptionFr:
      'En Phase 5, choisissez votre devise (USD, EUR, CTR, etc.) et cliquez sur "Réclamer le Règlement P2P". Les fonds sont instantanément crédités en P2P sur votre portefeuille Pay Hub avec 0.00% de commission.',
    highlightActionEn: 'Claim P2P Settlement Demo',
    highlightActionFr: 'Valider le Règlement P2P',
    actionCallback: (app) => {
      app.depositMarketPayout(4500, 'USD');
    },
    positionPreference: 'top'
  },
  {
    step: 12,
    phaseCode: 'PAY & LEDGER',
    phaseRoman: '05',
    targetId: 'nav-tab-pay',
    targetFallbackId: 'btn-view-receipt-phase5',
    requiredModule: 'market',
    titleEn: '12. Verify Invoice Seal & Certified-Pay',
    titleFr: '12. Vérifier la Facture Numérique & le Grand Livre',
    subtitleEn: 'Inspect SHA-256 sealed receipt #FAC-PI-... and zero-fee transfers',
    subtitleFr: 'Vérifiez la facture certifiée #FAC-PI-... et gérez vos soldes',
    descriptionEn:
      'Congratulations! Your invoice is cryptographically sealed with full IP rights assignment. Open Certified-Pay to execute zero-fee atomic swaps or peer-to-peer transfers anytime.',
    descriptionFr:
      'Félicitations ! Votre facture est scellée cryptographiquement avec cession des droits PI. Ouvrez Certified-Pay pour effectuer des swaps atomiques ou des transferts sans frais.',
    highlightActionEn: 'Open Certified-Pay',
    highlightActionFr: 'Ouvrir Certified-Pay',
    actionCallback: (app) => {
      app.setModule('pay');
    },
    positionPreference: 'bottom'
  }
];

export const AppWalkthroughTour: React.FC = () => {
  const app = useApp();
  const {
    isWalkthroughActive,
    walkthroughStep,
    stopWalkthrough,
    nextWalkthroughStep,
    prevWalkthroughStep,
    setTutorialStepAndWalkthrough,
    autoLaunchWalkthrough,
    setAutoLaunchWalkthrough,
    setModule,
    setMarketPhase,
    language
  } = app;

  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const [isElementFound, setIsElementFound] = useState(false);
  const tooltipRef = useRef<HTMLDivElement | null>(null);

  const isFr = language === 'fr';
  const currentStepConfig = TOUR_STEPS.find((s) => s.step === walkthroughStep) || TOUR_STEPS[0];

  // Align module and market phase whenever walkthrough step changes
  useEffect(() => {
    if (!isWalkthroughActive) return;

    if (currentStepConfig.requiredModule && app.module !== currentStepConfig.requiredModule) {
      setModule(currentStepConfig.requiredModule);
    }
    if (
      currentStepConfig.requiredMarketPhase !== undefined &&
      app.marketPhase !== currentStepConfig.requiredMarketPhase
    ) {
      setMarketPhase(currentStepConfig.requiredMarketPhase);
    }
  }, [isWalkthroughActive, walkthroughStep, currentStepConfig, app.module, app.marketPhase, setModule, setMarketPhase]);

  // Find & track target element on screen
  const updateTargetPosition = useCallback(() => {
    if (!isWalkthroughActive) return;

    let el = document.getElementById(currentStepConfig.targetId);
    if (!el && currentStepConfig.targetFallbackId) {
      el = document.getElementById(currentStepConfig.targetFallbackId);
    }

    if (el) {
      const rect = el.getBoundingClientRect();
      setTargetRect(rect);
      setIsElementFound(true);

      // Scroll element smoothly into view if out of viewport
      const isInViewport =
        rect.top >= 60 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) - 40;

      if (!isInViewport) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      setTargetRect(null);
      setIsElementFound(false);
    }
  }, [isWalkthroughActive, currentStepConfig]);

  useEffect(() => {
    if (!isWalkthroughActive) return;

    // Initial check + delayed check for re-rendered sub-components
    updateTargetPosition();
    const timer1 = setTimeout(updateTargetPosition, 100);
    const timer2 = setTimeout(updateTargetPosition, 400);

    const handleResize = () => updateTargetPosition();
    const handleScroll = () => updateTargetPosition();

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isWalkthroughActive, walkthroughStep, updateTargetPosition]);

  // Keyboard navigation
  useEffect(() => {
    if (!isWalkthroughActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopWalkthrough();
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (walkthroughStep < 12) {
          nextWalkthroughStep();
        } else {
          stopWalkthrough();
          try {
            confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
          } catch (_) {}
        }
      } else if (e.key === 'ArrowLeft') {
        if (walkthroughStep > 1) {
          prevWalkthroughStep();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isWalkthroughActive, walkthroughStep, nextWalkthroughStep, prevWalkthroughStep, stopWalkthrough]);

  if (!isWalkthroughActive) return null;

  const isLastStep = walkthroughStep === 12;
  const progressPercent = Math.round((walkthroughStep / 12) * 100);

  // Compute Spotlight Geometry
  const padding = 8;
  const highlightStyle: React.CSSProperties = targetRect
    ? {
        top: Math.max(0, targetRect.top - padding),
        left: Math.max(0, targetRect.left - padding),
        width: targetRect.width + padding * 2,
        height: targetRect.height + padding * 2
      }
    : {};

  // Compute Tooltip Card Position
  const getCardStyle = (): React.CSSProperties => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;

    if (isMobile) {
      // On mobile screens, dock the walkthrough card safely at bottom
      return {
        position: 'fixed',
        bottom: '12px',
        left: '12px',
        right: '12px',
        width: 'auto',
        maxWidth: '100%',
        maxHeight: '72vh',
        zIndex: 9999
      };
    }

    if (!targetRect) {
      // Centered modal style if element not found
      return {
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        position: 'fixed',
        maxWidth: '520px',
        width: '92vw',
        maxHeight: '85vh',
        zIndex: 9999
      };
    }

    const cardWidth = Math.min(480, window.innerWidth - 32);
    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;

    // Default below target
    let top = targetRect.bottom + 16;
    let left = targetRect.left + targetRect.width / 2 - cardWidth / 2;

    // If bottom overflow, place above target
    if (top + 280 > windowHeight && targetRect.top > 300) {
      top = targetRect.top - 280 - 16;
    }

    // Keep horizontal boundaries
    if (left < 16) left = 16;
    if (left + cardWidth > windowWidth - 16) {
      left = windowWidth - cardWidth - 16;
    }

    // Keep vertical safety bounds
    if (top < 70) top = 70;
    if (top > windowHeight - 320) top = Math.max(70, windowHeight - 340);

    return {
      top: `${top}px`,
      left: `${left}px`,
      width: `${cardWidth}px`,
      maxHeight: '85vh',
      position: 'fixed',
      zIndex: 9999
    };
  };

  const handleFinish = () => {
    stopWalkthrough();
    try {
      confetti({ particleCount: 120, spread: 90, origin: { y: 0.5 } });
    } catch (_) {}
  };

  return (
    <div id="interactive-app-walkthrough-root" className="fixed inset-0 z-50 pointer-events-auto">
      {/* Semi-transparent dark backdrop overlay */}
      <div
        className="fixed inset-0 bg-[#0F172A]/70 backdrop-blur-[2px] transition-opacity duration-300"
        onClick={stopWalkthrough}
      />

      {/* Target Element Spotlight Cutout & Glowing Focus Ring */}
      {targetRect && isElementFound && (
        <div
          id="walkthrough-spotlight-box"
          style={highlightStyle}
          className="fixed pointer-events-none rounded-lg ring-4 ring-[#2563EB] ring-offset-4 ring-offset-[#0F172A] shadow-[0_0_50px_rgba(37,99,235,0.6)] animate-pulse transition-all duration-300 z-50 bg-white/5"
        >
          {/* Animated Attention Badge */}
          <div className="absolute -top-3.5 left-4 bg-red-600 text-white text-[10px] font-mono font-black px-2 py-0.5 rounded shadow-lg uppercase tracking-wider flex items-center space-x-1 animate-bounce">
            <MousePointerClick className="w-3 h-3" />
            <span>{isFr ? 'ICI' : 'STEP FOCUS'}</span>
          </div>
        </div>
      )}

      {/* Interactive Walkthrough Tooltip Guide Card */}
      <div
        ref={tooltipRef}
        style={getCardStyle()}
        className="bg-white border-2 border-[#2563EB] rounded-xl shadow-2xl overflow-hidden font-mono text-[#0F172A] animate-fadeIn flex flex-col"
      >
        {/* Card Header with Step Tracker */}
        <div className="bg-[#0F172A] px-4 sm:px-5 py-3 sm:py-3.5 text-white flex items-center justify-between border-b border-[#1E293B] shrink-0">
          <div className="flex items-center space-x-2 sm:space-x-2.5">
            <OfficialCertificationBadge size="xs" />
            <span className="font-display font-black text-[10px] sm:text-xs uppercase tracking-widest text-[#38BDF8]">
              {isFr ? 'VISITE GUIDÉE OFFICIELLE' : 'OFFICIAL WALKTHROUGH'}
            </span>
            <span className="text-[#64748B]">•</span>
            <span className="text-[10px] sm:text-[11px] font-mono font-black text-white px-2 py-0.5 bg-[#2563EB] rounded">
              {walkthroughStep} / 12
            </span>
          </div>

          <button
            id="btn-close-walkthrough-tour"
            onClick={stopWalkthrough}
            className="p-1 rounded-md text-[#94A3B8] hover:text-white hover:bg-[#334155] transition-colors cursor-pointer"
            title={isFr ? 'Quitter la visite guidée' : 'Exit walkthrough'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="w-full bg-[#E2E8F0] h-1.5 overflow-hidden shrink-0">
          <div
            className="bg-[#2563EB] h-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Card Content Body */}
        <div className="p-4 sm:p-5 space-y-3 sm:space-y-4 overflow-y-auto max-h-[42vh] sm:max-h-[50vh]">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-[10px] font-black uppercase text-[#2563EB] tracking-wider">
              <span>{currentStepConfig.phaseRoman}</span>
              <span>•</span>
              <span>{currentStepConfig.phaseCode}</span>
            </div>
            <h3 className="text-sm sm:text-base font-display font-black text-[#0F172A] uppercase tracking-tight leading-tight">
              {isFr ? currentStepConfig.titleFr : currentStepConfig.titleEn}
            </h3>
            <p className="text-[10px] sm:text-[11px] text-[#2563EB] font-bold">
              {isFr ? currentStepConfig.subtitleFr : currentStepConfig.subtitleEn}
            </p>
          </div>

          <p className="text-[11px] sm:text-xs font-sans text-[#475569] leading-relaxed">
            {isFr ? currentStepConfig.descriptionFr : currentStepConfig.descriptionEn}
          </p>

          {/* Quick Action Shortcut Button */}
          {currentStepConfig.actionCallback && (
            <div className="pt-1">
              <button
                onClick={() => {
                  if (currentStepConfig.actionCallback) {
                    currentStepConfig.actionCallback(app);
                  }
                }}
                className="w-full py-2 px-3 bg-[#EFF6FF] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-[#2563EB] text-xs font-mono font-black uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-2xs group"
              >
                <Zap className="w-3.5 h-3.5 text-[#2563EB] group-hover:text-white transition-colors" />
                <span>{isFr ? currentStepConfig.highlightActionFr : currentStepConfig.highlightActionEn}</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </button>
            </div>
          )}
        </div>

        {/* Card Footer with Controls & Auto-Launch Preference */}
        <div className="bg-[#F8FAFC] px-4 sm:px-5 py-2.5 sm:py-3.5 border-t border-[#E2E8F0] space-y-2.5 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={stopWalkthrough}
              className="text-[10px] sm:text-[11px] font-mono text-[#64748B] hover:text-[#0F172A] uppercase font-bold tracking-wider cursor-pointer underline-offset-2 hover:underline"
            >
              {isFr ? 'Passer' : 'Skip Tour'}
            </button>

            <div className="flex items-center space-x-1.5 sm:space-x-2">
              <button
                onClick={prevWalkthroughStep}
                disabled={walkthroughStep === 1}
                className="px-2.5 sm:px-3 py-1.5 bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider flex items-center space-x-1 disabled:opacity-40 transition-all cursor-pointer shadow-2xs"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>{isFr ? 'Retour' : 'Back'}</span>
              </button>

              {isLastStep ? (
                <button
                  onClick={handleFinish}
                  className="px-3 sm:px-4 py-1.5 bg-purple-600 hover:bg-purple-700 text-white font-mono font-black text-[11px] sm:text-xs uppercase tracking-wider flex items-center space-x-1.5 shadow-md transition-all cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>{isFr ? 'Terminer !' : 'Finish !'}</span>
                </button>
              ) : (
                <button
                  onClick={nextWalkthroughStep}
                  className="px-3 sm:px-4 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-[11px] sm:text-xs uppercase tracking-wider flex items-center space-x-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <span>{isFr ? 'Suivant' : 'Next'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Auto-launch toggle checkbox inside tour footer */}
          <div className="pt-2 border-t border-[#E2E8F0]/60 flex items-center justify-between text-[11px] gap-2">
            <label
              htmlFor="checkbox-auto-tour"
              className="flex items-center space-x-1.5 text-[#64748B] hover:text-[#0F172A] cursor-pointer select-none"
            >
              <input
                id="checkbox-auto-tour"
                type="checkbox"
                checked={autoLaunchWalkthrough}
                onChange={(e) => setAutoLaunchWalkthrough(e.target.checked)}
                className="w-3.5 h-3.5 text-[#2563EB] border-[#CBD5E1] rounded cursor-pointer accent-[#2563EB] shrink-0"
              />
              <span className="text-[9px] sm:text-[10px] font-sans line-clamp-1">
                {isFr
                  ? "Lancer automatiquement au démarrage"
                  : "Auto-launch tour on start"}
              </span>
            </label>

            <span
              className={`text-[8px] sm:text-[9px] font-mono font-black px-1.5 py-0.5 uppercase shrink-0 ${
                autoLaunchWalkthrough
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {autoLaunchWalkthrough ? (isFr ? 'ACTIVÉ' : 'ON') : isFr ? 'DÉSACTIVÉ' : 'OFF'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
