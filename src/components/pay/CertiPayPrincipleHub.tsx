import React from 'react';
import { useApp } from '../../context/AppContext.js';
import {
  Landmark,
  Ban,
  ArrowLeftRight,
  Users,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Link2,
  Send,
  UserPlus
} from 'lucide-react';

export const CertiPayPrincipleHub: React.FC = () => {
  const {
    language,
    currentUser,
    setPayTab,
    setShowGoogleAuthModal,
    setShowOfficialAgrementModal
  } = useApp() as any;

  const isFr = language === 'fr';

  const pillars = isFr
    ? [
        {
          num: '01.',
          icon: Landmark,
          tag: 'ARCHITECTURE MONÉTIQUE',
          title: 'Une application de monétique 100 % cashless',
          lead:
            "Certi-Pay n'est pas un simple portefeuille d'appoint : c'est une infrastructure monétique intégralement numérique où la monnaie circule sous forme d'unités scripturales certifiées.",
          body:
            "Chaque franc, dollar ou euro détenu sur Certi-Pay est inscrit sur un grand livre transactionnel à finalité instantanée (ACID). Les paiements s'exécutent en une fraction de seconde avec horodatage, numéro de reçu vérifiable et équivalence juridique 1:1 garantie avec la monnaie fiduciaire. Vous éliminez définitivement les billets abîmés, les erreurs de caisse, les risques de vol d'espèces et les délais bancaires.",
          points: [
            'Grand livre numérique natif avec finalité immédiate et reçus auditables',
            'Équivalence légale stricte entre monnaie électronique et monnaie officielle',
            'Zéro manipulation de billets, zéro problème de petite monnaie ou de faux billets'
          ]
        },
        {
          num: '02.',
          icon: Ban,
          tag: 'RUPTURE STRUCTURELLE',
          title: 'Pas une application de Mobile Money : elle ne nécessite pas de cash',
          lead:
            'Contrairement aux services de Mobile Money traditionnels, Certi-Pay coupe totalement le cordon avec les espèces physiques.',
          body:
            "Le Mobile Money classique reste dépendant du papier-monnaie : il faut constamment se déplacer vers un kiosque, attendre qu'un agent dispose de liquidités, déposer des billets pour charger son téléphone puis payer des frais pour retirer à nouveau du cash. Certi-Pay fonctionne sans agent, sans kiosque et sans aucun besoin de trésorerie physique. La valeur naît, circule et se règle entièrement dans l'espace numérique.",
          points: [
            'Aucune dépendance aux dépôts ou retraits en espèces (zéro cash-in / cash-out)',
            'Jamais bloqué par une rupture de liquidités chez un agent de quartier',
            'Suppression des files d’attente et des commissions de retrait sur les espèces'
          ]
        },
        {
          num: '03.',
          icon: ArrowLeftRight,
          tag: 'VALEUR EN CIRCULATION',
          title: 'La monnaie électronique émise sert aux transactions dématérialisées',
          lead:
            'La monnaie électronique émise sur Certi-Pay a une vocation claire : permettre de payer, encaisser et transférer instantanément, à distance comme en face à face.',
          body:
            "Que ce soit pour régler un prestataire, envoyer des fonds à un proche, facturer un client ou encaisser une vente en ligne, la monnaie électronique Certi-Pay s'échange directement d'un compte à un autre sans friction ni frais de transaction (0,00 %). Vous envoyez par identifiant Certified (CR-XXXX), @nom_utilisateur ou e-mail, générez des liens de paiement partageables partout et convertissez vos soldes entre devises en temps réel.",
          points: [
            'Virements P2P instantanés à 0,00 % de frais avec confirmation immédiate',
            'Liens de paiement et QR Code personnel prêts à partager sur n’importe quel canal',
            'Conversion multi-devises directe (XAF, USD, EUR, CTR) au sein du même coffre'
          ]
        },
        {
          num: '04.',
          icon: Users,
          tag: 'ACCÈS UNIVERSEL',
          title: 'Tout le monde peut s’inscrire et utiliser l’application',
          lead:
            'La monétique dématérialisée ne doit pas être réservée aux grandes entreprises ni exiger des démarches bancaires interminables.',
          body:
            "Particuliers, indépendants, créateurs, commerçants ou organisations : toute personne peut ouvrir son compte Certi-Pay en moins d'une minute depuis son téléphone ou son ordinateur. Définissez votre nom, votre identifiant, un code PIN à 4 chiffres ainsi qu'une question et réponse secrètes de protection : votre session isolée, votre coffre multi-devises, votre code Certified unique et votre QR de réception sont générés immédiatement.",
          points: [
            'Inscription ouverte à tous, sans condition de revenu ni paperasse bloquante',
            'Session strictement personnelle protégée par PIN et question secrète',
            'Identifiant CR-XXXX et QR Code générés dès la première seconde pour recevoir des fonds'
          ]
        }
      ]
    : [
        {
          num: '01.',
          icon: Landmark,
          tag: 'MONETIC ARCHITECTURE',
          title: 'A 100% cashless electronic money application',
          lead:
            'Certi-Pay is not a secondary add-on wallet: it is a purely digital electronic-money infrastructure where value moves natively as certified scriptural units.',
          body:
            'Every unit held on Certi-Pay is recorded on an instant-finality (ACID) transactional ledger. Settlements execute in fractions of a second with cryptographic timestamps, verifiable receipts, and strict 1:1 legal equivalence with central-bank fiat currency. You permanently eliminate damaged banknotes, cash-register errors, physical theft risks, and multi-day clearing delays.',
          points: [
            'Native digital ledger with instant finality and auditable receipts',
            'Strict 1:1 legal equivalence between electronic money and official currency',
            'Zero handling of paper bills, change shortages, or counterfeit risks'
          ]
        },
        {
          num: '02.',
          icon: Ban,
          tag: 'STRUCTURAL BREAKTHROUGH',
          title: 'Not a Mobile Money app: it requires zero physical cash',
          lead:
            'Unlike traditional Mobile Money platforms, Certi-Pay completely eliminates dependency on paper banknotes.',
          body:
            'Legacy Mobile Money remains tied to physical cash: users must visit street kiosks, wait for an agent with enough float, feed paper bills in, and pay steep withdrawal fees to take cash back out. Certi-Pay operates with zero kiosks, zero physical agents, and zero cash-handling overhead. Value is born, circulates, and settles entirely inside the digital economy.',
          points: [
            'No reliance on physical cash-in or cash-out counters',
            'Never blocked by agent liquidity shortages or closed booths',
            'Eliminates queues and recurring cash-withdrawal commissions'
          ]
        },
        {
          num: '03.',
          icon: ArrowLeftRight,
          tag: 'CIRCULATING VALUE',
          title: 'Issued electronic money powers dematerialized monetary transactions',
          lead:
            'Certi-Pay electronic money is built for one purpose: enabling fast, verifiable, borderless digital payments in person or remotely.',
          body:
            'Whether paying a freelancer, sending support to family, invoicing a client, or collecting online payments, Certi-Pay electronic money moves directly from vault to vault with 0.00% transaction fees. Send via Certified ID (CR-XXXX), @username, or email, create one-click payment links for any channel, and convert across currencies instantaneously.',
          points: [
            'Instant P2P transfers at 0.00% fees with immediate settlement confirmation',
            'Shareable payment links and personal QR ID ready for any messaging channel',
            'Real-time multi-currency conversion (XAF, USD, EUR, CTR) in one vault'
          ]
        },
        {
          num: '04.',
          icon: Users,
          tag: 'UNIVERSAL ACCESS',
          title: 'Anyone can register and use the application',
          lead:
            'Cashless electronic money should not be locked behind corporate minimums or weeks of bank bureaucracy.',
          body:
            'Individuals, freelancers, creators, merchants, and organizations can open a Certi-Pay account in under a minute from any browser or phone. Choose your display name, handle, 4-digit PIN, and personal security question/answer—your isolated session, multi-currency vault, unique Certified ID, and receiving QR code are provisioned immediately.',
          points: [
            'Open registration for everyone with no exclusionary barriers',
            'Strictly isolated personal session protected by PIN plus secret question',
            'Instant CR-XXXX Certified ID and QR Code ready to accept funds right away'
          ]
        }
      ];

  const keyFacts = isFr
    ? [
        { value: '100 %', label: 'Cashless natif, sans billets ni pièces' },
        { value: '0', label: 'Kiosque ou agent cash requis' },
        { value: '0,00 %', label: 'Frais de transfert P2P dématérialisé' },
        { value: '1 : 1', label: 'Parité légale CEMAC / BEAC garantie' }
      ]
    : [
        { value: '100%', label: 'Native cashless, zero physical bills' },
        { value: '0', label: 'Cash kiosks or agents required' },
        { value: '0.00%', label: 'Dematerialized P2P transfer fees' },
        { value: '1 : 1', label: 'Guaranteed CEMAC / BEAC legal parity' }
      ];

  const comparisonRows = isFr
    ? [
        {
          criterion: 'Dépendance aux espèces',
          legacy: 'Nécessite dépôts et retraits en billets chez un agent',
          certipay: '100 % dématérialisé : aucun billet requis'
        },
        {
          criterion: 'Disponibilité & files d’attente',
          legacy: 'Bloqué si le kiosque ferme ou manque de liquidités',
          certipay: 'Actif 24h/24 et 7j/7 directement depuis votre session'
        },
        {
          criterion: 'Usage des fonds émis',
          legacy: 'Souvent reconvertis en espèces avec frais de retrait',
          certipay: 'Réutilisés directement en paiements, liens et virements'
        },
        {
          criterion: 'Ouverture de compte',
          legacy: 'Dépôt initial en cash ou déplacement en point de vente',
          certipay: 'Inscription immédiate ouverte à tous en ligne'
        }
      ]
    : [
        {
          criterion: 'Cash dependency',
          legacy: 'Requires cash-in and cash-out visits at physical agents',
          certipay: '100% dematerialized: zero physical bills needed'
        },
        {
          criterion: 'Availability & queues',
          legacy: 'Blocked when kiosks close or run out of float',
          certipay: 'Always online 24/7 directly from your account'
        },
        {
          criterion: 'Use of issued money',
          legacy: 'Frequently cashed out at a loss through fees',
          certipay: 'Circulates directly in transfers, links, and multi-currency swaps'
        },
        {
          criterion: 'Account onboarding',
          legacy: 'Initial cash deposit or physical counter verification',
          certipay: 'Instant online registration open to everyone'
        }
      ];

  return (
    <section
      id="certipay-principle-section"
      aria-labelledby="principle-section-heading"
      className="space-y-6 sm:space-y-8 font-mono text-[#0F172A]"
    >
      {/* Hero Header Card — One-Word Section Title */}
      <div className="bg-white border border-[#E2E8F0] shadow-xs">
        <div className="p-5 sm:p-8 lg:p-10 border-b border-[#E2E8F0]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-widest text-[#2563EB] mb-3">
            <span>CERTI-PAY</span>
            <span className="text-[#CBD5E1]">·</span>
            <span>{isFr ? 'MODÈLE MONÉTIQUE DÉMATÉRIALISÉ' : 'DEMATERIALIZED MONETIC MODEL'}</span>
            <span className="text-[#CBD5E1]">·</span>
            <span>{isFr ? 'ÉTABLISSEMENT EME AGRÉÉ' : 'LICENSED EME INSTITUTION'}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <h2
                id="principle-section-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-display font-black uppercase tracking-tight text-[#0F172A] leading-none"
              >
                {isFr ? 'Principe' : 'Principle'}
              </h2>
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed font-sans font-medium">
                {isFr
                  ? "Pourquoi passer au tout-dématérialisé avec Certi-Pay ? Découvrez comment une véritable application de monétique 100 % cashless remplace les contraintes du cash et du Mobile Money par une circulation monétaire immédiate, sûre et ouverte à chacun."
                  : "Why switch to fully dematerialized payments with Certi-Pay? Discover how a true 100% cashless electronic money platform replaces physical cash and Mobile Money friction with instant, secure digital circulation open to everyone."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {currentUser ? (
                <button
                  type="button"
                  onClick={() => setPayTab('transfer')}
                  className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isFr ? 'Faire une transaction' : 'Send a payment'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowGoogleAuthModal(true)}
                  className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-colors cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>{isFr ? 'Créer mon compte' : 'Open my account'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowOfficialAgrementModal(true)}
                className="px-4 py-2.5 bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#2563EB] border border-[#CBD5E1] hover:border-[#2563EB] text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>{isFr ? 'Cadre légal' : 'Legal status'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Key Factual Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#E2E8F0] bg-[#F8FAFC]">
          {keyFacts.map((fact, idx) => (
            <div key={idx} className="p-4 sm:p-5">
              <div className="text-xl sm:text-2xl font-display font-black text-[#2563EB] tracking-tight tabular-nums">
                {fact.value}
              </div>
              <div className="text-[11px] sm:text-xs text-[#475569] font-sans mt-1 leading-snug">
                {fact.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* The 4 Detailed Persuasive Explanatory Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article
              key={pillar.num}
              className="bg-white border border-[#E2E8F0] hover:border-[#2563EB] transition-colors flex flex-col justify-between p-5 sm:p-7 shadow-2xs"
            >
              <div>
                <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-[#E2E8F0]">
                  <div>
                    <div className="flex items-center space-x-2 text-[11px] font-bold uppercase tracking-widest text-[#2563EB] mb-1.5">
                      <span>{pillar.num}</span>
                      <span className="text-[#CBD5E1]">/</span>
                      <span>{pillar.tag}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-display font-black text-[#0F172A] uppercase tracking-tight leading-snug">
                      {pillar.title}
                    </h3>
                  </div>

                  <div className="w-10 h-10 bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#2563EB]" />
                  </div>
                </div>

                <p className="text-sm font-sans font-semibold text-[#0F172A] leading-relaxed mb-3">
                  {pillar.lead}
                </p>
                <p className="text-xs sm:text-sm font-sans text-[#475569] leading-relaxed mb-5">
                  {pillar.body}
                </p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-[#F1F5F9]">
                {pillar.points.map((pt, i) => (
                  <li key={i} className="flex items-start space-x-2.5 text-xs font-sans text-[#1E293B]">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      {/* Clear Side-by-Side Comparison: Mobile Money vs Certi-Pay */}
      <div className="bg-white border border-[#E2E8F0] shadow-2xs overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB]">
              {isFr ? 'COMPARAISON DIRECTE' : 'DIRECT COMPARISON'}
            </div>
            <h3 className="text-lg sm:text-xl font-display font-black uppercase tracking-tight text-[#0F172A] mt-0.5">
              {isFr ? 'Mobile Money classique vs Monétique Certi-Pay' : 'Traditional Mobile Money vs Certi-Pay Monetic'}
            </h3>
          </div>
          <span className="text-[11px] text-[#64748B] font-sans">
            {isFr ? 'Transition immédiate vers le zéro-cash' : 'Immediate transition to zero-cash'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] uppercase tracking-wider text-[#64748B]">
                <th className="py-3 px-4 sm:px-6 font-bold">{isFr ? 'Critère' : 'Criterion'}</th>
                <th className="py-3 px-4 sm:px-6 font-bold">{isFr ? 'Mobile Money classique' : 'Legacy Mobile Money'}</th>
                <th className="py-3 px-4 sm:px-6 font-bold text-[#2563EB]">Certi-Pay (100 % Cashless)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-xs sm:text-sm font-sans">
              {comparisonRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#0F172A]">{row.criterion}</td>
                  <td className="py-3.5 px-4 sm:px-6 text-[#64748B]">{row.legacy}</td>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#0F172A] bg-[#EFF6FF]/40">{row.certipay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Persuasive Call-to-Action Footer */}
      <div className="bg-[#0F172A] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-widest text-[#93C5FD]">
            {isFr ? 'ADOPTEZ LA MONÉTIQUE DÉMATÉRIALISÉE' : 'ADOPT DEMATERIALIZED ELECTRONIC MONEY'}
          </div>
          <h3 className="text-xl sm:text-2xl font-display font-black uppercase tracking-tight">
            {isFr
              ? 'Passez aux échanges 100 % numériques dès maintenant'
              : 'Switch to 100% digital monetary exchanges today'}
          </h3>
          <p className="text-xs sm:text-sm font-sans text-[#CBD5E1] leading-relaxed">
            {isFr
              ? "Que vous soyez particulier, créateur, commerçant ou entreprise, votre compte Certi-Pay vous permet d'émettre, recevoir et faire circuler de la monnaie électronique fiable sans jamais manipuler de billets."
              : "Whether you are an individual, creator, merchant, or business, your Certi-Pay account lets you send, receive, and circulate reliable electronic money without ever handling paper cash."}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          {!currentUser && (
            <button
              type="button"
              onClick={() => setShowGoogleAuthModal(true)}
              className="px-5 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>{isFr ? "S'inscrire gratuitement" : 'Register for free'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setPayTab('transfer')}
            className="px-5 py-3 bg-white hover:bg-[#F1F5F9] text-[#0F172A] text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4 text-[#2563EB]" />
            <span>{isFr ? 'Virement P2P' : 'P2P Transfer'}</span>
          </button>
          <button
            type="button"
            onClick={() => setPayTab('payment_link')}
            className="px-5 py-3 bg-[#1E293B] hover:bg-[#334155] text-white border border-[#334155] text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors cursor-pointer"
          >
            <Link2 className="w-4 h-4 text-[#93C5FD]" />
            <span>{isFr ? 'Lien de paiement' : 'Payment link'}</span>
          </button>
        </div>
      </div>

    </section>
  );
};
