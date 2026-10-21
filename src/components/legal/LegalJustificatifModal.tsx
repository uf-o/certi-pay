import React from 'react';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { X, Scale, ShieldCheck, FileText, BookOpen, ExternalLink } from 'lucide-react';

interface LegalJustificatifModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: string;
}

const legalSources = [
  {
    ref: 'Article 2284 du Code civil',
    scope: 'Principe général du gage des créanciers',
    summary: 'Cet article énonce, dans le Code civil français, le principe selon lequel une personne tenue d’une obligation répond de celle-ci sur ses biens présents et à venir. Il ne qualifie pas à lui seul toute monnaie numérique de droit patrimonial et ne constitue pas une autorisation d’exercer une activité de paiement.',
    url: 'https://www.legifrance.gouv.fr/',
    linkLabel: 'Consulter Légifrance'
  },
  {
    ref: 'Instruction BCEAO n°008-05-2015',
    scope: 'Émission de monnaie électronique dans l’UMOA',
    summary: 'Ce texte encadre les conditions d’exercice des activités des émetteurs de monnaie électronique dans les États membres de l’UMOA. Son champ territorial est distinct de celui de la CEMAC ; son invocation ne vaut pas agrément de Certi-Pay.',
    url: 'https://www.bceao.int/index.php/fr/reglementations/instruction-ndeg008-05-2015-regissant-les-conditions-et-modalites-dexercice-des',
    linkLabel: 'Source officielle BCEAO'
  },
  {
    ref: 'Instruction BCEAO n°001-01-2024',
    scope: 'Services de paiement dans l’UMOA',
    summary: 'Cette instruction fixe les conditions et modalités de fourniture des services de paiement dans l’Union Monétaire Ouest Africaine. Elle ne s’applique pas automatiquement au Cameroun et ne dispense pas un opérateur des agréments ou partenariats requis dans sa juridiction.',
    url: 'https://www.bceao.int/index.php/fr/reglementations/instruction-ndeg001-01-2024-du-23-janvier-2024-relative-aux-services-de-paiement',
    linkLabel: 'Source officielle BCEAO'
  },
  {
    ref: 'Règlement n°04/18/CEMAC/UMAC/COBAC',
    scope: 'Services de paiement dans la CEMAC',
    summary: 'Ce règlement organise les services de paiement dans la CEMAC, notamment les catégories de prestataires et le cadre de supervision. Il ne confère pas automatiquement un agrément à toute application ou Fintech : le statut de l’opérateur, les services effectivement fournis et les autorisations applicables doivent être vérifiés.',
    url: 'https://www.beac.int/wp-content/uploads/2019/07/REGLEMENT-N-04-18-CEMAC-UMAC-COBAC-du-21-d%C3%A9cembre-2018.pdf',
    linkLabel: 'Texte officiel BEAC'
  }
];

export const LegalJustificatifModal: React.FC<LegalJustificatifModalProps> = ({
  isOpen,
  onClose,
  language = 'fr'
}) => {
  const isFr = language === 'fr';
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 font-mono overflow-y-auto animate-in fade-in duration-150"
    >
      <div className="bg-white border-2 border-[#2563EB] shadow-2xl max-w-3xl w-full overflow-hidden my-4 sm:my-8 max-h-[92vh] flex flex-col">
        <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-4 sm:p-6 relative border-b-2 border-[#2563EB] shrink-0">
          <button onClick={onClose} className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 text-white/70 hover:text-white p-1 cursor-pointer" aria-label={isFr ? 'Fermer' : 'Close'}>
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-2 text-[10px] sm:text-xs text-[#38BDF8] uppercase tracking-widest mb-1.5 font-black">
            <OfficialCertificationBadge size="xs" />
            <span>{isFr ? 'Cadre juridique et mentions légales' : 'Legal framework and notice'}</span>
          </div>
          <div className="flex items-start sm:items-center space-x-3">
            <div className="w-10 h-10 bg-[#2563EB] flex items-center justify-center text-white shrink-0 border border-blue-400"><Scale className="w-5 h-5" /></div>
            <div>
              <h2 id="legal-modal-title" className="text-base sm:text-xl font-display font-black text-white uppercase tracking-tight">
                {isFr ? 'Mentions légales de Certi-Pay' : 'Certi-Pay legal notice'}
              </h2>
              <p className="text-[10px] sm:text-xs text-slate-300 mt-1">
                {isFr ? 'Textes de référence, portée et limites juridiques' : 'Legal references, scope and limitations'}
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-5 text-xs overflow-y-auto flex-1 text-[#0F172A]">
          <section className="p-4 bg-[#EFF6FF] border-2 border-[#2563EB] space-y-2">
            <div className="flex items-center gap-2 text-[#1E40AF] font-black uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <h3>{isFr ? 'Objet et portée de ces références' : 'Purpose and scope of these references'}</h3>
            </div>
            <p className="leading-relaxed">
              {isFr
                ? 'Certi-Pay présente les textes ci-dessous comme des références juridiques à examiner pour ses fonctionnalités de paiement et ses soldes numériques. La présence de ces textes dans cette notice ne signifie pas que Certi-Pay est agréée, autorisée ou supervisée par une banque centrale ou une autorité de contrôle.'
                : 'Certi-Pay lists the following legal references for consideration in relation to its payment features and digital balances. Listing these texts does not mean Certi-Pay is licensed, authorized or supervised by a central bank or regulator.'}
            </p>
            <p className="leading-relaxed">
              {isFr
                ? 'La qualification d’un solde ou d’un jeton numérique comme créance ou autre droit patrimonial dépend notamment des conditions contractuelles, du mécanisme d’émission et de remboursement, de la juridiction applicable et de la réglementation financière. Aucun des textes cités ci-dessous ne permet, à lui seul, d’affirmer que toutes les monnaies numériques émises par une Fintech sont automatiquement des droits patrimoniaux.'
                : 'Whether a digital balance or token qualifies as a claim or other patrimonial right depends on its terms, issuance and redemption mechanism, applicable jurisdiction and financial regulation. None of the cited texts alone establishes that every digital currency issued by a fintech automatically constitutes a patrimonial right.'}
            </p>
          </section>

          <section className="space-y-3">
            <div className="flex items-center gap-2 border-b border-[#CBD5E1] pb-2">
              <BookOpen className="w-4 h-4 text-[#2563EB]" />
              <h3 className="font-display font-black text-xs sm:text-sm uppercase tracking-wider">
                {isFr ? 'Textes de référence' : 'Legal references'}
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {legalSources.map((source) => (
                <article key={source.ref} className="p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] flex flex-col gap-2">
                  <h4 className="font-black text-xs text-[#0F172A]">{source.ref}</h4>
                  <p className="text-[10px] text-[#2563EB] font-bold uppercase">{source.scope}</p>
                  <p className="text-[11px] text-[#334155] leading-relaxed">{source.summary}</p>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#1D4ED8] hover:underline mt-auto">
                    <ExternalLink className="w-3 h-3" /> {source.linkLabel}
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section className="p-4 bg-[#0F172A] text-white border border-[#334155] space-y-2">
            <div className="flex items-center gap-2 text-[#38BDF8] font-black uppercase">
              <FileText className="w-4 h-4 shrink-0" />
              <h3>{isFr ? 'Implications pour les activités de Certi-Pay' : 'Implications for Certi-Pay operations'}</h3>
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-200 leading-relaxed">
              <li>{isFr ? 'Le règlement CEMAC relatif aux services de paiement est particulièrement pertinent pour une activité opérée au Cameroun.' : 'The CEMAC payment-services regulation is particularly relevant to operations in Cameroon.'}</li>
              <li>{isFr ? 'L’exploitation de services réglementés peut nécessiter un agrément, une autorisation ou une collaboration avec un prestataire agréé, selon le rôle réel de Certi-Pay.' : 'Providing regulated services may require a license, authorization or partnership with a licensed provider, depending on Certi-Pay’s actual role.'}</li>
              <li>{isFr ? 'La qualification juridique des soldes, leur convertibilité, leur transfert et les droits de remboursement doivent être définis dans les conditions contractuelles et validés au regard du droit applicable.' : 'The legal status of balances, their convertibility, transferability and redemption rights should be defined in the terms and validated under applicable law.'}</li>
            </ul>
            <p className="text-[10px] text-slate-300 leading-relaxed">
              {isFr
                ? 'Cette notice est une information générale et non un avis juridique, une preuve d’agrément ni une garantie de conformité. Avant de fournir des services de paiement ou d’émettre de la monnaie électronique, Certi-Pay doit faire confirmer son modèle par un conseil juridique qualifié et, si nécessaire, par l’autorité compétente.'
                : 'This notice is general information, not legal advice, proof of licensing or a guarantee of compliance. Before providing payment services or issuing e-money, Certi-Pay should have its model reviewed by qualified counsel and, where required, the competent authority.'}
            </p>
          </section>
        </div>

        <div className="bg-[#F8FAFC] border-t border-[#E2E8F0] p-3 sm:p-4 flex items-center justify-between gap-2 shrink-0">
          <span className="text-[10px] text-[#64748B] flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-[#2563EB]" />{isFr ? 'Sources officielles liées lorsque disponibles' : 'Official sources linked where available'}</span>
          <button onClick={onClose} className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-xs uppercase tracking-wider cursor-pointer">
            {isFr ? 'Fermer' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
