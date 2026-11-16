import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { CemacLegalEquivalenceSection } from './CemacLegalEquivalenceSection.js';
import {
  X,
  Scale,
  ShieldCheck,
  FileText,
  CheckCircle2,
  Copy,
  ArrowRight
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
  const { setShowOfficialAgrementModal } = useApp() as any;
  const isFr = language === 'fr';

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
        { id: 'doc-sec-scope', label: '01. Agrément & Circuit Fermé' },
        { id: 'doc-sec-declaration', label: '02. Déclaration' },
        { id: 'doc-sec-pillars', label: '03. Protection' },
        { id: 'doc-sec-articles', label: '04. Textes de loi' },
        { id: 'doc-sec-cemac', label: '05. Zone CEMAC' },
        { id: 'doc-sec-conclusion', label: '06. Conclusion' }
      ]
    : [
        { id: 'doc-sec-scope', label: '01. Closed-Loop Scope' },
        { id: 'doc-sec-declaration', label: '02. Declaration' },
        { id: 'doc-sec-pillars', label: '03. Protection' },
        { id: 'doc-sec-articles', label: '04. Statutes' },
        { id: 'doc-sec-cemac', label: '05. CEMAC Law' },
        { id: 'doc-sec-conclusion', label: '06. Conclusion' }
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
          title: 'Protection Omnisciente',
          desc:
            "La reconnaissance juridique de la substance économique s'impose de plein droit aux tiers, juridictions et autorités, sans qu'aucune barrière technique ne puisse altérer la titularité des fonds."
        },
        {
          num: '02.',
          title: 'Protection Intemporelle',
          desc:
            "Les droits patrimoniaux attachés aux soldes détenus sont imprescriptibles et perpétuels : ils ne s'éteignent pas avec le temps et restent transmissibles aux ayants droit."
        },
        {
          num: '03.',
          title: 'Protection Extraterritoriale',
          desc:
            "L'opposabilité des créances scripturales s'étend au-delà des frontières en application du droit international privé et des traités économiques communautaires (OHADA, UEMOA, CEMAC)."
        }
      ]
    : [
        {
          num: '01.',
          title: 'Omniscient Protection',
          desc:
            'Legal recognition of economic substance applies de jure to all third parties, courts, and authorities, independent of technical interfaces.'
        },
        {
          num: '02.',
          title: 'Timeless Protection',
          desc:
            'Patrimonial rights attached to digital balances are imprescriptible, perpetual, and legally transmissible to lawful heirs and successors.'
        },
        {
          num: '03.',
          title: 'Extraterritorial Protection',
          desc:
            'Enforceability of scriptural claims extends across borders under private international law and regional monetary treaties (OHADA, WAEMU, CEMAC).'
        }
      ];

  const articlesData = [
    {
      code: 'Article 2284 du Code civil',
      category: isFr ? 'Droit Commun & Universalité Patrimoniale' : 'Civil Law & Patrimonial Universality',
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
      category: isFr ? 'Monétique Électronique & Établissements' : 'Electronic Money & Payment Institutions',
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
      category: isFr ? 'Services Fintechs & Actifs Numériques' : 'Fintech Services & Digital Assets',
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
      category: isFr ? 'Régulation Monétaire & Inviolabilité CEMAC' : 'CEMAC Monetary Regulation & Safeguard',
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
    navigator.clipboard.writeText(fullDemonstrationText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="fundamental-rights-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5 font-sans"
    >
      <div className="bg-white border border-[#CBD5E1] shadow-2xl max-w-5xl w-full overflow-hidden max-h-[92vh] flex flex-col">
        {/* Institutional Document Masthead */}
        <header className="bg-[#0F172A] text-white px-5 py-5 sm:px-8 sm:py-6 border-b border-[#1E293B] shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2 min-w-0">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#93C5FD]">
                <OfficialCertificationBadge size="xs" />
                <span>
                  {isFr
                    ? 'CERTI-PAY · MÉMORANDUM JURIDIQUE & DROIT PATRIMONIAL'
                    : 'CERTI-PAY · LEGAL MEMORANDUM & PATRIMONIAL RIGHTS'}
                </span>
              </div>

              <h2
                id="fundamental-rights-title"
                className="text-lg sm:text-2xl font-display font-black text-white uppercase tracking-tight leading-snug"
              >
                {isFr
                  ? 'Droit Fondamental et Légitime : Protection Juridique & Actifs Patrimoniaux'
                  : 'Fundamental & Legitimate Right: Legal Protection & Patrimonial Assets'}
              </h2>

              <p className="text-xs sm:text-sm text-[#CBD5E1] max-w-3xl leading-relaxed">
                {isFr
                  ? 'Démonstration et implications juridiques complètes régissant Certi-Pay et ses utilisateurs'
                  : 'Comprehensive legal demonstration and implications governing Certi-Pay and its users'}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-[#94A3B8] hover:text-white p-1.5 cursor-pointer transition-colors shrink-0"
              aria-label={isFr ? 'Fermer' : 'Close'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Section Navigation Index */}
          <nav
            aria-label={isFr ? 'Sections du document' : 'Document sections'}
            className="mt-5 pt-3.5 border-t border-white/10 flex flex-wrap gap-2"
          >
            {sectionNav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="px-2.5 py-1 bg-white/5 hover:bg-[#2563EB] text-[#CBD5E1] hover:text-white text-[11px] font-mono font-bold transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </header>

        {/* Scrollable Editorial Body */}
        <div className="p-5 sm:p-8 space-y-10 overflow-y-auto flex-1 bg-[#F8FAFC] text-[#0F172A]">
          {/* SECTION 01: ACCREDITATION, CLOSED-LOOP CIRCUIT & 100% CASHLESS SCOPE */}
          <section id="doc-sec-scope" className="bg-white border border-[#E2E8F0] p-5 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
              <div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#2563EB]">
                  {isFr ? '01. AGRÉMENT & PÉRIMÈTRE D’ÉMISSION' : '01. ACCREDITATION & ISSUANCE SCOPE'}
                </div>
                <h3 className="text-base sm:text-lg font-display font-black uppercase tracking-tight text-[#0F172A] mt-0.5">
                  {isFr
                    ? 'Circuit Fermé Certi-Pay & Transactions 100 % Cashless'
                    : 'Certi-Pay Closed-Loop Circuit & 100% Cashless Transactions'}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowOfficialAgrementModal(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer shrink-0"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isFr ? "Consulter l'Agrément Officiel" : 'View Official License'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[#1E293B] max-w-4xl">
              <p className="font-medium text-[#0F172A]">
                {accreditationFormula}
              </p>
              <p className="text-xs sm:text-sm text-[#475569]">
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
          <section id="doc-sec-declaration" className="bg-white border border-[#E2E8F0] p-5 sm:p-7 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
              <div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#2563EB]">
                  {isFr ? '02. DÉCLARATION LÉGALE FONDAMENTALE' : '02. CORE STATUTORY DECLARATION'}
                </div>
                <h3 className="text-base sm:text-lg font-display font-black uppercase tracking-tight text-[#0F172A] mt-0.5">
                  {isFr ? 'Qualification de Droit Patrimonial' : 'Patrimonial Asset Qualification'}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#2563EB] border border-[#CBD5E1] font-mono text-[11px] font-bold uppercase cursor-pointer transition-colors self-start sm:self-auto"
              >
                {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" /> : <Copy className="w-3.5 h-3.5 text-[#2563EB]" />}
                <span>{copied ? (isFr ? 'Copié' : 'Copied') : isFr ? 'Copier la déclaration' : 'Copy citation'}</span>
              </button>
            </div>

            <blockquote className="py-4 px-5 bg-[#F8FAFC] border border-[#E2E8F0] text-sm sm:text-[15px] font-serif italic text-[#0F172A] leading-relaxed">
              {isFr ? (
                <>
                  « Selon L'Article 2284 du Code civil, L'Instruction N°008-05-2015 de la BCEAO et l'Instruction N°001-01-2024 régissant les services de paiement et les Fintechs et Le Règlement N°04/18/CEMAC/UMAC/COBAC relatif aux services de paiement, <strong className="font-sans not-italic font-bold text-[#1E3A8A]">"Toutes les monnaies numériques émises par une Fintech sont des droits patrimoniaux, car elles possèdent une valeur économique, sont évaluables en argent, transférables, saisissables par les créanciers et font partie du patrimoine de leur détenteur."</strong> En vertu de ces lois, la monnaie numérique émise par Certi-Pay dans le cadre de son circuit fermé et de transactions 100 % cashless a la valeur d'un droit patrimonial. »
                </>
              ) : (
                <>
                  “Pursuant to Article 2284 of the Civil Code, BCEAO Instruction No. 008-05-2015, BCEAO Instruction No. 001-01-2024 governing payment services and Fintechs, and CEMAC/UMAC/COBAC Regulation No. 04/18 on payment services, <strong className="font-sans not-italic font-bold text-[#1E3A8A]">"All digital currencies issued by a Fintech constitute patrimonial rights, because they possess economic value, are quantifiable in money, transferable, attachable by creditors, and form part of their holder's patrimony."</strong> Under these statutes, electronic money issued by Certi-Pay within its closed-loop circuit for 100% cashless transactions carries full patrimonial asset value.”
                </>
              )}
            </blockquote>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#475569]">
              <span>{isFr ? 'Valeur économique intrinsèque' : 'Intrinsic economic value'}</span>
              <span className="text-[#CBD5E1]">·</span>
              <span>{isFr ? 'Évaluable en argent & transférable' : 'Quantifiable & transferable'}</span>
              <span className="text-[#CBD5E1]">·</span>
              <span>{isFr ? 'Patrimoine protégé & transmissible' : 'Protected & transmissible estate'}</span>
            </div>
          </section>

          {/* SECTION 03: THE 3 PILLARS OF PROTECTION */}
          <section id="doc-sec-pillars" className="space-y-4">
            <div className="border-b border-[#E2E8F0] pb-2">
              <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#2563EB]">
                {isFr ? '03. GARANTIES JURIDIQUES' : '03. LEGAL SAFEGUARDS'}
              </div>
              <h3 className="text-base sm:text-lg font-display font-black uppercase tracking-tight text-[#0F172A] mt-0.5">
                {isFr ? 'Les 3 Piliers de la Protection Automatique' : 'The 3 Pillars of Automatic Legal Protection'}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {pillars.map((p) => (
                <article key={p.num} className="bg-white border border-[#E2E8F0] p-5 space-y-2.5">
                  <div className="text-xs font-mono font-bold text-[#2563EB]">{p.num}</div>
                  <h4 className="font-display font-black text-sm uppercase text-[#0F172A]">
                    {p.title}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">{p.desc}</p>
                </article>
              ))}
            </div>
          </section>

          {/* SECTION 04: 4 STATUTORY ARTICLES */}
          <section id="doc-sec-articles" className="space-y-4">
            <div className="border-b border-[#E2E8F0] pb-2">
              <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#2563EB]">
                {isFr ? '04. SOURCES NORMATIVES' : '04. STATUTORY SOURCES'}
              </div>
              <h3 className="text-base sm:text-lg font-display font-black uppercase tracking-tight text-[#0F172A] mt-0.5">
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
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="font-bold text-[#2563EB] uppercase">{item.category}</span>
                      <span className="text-[#64748B] shrink-0">{item.badge}</span>
                    </div>

                    <h4 className="font-display font-black text-sm text-[#0F172A] uppercase">
                      {item.code}
                    </h4>

                    <p className="text-xs text-[#475569] italic leading-relaxed bg-[#F8FAFC] p-3 border border-[#E2E8F0]">
                      {item.text}
                    </p>
                  </div>

                  <p className="text-xs text-[#1E293B] leading-relaxed border-t border-[#F1F5F9] pt-3">
                    <strong className="text-[#0F172A]">
                      {isFr ? 'Portée juridique : ' : 'Legal scope: '}
                    </strong>
                    {item.impact}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* SECTION 05: CEMAC LEGAL EQUIVALENCE */}
          <section id="doc-sec-cemac" className="space-y-3">
            <div className="border-b border-[#E2E8F0] pb-2">
              <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#2563EB]">
                {isFr ? '05. RÉGLEMENTATION CEMAC & CAMEROUN' : '05. CEMAC & CAMEROON REGULATION'}
              </div>
            </div>
            <CemacLegalEquivalenceSection initialLang={isFr ? 'fr' : 'en'} />
          </section>

          {/* SECTION 06: SALE PERFECTION & SOLEMN CONCLUSION */}
          <section id="doc-sec-conclusion" className="space-y-5">
            <div className="bg-white border border-[#E2E8F0] p-5 sm:p-7 space-y-5">
              <div className="border-b border-[#E2E8F0] pb-3">
                <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#2563EB]">
                  {isFr ? '06. EFFETS SUR LES TRANSACTIONS COMMERCIALES' : '06. EFFECTS ON COMMERCIAL TRANSACTIONS'}
                </div>
                <h3 className="text-base sm:text-lg font-display font-black uppercase tracking-tight text-[#0F172A] mt-0.5">
                  {isFr
                    ? 'Perfection Immédiate de la Vente & Extinction du Prix'
                    : 'Immediate Perfection of Sale & Price Debt Extinction'}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2">
                  <div className="text-xs font-bold uppercase text-[#2563EB]">
                    {isFr ? "Libération légale de l'acheteur" : "Buyer's legal discharge"}
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#0F172A] leading-relaxed">
                    {isFr
                      ? "« En payant par ce moyen électronique agréé, l'acheteur est immédiatement, légalement et obligatoirement libéré de sa dette de prix. Le vendeur a reçu son dû et ne peut plus réclamer un autre paiement. »"
                      : '“By paying through this authorized electronic medium, the buyer is immediately, legally, and obligatorily discharged of their price debt. The seller has received their due and cannot claim any other payment.”'}
                  </p>
                  <div className="text-[11px] font-mono text-[#64748B] pt-1">
                    Art. 1342 Code civil · Art. L. 315-1 Code monétaire et financier
                  </div>
                </div>

                <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2">
                  <div className="text-xs font-bold uppercase text-[#2563EB]">
                    {isFr ? 'Obligation de délivrance du vendeur' : "Seller's delivery obligation"}
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#0F172A] leading-relaxed">
                    {isFr
                      ? "« Le vendeur ne peut plus refuser de livrer le bien ou d'exécuter la prestation sous prétexte qu'il attendrait les fonds. La contrepartie financière est juridiquement acquise. »"
                      : '“The seller can no longer refuse to deliver the good or execute the service under the pretext of waiting for funds. The financial consideration is legally acquired.”'}
                  </p>
                  <div className="text-[11px] font-mono text-[#64748B] pt-1">
                    Art. 1583 Code civil · Règlement CEMAC N°04/18
                  </div>
                </div>
              </div>
            </div>

            {/* Solemn Legal Conclusion */}
            <div className="bg-[#0F172A] text-white p-6 sm:p-8 space-y-5">
              <div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#93C5FD]">
                  {isFr ? 'CONCLUSION EXÉCUTOIRE' : 'ENFORCEABLE LEGAL CONCLUSION'}
                </div>
                <p className="text-sm sm:text-base font-semibold text-white mt-1.5">
                  {isFr
                    ? "Dès l'instant où la transaction en monnaie électronique 100 % cashless au sein du circuit fermé Certi-Pay est validée dans le registre :"
                    : 'From the very instant a 100% cashless electronic money transaction within the Certi-Pay closed-loop circuit is validated in the ledger:'}
                </p>
              </div>

              <div className="divide-y divide-white/10 border-t border-b border-white/10">
                <div className="py-3 flex items-baseline gap-3">
                  <span className="font-mono text-xs font-bold text-[#93C5FD] shrink-0">01.</span>
                  <p className="text-sm font-medium text-white">
                    {isFr ? "Le paiement est irrévocable pour l'acheteur." : 'The payment is irrevocable for the buyer.'}
                  </p>
                </div>
                <div className="py-3 flex items-baseline gap-3">
                  <span className="font-mono text-xs font-bold text-[#93C5FD] shrink-0">02.</span>
                  <p className="text-sm font-medium text-white">
                    {isFr ? 'La dette de prix est légalement éteinte.' : 'The price debt is legally extinguished.'}
                  </p>
                </div>
                <div className="py-3 flex items-baseline gap-3">
                  <span className="font-mono text-xs font-bold text-[#93C5FD] shrink-0">03.</span>
                  <p className="text-sm font-medium text-white">
                    {isFr
                      ? "Le vendeur a l'obligation juridique immédiate et inconditionnelle de livrer le bien ou le service convenu."
                      : 'The seller has an immediate, unconditional legal obligation to deliver the agreed good or service.'}
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#94A3B8] leading-relaxed">
                {isFr
                  ? "Il résulte de l'articulation des Articles 2284 et 1583 du Code civil, des Instructions BCEAO N°008-05-2015 et N°001-01-2024 ainsi que du Règlement CEMAC/COBAC N°04/18 que toute unité de monnaie électronique émise, détenue ou transférée dans le circuit fermé 100 % cashless de CERTI-PAY constitue un bien patrimonial incorporel plein et entier, doté d'une force libératoire opposable erga omnes."
                  : 'Under Civil Code Arts. 2284 & 1583, BCEAO Guidelines 008-05-2015 & 001-01-2024, and CEMAC/COBAC Regulation 04/18, every electronic money unit issued, held, or transferred within the 100% cashless closed-loop circuit of CERTI-PAY constitutes a full incorporeal patrimonial asset with enforceable discharge capacity.'}
              </p>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-[#E2E8F0] px-5 py-3.5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-[#64748B] flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#2563EB] shrink-0" />
            <span>
              {isFr
                ? 'Document juridique officiel · Circuit fermé & 100 % cashless'
                : 'Official legal memorandum · Closed-loop & 100% cashless'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                onClose();
                setShowOfficialAgrementModal(true);
              }}
              className="flex-1 sm:flex-none px-4 py-2 bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[#0F172A] hover:text-[#2563EB] font-mono font-bold text-xs uppercase tracking-wider cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{isFr ? "Voir l'Agrément" : 'Official License'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 sm:flex-none px-4 py-2 bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[#0F172A] hover:text-[#2563EB] font-mono font-bold text-xs uppercase tracking-wider cursor-pointer inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <Copy className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{copied ? (isFr ? 'Copié' : 'Copied') : isFr ? 'Copier' : 'Copy text'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-none px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors"
            >
              {isFr ? 'Fermer' : 'Close'}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
