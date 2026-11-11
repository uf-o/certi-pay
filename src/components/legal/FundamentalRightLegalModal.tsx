import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { CemacLegalEquivalenceSection } from './CemacLegalEquivalenceSection.js';
import {
  X,
  Scale,
  ShieldCheck,
  FileText,
  ShoppingBag,
  BadgeCheck,
  CheckCircle2,
  BookOpen,
  Copy,
  Globe2,
  Clock,
  Sparkles,
  Lock,
  Layers,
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

  const coreLegalStatement = `Selon L'Article 2284 du Code civil, L'Instruction N°008-05-2015 de la BCEAO et l'Instruction N°001-01-2024 régissant les services de paiement et les Fintechs et Le Règlement N°04/18/CEMAC/UMAC/COBAC relatif aux services de paiement, "Toutes les monnaies numériques émises par une Fintech sont des droits patrimoniaux, car elles possèdent une valeur économique, sont évaluables en argent, transférables, saisissables par les créanciers et font partie du patrimoine de leur détenteur." En vertu de ces lois, la monnaie numérique émise par certi-pay a la valeur d'un droit patrimonial.`;

  const accreditationFormula = isFr
    ? "Certi-Pay est une institution et plateforme officiellement agréée. À ce titre, toute la monnaie émise et circulant sur l'application est strictement conforme au cadre légal et réglementaire en vigueur, protégée et digne de la plus haute confiance."
    : "Certi-Pay is an officially approved and accredited platform. As such, all currency issued and circulating on the application is strictly compliant with legal and regulatory frameworks, fully protected, and worthy of the utmost trust.";

  const fullDemonstrationText = `AGRÉMENT OFFICIEL ET CADRE JURIDIQUE SOUVERAIN DE CERTI-PAY
  
1. GARANTIE D'AGRÉMENT ET CONFORMITÉ LÉGALE :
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
Dès l'instant où la transaction en monnaie électronique d'un EME agréé est validée dans le registre :
1. Le paiement est irrévocable pour l'acheteur.
2. La dette de prix est légalement éteinte.
3. Le vendeur a l'obligation juridique immédiate et inconditionnelle de livrer le bien ou le service convenu.`;

  const articlesData = [
    {
      code: "Article 2284 du Code civil",
      category: "Droit Commun & Universalité Patrimoniale",
      badge: "CODE CIVIL",
      text: isFr
        ? "« Quiconque s'est obligé personnellement, est tenu de remplir son engagement sur tous ses biens mobiliers et immobiliers, présents et à venir. »"
        : "“Whoever incurs a personal obligation is bound to fulfill their commitment upon all their movable and immovable assets, present and future.”",
      impact: isFr
        ? "Consacre le principe de l'universalité du patrimoine : toute unité de compte scripturale à valeur économique représente un bien meuble incorporel légalement opposable, saisissable et protégé contre toute spoliation arbitraire."
        : "Establishes universal patrimonial rights: every economic scriptural unit constitutes an incorporeal asset legally enforceable and protected."
    },
    {
      code: "Instruction N°008-05-2015 de la BCEAO",
      category: "Monétique Électronique & Établissements de Paiement",
      badge: "BCEAO 2015",
      text: isFr
        ? "Définit les modalités et conditions d'émission et de distribution de la monnaie électronique par les établissements bancaires et non-bancaires."
        : "Governs terms and conditions for issuing and distributing electronic money by credit and non-bank payment institutions.",
      impact: isFr
        ? "Reconnaît la pleine validité libératoire et l'opposabilité légale des unités de valeur émises et stockées électroniquement pour l'exécution d'obligations pécuniaires."
        : "Confirms legal validity and discharge capacity of electronic value stored and transferred electronically."
    },
    {
      code: "Instruction N°001-01-2024 de la BCEAO",
      category: "Services Fintechs & Actifs Numériques 2024",
      badge: "BCEAO 2024",
      text: isFr
        ? "Cadre normatif régissant les prestataires de services de paiement technologiques, les solutions Fintechs et l'interopérabilité financière."
        : "Regulatory standard governing fintech payment providers and asset interoperability.",
      impact: isFr
        ? "Consacre formellement que les soldes et créances numériques gérés par les plateformes technologiques constituent des droits patrimoniaux certains, liquides et exigibles pour leurs titulaires."
        : "Formally guarantees that fintech digital balances constitute certain, liquid, and enforceable patrimonial rights."
    },
    {
      code: "Règlement N°04/18/CEMAC/UMAC/COBAC",
      category: "Régulation Monétaire & Inviolabilité des Fonds CEMAC",
      badge: "CEMAC / COBAC",
      text: isFr
        ? "Règlement communautaire relatif aux services de paiement, transferts dématérialisés et compensation dans la zone CEMAC."
        : "Community regulation on payment services and fund protection across Central Africa.",
      impact: isFr
        ? "Protège les détenteurs de monnaie numérique contre tout blocage unilatéral et garantit l'inviolabilité des écritures scripturales de compensation instantanée."
        : "Protects digital money holders against arbitrary blocking and guarantees inviolability of ledger settlements."
    }
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(fullDemonstrationText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="fundamental-rights-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 font-mono overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="bg-white border-2 border-[#2563EB] shadow-2xl max-w-4xl w-full overflow-hidden my-4 sm:my-8 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-4 sm:p-6 relative border-b-2 border-[#2563EB] shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/70 hover:text-white p-1.5 cursor-pointer transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 text-[10px] sm:text-xs text-[#38BDF8] uppercase tracking-widest mb-1.5 font-black">
            <OfficialCertificationBadge size="xs" />
            <span>{isFr ? "Droit Fondamental & Légitime • Statut Juridique Souverain" : "Fundamental & Legitimate Right • Sovereign Legal Status"}</span>
          </div>

          <div className="flex items-start sm:items-center space-x-3.5">
            <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#2563EB] flex items-center justify-center text-white shrink-0 border border-blue-400 shadow-md">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h2
                id="fundamental-rights-title"
                className="text-base sm:text-xl font-display font-black text-white uppercase tracking-tight break-words"
              >
                {isFr ? "Droit Fondamental et Légitime : Protection Juridique & Actifs Patrimoniaux" : "Fundamental & Legitimate Right: Legal Protection & Patrimonial Assets"}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                {isFr
                  ? "Démonstration et implications juridiques complètes régissant Certi-Pay et ses utilisateurs"
                  : "Comprehensive legal demonstration and implications governing Certi-Pay and its users"}
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-6 space-y-6 text-xs overflow-y-auto flex-1 text-[#0F172A]">
          {/* Reassurance Banner: Certi-Pay Agrément & Monnaie Conforme et Digne de Confiance */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-50 via-teal-50/70 to-blue-50 border-2 border-emerald-600 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 opacity-10 pointer-events-none">
              <ShieldCheck className="w-32 h-32 text-emerald-800" />
            </div>

            <div className="relative z-10 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center space-x-2 px-2.5 py-1 bg-emerald-700 text-white font-mono font-black text-[10px] sm:text-xs uppercase tracking-wider shadow-xs">
                  <BadgeCheck className="w-4 h-4 text-emerald-200" />
                  <span>{isFr ? "Agrément Officiel & Garantie de Conformité Légale" : "Official Accreditation & Legal Compliance Guarantee"}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOfficialAgrementModal(true)}
                  className="inline-flex items-center space-x-1.5 text-[10px] text-emerald-800 hover:text-emerald-950 font-bold underline cursor-pointer transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{isFr ? "Consulter l'Agrément Officiel" : "View Official License"}</span>
                </button>
              </div>

              {/* Formule principale rassurante */}
              <div className="p-3.5 sm:p-4 bg-white/95 border-l-4 border-emerald-600 shadow-xs space-y-2">
                <p className="text-xs sm:text-sm font-sans font-bold text-slate-900 leading-relaxed">
                  {isFr ? (
                    <>
                      « <span className="text-emerald-800 font-black">Certi-Pay est une institution et plateforme officiellement agréée</span>. À ce titre, <span className="underline decoration-emerald-500 decoration-2 font-black text-slate-950">toute la monnaie émise et circulant sur l'application est strictement conforme au cadre légal</span> et réglementaire en vigueur, inconditionnellement garantie et <span className="text-emerald-800 font-black">digne de la plus haute confiance</span>. »
                    </>
                  ) : (
                    <>
                      “<span className="text-emerald-800 font-black">Certi-Pay is an officially accredited and approved institution</span>. As such, <span className="underline decoration-emerald-500 decoration-2 font-black text-slate-950">all currency issued and circulating on the application is strictly compliant with the legal</span> and regulatory framework in force, unconditionally guaranteed, and <span className="text-emerald-800 font-black">worthy of the utmost trust</span>.”
                    </>
                  )}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1 text-[10px] text-slate-600 font-mono">
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-700 bg-emerald-100/70 px-2 py-0.5">
                    <CheckCircle2 className="w-3 h-3" />
                    {isFr ? "Établissement Agréé" : "Accredited Institution"}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-blue-700 bg-blue-100/70 px-2 py-0.5">
                    <CheckCircle2 className="w-3 h-3" />
                    {isFr ? "Monnaie 100% Conforme" : "100% Compliant Currency"}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-slate-800 bg-slate-200/70 px-2 py-0.5">
                    <CheckCircle2 className="w-3 h-3" />
                    {isFr ? "Confiance & Sécurité Absolue" : "Total Trust & Security"}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-slate-700 leading-relaxed font-sans">
                {isFr
                  ? "Les utilisateurs, commerçants, créanciers et partenaires de Certi-Pay bénéficient de la protection juridique intégrale accordée par les autorités monétaires et le droit commun. Ci-après les textes de loi et fondements légaux établissant la force libératoire et le caractère patrimonial de ces actifs :"
                  : "All Certi-Pay users, merchants, creditors, and partners benefit from full legal protection conferred by monetary authorities and civil statutory law. Set forth below are the legal articles and statutory foundations establishing the debt-discharging force and patrimonial status of these assets:"}
              </p>
            </div>
          </div>

          {/* Main Core Declaration Box */}
          <div className="p-4 sm:p-5 bg-gradient-to-br from-[#EFF6FF] via-[#DBEAFE]/40 to-[#EFF6FF] border-2 border-[#2563EB] shadow-xs relative">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center space-x-2 text-[#1E40AF] font-black text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>{isFr ? "Déclaration Officielle & Impérative de Droit Patrimonial" : "Official Patrimonial Right Declaration"}</span>
              </div>
              <button
                onClick={handleCopy}
                className="inline-flex items-center space-x-1.5 text-[10px] bg-white hover:bg-[#F1F5F9] text-[#2563EB] border border-[#2563EB]/40 px-2.5 py-1 font-bold uppercase cursor-pointer transition-colors shadow-2xs"
                title="Copier la déclaration officielle"
              >
                {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? (isFr ? "Copié !" : "Copied!") : (isFr ? "Copier le texte" : "Copy citation")}</span>
              </button>
            </div>

            <blockquote className="text-xs sm:text-[13px] font-serif italic text-[#0F172A] leading-relaxed border-l-4 border-[#2563EB] pl-3.5 py-2 my-2 bg-white/85 shadow-2xs">
              « Selon L'Article 2284 du Code civil, L'Instruction N°008-05-2015 de la BCEAO et l'Instruction N°001-01-2024 régissant les services de paiement et les Fintechs et Le Règlement N°04/18/CEMAC/UMAC/COBAC relatif aux services de paiement, <strong className="font-sans font-black text-[#1E40AF]">"Toutes les monnaies numériques émises par une Fintech sont des droits patrimoniaux, car elles possèdent une valeur économique, sont évaluables en argent, transférables, saisissables par les créanciers et font partie du patrimoine de leur détenteur."</strong> En vertu de ces lois, la monnaie numérique émise par certi-pay a la valeur d'un droit patrimonial. »
            </blockquote>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-[9px] sm:text-[10px] font-mono">
              <span className="px-2.5 py-1 bg-[#2563EB] text-white font-black uppercase">
                VALEUR ÉCONOMIQUE INTRINSÈQUE
              </span>
              <span className="px-2.5 py-1 bg-white text-[#2563EB] border border-[#2563EB]/40 font-black uppercase">
                ÉVALUABLE EN ARGENT & TRANSFÉRABLE
              </span>
              <span className="px-2.5 py-1 bg-white text-[#0F172A] border border-slate-300 font-bold uppercase">
                PATRIMOINE INVIOLABLE & TRANSMISSIBLE
              </span>
            </div>
          </div>

          {/* Tripartite Protection Shield */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 border-b border-[#CBD5E1] pb-2">
              <Sparkles className="w-4 h-4 text-[#2563EB] shrink-0" />
              <h3 className="font-display font-black text-xs sm:text-sm text-[#0F172A] uppercase tracking-wider">
                {isFr ? "Les 3 Piliers de la Protection Juridique Automatique" : "The 3 Pillars of Automatic Legal Protection"}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] space-y-2">
                <div className="flex items-center space-x-2 text-[#2563EB] font-black text-xs uppercase">
                  <Globe2 className="w-4 h-4 shrink-0" />
                  <span>{isFr ? "Protection Omnisciente" : "Omniscient Protection"}</span>
                </div>
                <p className="text-[11px] text-[#475569] leading-relaxed">
                  {isFr
                    ? "La reconnaissance juridique de la substance économique s'impose de plein droit à tous les tiers, juridictions et autorités. Aucune barrière formelle ou algorithmique ne peut altérer la réalité tangible du droit de propriété patrimoniale."
                    : "Legal recognition of economic substance applies de jure to all third parties, courts and authorities without formal barriers."}
                </p>
              </div>

              <div className="p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] space-y-2">
                <div className="flex items-center space-x-2 text-[#2563EB] font-black text-xs uppercase">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>{isFr ? "Protection Intemporelle" : "Timeless Protection"}</span>
                </div>
                <p className="text-[11px] text-[#475569] leading-relaxed">
                  {isFr
                    ? "Les droits patrimoniaux sur les actifs et soldes détenus sont imprescriptibles et perpétuels. Ils ne s'éteignent ni avec le temps, ni par modification des protocoles, et sont intégralement transmissibles aux ayants droit."
                    : "Patrimonial rights on digital balances are imprescriptible, perpetual, and strictly transmissible to legal successors."}
                </p>
              </div>

              <div className="p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] space-y-2">
                <div className="flex items-center space-x-2 text-[#2563EB] font-black text-xs uppercase">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{isFr ? "Protection Extraterritoriale" : "Extraterritorial Protection"}</span>
                </div>
                <p className="text-[11px] text-[#475569] leading-relaxed">
                  {isFr
                    ? "L'opposabilité des droits de créance scripturaux s'étend au-delà des frontières territoriales en application du droit international privé et des traités économiques régionaux (OHADA, UEMOA, CEMAC), interdisant toute confiscation arbitraire."
                    : "Enforceability of scriptural claims transcends borders under private international law and regional monetary treaties."}
                </p>
              </div>
            </div>
          </div>

          {/* 4 Articles Section */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 border-b border-[#CBD5E1] pb-2">
              <BookOpen className="w-4 h-4 text-[#2563EB] shrink-0" />
              <h3 className="font-display font-black text-xs sm:text-sm text-[#0F172A] uppercase tracking-wider">
                {isFr ? "Articles & Textes de Lois Justifiant la Détention & l'Échange d'Actifs" : "Legal Articles Justifying Digital Asset Custody & Exchange"}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {articlesData.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#2563EB] transition-colors flex flex-col justify-between space-y-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <h4 className="font-mono font-black text-xs text-[#0F172A] uppercase">
                        {item.code}
                      </h4>
                      <span className="text-[8px] font-bold px-1.5 py-0.5 bg-[#0F172A] text-white uppercase shrink-0">
                        {item.badge}
                      </span>
                    </div>

                    <div className="text-[10px] text-[#2563EB] font-bold uppercase mb-1.5">
                      {item.category}
                    </div>

                    <p className="text-[11px] text-[#475569] italic leading-snug bg-white p-2 border border-[#E2E8F0] mb-2">
                      {item.text}
                    </p>
                  </div>

                  <p className="text-[11px] text-[#0F172A] leading-relaxed border-t border-[#E2E8F0] pt-2">
                    <strong className="text-[#2563EB]">{isFr ? "Portée & Démonstration : " : "Legal Demonstration: "}</strong>
                    {item.impact}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Équivalence Légale Monnaie Électronique & Billets de Banque (Zone CEMAC & Cameroun) */}
          <CemacLegalEquivalenceSection initialLang={isFr ? 'fr' : 'en'} />

          {/* Section: Perfection Immédiate de la Vente & Extinction Obligatoire du Prix */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-50 via-teal-50/50 to-blue-50 border-2 border-emerald-600 shadow-xs space-y-3.5">
            <div className="flex items-center space-x-2 text-emerald-900 font-black text-xs sm:text-sm uppercase tracking-wider">
              <ShoppingBag className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>
                {isFr
                  ? "Perfection Immédiate de la Vente & Extinction Obligatoire du Prix (Biens & Services)"
                  : "Immediate Perfection of Sale & Mandatory Price Extinction (Goods & Services)"}
              </span>
            </div>

            <div className="space-y-3 text-xs text-slate-800 leading-relaxed font-sans">
              <div className="p-3 bg-white border-l-4 border-emerald-600 shadow-2xs space-y-1">
                <p className="font-semibold text-slate-900">
                  {isFr
                    ? "« En payant par ce moyen électronique agréé, l'acheteur est immédiatement, légalement et obligatoirement libéré de sa dette de prix. Le vendeur a reçu son dû et ne peut plus réclamer un autre paiement. »"
                    : "“By paying through this authorized electronic medium, the buyer is immediately, legally, and obligatorily discharged of their price debt. The seller has received their due and cannot claim any other payment.”"}
                </p>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-700 font-mono font-bold">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  <span>Article 1342 du Code civil &amp; Article L. 315-1 du Code monétaire et financier</span>
                </div>
              </div>

              <div className="p-3 bg-white border-l-4 border-blue-600 shadow-2xs space-y-1">
                <p className="font-semibold text-slate-900">
                  {isFr
                    ? "« Le vendeur ne peut plus refuser de livrer le bien ou d'exécuter la prestation sous prétexte qu'il attendrait les fonds. La contrepartie financière est juridiquement acquise. »"
                    : "“The seller can no longer refuse to deliver the good or execute the service under the pretext of waiting for funds. The financial consideration is legally acquired.”"}
                </p>
                <div className="flex items-center gap-1.5 text-[10px] text-blue-700 font-mono font-bold">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  <span>Article 1583 du Code civil (Transfert solo consensu) &amp; Règlement CEMAC N°04/18 (Irrévocabilité)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Complete Legal Conclusion */}
          <div className="p-4 sm:p-5 bg-[#0F172A] text-white border-2 border-[#38BDF8] shadow-lg space-y-3.5 text-xs leading-relaxed">
            <div className="flex items-center space-x-2 text-[#38BDF8] font-black uppercase text-xs sm:text-sm">
              <CheckCircle2 className="w-5 h-5 text-[#38BDF8] shrink-0" />
              <span>{isFr ? "Conclusion Juridique Solennelle & Force Exécutoire" : "Solemn Legal Conclusion & Enforceable Force"}</span>
            </div>

            <p className="text-slate-100 font-bold text-xs sm:text-sm">
              {isFr
                ? "Dès l'instant où la transaction en monnaie électronique d'un EME agréé est validée dans le registre :"
                : "From the very instant an e-money transaction issued by an authorized EMI is validated in the ledger:"}
            </p>

            <div className="space-y-2.5 bg-slate-900/90 p-3.5 border border-slate-700">
              <div className="flex items-start space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-black text-xs shrink-0 mt-0.5">1</span>
                <p className="font-bold text-white text-xs sm:text-[13px]">
                  {isFr ? "Le paiement est irrévocable pour l'acheteur." : "The payment is irrevocable for the buyer."}
                </p>
              </div>

              <div className="flex items-start space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-black text-xs shrink-0 mt-0.5">2</span>
                <p className="font-bold text-white text-xs sm:text-[13px]">
                  {isFr ? "La dette de prix est légalement éteinte." : "The price debt is legally extinguished."}
                </p>
              </div>

              <div className="flex items-start space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-xs shrink-0 mt-0.5">3</span>
                <p className="font-bold text-emerald-300 text-xs sm:text-[13px]">
                  {isFr
                    ? "Le vendeur a l'obligation juridique immédiate et inconditionnelle de livrer le bien ou le service convenu."
                    : "The seller has an immediate, unconditional legal obligation to deliver the agreed good or service."}
                </p>
              </div>
            </div>

            <p className="text-[10px] text-slate-300 border-t border-slate-700 pt-2.5 italic">
              {isFr
                ? "Il résulte de l'articulation de l'Article 2284 et 1583 du Code civil, des Instructions BCEAO N°008-05-2015 et N°001-01-2024 ainsi que du Règlement CEMAC/COBAC N°04/18, que toute unité de monnaie numérique émise, détenue ou transférée sur la plateforme CERTI-PAY constitue un bien patrimonial incorporel plein et entier, doté de plein droit d'une valeur libératoire et extinctive absolue opposable erga omnes."
                : "Under Civil Code Arts. 2284 & 1583, BCEAO Guidelines 008-05-2015 & 001-01-2024, and CEMAC/COBAC Regulation 04/18, digital currency held or transferred via CERTI-PAY constitutes a full incorporeal patrimonial asset endowed with absolute discharge capacity."}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#F8FAFC] border-t border-[#E2E8F0] p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 shrink-0">
          <div className="text-[10px] text-[#64748B] flex items-center space-x-1.5">
            <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>{isFr ? "Texte officiel certifié et opposable aux tiers" : "Certified official legal statement"}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                setShowOfficialAgrementModal(true);
              }}
              className="flex-1 sm:flex-none px-4 py-2 bg-gradient-to-r from-blue-700 to-indigo-800 hover:from-blue-800 hover:to-indigo-900 text-white font-black text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center space-x-1.5 shadow-xs"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-blue-200" />
              <span>{isFr ? "Voir l'Agrément Officiel" : "View Official License"}</span>
            </button>
            <button
              onClick={handleCopy}
              className="flex-1 sm:flex-none px-4 py-2 bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#0F172A] font-black text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <Copy className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{copied ? (isFr ? "Copié !" : "Copied!") : (isFr ? "Copier le texte" : "Copy text")}</span>
            </button>
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-xs uppercase tracking-wider cursor-pointer shadow-xs"
            >
              {isFr ? "Fermer" : "Close"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
