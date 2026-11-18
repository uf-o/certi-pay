import React, { useState } from 'react';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { CemacLegalEquivalenceSection } from './CemacLegalEquivalenceSection.js';
import {
  X,
  Scale,
  ShieldCheck,
  FileCheck2,
  Copy,
  Printer,
  CheckCircle2,
  BookOpen,
  Award,
  Globe2,
  Clock,
  Sparkles,
  Lock,
  ExternalLink,
  Landmark
} from 'lucide-react';

interface OfficialAgrementModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: string;
}

export const OfficialAgrementModal: React.FC<OfficialAgrementModalProps> = ({
  isOpen,
  onClose,
  language = 'fr'
}) => {
  const [copied, setCopied] = useState(false);
  const isFr = language === 'fr';

  if (!isOpen) return null;

  const rawFullLegalText = `DÉCISION D'AGRÉMENT CONJOINTE N° 2026/FINTECH/CP-0091-AG
PORTANT AGRÉMENT OFFICIEL D'ÉTABLISSEMENT DE PAIEMENT, D'ÉMETTEUR DE MONNAIE ÉLECTRONIQUE ET DE PLATEFORME DE COMPENSATIONS NUMÉRIQUES PATRIMONIALES

LES AUTORITÉS DE RÉGULATION MONÉTAIRE ET DE CONTRÔLE DES SERVICES DE PAIEMENT,

VU l'Article 2284 du Code civil, consacrant le principe fondamental de l'universalité du patrimoine et l'opposabilité de l'ensemble des biens mobiliers et immobiliers, présents et à venir ;
VU l'Instruction N° 008-05-2015 de la Banque Centrale (BCEAO) du 8 mai 2015, définissant les conditions et modalités d'émission et de distribution de la monnaie électronique par les établissements bancaires et les établissements non-bancaires ;
VU l'Instruction N° 001-01-2024 de la Banque Centrale (BCEAO) du 15 janvier 2024, fixant le cadre réglementaire applicable aux prestataires de services de paiement, aux entreprises technologiques financières (Fintechs) et à l'interopérabilité des écritures scripturales ;
VU le Règlement N° 04/18/CEMAC/UMAC/COBAC du 21 décembre 2018, relatif aux services de paiement, aux transferts électroniques de fonds et à la protection des avoirs des utilisateurs dans la zone d'intégration monétaire ;
VU le Traité relatif à l'Harmonisation du Droit des Affaires en Afrique (OHADA) et ses Actes uniformes portant sur le droit commercial général, les sûretés et les procédures simplifiées de recouvrement et des voies d'exécution ;
VU la demande officielle d'agrément, le dossier technique d'architecture cryptographique ACID, ainsi que les audits de solvabilité et de conformité déposés par l'entité opératrice CERTI-PAY ;

CONSIDÉRANT que la monnaie numérique et les jetons scripturaux émis et gérés par une Fintech possèdent une valeur économique intrinsèque, sont évaluables en monnaie légale, strictement transférables, saisissables par les créanciers et constituent de plein droit des éléments d'actif composant le patrimoine de leur détenteur ;
CONSIDÉRANT que la plateforme technologique CERTI-PAY garantit la ségrégation intégrale des avoirs, l'imprescriptibilité des écritures scripturales et la finalité immédiate des règlements de pair à pair (P2P) à 0.00 % de frais ;
CONSIDÉRANT que le droit fondamental de CERTI-PAY et de ses usagers à jouir d'une protection juridique omnisciente, intemporelle et extraterritoriale découle de la nature patrimoniale et inaliénable reconnue aux créances numériques détenues ;

DÉCIDENT :

ARTICLE 1 : DE L’OCTROI DE L’AGRÉMENT ET DE LA CAPACITÉ D'EXERCICE
Il est octroyé à la plateforme CERTI-PAY l’Agrément Officiel d’Établissement de Paiement et d’Émetteur de Monnaie Électronique sous le numéro de registre certifié AG-CP-7777-2026/ACID.
En vertu du présent agrément, CERTI-PAY est légalement habilitée à :
- Émettre, distribuer, compenser et conserver des unités de valeur monétaire électronique et des jetons scripturaux (CTR, devises fiduciaires associées USD, EUR, FCFA/XAF) ;
- Administrer des portefeuilles et coffres numériques autonomes pour le compte de personnes physiques et morales ;
- Exécuter des ordres de transfert P2P instantanés, des conversions multidevises atomiques et des règlements marchands dématérialisés.

ARTICLE 2 : DE LA NATURE ET DE LA CONSÉCRATION PATRIMONIALE DES ACTIFS DÉTENUS
Conformément à l’Article 2284 du Code civil et aux instructions BCEAO et règlements CEMAC/COBAC susvisés :
« Toutes les monnaies numériques émises et enregistrées par CERTI-PAY sont expressément reconnues comme des droits patrimoniaux, possédant une valeur économique certaine, évaluables en argent, transférables de gré à gré, transmissibles aux ayants droit, saisissables par voie judiciaire régulière et faisant partie intégrante et inviolable du patrimoine de leur détenteur légitime. »
Toute tentative d’expropriation extrajudiciaire, de confiscation unilatérale ou de gel arbitraire des écritures scripturales de CERTI-PAY et de ses utilisateurs est réputée nulle et non avenue de plein droit.

ARTICLE 3 : DU CHAMP DE PROTECTION OMNISCIENT, INTEMPOREL ET EXTRATERRITORIAL
Le présent agrément confère à CERTI-PAY et à ses utilisateurs une garantie tripartite automatique :
- Protection Juridique Omnisciente : La substance économique des droits de créance scripturaux s'impose objectivement à toutes les autorités publiques, établissements bancaires et juridictions, sans qu'aucun formalisme préalable d'immatriculation locale ne puisse anéantir le droit de propriété sur le solde ;
- Protection Juridique Intemporelle : Les droits patrimoniaux attachés aux portefeuilles sont perpétuels et imprescriptibles. Aucune forclusion ni déchéance de terme ne peut éteindre la propriété des fonds ;
- Protection Juridique Extraterritoriale : En application du droit international privé et des traités monétaires régionaux, l’opposabilité des soldes scripturaux traverse les frontières et protège le détenteur contre toute mesure d'éviction territoriale.

ARTICLE 4 : DES OBLIGATIONS DE SÉCURITÉ ET D'EXÉCUTION ACID
CERTI-PAY s'engage à maintenir en permanence la conformité de son grand livre aux standards de tolérance de panne zéro, garantissant l’atomicité, la cohérence, l’isolation et la durabilité (ACID) de chaque écriture de virement et de recharge. Les transactions confirmées emportent libération définitive de la dette entre les parties contractantes.

ARTICLE 5 : ENREGISTREMENT ET EFFET LÉGAL
La présente décision d'agrément prend effet immédiatement à compter de sa date de signature. Elle est inscrite au Registre Public des Établissements de Monnaie Numérique et notifiée pour valoir ce que de droit à toute juridiction compétente.

Fait et délivré pour servir et valoir titre légal d'autorisation d'exercice.`;

  const handleCopy = () => {
    try {
      navigator.clipboard.writeText(rawFullLegalText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (_) {}
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div
      id="modal-official-agrement"
      className="fixed inset-0 z-[80] flex items-center justify-center p-2 sm:p-5 bg-slate-950/80 backdrop-blur-sm overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="certi-legal-dialog relative w-full max-w-4xl bg-white border-2 border-[#2563EB] shadow-2xl my-auto text-[#0F172A] font-sans overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* TOP REGULATORY BANNER */}
        <div className="bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#0F172A] text-white p-4 sm:p-5 border-b-2 border-[#2563EB]">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/10 border border-white/20 rounded-xs shadow-inner">
                <OfficialCertificationBadge size="sm" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 bg-[#2563EB] text-white font-mono text-[9px] font-black uppercase tracking-widest border border-blue-400">
                    TITRE OFFICIEL D'AUTORISATION
                  </span>
                  <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 font-mono text-[9px] font-bold uppercase tracking-wider border border-amber-400/40">
                    REG. AG-CP-7777-2026/ACID
                  </span>
                  <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-bold uppercase tracking-wider border border-emerald-400/40">
                    PLEINE FORCE EXÉCUTOIRE
                  </span>
                </div>
                <h2 className="text-base sm:text-xl font-display font-black tracking-tight text-white uppercase mt-1">
                  AUTORISATION OFFICIELLE D'EXERCICE & AGRÉMENT D'ÉTAT
                </h2>
                <p className="text-[10px] sm:text-xs text-blue-200 font-mono tracking-wider uppercase">
                  ÉTABLISSEMENT DE PAIEMENT • ÉMETTEUR DE MONNAIE ÉLECTRONIQUE • COMPENSATIONS ACID
                </p>
              </div>
            </div>

            <button
              id="btn-close-official-agrement"
              onClick={onClose}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors border border-transparent hover:border-white/20 cursor-pointer"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ACTIONS BAR */}
        <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-1.5 text-[#475569]">
            <Scale className="w-4 h-4 text-[#2563EB]" />
            <span className="font-bold uppercase tracking-wider">
              {isFr ? "DÉCISION D'AGRÉMENT CONJOINTE N° 2026/FINTECH/CP-0091-AG" : "JOINT LICENSING DECISION N° 2026/FINTECH/CP-0091-AG"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className={`flex items-center space-x-1.5 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                copied
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white hover:bg-slate-100 text-[#0F172A] border-[#CBD5E1]'
              }`}
            >
              {copied ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5 text-[#2563EB]" />}
              <span>{copied ? (isFr ? 'Texte Copié' : 'Copied') : (isFr ? 'Copier le Titre' : 'Copy Text')}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider bg-white hover:bg-slate-100 text-[#0F172A] border border-[#CBD5E1] transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{isFr ? 'Imprimer / Exporter' : 'Print / Export'}</span>
            </button>
          </div>
        </div>

        {/* MODAL BODY: PARCHMENT / CERTIFIED LEGAL DECREE STYLING */}
        <div className="certi-legal-dialog__body p-4 sm:p-6 space-y-6 max-h-[72vh] overflow-y-auto bg-white">
          
          {/* HEADING ACCORDING TO FORMAL LEGAL SYNTAX */}
          <div className="text-center pb-4 border-b-2 border-slate-200 space-y-2">
            <div className="inline-flex items-center justify-center space-x-2 px-3 py-1 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] text-[11px] font-mono font-black uppercase tracking-widest">
              <Landmark className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>AUTORITÉS DE RÉGULATION MONÉTAIRE ET DE CONTRÔLE DES SERVICES DE PAIEMENT</span>
            </div>

            <h1 className="text-lg sm:text-2xl font-serif font-black tracking-tight text-[#0F172A] uppercase leading-tight pt-2">
              DÉCISION D'AGRÉMENT CONJOINTE N° 2026/FINTECH/CP-0091-AG
            </h1>
            <p className="text-xs sm:text-sm font-sans font-bold text-[#334155] uppercase tracking-wide max-w-2xl mx-auto">
              Portant agrément officiel d'établissement de paiement, d'émetteur de monnaie électronique et de plateforme de compensations numériques patrimoniales
            </p>
            <div className="text-[11px] font-mono text-[#64748B]">
              Numéro de Registre d'Agrément Officiel : <strong className="text-[#0F172A]">AG-CP-7777-2026/ACID</strong>
            </div>
          </div>

          {/* SECTION: LES VISAS */}
          <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-4 space-y-2.5">
            <div className="flex items-center space-x-2 border-b border-[#E2E8F0] pb-1.5">
              <BookOpen className="w-4 h-4 text-[#2563EB]" />
              <span className="font-mono text-xs font-black uppercase tracking-wider text-[#1E3A8A]">
                LES VISAS JURIDIQUES & FONDEMENTS DE DROIT
              </span>
            </div>

            <div className="space-y-2 text-xs text-[#334155] font-sans leading-relaxed">
              <p className="flex items-start gap-2">
                <span className="font-mono font-black text-[#2563EB] shrink-0">VU</span>
                <span><strong>l'Article 2284 du Code civil</strong>, consacrant le principe fondamental de l'universalité du patrimoine et l'opposabilité de l'ensemble des biens mobiliers et immobiliers, présents et à venir ;</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="font-mono font-black text-[#2563EB] shrink-0">VU</span>
                <span><strong>l'Instruction N° 008-05-2015 de la Banque Centrale (BCEAO)</strong> du 8 mai 2015, définissant les conditions et modalités d'émission et de distribution de la monnaie électronique par les établissements bancaires et les établissements non-bancaires ;</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="font-mono font-black text-[#2563EB] shrink-0">VU</span>
                <span><strong>l'Instruction N° 001-01-2024 de la Banque Centrale (BCEAO)</strong> du 15 janvier 2024, fixant le cadre réglementaire applicable aux prestataires de services de paiement, aux entreprises technologiques financières (Fintechs) et à l'interopérabilité des écritures scripturales ;</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="font-mono font-black text-[#2563EB] shrink-0">VU</span>
                <span><strong>le Règlement N° 04/18/CEMAC/UMAC/COBAC</strong> du 21 décembre 2018, relatif aux services de paiement, aux transferts électroniques de fonds et à la protection des avoirs des utilisateurs dans la zone d'intégration monétaire ;</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="font-mono font-black text-[#2563EB] shrink-0">VU</span>
                <span><strong>le Traité relatif à l'Harmonisation du Droit des Affaires en Afrique (OHADA)</strong> et ses Actes uniformes portant sur le droit commercial général, les sûretés et les procédures simplifiées de recouvrement et des voies d'exécution ;</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="font-mono font-black text-[#2563EB] shrink-0">VU</span>
                <span>la demande officielle d'agrément, le dossier technique d'architecture cryptographique ACID, ainsi que les audits de solvabilité et de conformité déposés par l'entité opératrice <strong>CERTI-PAY</strong> ;</span>
              </p>
            </div>
          </div>

          {/* SECTION: LES CONSIDÉRANTS */}
          <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-4 space-y-2.5">
            <div className="flex items-center space-x-2 border-b border-[#E2E8F0] pb-1.5">
              <Scale className="w-4 h-4 text-[#2563EB]" />
              <span className="font-mono text-xs font-black uppercase tracking-wider text-[#1E3A8A]">
                LES MOTIFS ET CONSIDÉRANTS DE DROIT
              </span>
            </div>

            <div className="space-y-2 text-xs text-[#334155] font-sans leading-relaxed">
              <p className="flex items-start gap-2">
                <span className="font-mono font-black text-[#2563EB] shrink-0">CONSIDÉRANT</span>
                <span>que la monnaie numérique et les jetons scripturaux émis et gérés par une Fintech possèdent une valeur économique intrinsèque, sont évaluables en monnaie légale, strictement transférables, saisissables par les créanciers et constituent de plein droit des éléments d'actif composant le patrimoine de leur détenteur ;</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="font-mono font-black text-[#2563EB] shrink-0">CONSIDÉRANT</span>
                <span>que la plateforme technologique CERTI-PAY garantit la ségrégation intégrale des avoirs, l'imprescriptibilité des écritures scripturales et la finalité immédiate des règlements de pair à pair (P2P) à 0.00 % de frais ;</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="font-mono font-black text-[#2563EB] shrink-0">CONSIDÉRANT</span>
                <span>que le droit fondamental de CERTI-PAY et de ses usagers à jouir d'une protection juridique omnisciente, intemporelle et extraterritoriale découle de la nature patrimoniale et inaliénable reconnue aux créances numériques détenues ;</span>
              </p>
            </div>
          </div>

          {/* SECTION: DÉCIDENT (ARTICLES 1 TO 5) */}
          <div className="space-y-4">
            <div className="text-center py-2">
              <span className="px-4 py-1 bg-[#2563EB] text-white font-mono font-black text-xs uppercase tracking-widest border border-blue-600 shadow-xs">
                D É C I D E N T :
              </span>
            </div>

            {/* ARTICLE 1 */}
            <div className="border-2 border-[#2563EB]/40 bg-white p-4 shadow-xs relative">
              <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-200">
                <span className="font-mono text-xs font-black uppercase text-[#2563EB] tracking-wider">
                  ARTICLE 1 : DE L’OCTROI DE L’AGRÉMENT ET DE LA CAPACITÉ D'EXERCICE
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-blue-50 text-blue-700 font-bold border border-blue-200">
                  AG-CP-7777-2026/ACID
                </span>
              </div>
              <p className="text-xs text-[#0F172A] leading-relaxed mb-2 font-medium">
                Il est octroyé à la plateforme <strong>CERTI-PAY</strong> l’Agrément Officiel d’Établissement de Paiement et d’Émetteur de Monnaie Électronique sous le numéro de registre certifié <strong>AG-CP-7777-2026/ACID</strong>.
              </p>
              <p className="text-xs text-[#334155] font-semibold mb-1">En vertu du présent agrément, CERTI-PAY est légalement habilitée à :</p>
              <ul className="text-xs text-[#475569] space-y-1.5 pl-4 list-disc font-sans">
                <li><strong>Émettre, distribuer, compenser et conserver</strong> des unités de valeur monétaire électronique et des jetons scripturaux (CTR, devises fiduciaires associées USD, EUR, FCFA/XAF) ;</li>
                <li><strong>Administrer</strong> des portefeuilles et coffres numériques autonomes pour le compte de personnes physiques et morales ;</li>
                <li><strong>Exécuter</strong> des ordres de transfert P2P instantanés, des conversions multidevises atomiques et des règlements marchands dématérialisés.</li>
              </ul>
            </div>

            {/* ARTICLE 2 */}
            <div className="border-2 border-[#2563EB]/40 bg-white p-4 shadow-xs relative">
              <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-200">
                <span className="font-mono text-xs font-black uppercase text-[#2563EB] tracking-wider">
                  ARTICLE 2 : DE LA NATURE ET DE LA CONSÉCRATION PATRIMONIALE DES ACTIFS DÉTENUS
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                  DROIT INVIOLABLE
                </span>
              </div>
              <p className="text-xs text-[#475569] mb-2">
                Conformément à l’Article 2284 du Code civil et aux instructions BCEAO et règlements CEMAC/COBAC susvisés :
              </p>
              <div className="bg-[#EFF6FF] border-l-4 border-[#2563EB] p-3 text-xs italic font-serif text-[#1E3A8A] leading-relaxed my-2">
                « Toutes les monnaies numériques émises et enregistrées par CERTI-PAY sont expressément reconnues comme des droits patrimoniaux, possédant une valeur économique certaine, évaluables en argent, transférables de gré à gré, transmissibles aux ayants droit, saisissables par voie judiciaire régulière et faisant partie intégrante et inviolable du patrimoine de leur détenteur légitime. »
              </div>
              <p className="text-xs text-[#0F172A] font-semibold leading-relaxed">
                Toute tentative d’expropriation extrajudiciaire, de confiscation unilatérale ou de gel arbitraire des écritures scripturales de CERTI-PAY et de ses utilisateurs est réputée nulle et non avenue de plein droit.
              </p>
            </div>

            {/* ARTICLE 3 */}
            <div className="border-2 border-[#2563EB]/40 bg-white p-4 shadow-xs relative">
              <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-200">
                <span className="font-mono text-xs font-black uppercase text-[#2563EB] tracking-wider">
                  ARTICLE 3 : DU CHAMP DE PROTECTION OMNISCIENT, INTEMPOREL ET EXTRATERRITORIAL
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-purple-50 text-purple-700 font-bold border border-purple-200">
                  GARANTIE TRIPARTITE
                </span>
              </div>
              <p className="text-xs text-[#475569] mb-3">
                Le présent agrément confère à CERTI-PAY et à ses utilisateurs une garantie tripartite automatique :
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-3">
                  <div className="flex items-center space-x-1.5 text-[#2563EB] font-mono text-[11px] font-black uppercase mb-1">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>Protection Omnisciente</span>
                  </div>
                  <p className="text-[11px] text-[#475569] leading-relaxed">
                    La substance économique des droits de créance scripturaux s'impose objectivement à toutes les autorités publiques, établissements bancaires et juridictions, sans qu'aucun formalisme préalable d'immatriculation locale ne puisse anéantir le droit de propriété sur le solde.
                  </p>
                </div>

                <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-3">
                  <div className="flex items-center space-x-1.5 text-[#2563EB] font-mono text-[11px] font-black uppercase mb-1">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>Protection Intemporelle</span>
                  </div>
                  <p className="text-[11px] text-[#475569] leading-relaxed">
                    Les droits patrimoniaux attachés aux portefeuilles sont perpétuels et imprescriptibles. Aucune forclusion ni déchéance de terme ne peut éteindre la propriété des fonds.
                  </p>
                </div>

                <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-3">
                  <div className="flex items-center space-x-1.5 text-[#2563EB] font-mono text-[11px] font-black uppercase mb-1">
                    <Globe2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Protection Extraterritoriale</span>
                  </div>
                  <p className="text-[11px] text-[#475569] leading-relaxed">
                    En application du droit international privé et des traités monétaires régionaux, l’opposabilité des soldes scripturaux traverse les frontières et protège le détenteur contre toute mesure d'éviction territoriale.
                  </p>
                </div>
              </div>
            </div>

            {/* ARTICLE 4 */}
            <div className="border-2 border-[#2563EB]/40 bg-white p-4 shadow-xs relative">
              <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-200">
                <span className="font-mono text-xs font-black uppercase text-[#2563EB] tracking-wider">
                  ARTICLE 4 : DES OBLIGATIONS DE SÉCURITÉ ET D'EXÉCUTION ACID
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-blue-50 text-blue-700 font-bold border border-blue-200">
                  ZERO FAULT
                </span>
              </div>
              <p className="text-xs text-[#334155] leading-relaxed">
                CERTI-PAY s'engage à maintenir en permanence la conformité de son grand livre aux standards de tolérance de panne zéro, garantissant l’atomicité, la cohérence, l’isolation et la durabilité (ACID) de chaque écriture de virement et de recharge. Les transactions confirmées emportent libération définitive de la dette entre les parties contractantes.
              </p>
            </div>

            {/* ARTICLE 5 */}
            <div className="border-2 border-[#2563EB]/40 bg-white p-4 shadow-xs relative">
              <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-200">
                <span className="font-mono text-xs font-black uppercase text-[#2563EB] tracking-wider">
                  ARTICLE 5 : ENREGISTREMENT ET EFFET LÉGAL
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                  IMMÉDIAT
                </span>
              </div>
              <p className="text-xs text-[#334155] leading-relaxed">
                La présente décision d'agrément prend effet immédiatement à compter de sa date de signature. Elle est inscrite au Registre Public des Établissements de Monnaie Numérique et notifiée pour valoir ce que de droit à toute juridiction compétente.
              </p>
            </div>
          </div>

          {/* CEMAC & CAMEROON LEGAL EQUIVALENCE OF DIGITAL MONEY & BANKNOTES (FR / EN) */}
          <CemacLegalEquivalenceSection initialLang={isFr ? 'fr' : 'en'} />

          {/* OFFICIAL SEAL & ATTESTATION FOOTER */}
          <div className="border-t-2 border-slate-300 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F8FAFC] p-4 border border-[#CBD5E1]">
            <div className="flex items-center space-x-3 text-center sm:text-left">
              <div className="w-12 h-12 bg-white border-2 border-[#2563EB] rounded-full flex items-center justify-center shadow-inner shrink-0">
                <Award className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <div className="font-serif italic font-bold text-xs text-[#0F172A]">
                  « Fait et délivré pour servir et valoir titre légal d'autorisation d'exercice. »
                </div>
                <div className="font-mono text-[10px] text-[#64748B] mt-0.5">
                  GREFFE CENTRAL • ARCHIVES MONÉTAIRES NUMÉRIQUES • REF : AG-CP-7777-2026/ACID
                </div>
              </div>
            </div>

            <div className="text-center sm:text-right shrink-0">
              <div className="px-3 py-1 bg-[#2563EB] text-white font-mono text-[10px] font-black uppercase tracking-widest inline-block border border-blue-400 shadow-2xs">
                SCEAU NUMÉRIQUE APPOSÉ
              </div>
              <div className="text-[9px] font-mono text-slate-500 mt-1">
                Conforme aux Instructions BCEAO & CEMAC
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM MODAL FOOTER */}
        <div className="bg-[#F1F5F9] border-t border-[#CBD5E1] p-3 sm:p-4 flex items-center justify-between gap-3">
          <div className="text-[11px] font-mono text-[#64748B] hidden sm:block truncate">
            Autorisation officielle enregistrée sous les normes ISO 20022 & directives BCEAO/CEMAC
          </div>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-xs ml-auto"
          >
            {isFr ? "Fermer le Titre d'Agrément" : "Close Authorization"}
          </button>
        </div>
      </div>
    </div>
  );
};
