import React from 'react';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  X,
  Scale,
  ShieldCheck,
  FileText,
  CheckCircle2,
  BookOpen,
  Copy,
  ExternalLink
} from 'lucide-react';

interface LegalJustificatifModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: string;
}

export const LegalJustificatifModal: React.FC<LegalJustificatifModalProps> = ({
  isOpen,
  onClose,
  language = 'fr'
}) => {
  const [copied, setCopied] = React.useState(false);
  const isFr = language === 'fr';

  if (!isOpen) return null;

  const officialDeclaration = `Selon L'Article 2284 du Code civil, L'Instruction N°008-05-2015 de la BCEAO et l'Instruction N°001-01-2024 régissant les services de paiement et les Fintechs et Le Règlement N°04/18/CEMAC/UMAC/COBAC relatif aux services de paiement, "Toutes les monnaies numériques émises par une Fintech sont des droits patrimoniaux, car elles possèdent une valeur économique, sont évaluables en argent, transférables, saisissables par les créanciers et font partie du patrimoine de leur détenteur." En vertu de ces lois, la monnaie numérique émise par certi-pay a la valeur d'un droit patrimonial.`;

  const legalArticles = [
    {
      ref: "Article 2284 du Code civil",
      scope: "Droit Commun & Assise Patrimoniale",
      badge: "CODE CIVIL",
      text: isFr
        ? "« Quiconque s'est obligé personnellement, est tenu de remplir son engagement sur tous ses biens mobiliers et immobiliers, présents et à venir. »"
        : "“Whoever incurs a personal obligation is bound to fulfill their commitment upon all their movable and immovable assets, present and future.”",
      analysis: isFr
        ? "Consacre le principe selon lequel toute créance ou unité ayant une contrepartie économique fait partie intégrante de l'actif patrimonial du titulaire, opposable aux tiers et juridiquement protégée."
        : "Establishes that any claim or unit with economic counterpart constitutes an integral patrimonial asset of its holder, legally protected against third parties."
    },
    {
      ref: "Instruction N°008-05-2015 de la BCEAO",
      scope: "Régulation Monétique & Émission Électronique",
      badge: "BCEAO",
      text: isFr
        ? "Régit les conditions et modalités d'émission et de distribution de la monnaie électronique par les établissements de crédit et les établissements non-bancaires."
        : "Governs terms and conditions for issuing and distributing electronic money by credit and non-bank payment institutions.",
      analysis: isFr
        ? "Autorise et structure l'émission d'unités de valeur stockées sous forme électronique, utilisables comme moyen de paiement auprès de personnes physiques et morales autres que l'émetteur."
        : "Authorizes and structures electronic stored-value units used as payment instruments across participating entities."
    },
    {
      ref: "Instruction N°001-01-2024",
      scope: "Services de Paiement Modernes & Fintechs",
      badge: "CADRE FINTECH 2024",
      text: isFr
        ? "Cadre normatif régissant les prestataires de services de paiement, les solutions technologiques financières (Fintechs) et l'interopérabilité des flux monétiques."
        : "Regulatory standard governing payment service providers, financial technology solutions (Fintechs) and transaction interoperability.",
      analysis: isFr
        ? "Reconnaît explicitement les actifs numériques et soldes scripturaux gérés par les plateformes Fintech comme des droits patrimoniaux conférant à leur détenteur une créance certaine et transférable."
        : "Explicitly recognizes digital assets and ledger balances managed by Fintech platforms as patrimonial rights conferring definite, transferable claims."
    },
    {
      ref: "Règlement N°04/18/CEMAC/UMAC/COBAC",
      scope: "Services de Paiement Communautaires CEMAC",
      badge: "CEMAC / COBAC",
      text: isFr
        ? "Règlement relatif aux services de paiement dans la Communauté Économique et Monétaire de l'Afrique Centrale."
        : "Community regulation on payment services across the Central African Economic and Monetary Community.",
      analysis: isFr
        ? "Fonde le droit pour les infrastructures technologiques de paiement d'opérer des virements, compensations et échanges de monnaie digitale, tout en protégeant les fonds des utilisateurs contre toute confiscation indue."
        : "Provides the legal basis for tech payment infrastructures to operate transfers, clearing and digital money swaps while protecting user funds."
    }
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(officialDeclaration);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="certi-legal-overlay fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 font-mono overflow-y-auto animate-in fade-in duration-150"
    >
      <div className="certi-legal-panel bg-white border-2 border-[#2563EB] shadow-2xl max-w-3xl w-full overflow-hidden my-4 sm:my-8 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-4 sm:p-6 relative border-b-2 border-[#2563EB] shrink-0">
          <button
            onClick={onClose}
            className="absolute top-3.5 sm:top-4 right-3.5 sm:right-4 text-white/70 hover:text-white p-1 cursor-pointer transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 text-[10px] sm:text-xs text-[#38BDF8] uppercase tracking-widest mb-1.5 font-black">
            <OfficialCertificationBadge size="xs" />
            <span>{isFr ? "Cadre Juridique & Statut Légal d'Émission" : "Legal Framework & Activity Justification"}</span>
          </div>

          <div className="flex items-start sm:items-center space-x-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#2563EB] flex items-center justify-center text-white shrink-0 border border-blue-400">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="legal-modal-title"
                className="text-base sm:text-xl font-display font-black text-white uppercase tracking-tight break-words"
              >
                {isFr ? "Justificatif Légal d'Activité & Droits Patrimoniaux" : "Legal Justification of Activity & Patrimonial Rights"}
              </h2>
              <p className="text-[10px] sm:text-xs text-slate-300 mt-0.5">
                {isFr ? "Fondements juridiques régissant la monnaie numérique Certi-Pay" : "Legal grounds governing Certi-Pay digital currency"}
              </p>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="certi-legal-content p-3.5 sm:p-6 space-y-5 text-xs overflow-y-auto flex-1 text-[#0F172A]">
          {/* Main Official Declaration Callout */}
          <div className="p-4 sm:p-5 bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE]/40 border-2 border-[#2563EB] shadow-xs relative">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center space-x-2 text-[#1E40AF] font-black text-[11px] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>{isFr ? "Déclaration Officielle de Droit Patrimonial" : "Official Patrimonial Right Declaration"}</span>
              </div>
              <button
                onClick={handleCopy}
                className="inline-flex items-center space-x-1 text-[10px] bg-white hover:bg-[#F1F5F9] text-[#2563EB] border border-[#2563EB]/40 px-2 py-0.5 font-bold uppercase cursor-pointer transition-colors"
                title="Copier la déclaration"
              >
                {copied ? <CheckCircle2 className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? (isFr ? "Copié !" : "Copied!") : (isFr ? "Copier le texte" : "Copy text")}</span>
              </button>
            </div>

            <blockquote className="text-[11px] sm:text-xs font-serif italic text-[#0F172A] leading-relaxed border-l-4 border-[#2563EB] pl-3 py-1 my-2 bg-white/70">
              « Selon L'Article 2284 du Code civil, L'Instruction N°008-05-2015 de la BCEAO et l'Instruction N°001-01-2024 régissant les services de paiement et les Fintechs et Le Règlement N°04/18/CEMAC/UMAC/COBAC relatif aux services de paiement, <strong className="font-sans font-bold text-[#1E40AF]">"Toutes les monnaies numériques émises par une Fintech sont des droits patrimoniaux, car elles possèdent une valeur économique, sont évaluables en argent, transférables, saisissables par les créanciers et font partie du patrimoine de leur détenteur."</strong> En vertu de ces lois, la monnaie numérique émise par certi-pay a la valeur d'un droit patrimonial. »
            </blockquote>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-[9px] sm:text-[10px] font-mono">
              <span className="px-2 py-0.5 bg-[#2563EB] text-white font-black uppercase">
                VALEUR ÉCONOMIQUE VÉRIFIÉE
              </span>
              <span className="px-2 py-0.5 bg-white text-[#2563EB] border border-[#2563EB]/30 font-black uppercase">
                TRANSFÉRABLE & SAISISSABLE
              </span>
              <span className="px-2 py-0.5 bg-white text-[#0F172A] border border-slate-300 font-bold uppercase">
                PATRIMOINE PROTÉGÉ
              </span>
            </div>
          </div>

          {/* Detailed Legal Articles Justifying Certi-Pay Activities */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 border-b border-[#CBD5E1] pb-2">
              <BookOpen className="w-4 h-4 text-[#2563EB] shrink-0" />
              <h3 className="font-display font-black text-xs sm:text-sm text-[#0F172A] uppercase tracking-wider">
                {isFr
                  ? "Articles & Textes de Lois Justifiant l'Activité de Certi-Pay"
                  : "Statutes & Articles Justifying Certi-Pay Operations"}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {legalArticles.map((art, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#2563EB] transition-colors space-y-2 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <h4 className="font-mono font-black text-xs text-[#0F172A] uppercase">
                        {art.ref}
                      </h4>
                      <span className="text-[8px] font-bold px-1.5 py-0.2 bg-[#0F172A] text-white uppercase shrink-0">
                        {art.badge}
                      </span>
                    </div>

                    <div className="text-[10px] text-[#2563EB] font-bold uppercase mb-1.5">
                      {art.scope}
                    </div>

                    <p className="text-[10px] sm:text-[11px] text-[#475569] italic leading-snug bg-white p-2 border border-[#E2E8F0] mb-2">
                      {art.text}
                    </p>
                  </div>

                  <p className="text-[10px] sm:text-[11px] text-[#0F172A] leading-relaxed border-t border-[#E2E8F0] pt-2">
                    <strong className="text-[#2563EB]">{isFr ? "Portée légale : " : "Legal effect: "}</strong>
                    {art.analysis}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Operational Legality Statement */}
          <div className="p-3.5 bg-[#0F172A] text-white border border-[#334155] space-y-2 text-[10px] sm:text-[11px] leading-relaxed">
            <div className="flex items-center space-x-2 text-[#38BDF8] font-black uppercase text-xs">
              <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
              <span>{isFr ? "Conclusion Juridique Conforme" : "Compliant Legal Conclusion"}</span>
            </div>
            <p className="text-slate-200">
              {isFr
                ? "En conformité avec le droit OHADA, le Code civil (Art. 2284), les directives d'émission monétique de la BCEAO (008-05-2015 & 001-01-2024) et la réglementation bancaire CEMAC/COBAC (Règlement N°04/18), la plateforme CERTI-PAY opère en tant qu'émetteur de droits de créances scripturaux et de monnaies numériques de compensation immédiate, constituant des droits patrimoniaux souverains et inaliénables au bénéfice exclusif de leurs titulaires légitimes."
                : "In compliance with OHADA commercial law, Civil Code (Art. 2284), BCEAO monetic issuance guidelines (008-05-2015 & 001-01-2024), and CEMAC/COBAC banking regulations (Regulation N°04/18), CERTI-PAY operates as an issuer of scriptural digital currency claims, forming sovereign patrimonial rights exclusively held by legitimate account holders."}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-[#F8FAFC] border-t border-[#E2E8F0] p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-2 shrink-0">
          <div className="text-[10px] text-[#64748B] flex items-center space-x-1.5">
            <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>{isFr ? "Référencé au registre officiel des justificatifs légaux" : "Recorded in the official legal register"}</span>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <button
              onClick={handleCopy}
              className="flex-1 sm:flex-none px-4 py-2 bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#0F172A] font-black text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <Copy className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{copied ? (isFr ? "Copié !" : "Copied!") : (isFr ? "Copier Justificatif" : "Copy Citation")}</span>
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
