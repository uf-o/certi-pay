import React, { useState } from 'react';
import { Scale, FileText, CheckCircle2, Copy, Globe, Landmark, Shield, Award } from 'lucide-react';

export const CEMAC_LEGAL_EQUIVALENCE_FR = {
  title: "Équivalence Légale de Valeur : Monnaie Électronique et Billets de Banque (Zone CEMAC & Cameroun)",
  intro: "L'équivalence de valeur légale entre la monnaie électronique et les billets de banque dans la zone CEMAC (incluant le Cameroun) repose sur quatre textes juridiques majeurs qui garantissent la parité stricte, la remboursabilité à la valeur nominale et le pouvoir libératoire des paiements électroniques.",
  statutes: [
    {
      number: "1",
      badge: "RÈGLEMENT CEMAC / COBAC",
      title: "Le Règlement n° 04/18/CEMAC/UMAC/COBAC du 21 décembre 2018",
      description: "Ce texte fondamental relatif aux services de paiement dans la CEMAC consacre l'équivalence financière absolue entre la monnaie électronique et les espèces.",
      points: [
        {
          label: "La définition par l'équivalence de valeur",
          text: "Ce règlement définit la monnaie électronique comme une valeur monétaire stockée sous forme électronique, émise contre la remise de fonds d'un montant égal à la valeur monétaire émise. Un franc électronique est donc légalement la représentation directe d'un franc fiduciaire."
        },
        {
          label: "L'obligation légale de remboursement au pair",
          text: "Les prestataires de services de paiement ont l'obligation légale de rembourser, à tout moment et à la demande du détenteur, la valeur monétaire de la monnaie électronique détenue à sa valeur nominale (sans décote ni perte de valeur)."
        }
      ]
    },
    {
      number: "2",
      badge: "RÈGLEMENT CEMAC / CM",
      title: "Le Règlement n° 03/16/CEMAC/UMAC/CM du 21 décembre 2016",
      description: "Relatif aux systèmes, moyens et incidents de paiement, ce règlement donne aux instruments électroniques une force légale supérieure aux billets de banque pour les transactions importantes.",
      points: [
        {
          label: "La reconnaissance comme instrument de paiement officiel",
          text: "Ce texte classe la monnaie électronique et les paiements scripturaux parmi les moyens de paiement officiels reconnus dans l'espace communautaire, au même titre que le chèque ou le virement."
        },
        {
          label: "L'obligation de paiement scriptural (pouvoir libératoire imposé)",
          text: "Pour tout paiement supérieur à 500 000 FCFA (ou 1 000 000 FCFA entre particuliers non commerçants), la loi interdit le paiement en billets de banque et impose le recours aux moyens scripturaux ou électroniques."
        },
        {
          label: "La sanction en cas de refus",
          text: "Refuser un paiement scriptural ou électronique au profit d'espèces au-delà de ces seuils légaux expose le contrevenant à une amende fiscale égale à 5 % du montant de la transaction."
        }
      ]
    },
    {
      number: "3",
      badge: "INSTRUCTION BANQUE CENTRALE BEAC",
      title: "L'Instruction n° 001/GR/2018 de la BEAC",
      description: "Cette instruction relative à l'interopérabilité et l'interbancarité des systèmes de paiement monétique ancre la monnaie électronique dans le système monétaire officiel de la banque centrale.",
      points: [
        {
          label: "La compensation en monnaie centrale",
          text: "Toutes les opérations réalisées via les portemonnaies électroniques et applications mobiles sont compensées et réglées en Francs CFA directement à travers les livres de la BEAC. Cela confirme que la monnaie électronique circule dans le même circuit officiel que la monnaie fiduciaire."
        }
      ]
    },
    {
      number: "4",
      badge: "ARRÊTÉ MINISTÉRIEL CAMEROUN",
      title: "L'Arrêté n° 00000337/MINFI du 28 février 2024 (Cameroun)",
      description: "Au niveau national camerounais, cet arrêté du Ministère des Finances encadre l'activité des prestataires de services de paiement électronique.",
      points: [
        {
          label: "La propriété légale des fonds par l'utilisateur",
          text: "Ce texte réaffirme que les fonds logés sur les comptes de paiement électronique demeurent la propriété exclusive des clients et ne font pas partie du patrimoine de l'opérateur. Votre solde numérique bénéficie ainsi de la même protection patrimoniale que vos billets en coffre."
        }
      ]
    }
  ]
};

export const CEMAC_LEGAL_EQUIVALENCE_EN = {
  title: "Statutory Equivalence of Value: Electronic Money and Banknotes (CEMAC Zone & Cameroon)",
  intro: "The legal equivalence of value between electronic money and banknotes across the CEMAC zone (including Cameroon) is founded upon four major legal statutes guaranteeing strict parity, redeemability at face value, and the legal tender and debt-discharging power of electronic payments.",
  statutes: [
    {
      number: "1",
      badge: "CEMAC / COBAC REGULATION",
      title: "Regulation No. 04/18/CEMAC/UMAC/COBAC of 21 December 2018",
      description: "This foundational statute on payment services in the CEMAC zone establishes absolute financial equivalence between electronic money and cash.",
      points: [
        {
          label: "Definition by Equivalence of Value",
          text: "This regulation defines electronic money as monetary value stored electronically, issued upon receipt of funds of an amount equal to the monetary value issued. One electronic franc is therefore legally the direct representation of one fiat banknote franc."
        },
        {
          label: "Statutory Obligation of Redemption at Par",
          text: "Payment service providers are under a statutory obligation to redeem, at any time and upon request of the holder, the monetary value of electronic money held at its nominal face value (without any discount or diminution in value)."
        }
      ]
    },
    {
      number: "2",
      badge: "CEMAC / CM REGULATION",
      title: "Regulation No. 03/16/CEMAC/UMAC/CM of 21 December 2016",
      description: "Pertaining to payment systems, payment instruments, and payment incidents, this regulation confers upon electronic instruments a legal force superior to banknotes for major transactions.",
      points: [
        {
          label: "Recognition as an Official Payment Instrument",
          text: "This enactment classifies electronic money and book-entry cashless payments among the official payment instruments recognized within the community space, alongside checks and wire transfers."
        },
        {
          label: "Mandatory Cashless Settlement (Enforced Debt-Discharging Tender)",
          text: "For any payment exceeding 500,000 FCFA (or 1,000,000 FCFA between non-commercial private individuals), the law prohibits payment in banknotes and mandates the use of cashless book-entry or electronic instruments."
        },
        {
          label: "Penalty for Unlawful Refusal",
          text: "Refusing a cashless or electronic settlement in favor of banknotes beyond these statutory thresholds exposes the violator to a fiscal penalty equal to 5% of the transaction amount."
        }
      ]
    },
    {
      number: "3",
      badge: "BEAC CENTRAL BANK INSTRUCTION",
      title: "Instruction No. 001/GR/2018 of the BEAC",
      description: "This central bank instruction on the interoperability and interbank clearing of card and electronic payment systems anchors electronic money within the official monetary framework of the central bank.",
      points: [
        {
          label: "Central Bank Settlement",
          text: "All transactions executed via electronic wallets and mobile applications are cleared and settled in CFA Francs directly across the books of the BEAC. This confirms that electronic money circulates within the exact same official circuit as fiat currency."
        }
      ]
    },
    {
      number: "4",
      badge: "CAMEROON MINISTERIAL ORDER",
      title: "Ministerial Order No. 00000337/MINFI of 28 February 2024 (Cameroon)",
      description: "At the Cameroonian domestic level, this order of the Ministry of Finance regulates the operations of electronic payment service providers.",
      points: [
        {
          label: "Legal Ownership of Funds by the User",
          text: "This statute reaffirms that funds deposited into electronic payment accounts remain the exclusive personal property of the customers and do not form part of the operating entity's estate. Your digital balance thus benefits from the exact same patrimonial protection as cash banknotes stored in a vault."
        }
      ]
    }
  ]
};

interface Props {
  initialLang?: 'fr' | 'en';
  variant?: 'light' | 'bordered';
}

export const CemacLegalEquivalenceSection: React.FC<Props> = ({ initialLang = 'fr' }) => {
  const [lang, setLang] = useState<'fr' | 'en'>(initialLang);
  const [copied, setCopied] = useState(false);

  const data = lang === 'fr' ? CEMAC_LEGAL_EQUIVALENCE_FR : CEMAC_LEGAL_EQUIVALENCE_EN;

  const handleCopyFull = () => {
    const textToCopy = `=== ${data.title} ===\n\n${data.intro}\n\n` +
      data.statutes.map(s => `${s.number}. ${s.title}\n${s.description}\n` + s.points.map(p => `• ${p.label}: ${p.text}`).join('\n')).join('\n\n');
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-gradient-to-br from-white via-[#F8FAFC] to-[#EFF6FF] border-2 border-[#2563EB] shadow-sm p-4 sm:p-6 space-y-5 text-[#0F172A] font-sans">
      {/* Header bar with Language Toggle and Copy */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#CBD5E1] pb-3">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xs bg-[#2563EB] text-white flex items-center justify-center shrink-0 shadow-xs">
            <Scale className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-black uppercase tracking-wider text-[#2563EB] block">
              CADRE LÉGAL CEMAC & CAMEROUN • 4 TEXTES MAJEURS
            </span>
            <h3 className="text-sm sm:text-base font-display font-black text-[#0F172A] uppercase tracking-tight">
              {data.title}
            </h3>
          </div>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          {/* Dual language switch */}
          <div className="inline-flex border border-[#CBD5E1] bg-white p-0.5 rounded-xs font-mono text-[10px] font-bold">
            <button
              type="button"
              onClick={() => setLang('fr')}
              className={`px-2.5 py-1 transition-all cursor-pointer ${lang === 'fr' ? 'bg-[#2563EB] text-white' : 'text-[#64748B] hover:text-[#0F172A]'}`}
            >
              FRANÇAIS
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 transition-all cursor-pointer ${lang === 'en' ? 'bg-[#2563EB] text-white' : 'text-[#64748B] hover:text-[#0F172A]'}`}
            >
              ENGLISH
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyFull}
            className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-white hover:bg-slate-50 text-[#2563EB] border border-[#BFDBFE] font-mono text-[10px] font-black uppercase tracking-wider cursor-pointer shadow-2xs"
            title="Copier le texte juridique complet"
          >
            {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? (lang === 'fr' ? 'Copié !' : 'Copied!') : (lang === 'fr' ? 'Copier' : 'Copy')}</span>
          </button>
        </div>
      </div>

      {/* Introduction paragraph */}
      <div className="p-3.5 bg-white border-l-4 border-[#2563EB] shadow-xs text-xs sm:text-[13px] leading-relaxed text-[#1E293B]">
        <p className="font-medium">
          {data.intro}
        </p>
      </div>

      {/* 4 Statutes Grid */}
      <div className="space-y-4">
        {data.statutes.map((statute, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#CBD5E1] hover:border-[#2563EB] transition-colors p-4 shadow-2xs space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F1F5F9] pb-2">
              <div className="flex items-center space-x-2">
                <span className="w-6 h-6 rounded-full bg-[#1E293B] text-white font-mono font-black text-xs flex items-center justify-center shrink-0">
                  {statute.number}
                </span>
                <h4 className="font-display font-black text-xs sm:text-sm text-[#0F172A] tracking-tight">
                  {statute.title}
                </h4>
              </div>
              <span className="inline-block self-start sm:self-auto px-2 py-0.5 bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] text-[9px] font-mono font-black tracking-wider uppercase">
                {statute.badge}
              </span>
            </div>

            <p className="text-xs text-[#334155] italic leading-relaxed bg-[#F8FAFC] p-2.5 border border-[#E2E8F0]">
              {statute.description}
            </p>

            <div className="space-y-2.5 pt-1">
              {statute.points.map((point, pIdx) => (
                <div key={pIdx} className="flex items-start gap-2.5 text-xs text-[#1E293B] leading-relaxed">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-1.5 shrink-0" />
                  <div>
                    <strong className="text-[#0F172A] font-bold block sm:inline mr-1">
                      {point.label} :
                    </strong>
                    <span className="text-[#334155]">{point.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Statutory Footer with badges */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#CBD5E1] text-[10px] font-mono text-[#64748B]">
        <div className="flex items-center space-x-3 flex-wrap gap-y-1">
          <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            {lang === 'fr' ? 'Parité Stricte 1:1 Garantie' : 'Strict 1:1 Parity Guaranteed'}
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1 font-bold text-[#2563EB]">
            <Shield className="w-3.5 h-3.5 text-[#2563EB]" />
            {lang === 'fr' ? 'Remboursabilité au Pair' : 'Redemption at Par Enforced'}
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1 font-bold text-slate-800">
            <Award className="w-3.5 h-3.5 text-slate-700" />
            {lang === 'fr' ? 'Pouvoir Libératoire Légal' : 'Statutory Debt-Discharging Tender'}
          </span>
        </div>

        <div className="text-[9px] text-[#475569] italic">
          {lang === 'fr' ? 'Droit public financier CEMAC • BEAC • COBAC • MINFI Cameroun' : 'CEMAC Public Financial Law • BEAC • COBAC • Cameroon MINFI'}
        </div>
      </div>
    </div>
  );
};
