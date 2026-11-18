import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { CemacLegalEquivalenceSection } from './CemacLegalEquivalenceSection.js';
import {
  X,
  ShieldCheck,
  FileText,
  CheckCircle2,
  Copy,
  ArrowRight,
  ArrowUp
} from 'lucide-react';

interface FundamentalRightLegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: string;
}

export const FundamentalRightLegalModal: React.FC<FundamentalRightLegalModalProps> = ({
  isOpen,
  onClose,
  language = 'fr'
}) => {
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState('doc-sec-scope');
  const scrollPaneRef = useRef<HTMLDivElement>(null);
  const { setShowOfficialAgrementModal } = useApp() as any;
  const isFr = language === 'fr';

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const coreLegalStatement =
    `Selon L'Article 2284 du Code civil, L'Instruction N°008-05-2015 de la BCEAO et l'Instruction N°001-01-2024 régissant les services de paiement et les Fintechs et Le Règlement N°04/18/CEMAC/UMAC/COBAC relatif aux services de paiement, "Toutes les monnaies numériques émises par une Fintech sont des droits patrimoniaux, car elles possèdent une valeur économique, sont évaluables en argent, transférables, saisissables par les créanciers et font partie du patrimoine de leur détenteur." En vertu de ces lois, la monnaie numérique émise par certi-pay dans le cadre de son circuit fermé et de transactions 100 % cashless a la valeur d'un droit patrimonial.`;

  const accreditationFormula = isFr
    ? "Certi-Pay est une institution et plateforme officiellement agréée. Le droit d'émettre de la monnaie électronique s'exerce strictement dans le cadre du circuit fermé de Certi-Pay et exclusivement dans le cadre de transactions 100 % cashless. À ce titre, toute la monnaie électronique émise et circulant au sein de l'application est strictement conforme au cadre légal et réglementaire en vigueur, inconditionnellement garantie et digne de la plus haute confiance."
    : "Certi-Pay is an officially approved and accredited platform. The right to issue electronic money is exercised strictly within the closed-loop circuit of Certi-Pay and exclusively within the framework of 100% cashless transactions. As such, all electronic money issued and circulating within the application is strictly compliant with legal and regulatory frameworks, fully protected, and worthy of the utmost trust.";

  const fullDemonstrationText = `AGRÉMENT OFFICIEL ET CADRE JURIDIQUE SOUVERAIN DE CERTI-PAY

1. GARANTIE D'AGRÉMENT, CIRCUIT FERMÉ ET TRANSACTIONS 100 % CASHLESS :
${accreditationFormula}

2. DÉCLARATION LÉGALE SOLENNELLE :
${coreLegalStatement}

3. PROTECTION JURIDIQUE OMNISCIENTE, INTEMPORELLE ET EXTRATERRITORIALE :
- Caractère Omniscient : La titularité des créances et avoirs numériques est automatiquement reconnue dans sa réalité économique substantive, indépendamment de toute interface technique ou juridiction locale.
- Caractère Intemporel : Les droits patrimoniaux attachés aux soldes de compensation sont imprescriptibles, inaltérables par l'écoulement du temps et perpétuellement transmissibles aux héritiers et ayants droit.
- Caractère Extraterritorial : En vertu des traités communautaires (UEMOA, CEMAC, OHADA), les actifs numériques sont protégés contre toute saisie abusive ou expropriation extrajudiciaire sur l'ensemble des territoires.

4. PERFECTION DE LA VENTE DE BIENS & SERVICES (VALEUR LIBÉRATOIRE OBLIGATOIRE) :
- En payant par ce moyen électronique agréé, l'acheteur est immédiatement, légalement et obligatoirement libéré de sa dette de prix. Le vendeur a reçu son dû et ne peut plus réclamer un autre paiement.
- Le vendeur ne peut plus refuser de livrer le bien ou d'exécuter la prestation sous prétexte qu'il attendrait les fonds. La contrepartie financière est juridiquement acquise.

5. CONCLUSION SOLENNELLE :
Dès l'instant où la transaction en monnaie électronique 100 % cashless au sein du circuit fermé d'un EME agréé est validée dans le registre :
1. Le paiement est irrévocable pour l'acheteur.
2. La dette de prix est légalement éteinte.
3. Le vendeur a l'obligation juridique immédiate et inconditionnelle de livrer le bien ou le service convenu.`;

  const sectionNav = isFr
    ? [
        { id: 'doc-sec-scope', num: '01', label: 'Agrément & circuit fermé' },
        { id: 'doc-sec-declaration', num: '02', label: 'Déclaration patrimoniale' },
        { id: 'doc-sec-pillars', num: '03', label: '3 piliers de protection' },
        { id: 'doc-sec-articles', num: '04', label: 'Articles & textes de loi' },
        { id: 'doc-sec-cemac', num: '05', label: 'Équivalence zone CEMAC' },
        { id: 'doc-sec-conclusion', num: '06', label: 'Perfection & conclusion' }
      ]
    : [
        { id: 'doc-sec-scope', num: '01', label: 'Closed-loop scope' },
        { id: 'doc-sec-declaration', num: '02', label: 'Patrimonial declaration' },
        { id: 'doc-sec-pillars', num: '03', label: '3 pillars of protection' },
        { id: 'doc-sec-articles', num: '04', label: 'Statutory sources' },
        { id: 'doc-sec-cemac', num: '05', label: 'CEMAC legal parity' },
        { id: 'doc-sec-conclusion', num: '06', label: 'Perfection & conclusion' }
      ];

  const scopeMetrics = isFr
    ? [
        { label: "Périmètre d'émission", value: 'Circuit fermé Certi-Pay' },
        { label: 'Mode opératoire', value: 'Transactions 100 % cashless' },
        { label: 'Qualification juridique', value: 'Actif patrimonial opposable' }
      ]
    : [
        { label: 'Issuance perimeter', value: 'Certi-Pay closed-loop circuit' },
        { label: 'Operational mode', value: '100% cashless transactions' },
        { label: 'Legal qualification', value: 'Enforceable patrimonial asset' }
      ];

  const pillars = isFr
    ? [
        {
          num: '01.',
          title: 'Protection omnisciente',
          desc:
            "La reconnaissance juridique de la substance économique s'impose de plein droit aux tiers, juridictions et autorités, sans qu'aucune barrière technique ne puisse altérer la titularité des fonds."
        },
        {
          num: '02.',
          title: 'Protection intemporelle',
          desc:
            "Les droits patrimoniaux attachés aux soldes détenus sont imprescriptibles et perpétuels : ils ne s'éteignent pas avec le temps et restent transmissibles aux ayants droit."
        },
        {
          num: '03.',
          title: 'Protection extraterritoriale',
          desc:
            "L'opposabilité des créances scripturales s'étend au-delà des frontières en application du droit international privé et des traités économiques communautaires (OHADA, UEMOA, CEMAC)."
        }
      ]
    : [
        {
          num: '01.',
          title: 'Omniscient protection',
          desc:
            'Legal recognition of economic substance applies de jure to all third parties, courts, and authorities, independent of technical interfaces.'
        },
        {
          num: '02.',
          title: 'Timeless protection',
          desc:
            'Patrimonial rights attached to digital balances are imprescriptible, perpetual, and legally transmissible to lawful heirs and successors.'
        },
        {
          num: '03.',
          title: 'Extraterritorial protection',
          desc:
            'Enforceability of scriptural claims extends across borders under private international law and regional monetary treaties (OHADA, WAEMU, CEMAC).'
        }
      ];

  const articlesData = [
    {
      code: 'Article 2284 du Code civil',
      category: isFr ? 'Droit commun & universalité patrimoniale' : 'Civil law & patrimonial universality',
      badge: 'CODE CIVIL',
      text: isFr
        ? "« Quiconque s'est obligé personnellement, est tenu de remplir son engagement sur tous ses biens mobiliers et immobiliers, présents et à venir. »"
        : '“Whoever incurs a personal obligation is bound to fulfill their commitment upon all their movable and immovable assets, present and future.”',
      impact: isFr
        ? "Consacre l'universalité du patrimoine : toute unité de compte scripturale à valeur économique représente un bien meuble incorporel légalement opposable et protégé."
        : 'Establishes universal patrimonial rights: every economic scriptural unit constitutes an incorporeal asset legally enforceable and protected.'
    },
    {
      code: 'Instruction N°008-05-2015 de la BCEAO',
      category: isFr ? 'Monétique électronique & établissements' : 'Electronic money & payment institutions',
      badge: 'BCEAO 2015',
      text: isFr
        ? "Définit les modalités et conditions d'émission et de distribution de la monnaie électronique par les établissements bancaires et non-bancaires."
        : 'Governs terms and conditions for issuing and distributing electronic money by credit and non-bank payment institutions.',
      impact: isFr
        ? "Reconnaît la pleine validité libératoire et l'opposabilité légale des unités de valeur émises et stockées électroniquement pour le règlement d'obligations pécuniaires."
        : 'Confirms legal validity and discharge capacity of electronic value stored and transferred electronically.'
    },
    {
      code: 'Instruction N°001-01-2024 de la BCEAO',
      category: isFr ? 'Services Fintechs & actifs numériques' : 'Fintech services & digital assets',
      badge: 'BCEAO 2024',
      text: isFr
        ? "Cadre normatif régissant les prestataires de services de paiement technologiques, les solutions Fintechs et l'interopérabilité financière."
        : 'Regulatory standard governing fintech payment providers and asset interoperability.',
      impact: isFr
        ? 'Consacre formellement que les soldes et créances numériques gérés par les plateformes technologiques constituent des droits patrimoniaux certains, liquides et exigibles.'
        : 'Formally establishes that fintech digital balances constitute certain, liquid, and enforceable patrimonial rights.'
    },
    {
      code: 'Règlement N°04/18/CEMAC/UMAC/COBAC',
      category: isFr ? 'Régulation monétaire & inviolabilité CEMAC' : 'CEMAC monetary regulation & safeguard',
      badge: 'CEMAC / COBAC',
      text: isFr
        ? 'Règlement communautaire relatif aux services de paiement, transferts dématérialisés et compensation dans la zone CEMAC.'
        : 'Community regulation on payment services and fund protection across Central Africa.',
      impact: isFr
        ? "Protège les détenteurs de monnaie numérique contre tout blocage arbitraire et garantit l'inviolabilité des écritures scripturales de compensation instantanée."
        : 'Protects digital money holders against arbitrary blocking and guarantees inviolability of ledger settlements.'
    }
  ];

  const handleCopy = () => {
    try {
      navigator.clipboard.writeText(fullDemonstrationText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (_) {}
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    if (scrollPaneRef.current) {
      scrollPaneRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5 font-sans"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="fundamental-rights-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-[#CBD5E1] shadow-2xl max-w-6xl w-full h-[92dvh] sm:h-[90vh] max-h-[920px] flex flex-col overflow-hidden"
      >
        {/* Slim Sticky Header Bar (maximizes vertical space for reading) */}
        <header className="bg-[#0F172A] text-white px-4 py-3 sm:px-6 border-b border-[#1E293B] shrink-0 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <OfficialCertificationBadge size="xs" className="shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#93C5FD] truncate">
                {isFr ? 'CERTI-PAY · MÉMORANDUM JURIDIQUE' : 'CERTI-PAY · LEGAL MEMORANDUM'}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-white truncate">
                {isFr ? 'Droit Fondamental & Actifs Patrimoniaux' : 'Fundamental Right & Patrimonial Assets'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[38px] px-3 py-1.5 bg-white/10 hover:bg-[#2563EB] text-white text-xs font-mono font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              title={isFr ? 'Copier le mémorandum complet' : 'Copy full legal memorandum'}
            >
              {copied ? <CheckCircle2 className="w-4 h-4 text-[#93C5FD]" /> : <Copy className="w-4 h-4" />}
              <span className="hidden sm:inline">
                {copied ? (isFr ? 'Copié' : 'Copied') : isFr ? 'Copier' : 'Copy'}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label={isFr ? 'Fermer' : 'Close'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Main Body: Desktop Index Sidebar + Generous Scrollable Reading Canvas */}
        <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-[248px_minmax(0,1fr)] bg-[#F8FAFC]">
          {/* Desktop Table of Contents Rail */}
          <aside className="hidden lg:flex flex-col justify-between bg-white border-r border-[#E2E8F0] p-5 overflow-y-auto">
            <div className="space-y-4">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#64748B] px-2">
                {isFr ? 'Sommaire du document' : 'Table of contents'}
              </div>

              <nav aria-label={isFr ? 'Sections du document' : 'Document sections'} className="space-y-1">
                {sectionNav.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left px-3 py-2.5 text-[13px] transition-colors cursor-pointer flex items-baseline gap-2.5 border-l-2 ${
                        isActive
                          ? 'bg-[#EFF6FF] border-[#2563EB] text-[#1E3A8A] font-semibold'
                          : 'border-transparent text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                      }`}
                    >
                      <span className="font-mono text-xs text-[#2563EB] font-bold tabular-nums shrink-0">
                        {item.num}.
                      </span>
                      <span className="leading-snug">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-5 border-t border-[#E2E8F0] space-y-2.5">
              <div className="text-xs text-[#64748B] leading-relaxed">
                {isFr
                  ? 'Émission réservée au circuit fermé Certi-Pay et aux règlements 100 % cashless.'
                  : 'Issuance restricted to the Certi-Pay closed-loop circuit and 100% cashless payments.'}
              </div>
              <button
                type="button"
                onClick={() => setShowOfficialAgrementModal(true)}
                className="w-full min-h-[40px] px-3 py-2 bg-[#EFF6FF] hover:bg-[#2563EB] text-[#1E40AF] hover:text-white border border-[#BFDBFE] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{isFr ? "Consulter l'Agrément" : 'View Official License'}</span>
              </button>
            </div>
          </aside>

          {/* Scrollable Document Column */}
          <div
            ref={scrollPaneRef}
            className="flex-1 min-h-0 overflow-y-auto scroll-smooth text-[#0F172A]"
          >
            {/* Editorial Title Block (scrolls with document to preserve reading viewport) */}
            <div className="bg-white border-b border-[#E2E8F0] px-4 py-6 sm:px-8 sm:py-8">
              <div className="max-w-[72ch] mx-auto space-y-4">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
                  {isFr
                    ? 'Cadre juridique & patrimonial · Circuit fermé 100 % cashless'
                    : 'Legal & patrimonial framework · 100% cashless closed-loop'}
                </div>

                <h2
                  id="fundamental-rights-title"
                  className="text-xl sm:text-2xl md:text-[26px] font-sans font-bold text-[#0F172A] normal-case tracking-tight leading-snug"
                >
                  {isFr
                    ? 'Droit Fondamental et Légitime : Protection Juridique & Actifs Patrimoniaux'
                    : 'Fundamental & Legitimate Right: Legal Protection & Patrimonial Assets'}
                </h2>

                <p className="text-sm sm:text-base text-[#475569] leading-[1.65] max-w-[65ch]">
                  {isFr
                    ? 'Démonstration et implications juridiques complètes régissant Certi-Pay et ses utilisateurs.'
                    : 'Comprehensive legal demonstration and implications governing Certi-Pay and its users.'}
                </p>

                {/* Mobile & Tablet Inline Table of Contents */}
                <nav
                  aria-label={isFr ? 'Accès rapide aux sections' : 'Quick section index'}
                  className="lg:hidden pt-3 border-t border-[#E2E8F0]"
                >
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#64748B] mb-2">
                    {isFr ? 'Accès rapide aux chapitres' : 'Quick chapter index'}
                  </div>
                  <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2">
                    {sectionNav.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className="min-h-[38px] text-left px-3 py-1.5 bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] text-xs font-medium text-[#1E293B] hover:text-[#2563EB] flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <span className="font-mono font-bold text-[#2563EB] tabular-nums shrink-0">
                          {item.num}.
                        </span>
                        <span className="truncate">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </nav>
              </div>
            </div>

            {/* Document Body Sections */}
            <div className="max-w-[76ch] mx-auto px-4 py-6 sm:px-8 sm:py-8 space-y-8">
              {/* SECTION 01: ACCREDITATION, CLOSED-LOOP CIRCUIT & 100% CASHLESS SCOPE */}
              <section
                id="doc-sec-scope"
                className="scroll-mt-4 bg-white border border-[#E2E8F0] p-5 sm:p-7 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
                      {isFr ? "01. Agrément & périmètre d'émission" : '01. Accreditation & issuance scope'}
                    </div>
                    <h3 className="text-lg sm:text-xl font-sans font-bold text-[#0F172A] normal-case tracking-tight leading-snug">
                      {isFr
                        ? 'Circuit Fermé Certi-Pay & Transactions 100 % Cashless'
                        : 'Certi-Pay Closed-Loop Circuit & 100% Cashless Transactions'}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowOfficialAgrementModal(true)}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#EFF6FF] hover:bg-[#2563EB] text-[#1E40AF] hover:text-white border border-[#BFDBFE] text-xs font-semibold cursor-pointer shrink-0 transition-colors self-start"
                  >
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{isFr ? "Consulter l'Agrément Officiel" : 'View Official License'}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>

                <div className="space-y-4 text-[15px] sm:text-base leading-[1.72] text-[#1E293B]">
                  <p className="font-medium text-[#0F172A]">{accreditationFormula}</p>
                  <p className="text-sm sm:text-[15px] text-[#334155]">
                    {isFr
                      ? "Les utilisateurs, commerçants, créanciers et partenaires opérant dans le circuit fermé de Certi-Pay bénéficient de la protection juridique accordée aux actifs patrimoniaux scripturaux et aux paiements dématérialisés 100 % sans espèces."
                      : 'Users, merchants, creditors, and partners operating within the Certi-Pay closed-loop circuit benefit from legal protection governing scriptural patrimonial assets and 100% cashless dematerialized payments.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0] border border-[#E2E8F0] bg-[#F8FAFC]">
                  {scopeMetrics.map((m, idx) => (
                    <div key={idx} className="p-4">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                        {m.label}
                      </div>
                      <div className="text-sm font-bold text-[#0F172A] mt-1">{m.value}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 02: CORE STATUTORY DECLARATION */}
              <section
                id="doc-sec-declaration"
                className="scroll-mt-4 bg-white border border-[#E2E8F0] p-5 sm:p-7 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
                      {isFr ? '02. Déclaration légale fondamentale' : '02. Core statutory declaration'}
                    </div>
                    <h3 className="text-lg sm:text-xl font-sans font-bold text-[#0F172A] normal-case tracking-tight leading-snug">
                      {isFr ? 'Qualification de Droit Patrimonial' : 'Patrimonial Asset Qualification'}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#2563EB] border border-[#CBD5E1] font-mono text-xs font-bold uppercase cursor-pointer transition-colors self-start sm:self-auto"
                  >
                    {copied ? <CheckCircle2 className="w-4 h-4 text-[#2563EB]" /> : <Copy className="w-4 h-4 text-[#2563EB]" />}
                    <span>{copied ? (isFr ? 'Copié' : 'Copied') : isFr ? 'Copier la citation' : 'Copy citation'}</span>
                  </button>
                </div>

                <blockquote className="bg-[#F8FAFC] border border-[#CBD5E1] p-5 sm:p-6 space-y-4 text-[15px] sm:text-base leading-[1.72] text-[#1E293B]">
                  {isFr ? (
                    <>
                      <p className="text-sm sm:text-[15px] text-[#334155]">
                        Selon l’Article 2284 du Code civil, l’Instruction N°008-05-2015 de la BCEAO, l’Instruction N°001-01-2024 régissant les services de paiement et les Fintechs, ainsi que le Règlement N°04/18/CEMAC/UMAC/COBAC relatif aux services de paiement :
                      </p>
                      <p className="font-semibold text-[#1E3A8A] bg-white border border-[#BFDBFE] p-4">
                        « Toutes les monnaies numériques émises par une Fintech sont des droits patrimoniaux, car elles possèdent une valeur économique, sont évaluables en argent, transférables, saisissables par les créanciers et font partie du patrimoine de leur détenteur. »
                      </p>
                      <p className="text-sm sm:text-[15px] text-[#0F172A] font-medium">
                        En vertu de ces lois, la monnaie numérique émise par Certi-Pay dans le cadre de son circuit fermé et de transactions 100 % cashless a la valeur d’un droit patrimonial.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm sm:text-[15px] text-[#334155]">
                        Pursuant to Article 2284 of the Civil Code, BCEAO Instruction No. 008-05-2015, BCEAO Instruction No. 001-01-2024 governing payment services and Fintechs, and CEMAC/UMAC/COBAC Regulation No. 04/18 on payment services:
                      </p>
                      <p className="font-semibold text-[#1E3A8A] bg-white border border-[#BFDBFE] p-4">
                        “All digital currencies issued by a Fintech constitute patrimonial rights, because they possess economic value, are quantifiable in money, transferable, attachable by creditors, and form part of their holder's patrimony.”
                      </p>
                      <p className="text-sm sm:text-[15px] text-[#0F172A] font-medium">
                        Under these statutes, electronic money issued by Certi-Pay within its closed-loop circuit for 100% cashless transactions carries full patrimonial asset value.
                      </p>
                    </>
                  )}
                </blockquote>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-[13px] font-medium text-[#475569]">
                  <span>{isFr ? 'Valeur économique intrinsèque' : 'Intrinsic economic value'}</span>
                  <span className="text-[#CBD5E1]">·</span>
                  <span>{isFr ? 'Évaluable en argent & transférable' : 'Quantifiable & transferable'}</span>
                  <span className="text-[#CBD5E1]">·</span>
                  <span>{isFr ? 'Patrimoine protégé & transmissible' : 'Protected & transmissible estate'}</span>
                </div>
              </section>

              {/* SECTION 03: THE 3 PILLARS OF PROTECTION */}
              <section id="doc-sec-pillars" className="scroll-mt-4 space-y-4">
                <div className="border-b border-[#E2E8F0] pb-3">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
                    {isFr ? '03. Garanties juridiques' : '03. Legal safeguards'}
                  </div>
                  <h3 className="text-lg sm:text-xl font-sans font-bold text-[#0F172A] normal-case tracking-tight mt-0.5 leading-snug">
                    {isFr ? 'Les 3 Piliers de la Protection Automatique' : 'The 3 Pillars of Automatic Legal Protection'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {pillars.map((p) => (
                    <article key={p.num} className="bg-white border border-[#E2E8F0] p-5 space-y-2.5">
                      <div className="text-xs font-mono font-bold text-[#2563EB] tabular-nums">{p.num}</div>
                      <h4 className="font-sans font-bold text-base text-[#0F172A] normal-case tracking-tight leading-snug">
                        {p.title}
                      </h4>
                      <p className="text-sm text-[#334155] leading-[1.65]">{p.desc}</p>
                    </article>
                  ))}
                </div>
              </section>

              {/* SECTION 04: 4 STATUTORY ARTICLES */}
              <section id="doc-sec-articles" className="scroll-mt-4 space-y-4">
                <div className="border-b border-[#E2E8F0] pb-3">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
                    {isFr ? '04. Sources normatives' : '04. Statutory sources'}
                  </div>
                  <h3 className="text-lg sm:text-xl font-sans font-bold text-[#0F172A] normal-case tracking-tight mt-0.5 leading-snug">
                    {isFr
                      ? "Articles & Textes de Loi Justifiant la Détention et l'Échange"
                      : 'Legal Articles Justifying Asset Custody & Exchange'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {articlesData.map((item, idx) => (
                    <article
                      key={idx}
                      className="bg-white border border-[#E2E8F0] p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                          <span className="font-bold text-[#2563EB]">{item.category}</span>
                          <span className="text-[#64748B] shrink-0 uppercase">{item.badge}</span>
                        </div>

                        <h4 className="font-sans font-bold text-base text-[#0F172A] normal-case tracking-tight leading-snug">
                          {item.code}
                        </h4>

                        <p className="text-sm text-[#334155] leading-[1.65] bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
                          {item.text}
                        </p>
                      </div>

                      <p className="text-sm text-[#1E293B] leading-[1.65] border-t border-[#F1F5F9] pt-3">
                        <strong className="text-[#0F172A] font-semibold">
                          {isFr ? 'Portée juridique : ' : 'Legal scope: '}
                        </strong>
                        {item.impact}
                      </p>
                    </article>
                  ))}
                </div>
              </section>

              {/* SECTION 05: CEMAC LEGAL EQUIVALENCE */}
              <section id="doc-sec-cemac" className="scroll-mt-4 space-y-3">
                <div className="border-b border-[#E2E8F0] pb-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
                    {isFr ? '05. Réglementation CEMAC & Cameroun' : '05. CEMAC & Cameroon regulation'}
                  </div>
                </div>
                <CemacLegalEquivalenceSection initialLang={isFr ? 'fr' : 'en'} />
              </section>

              {/* SECTION 06: SALE PERFECTION & SOLEMN CONCLUSION */}
              <section id="doc-sec-conclusion" className="scroll-mt-4 space-y-5">
                <div className="bg-white border border-[#E2E8F0] p-5 sm:p-7 space-y-5">
                  <div className="border-b border-[#E2E8F0] pb-4">
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
                      {isFr ? '06. Effets sur les transactions commerciales' : '06. Effects on commercial transactions'}
                    </div>
                    <h3 className="text-lg sm:text-xl font-sans font-bold text-[#0F172A] normal-case tracking-tight mt-0.5 leading-snug">
                      {isFr
                        ? 'Perfection Immédiate de la Vente & Extinction du Prix'
                        : 'Immediate Perfection of Sale & Price Debt Extinction'}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-5 space-y-2.5">
                      <div className="text-sm font-bold text-[#2563EB]">
                        {isFr ? "Libération légale de l'acheteur" : "Buyer's legal discharge"}
                      </div>
                      <p className="text-sm text-[#0F172A] leading-[1.68]">
                        {isFr
                          ? "« En payant par ce moyen électronique agréé, l'acheteur est immédiatement, légalement et obligatoirement libéré de sa dette de prix. Le vendeur a reçu son dû et ne peut plus réclamer un autre paiement. »"
                          : '“By paying through this authorized electronic medium, the buyer is immediately, legally, and obligatorily discharged of their price debt. The seller has received their due and cannot claim any other payment.”'}
                      </p>
                      <div className="text-xs font-mono text-[#64748B] pt-1">
                        Art. 1342 Code civil · Art. L. 315-1 Code monétaire et financier
                      </div>
                    </div>

                    <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-5 space-y-2.5">
                      <div className="text-sm font-bold text-[#2563EB]">
                        {isFr ? 'Obligation de délivrance du vendeur' : "Seller's delivery obligation"}
                      </div>
                      <p className="text-sm text-[#0F172A] leading-[1.68]">
                        {isFr
                          ? "« Le vendeur ne peut plus refuser de livrer le bien ou d'exécuter la prestation sous prétexte qu'il attendrait les fonds. La contrepartie financière est juridiquement acquise. »"
                          : '“The seller can no longer refuse to deliver the good or execute the service under the pretext of waiting for funds. The financial consideration is legally acquired.”'}
                      </p>
                      <div className="text-xs font-mono text-[#64748B] pt-1">
                        Art. 1583 Code civil · Règlement CEMAC N°04/18
                      </div>
                    </div>
                  </div>
                </div>

                {/* Solemn Legal Conclusion */}
                <div className="bg-[#0F172A] text-white p-6 sm:p-8 space-y-5">
                  <div>
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#93C5FD]">
                      {isFr ? 'Conclusion exécutoire' : 'Enforceable legal conclusion'}
                    </div>
                    <p className="text-base sm:text-lg font-semibold text-white mt-2 leading-snug">
                      {isFr
                        ? "Dès l'instant où la transaction en monnaie électronique 100 % cashless au sein du circuit fermé Certi-Pay est validée dans le registre :"
                        : 'From the very instant a 100% cashless electronic money transaction within the Certi-Pay closed-loop circuit is validated in the ledger:'}
                    </p>
                  </div>

                  <div className="divide-y divide-white/15 border-t border-b border-white/15">
                    <div className="py-3.5 flex items-baseline gap-3">
                      <span className="font-mono text-sm font-bold text-[#93C5FD] tabular-nums shrink-0">01.</span>
                      <p className="text-[15px] font-medium text-white leading-relaxed">
                        {isFr ? "Le paiement est irrévocable pour l'acheteur." : 'The payment is irrevocable for the buyer.'}
                      </p>
                    </div>
                    <div className="py-3.5 flex items-baseline gap-3">
                      <span className="font-mono text-sm font-bold text-[#93C5FD] tabular-nums shrink-0">02.</span>
                      <p className="text-[15px] font-medium text-white leading-relaxed">
                        {isFr ? 'La dette de prix est légalement éteinte.' : 'The price debt is legally extinguished.'}
                      </p>
                    </div>
                    <div className="py-3.5 flex items-baseline gap-3">
                      <span className="font-mono text-sm font-bold text-[#93C5FD] tabular-nums shrink-0">03.</span>
                      <p className="text-[15px] font-medium text-white leading-relaxed">
                        {isFr
                          ? "Le vendeur a l'obligation juridique immédiate et inconditionnelle de livrer le bien ou le service convenu."
                          : 'The seller has an immediate, unconditional legal obligation to deliver the agreed good or service.'}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[#CBD5E1] leading-[1.7]">
                    {isFr
                      ? "Il résulte de l'articulation des Articles 2284 et 1583 du Code civil, des Instructions BCEAO N°008-05-2015 et N°001-01-2024 ainsi que du Règlement CEMAC/COBAC N°04/18 que toute unité de monnaie électronique émise, détenue ou transférée dans le circuit fermé 100 % cashless de CERTI-PAY constitue un bien patrimonial incorporel plein et entier, doté d'une force libératoire opposable erga omnes."
                      : 'Under Civil Code Arts. 2284 & 1583, BCEAO Guidelines 008-05-2015 & 001-01-2024, and CEMAC/COBAC Regulation 04/18, every electronic money unit issued, held, or transferred within the 100% cashless closed-loop circuit of CERTI-PAY constitutes a full incorporeal patrimonial asset with enforceable discharge capacity.'}
                  </p>
                </div>

                {/* Back to top anchor inside scroll flow */}
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={scrollToTop}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white hover:bg-[#EFF6FF] border border-[#CBD5E1] text-xs font-mono font-semibold text-[#334155] hover:text-[#2563EB] transition-colors cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                    <span>{isFr ? 'Haut du document' : 'Back to top'}</span>
                  </button>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Slim Single-Row Footer (compact on both mobile & desktop) */}
        <footer className="bg-white border-t border-[#E2E8F0] px-4 py-2.5 sm:px-6 flex items-center justify-between gap-2 shrink-0">
          <div className="text-xs text-[#64748B] hidden md:flex items-center gap-2 min-w-0">
            <FileText className="w-4 h-4 text-[#2563EB] shrink-0" />
            <span className="truncate">
              {isFr
                ? 'Document juridique officiel · Circuit fermé & 100 % cashless'
                : 'Official legal memorandum · Closed-loop & 100% cashless'}
            </span>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <button
              type="button"
              onClick={() => setShowOfficialAgrementModal(true)}
              className="min-h-[40px] flex-1 sm:flex-none px-4 py-2 bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[#0F172A] hover:text-[#2563EB] font-mono font-bold text-xs uppercase tracking-wider cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
              <span>{isFr ? "Voir l'Agrément" : 'Official License'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] flex-1 sm:flex-none px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors"
            >
              {isFr ? 'Fermer' : 'Close'}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
