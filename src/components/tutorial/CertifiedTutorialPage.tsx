import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext.js';
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Zap,
  Building2,
  Palette,
  FileText,
  Send,
  DollarSign,
  Receipt as ReceiptIcon,
  X,
  Play,
  RotateCcw,
  BookOpen,
  ArrowRight,
  Target,
  Layers,
  Award,
  Check,
  MousePointerClick,
  Info,
  Banknote,
  Coins,
  Wallet,
  QrCode,
  Link2,
  User,
  History
} from 'lucide-react';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';

export interface TutorialStepDef {
  id: number;
  phaseId: 'auth' | 'discovery' | 'ideas' | 'brief' | 'post_studio' | 'settlement';
  phaseCode: string;
  phaseLabel: string;
  phaseRoman: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  detailedPoints: string[];
  actionLabel?: string;
  targetAction?: () => void;
  screenshotLabel: string;
  renderMockup: () => React.ReactNode;
}

export const CertifiedTutorialPage: React.FC<{ isModal?: boolean; onClose?: () => void }> = ({
  isModal = false,
  onClose
}) => {
  const {
    setModule,
    setMarketPhase,
    setPayTab,
    setShowPayHubTour,
    setShowGoogleAuthModal,
    tutorialStep,
    setTutorialStep,
    currentUser,
    loginWithGoogle,
    addToast,
    isWalkthroughActive,
    startWalkthrough,
    autoLaunchWalkthrough,
    setAutoLaunchWalkthrough,
    language
  } = useApp();

  const [activeStep, setActiveStep] = useState<number>(tutorialStep || 1);
  const [activeTab, setActiveTab] = useState<string>('all');
  const isFr = language === 'fr';

  useEffect(() => {
    if (tutorialStep >= 1 && tutorialStep <= 12) {
      setActiveStep(tutorialStep);
    }
  }, [tutorialStep]);

  const handleStepChange = (newStep: number) => {
    if (newStep < 1) newStep = 1;
    if (newStep > 12) newStep = 12;
    setActiveStep(newStep);
    setTutorialStep(newStep);
  };

  const steps: TutorialStepDef[] = [
    {
      id: 1,
      phaseId: 'auth',
      phaseCode: 'AUTH',
      phaseLabel: 'Authentication',
      phaseRoman: '00',
      title: '1. Log in using Google',
      shortLabel: 'Google Auth',
      subtitle: 'Establish your isolated cryptographic profile & creator wallet',
      description:
        'Begin by authenticating via the Google Auth button in the top navigation bar. This creates your cryptographic creator profile, connects your balance ledger, and enables 0% zero-fee settlement guarantees across all 195 countries.',
      detailedPoints: [
        'Click the [GOOGLE AUTH] button located in the master header.',
        'Choose or sign in with your Google account credentials.',
        'Your user profile, isolated treasury account, and settlement records are automatically linked.'
      ],
      actionLabel: 'Launch Google Login',
      targetAction: () => {
        if (onClose) onClose();
        setShowGoogleAuthModal(true);
      },
      screenshotLabel: 'Step 1: Top Navigation Bar — Google Auth Button',
      renderMockup: () => (
        <div className="bg-[#0F172A] p-4 rounded-lg text-white font-mono text-xs shadow-xl border border-[#334155] space-y-4">
          <div className="flex items-center justify-between border-b border-[#334155] pb-3">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full inline-block" />
              <div className="w-3 h-3 bg-blue-500 rounded-full inline-block" />
              <div className="w-3 h-3 bg-indigo-500 rounded-full inline-block" />
              <span className="text-[#94A3B8] ml-2 text-[11px]">certified.network/auth</span>
            </div>
            <span className="text-[#38BDF8] text-[10px] uppercase font-bold">Protocol v3.0</span>
          </div>

          <div className="bg-[#1E293B] p-3 rounded border border-[#475569] flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded-full bg-[#2563EB] flex items-center justify-center font-black text-white text-[10px]">
                C
              </div>
              <span className="font-bold text-white tracking-widest text-sm">CERTIFIED</span>
            </div>

            {/* Red callout indicator around Google Auth */}
            <div className="relative">
              <div className="absolute -top-3 -right-2 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow animate-bounce flex items-center space-x-1 z-20">
                <span>CLICK HERE</span>
                <span>👇</span>
              </div>
              <div className="ring-2 ring-red-500 ring-offset-2 ring-offset-[#1E293B] rounded p-0.5 animate-pulse">
                <button
                  onClick={() => setShowGoogleAuthModal(true)}
                  className="flex items-center space-x-2 px-3 py-1.5 bg-[#2563EB] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#1D4ED8] transition-all cursor-pointer"
                >
                  <span className="font-black bg-white text-[#2563EB] w-4 h-4 rounded-full flex items-center justify-center text-[10px]">
                    G
                  </span>
                  <span>GOOGLE AUTH</span>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-[#0284C7]/10 border border-[#0284C7]/30 p-2.5 rounded text-[#38BDF8] text-[11px] flex items-center space-x-2">
            <Info className="w-4 h-4 shrink-0 text-[#38BDF8]" />
            <span>Isolated session storage ensures zero cross-user balance interference.</span>
          </div>
        </div>
      )
    },
    {
      id: 2,
      phaseId: 'discovery',
      phaseCode: 'PHASE 01',
      phaseLabel: 'Discovery Engine',
      phaseRoman: 'i',
      title: '2. Open the Market View',
      shortLabel: 'Market View',
      subtitle: 'Access the 5-phase opportunity discovery and contract workflow',
      description:
        'Select the [MARKET 01. DISCOVERY] button from the main header navigation. This activates the Certified-Market suite where international client dossiers, creative matching algorithms, and instantaneous settlement systems operate.',
      detailedPoints: [
        'Click the [MARKET 01. DISCOVERY] tab in the header.',
        'This opens the 5-phase sequential pipeline (Discovery -> Ideas -> Project Brief -> Post Studio -> Settlement).',
        'You can return to this view at any time from anywhere in the platform.'
      ],
      actionLabel: 'Switch to Market View',
      targetAction: () => {
        if (onClose) onClose();
        setModule('market');
        setMarketPhase(1);
      },
      screenshotLabel: 'Step 2: Master Header Module Selector — Market Active',
      renderMockup: () => (
        <div className="bg-white p-4 rounded-lg border border-[#E2E8F0] shadow-md space-y-4 font-sans text-xs">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
            <div className="flex items-center space-x-3">
              <OfficialCertificationBadge size="sm" />
              <div>
                <span className="font-display font-black text-lg text-[#0F172A]">CERTIFIED</span>
                <span className="text-[10px] text-[#64748B] block font-mono">MARKET & SETTLEMENT</span>
              </div>
            </div>

            {/* Navigation Tabs with Market Highlighted */}
            <div className="flex items-center space-x-2">
              <div className="relative">
                <div className="absolute -top-3 -right-2 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow animate-bounce flex items-center space-x-1 z-20">
                  <span>SELECT</span>
                  <span>👇</span>
                </div>
                <div className="ring-2 ring-red-500 ring-offset-2 ring-offset-white rounded p-0.5">
                  <div className="px-3 py-1.5 bg-[#2563EB] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center space-x-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>MARKET (01. DISCOVERY)</span>
                  </div>
                </div>
              </div>

              <div className="px-3 py-1.5 bg-[#F1F5F9] text-[#64748B] font-mono font-bold text-xs uppercase tracking-wider border border-[#CBD5E1]">
                <span>CERTIFIED-PAY (0%)</span>
              </div>
            </div>
          </div>

          <div className="bg-[#F8FAFC] p-3 rounded border border-[#E2E8F0] font-mono text-[11px] text-[#475569] flex items-center justify-between">
            <span className="font-bold text-[#2563EB]">ACTIVE WORKFLOW:</span>
            <span className="tracking-widest uppercase">01. DISCOVERY → 02. IDEAS → 03. BRIEF → 04. POST → 05. P2P SETTLEMENT</span>
          </div>
        </div>
      )
    },
    {
      id: 3,
      phaseId: 'discovery',
      phaseCode: 'PHASE 01',
      phaseLabel: 'Discovery Engine',
      phaseRoman: 'i',
      title: '3. Load Rows of Data',
      shortLabel: 'Load 1,000 Rows',
      subtitle: 'Populate the verified global directory of commercial enterprises',
      description:
        'Click the blue [⚡ GENERATE 1,000 ROWS (GLOBAL BASE)] button. The Discovery Engine instantly hydrates the catalog with hundreds of audited enterprises spanning 195 nations, complete with verified sector taxonomy, identified operational challenges, and strategic mandate requirements.',
      detailedPoints: [
        'Click [⚡ GENERATE 1,000 ROWS (GLOBAL BASE)] at the top of the Discovery Engine.',
        'A comprehensive database of audited international companies is loaded into your view.',
        'Each company card displays their enterprise challenge, target audience, and operational bottleneck.'
      ],
      actionLabel: 'Go to Discovery Engine',
      targetAction: () => {
        if (onClose) onClose();
        setModule('market');
        setMarketPhase(1);
      },
      screenshotLabel: 'Step 3: Discovery Engine Banner — Generate 1,000 Rows Button',
      renderMockup: () => (
        <div className="bg-[#0F172A] text-white p-5 rounded-lg border border-[#334155] shadow-lg font-sans space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#334155] pb-4">
            <div>
              <span className="text-[10px] font-mono text-[#38BDF8] uppercase font-bold tracking-widest block">
                PHASE 01 // DISCOVERY ENGINE
              </span>
              <h4 className="text-base font-bold text-white">Global Enterprise Catalog & Opportunities</h4>
            </div>

            {/* Highlighted Generate Button */}
            <div className="relative">
              <div className="absolute -top-3 -right-2 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow animate-bounce flex items-center space-x-1 z-20">
                <span>CLICK</span>
                <span>👇</span>
              </div>
              <div className="ring-2 ring-red-500 ring-offset-2 ring-offset-[#0F172A] rounded p-0.5">
                <button
                  onClick={() => addToast('success', 'Base Chargée', '1,000 global enterprise rows loaded successfully')}
                  className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg transition-all cursor-pointer"
                >
                  <Zap className="w-4 h-4 text-white" />
                  <span>GENERATE 1,000 ROWS (GLOBAL BASE)</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center text-[10px]">
            <div className="bg-[#1E293B] p-2 rounded border border-[#334155]">
              <span className="text-[#94A3B8] block">COUNTRIES</span>
              <span className="text-white font-bold text-sm">195</span>
            </div>
            <div className="bg-[#1E293B] p-2 rounded border border-[#334155]">
              <span className="text-[#94A3B8] block">SECTORS</span>
              <span className="text-white font-bold text-sm">38</span>
            </div>
            <div className="bg-[#1E293B] p-2 rounded border border-[#334155]">
              <span className="text-[#94A3B8] block">DIGITAL SKILLS</span>
              <span className="text-white font-bold text-sm">91</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 4,
      phaseId: 'discovery',
      phaseCode: 'PHASE 01',
      phaseLabel: 'Discovery Engine',
      phaseRoman: 'i',
      title: '4. Select a Sector',
      shortLabel: 'Select Sector',
      subtitle: 'Filter enterprises by industry, technology, or creative focus',
      description:
        'Open the [ALL SECTORS (38) v] dropdown menu to filter companies according to your target domain (e.g., Scientific Research & Experimental Development, Clean Energy, Aerospace, Fintech, Luxury Arts, etc.).',
      detailedPoints: [
        'Click the sector dropdown selector in the search filter bar.',
        'Choose among 38 standardized global commercial sectors.',
        'The enterprise list automatically filters to reveal high-paying opportunities tailored to that industry.'
      ],
      screenshotLabel: 'Step 4: Search & Filters Bar — Sector Dropdown Selector',
      renderMockup: () => (
        <div className="bg-white p-4 rounded-lg border border-[#E2E8F0] shadow-sm font-sans space-y-3">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="flex-1 w-full relative">
              <input
                type="text"
                readOnly
                value="Search by name, sector or challenge..."
                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-xs font-mono text-[#64748B]"
              />
            </div>

            {/* Red Box on Sector Filter */}
            <div className="relative w-full sm:w-auto">
              <div className="absolute -top-3 -right-2 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow animate-bounce flex items-center space-x-1 z-20">
                <span>FILTER</span>
                <span>👇</span>
              </div>
              <div className="ring-2 ring-red-500 ring-offset-2 ring-offset-white rounded p-0.5">
                <div className="bg-[#2563EB] text-white px-3 py-2 text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-between space-x-2">
                  <span>SCIENTIFIC RESEARCH & R&D (UA)</span>
                  <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
            <span className="px-2 py-0.5 bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] font-bold">
              ✓ 24 Companies Found
            </span>
            <span className="px-2 py-0.5 bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0]">
              Average Budget: $4,500 USD
            </span>
          </div>
        </div>
      )
    },
    {
      id: 5,
      phaseId: 'discovery',
      phaseCode: 'PHASE 01',
      phaseLabel: 'Discovery Engine',
      phaseRoman: 'i',
      title: '5. Browse Companies & Choose One',
      shortLabel: 'Choose Company',
      subtitle: 'Review bottlenecks and click [SELECT & GENERATE IDEAS (02) ->]',
      description:
        'Examine the candidate enterprise cards (e.g. #05 ORBITAL ENERGY UA). Read their enterprise profile, strategic bottleneck, and corporate mandate. Once chosen, click the blue button [SELECT & GENERATE IDEAS (02) ->] to advance to Phase 2.',
      detailedPoints: [
        'Examine detailed metrics: Country, Sector, Revenue Scale, Bottleneck.',
        'Identify high-impact synergy between their operational friction and creative services.',
        'Click [SELECT & GENERATE IDEAS (02) ->] on your chosen company card.'
      ],
      screenshotLabel: 'Step 5: Company Card Selection — #05 ORBITAL ENERGY UA',
      renderMockup: () => (
        <div className="bg-white p-4 rounded-lg border-2 border-[#2563EB] shadow-md font-sans space-y-3 relative">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2">
            <div className="flex items-center space-x-2">
              <span className="bg-[#2563EB] text-white font-mono text-[10px] font-black px-1.5 py-0.5">#05</span>
              <h5 className="font-bold text-sm text-[#0F172A]">ORBITAL ENERGY UA</h5>
              <span className="text-[10px] font-mono text-[#64748B]">(#0188)</span>
            </div>
            <span className="bg-[#EFF6FF] text-[#2563EB] text-[10px] font-mono font-bold px-2 py-0.5 border border-[#BFDBFE]">
              UKRAINE (UA) • R&D
            </span>
          </div>

          <div className="space-y-1.5 text-xs text-[#475569]">
            <p className="font-medium text-[#1E293B]">
              <strong className="text-[#0F172A]">Bottleneck:</strong> Legacy telemetry visualization causing high
              engineer cognitive overload during orbital satellite synchronization drills.
            </p>
            <p className="text-[11px] font-mono text-[#64748B]">
              <strong>Strategic Mandate:</strong> Deploy specialized visual & interface clarity systems to reduce mission
              handover errors.
            </p>
          </div>

          <div className="pt-2 flex justify-end">
            {/* Red callout on Action Button */}
            <div className="relative">
              <div className="absolute -top-3 -right-2 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow animate-bounce flex items-center space-x-1 z-20">
                <span>CHOOSE</span>
                <span>👇</span>
              </div>
              <div className="ring-2 ring-red-500 ring-offset-2 ring-offset-white rounded p-0.5">
                <div className="px-4 py-2 bg-[#2563EB] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow cursor-pointer">
                  <span>SELECT & GENERATE IDEAS (02)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 6,
      phaseId: 'ideas',
      phaseCode: 'PHASE 02',
      phaseLabel: 'Ideas Generator',
      phaseRoman: 'ii',
      title: '6. Select Your Digital Skill',
      shortLabel: 'Select Skill',
      subtitle: 'Pick your craft from the 91 Digital Industry disciplines',
      description:
        'In Phase 2, open the Digital Skill Selection Matrix. Select your domain (e.g. Développement & Tech, Design & UX, Data & IA, Marketing Digital) and choose your specific profession (e.g. Product Designer IoT, Développeur Front-End, Ingénieur MLOps, Data Scientist, etc.).',
      detailedPoints: [
        'Browse 91 standardized Digital Industry professions.',
        'Select your domain tab: e.g. "DÉVELOPPEMENT & TECH", "DATA & IA" or "DESIGN, CRÉATION & UX".',
        'Click on your specific specialty card: e.g. [PRODUCT DESIGNER IOT] or [INGÉNIEUR MLOPS].'
      ],
      screenshotLabel: 'Step 6: Digital Skill Selection Matrix — Product Designer IoT Selected',
      renderMockup: () => (
        <div className="bg-[#F8FAFC] p-4 rounded-lg border border-[#CBD5E1] shadow-sm font-sans space-y-3">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
            <span className="text-[10px] font-mono font-bold text-[#2563EB] uppercase">
              PHASE 02 // DIGITAL MATRIX (91 SKILLS)
            </span>
            <span className="text-[10px] font-mono text-[#64748B]">Domain: Design, Création & UX</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Skill Option 1: Highlighted */}
            <div className="relative">
              <div className="absolute -top-3 -right-2 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow animate-bounce flex items-center space-x-1 z-20">
                <span>SELECT CRAFT</span>
                <span>👇</span>
              </div>
              <div className="ring-2 ring-red-500 ring-offset-2 ring-offset-[#F8FAFC] rounded">
                <div className="bg-white p-3 border-2 border-[#2563EB] shadow space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#0F172A]">PRODUCT DESIGNER IOT</span>
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                  </div>
                  <p className="text-[11px] text-[#64748B]">
                    Définit l'apparence visuelle des objets, robots et animaux connectés tout en codant leurs fonctionnalités techniques.
                  </p>
                </div>
              </div>
            </div>

            {/* Skill Option 2 */}
            <div className="bg-white p-3 border border-[#E2E8F0] opacity-75 space-y-1">
              <span className="font-bold text-xs text-[#475569]">DÉVELOPPEUR FRONT-END</span>
              <p className="text-[11px] text-[#94A3B8]">
                Interfaces réactives ultra-fluides, micro-interactions et intégration web moderne.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 7,
      phaseId: 'ideas',
      phaseCode: 'PHASE 02',
      phaseLabel: 'Ideas Generator',
      phaseRoman: 'ii',
      title: '7. Load the 7 Concepts',
      shortLabel: 'Load 7 Concepts',
      subtitle: 'Synthesize actionable enterprise offers crossing challenges with your craft',
      description:
        'Click the [🔄 REGENERATE 7 CONCEPTS] button. The Certified AI Opportunity Engine performs real-time strategic synthesis crossing the selected enterprise bottleneck with your specific creative craft, formulating 7 distinct, high-value commercial offers.',
      detailedPoints: [
        'Click [🔄 REGENERATE 7 CONCEPTS] or [⚡ GENERATE FOR ALL 91 DIGITAL SKILLS].',
        'Watch the synthesis engine align the company bottleneck with your creative deliverables.',
        'You can also export all 7 concepts as an official PDF report using [⬇ DOWNLOAD IDEAS (PDF)].'
      ],
      screenshotLabel: 'Step 7: Strategic Synthesis Loading & 7 Concepts Matrix',
      renderMockup: () => (
        <div className="bg-[#0F172A] text-white p-4 rounded-lg border border-[#334155] shadow-lg font-sans space-y-3">
          <div className="flex items-center justify-between border-b border-[#334155] pb-2 font-mono text-xs">
            <span className="text-[#38BDF8] font-bold">SYNTHESIS ENGINE ACTIVE</span>
            <div className="relative">
              <div className="absolute -top-3 -right-2 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow animate-bounce flex items-center space-x-1 z-20">
                <span>LOAD</span>
                <span>👇</span>
              </div>
              <div className="ring-2 ring-red-500 ring-offset-2 ring-offset-[#0F172A] rounded p-0.5">
                <button className="px-3 py-1 bg-[#2563EB] text-white text-[10px] font-bold font-mono uppercase tracking-wider flex items-center space-x-1">
                  <RotateCcw className="w-3 h-3" />
                  <span>REGENERATE 7 CONCEPTS</span>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-[#1E293B] p-3 rounded border border-[#475569] space-y-2">
            <div className="flex items-center space-x-2 text-[11px] font-mono text-purple-400">
              <Check className="w-3.5 h-3.5" />
              <span>7 Specialized Commercial Concepts Formulated</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] font-mono">
              <div className="bg-[#0F172A] p-1.5 rounded border border-[#334155] text-[#94A3B8]">
                #01 Cognitive Blueprint Murals
              </div>
              <div className="bg-[#0F172A] p-1.5 rounded border border-[#334155] text-[#94A3B8]">
                #02 Orbital R&D Canvas Sets
              </div>
              <div className="bg-[#0F172A] p-1.5 rounded border border-[#334155] text-[#94A3B8]">
                #03 Adaptive Interface Frescoes
              </div>
              <div className="bg-[#0F172A] p-1.5 rounded border border-[#334155] text-[#94A3B8]">
                #07 Dynamic Research Frames
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 8,
      phaseId: 'ideas',
      phaseCode: 'PHASE 02',
      phaseLabel: 'Ideas Generator',
      phaseRoman: 'ii',
      title: '8. Choose a Concept',
      shortLabel: 'Choose Concept',
      subtitle: 'Pick the best matching concept and click [SELECT CONCEPT & BUILD BRIEF (03) ->]',
      description:
        'Browse the 7 formulated concepts. Review the expected impact score, deliverable breakdown, and estimated production hours. Select your preferred concept (e.g. Concept #07: Dynamic Research Canvas Frames) and click [SELECT CONCEPT & BUILD BRIEF (03) ->].',
      detailedPoints: [
        'Review the 7 tailored concepts (#01 through #07).',
        'Compare scope: deliverables, strategic value, and enterprise alignment.',
        'Click [SELECT CONCEPT & BUILD BRIEF (03) ->] to generate the comprehensive project brief.'
      ],
      screenshotLabel: 'Step 8: Concept Card Selection — #07 Dynamic Research Canvas Frames',
      renderMockup: () => (
        <div className="bg-white p-4 rounded-lg border-2 border-[#2563EB] shadow-md font-sans space-y-3">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2">
            <div className="flex items-center space-x-2">
              <span className="bg-[#2563EB] text-white font-mono text-[10px] font-black px-1.5 py-0.5">#07</span>
              <h5 className="font-bold text-sm text-[#0F172A]">DYNAMIC RESEARCH CANVAS FRAMES</h5>
            </div>
            <span className="bg-purple-50 text-purple-700 text-[10px] font-mono font-bold px-2 py-0.5 border border-purple-200">
              IMPACT SCORE: 96/100
            </span>
          </div>

          <p className="text-xs text-[#475569]">
            Modular physical acrylic and canvas frame system displaying rotating mission critical schematics in the main
            laboratory room.
          </p>

          <div className="pt-2 flex justify-end">
            <div className="relative">
              <div className="absolute -top-3 -right-2 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow animate-bounce flex items-center space-x-1 z-20">
                <span>SELECT</span>
                <span>👇</span>
              </div>
              <div className="ring-2 ring-red-500 ring-offset-2 ring-offset-white rounded p-0.5">
                <div className="px-4 py-2 bg-[#2563EB] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow cursor-pointer">
                  <span>SELECT CONCEPT & BUILD BRIEF (03)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 9,
      phaseId: 'brief',
      phaseCode: 'PHASE 03',
      phaseLabel: 'Project Brief',
      phaseRoman: 'iii',
      title: '9. Review and Confirm the Project Brief',
      shortLabel: 'Confirm Brief',
      subtitle: 'Inspect work packages, deliverables, timeline, and click [APPROVE (04) ->]',
      description:
        'Phase 3 transforms the concept into a formal contractual specification. Review the 3 structured work packages (Discovery, Production, and Handover), inspect the deliverables list, verify the $4,500 budget, and click [APPROVE & OPEN POST STUDIO (04) ->].',
      detailedPoints: [
        'Review the executive summary, client bottleneck, and strategic mandate.',
        'Examine Work Packages 1, 2, and 3 with itemized deliverable milestones.',
        'Add or customize deliverables if needed, then click [APPROVE & OPEN POST STUDIO (04) ->].'
      ],
      screenshotLabel: 'Step 9: Project Brief Review & Work Packages Approval',
      renderMockup: () => (
        <div className="bg-white p-4 rounded-lg border border-[#E2E8F0] shadow-sm font-sans space-y-3">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2">
            <div>
              <span className="text-[10px] font-mono text-[#2563EB] uppercase font-bold">
                PHASE 03 // CONTRACT SPECIFICATION
              </span>
              <h5 className="font-bold text-sm text-[#0F172A]">Orbital Energy UA — Project Brief</h5>
            </div>
            <span className="font-mono text-xs font-black text-[#2563EB] bg-[#EFF6FF] px-2 py-1 border border-[#BFDBFE]">
              TOTAL: $4,500.00 USD
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded">
              <span className="font-bold text-[#0F172A] block">WP 01: Environmental Study & Color Mapping</span>
              <span className="text-[11px] text-[#64748B]">Deliverable: 1x Laboratory lighting analysis & canvas dimensions</span>
            </div>
            <div className="p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded">
              <span className="font-bold text-[#0F172A] block">WP 02: Canvas Production & Pigment Application</span>
              <span className="text-[11px] text-[#64748B]">Deliverable: 3x Modular acrylic acoustic frames</span>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <div className="relative">
              <div className="absolute -top-3 -right-2 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow animate-bounce flex items-center space-x-1 z-20">
                <span>APPROVE</span>
                <span>👇</span>
              </div>
              <div className="ring-2 ring-red-500 ring-offset-2 ring-offset-white rounded p-0.5">
                <div className="px-4 py-2 bg-[#2563EB] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow cursor-pointer">
                  <span>APPROVE & OPEN POST STUDIO (04)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 10,
      phaseId: 'post_studio',
      phaseCode: 'PHASE 04',
      phaseLabel: 'Post Studio',
      phaseRoman: 'iv',
      title: '10. Review & Validate the Recap (Post on X is Optional)',
      shortLabel: 'Validate Recap',
      subtitle: 'Review consolidated campaign parameters and proceed to Settlement',
      description:
        'In Phase 4 (Post Studio), review the complete recap of all contract parameters. You may optionally copy or share the announcement on X (Twitter). When ready, click [VALIDER ET PASSER AU RÈGLEMENT (ÉTAPE 05) ->] to unlock immediate settlement.',
      detailedPoints: [
        'Review the consolidated campaign parameters (Client, Craft, Concept, Deliverables, Budget).',
        'Optional: Use the built-in X Post Generator to broadcast the opportunity to your audience.',
        'Click [VALIDER ET PASSER AU RÈGLEMENT (ÉTAPE 05) ->] to transition to P2P settlement.'
      ],
      screenshotLabel: 'Step 10: Post Studio Validation Box & Transition Button',
      renderMockup: () => (
        <div className="bg-[#0F172A] text-white p-4 rounded-lg border border-[#334155] shadow-lg font-sans space-y-3">
          <div className="flex items-center justify-between border-b border-[#334155] pb-2">
            <span className="text-[10px] font-mono text-[#38BDF8] uppercase font-bold">
              PHASE 04 // POST STUDIO RECAP
            </span>
            <span className="text-[10px] font-mono text-purple-400">STATUS: READY FOR SETTLEMENT</span>
          </div>

          <div className="bg-[#1E293B] p-3 rounded border border-[#475569] text-xs font-mono space-y-1.5 text-[#CBD5E1]">
            <div>• CLIENT: Orbital Energy UA (#0188)</div>
            <div>• CONCEPT: #07 Dynamic Research Canvas Frames</div>
            <div>• SETTLEMENT AMOUNT: $4,500.00 USD (0.00% Zero-Fee Guaranteed)</div>
          </div>

          <div className="pt-2 flex justify-end">
            <div className="relative">
              <div className="absolute -top-3 -right-2 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow animate-bounce flex items-center space-x-1 z-20">
                <span>VALIDATE</span>
                <span>👇</span>
              </div>
              <div className="ring-2 ring-red-500 ring-offset-2 ring-offset-[#0F172A] rounded p-0.5">
                <div className="px-4 py-2 bg-[#2563EB] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow cursor-pointer">
                  <span>VALIDER ET PASSER AU RÈGLEMENT (05)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 11,
      phaseId: 'settlement',
      phaseCode: 'PHASE 05',
      phaseLabel: 'Settlement',
      phaseRoman: 'v',
      title: '11. Claim the Payment Before Starting to Work',
      shortLabel: 'Claim Payment',
      subtitle: 'Select currency & trigger instant 0% zero-fee funds deposit into your balance',
      description:
        'In Phase 5, select your desired P2P settlement currency (USD, EUR, XAF, CTR, GBP, CHF) with guaranteed 0.00% fees. Click the prominent button [⚡ RÉCLAMER LE RÈGLEMENT P2P SANS FRAIS]. Your full remuneration is immediately credited via P2P to your Pay Hub balance!',
      detailedPoints: [
        'Select your settlement currency (USD, EUR, XAF, CTR, GBP, CHF).',
        'Inspect the financial breakdown: Gross $4,500.00, Certified Protocol Fee $0.00 (0%), Net Paid $4,500.00.',
        'Click [⚡ RÉCLAMER LE RÈGLEMENT P2P SANS FRAIS] to execute the immediate cryptographic P2P settlement.'
      ],
      screenshotLabel: 'Step 11: Phase 5 Settlement — Claim Payment Without Fees',
      renderMockup: () => (
        <div className="bg-white p-5 rounded-lg border-2 border-[#2563EB] shadow-xl font-sans space-y-4">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-[#2563EB]" />
              <h5 className="font-bold text-base text-[#0F172A]">RÈGLEMENT CRÉATEUR SÉCURISÉ</h5>
            </div>
            <span className="bg-purple-100 text-purple-800 text-xs font-mono font-bold px-2.5 py-1 rounded">
              0.00% ZERO-FEE
            </span>
          </div>

          <div className="bg-[#F8FAFC] p-3 rounded border border-[#E2E8F0] space-y-2 font-mono text-xs">
            <div className="flex justify-between text-[#64748B]">
              <span>Montant Brut Mission:</span>
              <span className="font-bold text-[#0F172A]">4 500,00 USD</span>
            </div>
            <div className="flex justify-between text-purple-600">
              <span>Frais Protocole Certified:</span>
              <span className="font-bold">0,00 USD (0.00%)</span>
            </div>
            <div className="flex justify-between text-[#2563EB] text-sm font-bold border-t border-[#E2E8F0] pt-1.5">
              <span>NET PAYÉ AU CRÉATEUR:</span>
              <span>4 500,00 USD</span>
            </div>
          </div>

          <div className="pt-2">
            <div className="relative">
              <div className="absolute -top-3 -right-2 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow animate-bounce flex items-center space-x-1 z-20">
                <span>CLAIM NOW</span>
                <span>👇</span>
              </div>
              <div className="ring-2 ring-red-500 ring-offset-2 ring-offset-white rounded p-0.5">
                <button
                  onClick={() => addToast('success', 'Paiement Réclamé', 'Payment claimed successfully! 4,500.00 USD added to balance.')}
                  className="w-full py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-bold text-sm uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg transition-all cursor-pointer"
                >
                  <Zap className="w-4 h-4 text-white" />
                  <span>⚡ RÉCLAMER LE PAIEMENT SANS FRAIS</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 12,
      phaseId: 'settlement',
      phaseCode: 'PHASE 05',
      phaseLabel: 'Settlement',
      phaseRoman: 'v',
      title: '12. Verify the Invoice',
      shortLabel: 'Verify Invoice',
      subtitle: 'Inspect cryptographic receipt #FAC-PI-..., audit hash, and IP transfer legal clause',
      description:
        'Once claimed, an official Certified-Pay receipt and invoice (#FAC-PI-...) pops up with a tamper-proof SHA-256 hash, listing Debtor (Certified Protocol Treasury), Beneficiary, and standard Intellectual Property transfer clauses. Now you are 100% covered and can start working!',
      detailedPoints: [
        'Verify Invoice number, Timestamp, and Cryptographic Hash Seal.',
        'Confirm 0.00% Zero Fees and exact net payment credit in your Certified-Pay Ledger.',
        'Review the legal IP transfer clause protecting both creator and client.'
      ],
      screenshotLabel: 'Step 12: Cryptographically Sealed Official Invoice & Receipt',
      renderMockup: () => (
        <div className="bg-[#0F172A] text-white p-5 rounded-lg border-2 border-purple-500 shadow-2xl font-mono text-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#334155] pb-3">
            <div className="flex items-center space-x-2 text-purple-400 font-bold">
              <CheckCircle2 className="w-5 h-5 text-purple-400" />
              <span>SETTLED & CRYPTOGRAPHICALLY SEALED</span>
            </div>
            <span className="text-[10px] text-[#94A3B8]">FAC-PI-2026-08819</span>
          </div>

          <div className="space-y-2 text-[11px] text-[#CBD5E1]">
            <div className="flex justify-between">
              <span className="text-[#94A3B8]">Débiteur Garanti:</span>
              <span className="text-white font-bold">Certified Protocol Treasury</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#94A3B8]">Bénéficiaire:</span>
              <span className="text-white font-bold">{currentUser?.display_name || 'Alexandre Laurent'}</span>
            </div>
            <div className="flex justify-between text-purple-400 font-bold text-sm border-t border-[#334155] pt-2">
              <span>Montant Net Réglé:</span>
              <span>4 500,00 USD (0.00% Frais)</span>
            </div>
          </div>

          <div className="p-2.5 bg-[#1E293B] rounded border border-[#334155] text-[10px] text-[#94A3B8]">
            <strong className="text-white block mb-1">Clause Légale de Cession de Droits (PI):</strong>
            L'ensemble des droits patrimoniaux et d'exploitation commerciale sont cédés en pleine propriété dès validation du règlement.
          </div>
        </div>
      )
    }
  ];

  const currentStepData = steps.find((s) => s.id === activeStep) || steps[0];

  const phaseTabs = [
    { id: 'all', label: 'All 12 Steps' },
    { id: 'auth', label: 'Auth (1-2)' },
    { id: 'discovery', label: 'i. Discovery (3-5)' },
    { id: 'ideas', label: 'ii. Ideas (6-8)' },
    { id: 'brief', label: 'iii. Brief (9)' },
    { id: 'post_studio', label: 'iv. Post (10)' },
    { id: 'settlement', label: 'v. Settlement (11-12)' }
  ];

  const filteredSteps =
    activeTab === 'all'
      ? steps
      : steps.filter((s) => {
          if (activeTab === 'auth') return s.id <= 2;
          if (activeTab === 'discovery') return s.id >= 3 && s.id <= 5;
          if (activeTab === 'ideas') return s.id >= 6 && s.id <= 8;
          if (activeTab === 'brief') return s.id === 9;
          if (activeTab === 'post_studio') return s.id === 10;
          if (activeTab === 'settlement') return s.id >= 11;
          return true;
        });

  return (
    <div id="certified-official-tutorial" className="w-full max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-white border border-[#E2E8F0] p-6 sm:p-8 rounded-xl shadow-sm relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none select-none">
          <Award className="w-72 h-72 text-[#2563EB]" />
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <OfficialCertificationBadge size="md" />
              <div>
                <span className="text-xs font-mono font-bold text-[#2563EB] uppercase tracking-widest block">
                  GUIDE OFFICIEL DE TRAVAIL ET RÈGLEMENT // TUTORIAL
                </span>
                <h1 className="text-2xl sm:text-3xl font-display font-black text-[#0F172A] uppercase tracking-tight">
                  How to Work and Get Paid with Certified
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                id="btn-tutorial-goto-discovery"
                onClick={() => {
                  if (onClose) onClose();
                  setModule('market');
                  setMarketPhase(1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center space-x-2 rounded shadow-sm transition-all cursor-pointer"
                title="Passer à l'Étape 01 : Discovery Engine"
              >
                <span>Go to 01. Discovery</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {isModal && onClose && (
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer"
                  title="Fermer le tutoriel"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          <p className="text-sm text-[#475569] max-w-3xl leading-relaxed">
            Follow this complete 12-step tutorial to discover global client opportunities, generate high-impact creative
            concepts tailored to your skill, approve your project brief, and claim your guaranteed 0.00% zero-fee payment
            <strong> before starting to work</strong>.
          </p>

          {/* Quick Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-[#F1F5F9] text-xs font-mono">
            <div className="bg-[#F8FAFC] p-2.5 rounded border border-[#E2E8F0]">
              <span className="text-[#64748B] block text-[10px]">TOTAL STEPS</span>
              <span className="font-bold text-[#0F172A] text-sm">12 Steps (5 Phases)</span>
            </div>
            <div className="bg-[#F8FAFC] p-2.5 rounded border border-[#E2E8F0]">
              <span className="text-[#64748B] block text-[10px]">PROTOCOL FEE</span>
              <span className="font-bold text-purple-600 text-sm">0.00% Zero-Fee</span>
            </div>
            <div className="bg-[#F8FAFC] p-2.5 rounded border border-[#E2E8F0]">
              <span className="text-[#64748B] block text-[10px]">PAYMENT TIMING</span>
              <span className="font-bold text-[#2563EB] text-sm">Pre-Funded / Immediate</span>
            </div>
            <div className="bg-[#F8FAFC] p-2.5 rounded border border-[#E2E8F0]">
              <span className="text-[#64748B] block text-[10px]">INVOICING</span>
              <span className="font-bold text-[#0F172A] text-sm">Cryptographically Sealed</span>
            </div>
          </div>
        </div>
      </div>

      {/* DISTINCTIVE INTRODUCTORY CARD: SECTION MONÉTIQUE & PAIEMENTS DÉMATÉRIALISÉS (PAY HUB) */}
      <div id="certified-payhub-cashless-intro-card" className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0A0F1D] border-2 border-[#2563EB] rounded-xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden space-y-6">
        {/* Subtle background illustration */}
        <div className="absolute -right-8 -top-8 opacity-10 pointer-events-none select-none">
          <Banknote className="w-56 h-56 text-[#38BDF8]" />
        </div>
        <div className="absolute right-1/4 -bottom-10 opacity-5 pointer-events-none select-none">
          <Wallet className="w-48 h-48 text-[#2563EB]" />
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 bg-gradient-to-r from-purple-500 to-teal-500 text-[#0F172A] font-mono text-[10px] font-black uppercase tracking-wider rounded-xs flex items-center space-x-1.5 shadow-xs">
                  <Banknote className="w-3.5 h-3.5 text-[#0F172A]" />
                  <span>{isFr ? "SECTION MONÉTIQUE • DÉMATÉRIALISATION TOTALE" : "ELECTRONIC MONEY DIVISION • 100% CASHLESS"}</span>
                </span>
                <span className="text-xs font-mono text-[#38BDF8]">
                  {isFr ? "• 0% Besoin d'Espèces" : "• Zero Cash Required"}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-tight flex items-center space-x-2.5">
                <Wallet className="w-7 h-7 text-[#38BDF8] shrink-0" />
                <span>{isFr ? "Le Pay Hub : La Section Monétique de l'Appli" : "The Pay Hub: The App's Electronic Money Core"}</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                id="btn-tutorial-open-payhub-tour"
                onClick={() => {
                  if (onClose) onClose();
                  setModule('pay');
                  setShowPayHubTour(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center space-x-2 rounded shadow-sm hover:shadow-blue-500/25 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-blue-200" />
                <span>{isFr ? "Lancer le Guide Monétique" : "Launch Cashless Guide"}</span>
              </button>

              <button
                id="btn-tutorial-goto-payhub"
                onClick={() => {
                  if (onClose) onClose();
                  setModule('pay');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-mono font-bold text-xs uppercase tracking-wider flex items-center space-x-2 rounded transition-all cursor-pointer"
              >
                <span>{isFr ? "Accéder au Pay Hub" : "Open Pay Hub"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Core Explanatory Narrative requested by user */}
          <div className="p-4 bg-white/5 border border-white/10 rounded-lg text-slate-200 text-xs sm:text-sm leading-relaxed space-y-2">
            <p className="font-semibold text-white">
              {isFr
                ? "Le pay Hub est la section monétique de l'application Certified. Elle permet d'effectuer des transactions sans avoir besoin d'espèces."
                : "The Pay Hub is the application's dedicated electronic money section. It allows you to carry out transactions without needing physical cash."}
            </p>
            <p className="text-slate-300 text-xs">
              {isFr
                ? "Chaque règlement s'exécute de solde à solde instantanément à 0.00% de frais déduits, adossé à un grand livre d'audit certifié et à des reçus cryptographiques scellés par empreinte SHA-256."
                : "Every settlement executes balance-to-balance instantly with 0.00% deducted fees, backed by an immutable audit ledger and SHA-256 cryptographically sealed receipts."}
            </p>
          </div>

          {/* 6 Tabs breakdown interactive cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
            {[
              {
                id: 'swap' as const,
                title: isFr ? '1. Instant Conversion' : '1. Instant Conversion',
                role: isFr
                  ? 'Convertissez instantanément vos soldes entre devises ($ USD, EUR, FCFA, GBP, CTR) sans bureau de change physique.'
                  : 'Instantly convert balances across currencies ($ USD, EUR, FCFA, GBP, CTR) with zero spread.',
                icon: Zap,
                color: 'text-blue-400'
              },
              {
                id: 'payment_link' as const,
                title: isFr ? '2. Payment Link' : '2. Payment Link',
                role: isFr
                  ? 'Générez des liens de paiement monétiques partageables pour encaisser vos clients à distance sans manipulation d’espèces.'
                  : 'Generate shareable electronic payment links to invoice and collect from clients remotely without cash.',
                icon: Link2,
                color: 'text-blue-400'
              },
              {
                id: 'transfer' as const,
                title: isFr ? '3. P2P Transfer' : '3. P2P Transfer',
                role: isFr
                  ? 'Transférez des fonds immédiatement à n’importe quel créateur via son Code ID unique, à 0% de frais et sans liquide.'
                  : 'Transfer funds immediately to any creator via their unique Certified ID at 0% fees with zero physical cash.',
                icon: Send,
                color: 'text-indigo-400'
              },
              {
                id: 'receive' as const,
                title: isFr ? '4. Receive & ID' : '4. Receive & ID',
                role: isFr
                  ? 'Partagez votre QR Code officiel et votre Code ID pour être payé par simple scan sans échanger de monnaie physique.'
                  : 'Share your official QR code and Certified ID to get paid via simple scan without exchanging physical currency.',
                icon: QrCode,
                color: 'text-violet-400'
              },
              {
                id: 'history' as const,
                title: isFr ? '5. Ledger & Receipts' : '5. Ledger & Receipts',
                role: isFr
                  ? 'Grand livre comptable infalsifiable et reçus juridiques officiels scellés SHA-256 pour votre comptabilité sans papier.'
                  : 'Immutable accounting ledger and legally verifiable receipts sealed with SHA-256 for paperless accounting.',
                icon: History,
                color: 'text-purple-400'
              },
              {
                id: 'profile' as const,
                title: isFr ? '6. Multi-Currency Vault' : '6. Multi-Currency Vault',
                role: isFr
                  ? 'Visualisez et pilotez votre trésorerie globale avec isolation cryptographique souveraine de vos soldes.'
                  : 'Monitor and control your multi-currency treasury with sovereign cryptographic balance isolation.',
                icon: User,
                color: 'text-cyan-400'
              }
            ].map(service => {
              const Icon = service.icon;
              return (
                <button
                  key={service.id}
                  onClick={() => {
                    if (onClose) onClose();
                    setModule('pay');
                    setPayTab(service.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#2563EB]/50 rounded-lg text-left transition-all group cursor-pointer space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Icon className={`w-4 h-4 ${service.color}`} />
                      <span className="font-bold text-white text-xs font-mono group-hover:text-[#38BDF8] transition-colors">
                        {service.title}
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                    {service.role}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Guided Tour / Walkthrough Interactive Console */}
      <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] border-2 border-[#2563EB] rounded-xl p-6 text-white shadow-xl space-y-5 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 bg-[#2563EB] text-white font-mono text-[10px] font-black uppercase tracking-wider rounded">
                {isFr ? 'PROJECTEUR INTERACTIF EN DIRECT' : 'LIVE INTERACTIVE SPOTLIGHT'}
              </span>
              <span className="text-xs font-mono text-[#38BDF8]">• 12 {isFr ? 'Étapes Guidées' : 'Guided Steps'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-black text-white uppercase tracking-tight flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-[#38BDF8]" />
              <span>{isFr ? 'Visite Guidée & Walkthrough Interactif' : 'Live Interactive App Walkthrough'}</span>
            </h2>
            <p className="text-xs text-[#94A3B8] font-sans max-w-2xl leading-relaxed">
              {isFr
                ? "Besoin d'un rappel ou d'une visite guidée pas à pas ? Lancez le projecteur interactif : il mettra en lumière chaque bouton et élément de l'application réelle tout en vous guidant à travers les 12 étapes."
                : "Need a refresher or a step-by-step interactive tour? Launch the live walkthrough spotlight to highlight real UI elements and guide you through all 12 stages."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              id="btn-launch-live-walkthrough"
              onClick={() => {
                if (onClose) onClose();
                startWalkthrough(activeStep || 1);
              }}
              className="px-5 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2.5 rounded-lg shadow-lg hover:shadow-blue-500/25 transition-all cursor-pointer group active:scale-98"
            >
              <Play className="w-4 h-4 fill-white text-white group-hover:scale-110 transition-transform" />
              <span>{isFr ? 'Lancer la Visite Guidée' : 'Start Interactive Tour'}</span>
            </button>
          </div>
        </div>

        {/* Auto-Launch Preference & Quick Jump Bar */}
        <div className="pt-4 border-t border-[#334155] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center space-x-3">
            <span className="text-[#94A3B8] text-[11px] uppercase font-bold">
              {isFr ? 'Lancement automatique au démarrage :' : 'Auto-launch on startup:'}
            </span>
            <button
              onClick={() => setAutoLaunchWalkthrough(!autoLaunchWalkthrough)}
              className={`px-3 py-1 text-[10px] font-black uppercase tracking-wider rounded border transition-all cursor-pointer flex items-center space-x-1.5 ${
                autoLaunchWalkthrough
                  ? 'bg-purple-500/20 text-purple-400 border-purple-500/40 hover:bg-purple-500/30'
                  : 'bg-slate-700 text-[#94A3B8] border-slate-600 hover:text-white'
              }`}
              title={
                isFr
                  ? "Activer/désactiver l'ouverture automatique du tutoriel à chaque chargement de l'application"
                  : "Enable/disable automatic tutorial tour launch when the app opens"
              }
            >
              <span className={`w-2 h-2 rounded-full ${autoLaunchWalkthrough ? 'bg-purple-400 animate-pulse' : 'bg-slate-500'}`} />
              <span>
                {autoLaunchWalkthrough ? (isFr ? 'ACTIVÉ (Recommandé)' : 'ENABLED (Default)') : isFr ? 'DÉSACTIVÉ' : 'DISABLED'}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
            <span className="text-[#64748B] mr-1">{isFr ? 'Saut rapide :' : 'Jump to:'}</span>
            {[
              { id: 1, label: '00 Auth' },
              { id: 3, label: '01 Discovery' },
              { id: 6, label: '02 Skills' },
              { id: 7, label: '02 Ideas' },
              { id: 9, label: '03 Brief' },
              { id: 10, label: '04 Post' },
              { id: 11, label: '05 Settlement' },
              { id: 12, label: 'Pay' }
            ].map(j => (
              <button
                key={j.id}
                onClick={() => {
                  if (onClose) onClose();
                  startWalkthrough(j.id);
                }}
                className="px-2 py-0.5 bg-[#1E293B] hover:bg-[#2563EB] text-[#94A3B8] hover:text-white border border-[#334155] rounded transition-colors cursor-pointer"
              >
                {j.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Phase Filter Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-[#E2E8F0]">
        {phaseTabs.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer rounded-sm ${
                isSelected
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'bg-white text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] border border-[#E2E8F0]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Step Pills Quick Navigation (1 to 12) */}
      <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2">
        {steps.map((s) => {
          const isCurrent = s.id === activeStep;
          const isCompleted = s.id < activeStep;
          return (
            <button
              key={s.id}
              onClick={() => handleStepChange(s.id)}
              className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between space-y-1 ${
                isCurrent
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-md ring-2 ring-[#2563EB]/20'
                  : isCompleted
                  ? 'bg-white text-[#1E293B] border-purple-300 hover:border-[#2563EB]'
                  : 'bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#CBD5E1]'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`text-[10px] font-mono font-black ${
                    isCurrent ? 'text-white' : isCompleted ? 'text-purple-600' : 'text-[#94A3B8]'
                  }`}
                >
                  STEP {s.id < 10 ? `0${s.id}` : s.id}
                </span>
                {isCompleted && <CheckCircle2 className="w-3 h-3 text-purple-500" />}
              </div>
              <span className={`text-[11px] font-bold truncate block ${isCurrent ? 'text-white' : 'text-[#0F172A]'}`}>
                {s.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Active Step Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Step Narrative & Action Controls (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-[#E2E8F0] p-6 rounded-xl shadow-sm space-y-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] font-mono text-[10px] font-black uppercase tracking-widest rounded">
                {currentStepData.phaseCode} • {currentStepData.phaseLabel}
              </span>
              <span className="text-xs font-mono text-[#94A3B8]">
                Step {currentStepData.id} of 12
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-display font-black text-[#0F172A] tracking-tight">
              {currentStepData.title}
            </h2>
            <p className="text-xs font-medium text-[#2563EB] font-mono">
              {currentStepData.subtitle}
            </p>
          </div>

          <p className="text-sm text-[#475569] leading-relaxed">
            {currentStepData.description}
          </p>

          {/* Detailed Step Instructions */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-mono font-bold text-[#0F172A] uppercase tracking-wider flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Action Checklist:</span>
            </h4>
            <ul className="space-y-2">
              {currentStepData.detailedPoints.map((pt, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs text-[#475569]">
                  <span className="w-4 h-4 rounded-full bg-[#EFF6FF] text-[#2563EB] font-mono font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Trigger Buttons */}
          <div className="pt-2 border-t border-[#F1F5F9] space-y-2">
            <button
              onClick={() => {
                if (onClose) onClose();
                startWalkthrough(currentStepData.id);
              }}
              className="w-full py-2.5 px-4 bg-[#EFF6FF] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-[#2563EB] font-mono font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 rounded shadow-xs transition-all cursor-pointer group"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#2563EB] group-hover:text-white" />
              <span>{isFr ? `Lancer le Projecteur en Direct (Étape ${currentStepData.id})` : `Launch Live Spotlight (Step ${currentStepData.id})`}</span>
            </button>

            {currentStepData.targetAction && currentStepData.actionLabel && (
              <button
                onClick={currentStepData.targetAction}
                className="w-full py-2.5 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 rounded shadow transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{currentStepData.actionLabel}</span>
              </button>
            )}
          </div>

          {/* Navigation Prev/Next Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
            <button
              onClick={() => handleStepChange(activeStep - 1)}
              disabled={activeStep === 1}
              className="px-3.5 py-1.5 bg-[#F8FAFC] hover:bg-[#E2E8F0] disabled:opacity-40 disabled:hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] font-mono text-xs font-bold uppercase tracking-wider flex items-center space-x-1 cursor-pointer transition-all rounded"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <span className="font-mono text-xs font-bold text-[#64748B]">
              {activeStep} / 12
            </span>

            <button
              onClick={() => handleStepChange(activeStep + 1)}
              disabled={activeStep === 12}
              className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-40 text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center space-x-1 cursor-pointer transition-all rounded shadow-sm"
            >
              <span>Next Step</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Side: Visual Mockup Replicating Screenshots with Red Focus Callouts (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] p-6 rounded-xl shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
              <span className="text-xs font-mono font-bold text-[#0F172A] uppercase">
                {currentStepData.screenshotLabel}
              </span>
            </div>
            <span className="text-[10px] font-mono text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 font-bold uppercase rounded">
              Visual Preview & Focus Marker
            </span>
          </div>

          {/* Render the specific mockup */}
          <div className="p-2 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0]">
            {currentStepData.renderMockup()}
          </div>

          <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-3 rounded-lg flex items-start space-x-3 text-xs text-[#1E3A8A]">
            <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold">Pro-Tip for Step {currentStepData.id}:</strong>
              <span>
                {activeStep <= 2 && 'Always verify that your Google profile is logged in so all invoices and receipts are tied to your personal ledger.'}
                {activeStep >= 3 && activeStep <= 5 && 'The Discovery Engine automatically matches company pain points with Cultural & Creative Industry skills.'}
                {activeStep >= 6 && activeStep <= 8 && 'You can download the full 7-concept report as a PDF to present directly to enterprise stakeholders.'}
                {activeStep === 9 && 'Work packages define deliverables clearly to prevent scope creep.'}
                {activeStep === 10 && 'Posting on X is completely optional; you can immediately proceed to settlement.'}
                {activeStep >= 11 && 'Certified guarantees that your remuneration is pre-funded and deposited into your balance before you begin working, ensuring total financial protection for you.'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Celebratory Final Banner: "Now you can start working" */}
      <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-8 rounded-xl border border-[#334155] shadow-xl text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-purple-500/20 text-purple-300 border border-purple-500/40 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4 text-purple-400" />
          <span>Everything is secured and pre-funded</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-display font-black tracking-tight uppercase">
          Now You Can Start Working
        </h3>

        <p className="text-sm text-[#94A3B8] max-w-2xl mx-auto leading-relaxed">
          With your project brief approved, 0.00% zero-fee payment collected in your balance, and cryptographic invoice
          sealed, you can focus 100% on your creative craft with total peace of mind.
        </p>

        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              if (onClose) onClose();
              setModule('market');
              setMarketPhase(1);
            }}
            className="px-6 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center space-x-2 rounded shadow-lg transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-blue-200" />
            <span>Launch Discovery Engine (Step 1)</span>
          </button>

          <button
            onClick={() => handleStepChange(1)}
            className="px-5 py-2.5 bg-[#1E293B] hover:bg-[#334155] text-white font-mono font-bold text-xs uppercase tracking-wider border border-[#475569] flex items-center space-x-2 rounded transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restart Tutorial from Step 1</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const TutorialModal: React.FC = () => {
  const { showTutorialModal, setShowTutorialModal } = useApp();

  if (!showTutorialModal) return null;

  return (
    <div
      id="modal-certified-tutorial-overlay"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn"
      onClick={() => setShowTutorialModal(false)}
    >
      <div
        className="bg-[#F8FAFC] rounded-2xl max-w-6xl w-full max-h-[92vh] overflow-y-auto p-4 sm:p-6 border border-[#E2E8F0] shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <CertifiedTutorialPage isModal={true} onClose={() => setShowTutorialModal(false)} />
      </div>
    </div>
  );
};
