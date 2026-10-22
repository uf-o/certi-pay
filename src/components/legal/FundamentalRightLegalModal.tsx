import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  X,
  Scale,
  ShieldCheck,
  FileText,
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

  const fullDemonstrationText = `FONDEMENT JURIDIQUE ET DROIT FONDAMENTAL DE CERTI-PAY ET DE SES UTILISATEURS

1. DÉCLARATION LÉGALE SOLENNELLE :
${coreLegalStatement}

2. PROTECTION JURIDIQUE OMNISCIENTE, INTEMPORELLE ET EXTRATERRITORIALE :
- Caractère Omniscient : La titularité des créances et avoirs numériques est automatiquement reconnue dans sa réalité économique substantive, indépendamment de toute interface technique ou juridiction locale.
- Caractère Intemporel : Les droits patrimoniaux attachés aux soldes de compensation sont imprescriptibles, inaltérables par l'écoulement du temps et perpétuellement transmissibles aux héritiers et ayants droit.
- Caractère Extraterritorial : En vertu des traités communautaires (UEMOA, CEMAC, OHADA), les actifs numériques sont protégés contre toute saisie abusive ou expropriation extrajudiciaire sur l'ensemble des territoires.

3. ARTICLES DE RÉFÉRENCE :
- Article 2284 du Code civil : Garantie générale des obligations sur l'ensemble de l'actif patrimonial présent et à venir.
- Instruction N°008-05-2015 de la BCEAO : Cadre légal régissant l'émission et la circulation de monnaie électronique par les établissements de paiement.
- Instruction N°001-01-2024 de la BCEAO : Statut normatif des Fintechs, des services de paiement innovants et de l'interopérabilité des avoirs numériques.
- Règlement N°04/18/CEMAC/UMAC/COBAC : Réglementation bancaire et communautaire consacrant la protection des fonds des utilisateurs de services de paiement et la licéité des transferts dématérialisés.`;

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

          {/* Complete Legal Conclusion */}
          <div className="p-4 bg-[#0F172A] text-white border border-[#334155] space-y-2.5 text-[11px] leading-relaxed">
            <div className="flex items-center space-x-2 text-[#38BDF8] font-black uppercase text-xs">
              <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
              <span>{isFr ? "Conclusion Juridique & Inviolabilité des Actifs Certi-Pay" : "Legal Conclusion & Inviolability of Certi-Pay Assets"}</span>
            </div>
            <p className="text-slate-200">
              {isFr
                ? "Il résulte de l'articulation de l'Article 2284 du Code civil, des Instructions BCEAO N°008-05-2015 et N°001-01-2024 ainsi que du Règlement CEMAC/COBAC N°04/18, que toute unité de monnaie numérique émise, détenue ou transférée sur la plateforme CERTI-PAY constitue un bien patrimonial incorporel plein et entier. Ces actifs sont protégés contre toute dépréciation arbitraire, insusceptibles d'aliénation sans le consentement de leur titulaire, et jouissent de la protection juridique la plus étendue reconnue aux droits patrimoniaux dans l'ordre public financier international."
                : "Under Civil Code Art. 2284, BCEAO Guidelines 008-05-2015 & 001-01-2024, and CEMAC/COBAC Regulation 04/18, any digital currency held or transferred via CERTI-PAY constitutes a full incorporeal patrimonial asset, shielded against arbitrary confiscation and benefiting from maximum legal protection."}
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
