import React, { useState } from 'react';
import { Scale, CheckCircle2, Copy } from 'lucide-react';

export const CEMAC_LEGAL_EQUIVALENCE_FR = {
  title: "Équivalence Légale de Valeur : Monnaie Électronique et Billets de Banque (Zone CEMAC & Cameroun)",
  intro:
    "L'équivalence de valeur légale entre la monnaie électronique et les billets de banque dans la zone CEMAC (incluant le Cameroun) repose sur quatre textes juridiques majeurs qui garantissent la parité stricte, la remboursabilité à la valeur nominale et le pouvoir libératoire des paiements électroniques.",
  statutes: [
    {
      number: "1",
      badge: "RÈGLEMENT CEMAC / COBAC",
      title: "Le Règlement n° 04/18/CEMAC/UMAC/COBAC du 21 décembre 2018",
      description:
        "Ce texte fondamental relatif aux services de paiement dans la CEMAC consacre l'équivalence financière absolue entre la monnaie électronique et les espèces.",
      points: [
        {
          label: "La définition par l'équivalence de valeur",
          text:
            "Ce règlement définit la monnaie électronique comme une valeur monétaire stockée sous forme électronique, émise contre la remise de fonds d'un montant égal à la valeur monétaire émise. Un franc électronique est donc légalement la représentation directe d'un franc fiduciaire."
        },
        {
          label: "L'obligation légale de remboursement au pair",
          text:
            "Les prestataires de services de paiement ont l'obligation légale de rembourser, à tout moment et à la demande du détenteur, la valeur monétaire de la monnaie électronique détenue à sa valeur nominale (sans décote ni perte de valeur)."
        }
      ]
    },
    {
      number: "2",
      badge: "RÈGLEMENT CEMAC / CM",
      title: "Le Règlement n° 03/16/CEMAC/UMAC/CM du 21 décembre 2016",
      description:
        "Relatif aux systèmes, moyens et incidents de paiement, ce règlement donne aux instruments électroniques une force légale supérieure aux billets de banque pour les transactions importantes.",
      points: [
        {
          label: "La reconnaissance comme instrument de paiement officiel",
          text:
            "Ce texte classe la monnaie électronique et les paiements scripturaux parmi les moyens de paiement officiels reconnus dans l'espace communautaire, au même titre que le chèque ou le virement."
        },
        {
          label: "L'obligation de paiement scriptural (pouvoir libératoire imposé)",
          text:
            "Pour tout paiement supérieur à 500 000 FCFA (ou 1 000 000 FCFA entre particuliers non commerçants), la loi interdit le paiement en billets de banque et impose le recours aux moyens scripturaux ou électroniques."
        },
        {
          label: "La sanction en cas de refus",
          text:
            "Refuser un paiement scriptural ou électronique au profit d'espèces au-delà de ces seuils légaux expose le contrevenant à une amende fiscale égale à 5 % du montant de la transaction."
        }
      ]
    },
    {
      number: "3",
      badge: "INSTRUCTION BANQUE CENTRALE BEAC",
      title: "L'Instruction n° 001/GR/2018 de la BEAC",
      description:
        "Cette instruction relative à l'interopérabilité et l'interbancarité des systèmes de paiement monétique ancre la monnaie électronique dans le système monétaire officiel de la banque centrale.",
      points: [
        {
          label: "La compensation en monnaie centrale",
          text:
            "Toutes les opérations réalisées via les portemonnaies électroniques et applications mobiles sont compensées et réglées en Francs CFA directement à travers les livres de la BEAC. Cela confirme que la monnaie électronique circule dans le même circuit officiel que la monnaie fiduciaire."
        }
      ]
    },
    {
      number: "4",
      badge: "ARRÊTÉ MINISTÉRIEL CAMEROUN",
      title: "L'Arrêté n° 00000337/MINFI du 28 février 2024 (Cameroun)",
      description:
        "Au niveau national camerounais, cet arrêté du Ministère des Finances encadre l'activité des prestataires de services de paiement électronique.",
      points: [
        {
          label: "La propriété légale des fonds par l'utilisateur",
          text:
            "Ce texte réaffirme que les fonds logés sur les comptes de paiement électronique demeurent la propriété exclusive des clients et ne font pas partie du patrimoine de l'opérateur. Votre solde numérique bénéficie ainsi de la même protection patrimoniale que vos billets en coffre."
        }
      ]
    }
  ]
};

export const CEMAC_LEGAL_EQUIVALENCE_EN = {
  title: "Statutory Equivalence of Value: Electronic Money and Banknotes (CEMAC Zone & Cameroon)",
  intro:
    "The legal equivalence of value between electronic money and banknotes across the CEMAC zone (including Cameroon) is founded upon four major legal statutes guaranteeing strict parity, redeemability at face value, and the legal tender and debt-discharging power of electronic payments.",
  statutes: [
    {
      number: "1",
      badge: "CEMAC / COBAC REGULATION",
      title: "Regulation No. 04/18/CEMAC/UMAC/COBAC of 21 December 2018",
      description:
        "This foundational statute on payment services in the CEMAC zone establishes absolute financial equivalence between electronic money and cash.",
      points: [
        {
          label: "Definition by Equivalence of Value",
          text:
            "This regulation defines electronic money as monetary value stored electronically, issued upon receipt of funds of an amount equal to the monetary value issued. One electronic franc is therefore legally the direct representation of one fiat banknote franc."
        },
        {
          label: "Statutory Obligation of Redemption at Par",
          text:
            "Payment service providers are under a statutory obligation to redeem, at any time and upon request of the holder, the monetary value of electronic money held at its nominal face value (without any discount or diminution in value)."
        }
      ]
    },
    {
      number: "2",
      badge: "CEMAC / CM REGULATION",
      title: "Regulation No. 03/16/CEMAC/UMAC/CM of 21 December 2016",
      description:
        "Pertaining to payment systems, payment instruments, and payment incidents, this regulation confers upon electronic instruments a legal force superior to banknotes for major transactions.",
      points: [
        {
          label: "Recognition as an Official Payment Instrument",
          text:
            "This enactment classifies electronic money and book-entry cashless payments among the official payment instruments recognized within the community space, alongside checks and wire transfers."
        },
        {
          label: "Mandatory Cashless Settlement (Enforced Debt-Discharging Tender)",
          text:
            "For any payment exceeding 500,000 FCFA (or 1,000,000 FCFA between non-commercial private individuals), the law prohibits payment in banknotes and mandates the use of cashless book-entry or electronic instruments."
        },
        {
          label: "Penalty for Unlawful Refusal",
          text:
            "Refusing a cashless or electronic settlement in favor of banknotes beyond these statutory thresholds exposes the violator to a fiscal penalty equal to 5% of the transaction amount."
        }
      ]
    },
    {
      number: "3",
      badge: "BEAC CENTRAL BANK INSTRUCTION",
      title: "Instruction No. 001/GR/2018 of the BEAC",
      description:
        "This central bank instruction on the interoperability and interbank clearing of card and electronic payment systems anchors electronic money within the official monetary framework of the central bank.",
      points: [
        {
          label: "Central Bank Settlement",
          text:
            "All transactions executed via electronic wallets and mobile applications are cleared and settled in CFA Francs directly across the books of the BEAC. This confirms that electronic money circulates within the exact same official circuit as fiat currency."
        }
      ]
    },
    {
      number: "4",
      badge: "CAMEROON MINISTERIAL ORDER",
      title: "Ministerial Order No. 00000337/MINFI of 28 February 2024 (Cameroon)",
      description:
        "At the Cameroonian domestic level, this order of the Ministry of Finance regulates the operations of electronic payment service providers.",
      points: [
        {
          label: "Legal Ownership of Funds by the User",
          text:
            "This statute reaffirms that funds deposited into electronic payment accounts remain the exclusive personal property of the customers and do not form part of the operating entity's estate. Your digital balance thus benefits from the exact same patrimonial protection as cash banknotes stored in a vault."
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
    const textToCopy =
      `=== ${data.title} ===\n\n${data.intro}\n\n` +
      data.statutes
        .map(
          (s) =>
            `${s.number}. ${s.title}\n${s.description}\n` +
            s.points.map((p) => `• ${p.label}: ${p.text}`).join('\n')
        )
        .join('\n\n');
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-white border border-[#E2E8F0] p-5 sm:p-7 space-y-6 text-[#0F172A] font-sans">
      {/* Header bar with Language Toggle and Copy */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5">
        <div className="space-y-1.5 min-w-0">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB] flex items-center gap-2">
            <Scale className="w-4 h-4 shrink-0" />
            <span>
              {lang === 'fr'
                ? 'Cadre légal CEMAC & Cameroun · 4 textes majeurs'
                : 'CEMAC & Cameroon Legal Framework · 4 Key Statutes'}
            </span>
          </div>
          <h4 className="text-lg sm:text-xl font-sans font-bold text-[#0F172A] normal-case tracking-tight leading-snug">
            {data.title}
          </h4>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex border border-[#CBD5E1] bg-[#F8FAFC] p-0.5 font-mono text-xs font-bold">
            <button
              type="button"
              onClick={() => setLang('fr')}
              className={`min-h-[36px] px-3 py-1 transition-colors cursor-pointer ${
                lang === 'fr' ? 'bg-[#2563EB] text-white' : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`min-h-[36px] px-3 py-1 transition-colors cursor-pointer ${
                lang === 'en' ? 'bg-[#2563EB] text-white' : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyFull}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#2563EB] border border-[#CBD5E1] font-mono text-xs font-bold uppercase cursor-pointer transition-colors"
            title={lang === 'fr' ? 'Copier le texte juridique complet' : 'Copy full legal text'}
          >
            {copied ? <CheckCircle2 className="w-4 h-4 text-[#2563EB]" /> : <Copy className="w-4 h-4 text-[#2563EB]" />}
            <span>{copied ? (lang === 'fr' ? 'Copié' : 'Copied') : lang === 'fr' ? 'Copier' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Introduction */}
      <p className="text-sm sm:text-[15px] leading-[1.7] text-[#1E293B] border-b border-[#F1F5F9] pb-5 max-w-[70ch]">
        {data.intro}
      </p>

      {/* 4 Statutes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {data.statutes.map((statute, idx) => (
          <article
            key={idx}
            className="bg-[#F8FAFC] border border-[#E2E8F0] p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#64748B]">
                <span className="font-bold text-[#2563EB] tabular-nums">0{statute.number}.</span>
                <span className="uppercase tracking-wider">{statute.badge}</span>
              </div>

              <h5 className="font-sans font-bold text-[15px] sm:text-base text-[#0F172A] normal-case tracking-tight leading-snug">
                {statute.title}
              </h5>

              <p className="text-sm text-[#334155] leading-[1.65]">{statute.description}</p>
            </div>

            <div className="space-y-3 pt-3.5 border-t border-[#E2E8F0]">
              {statute.points.map((point, pIdx) => (
                <div key={pIdx} className="text-[13.5px] sm:text-sm leading-[1.65] text-[#334155]">
                  <strong className="text-[#0F172A] font-semibold block mb-0.5">{point.label}</strong>
                  <span>{point.text}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Statutory Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-[#E2E8F0] text-xs sm:text-[13px] text-[#64748B]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-medium text-[#0F172A]">
          <span>{lang === 'fr' ? 'Parité stricte 1:1 garantie' : 'Strict 1:1 parity guaranteed'}</span>
          <span className="text-[#CBD5E1]">·</span>
          <span>{lang === 'fr' ? 'Remboursabilité au pair' : 'Redemption at par enforced'}</span>
          <span className="text-[#CBD5E1]">·</span>
          <span>{lang === 'fr' ? 'Pouvoir libératoire légal' : 'Statutory debt-discharging tender'}</span>
        </div>
        <span className="font-mono text-[11px] text-[#64748B]">
          {lang === 'fr'
            ? 'CEMAC · BEAC · COBAC · MINFI Cameroun'
            : 'CEMAC · BEAC · COBAC · Cameroon MINFI'}
        </span>
      </div>
    </div>
  );
};
