import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import {
  GraduationCap,
  Landmark,
  UserCheck,
  Send,
  ArrowRightLeft,
  Link2,
  QrCode,
  FileText,
  Gift,
  Users,
  Wallet,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Search
} from 'lucide-react';

interface TrainingModule {
  id: string;
  num: string;
  targetTab?: string;
  icon: React.ComponentType<{ className?: string }>;
  tag: { fr: string; en: string };
  title: { fr: string; en: string };
  summary: { fr: string; en: string };
  steps: { fr: string[]; en: string[] };
  pitch: { fr: string; en: string };
  benefit: { fr: string; en: string };
}

const TRAINING_MODULES: TrainingModule[] = [
  {
    id: 'principe',
    num: '01',
    targetTab: 'principe',
    icon: Landmark,
    tag: { fr: 'COMPRENDRE CERTI-PAY', en: 'UNDERSTAND CERTI-PAY' },
    title: {
      fr: 'Le principe 100 % sans espèces (Cashless)',
      en: 'The 100% Cashless Principle'
    },
    summary: {
      fr: 'Certi-Pay est une application d’argent numérique qui fonctionne sans billets physiques, sans kiosque et sans frais de transaction (0 %).',
      en: 'Certi-Pay is a digital money app that works without physical cash, without kiosks, and with 0% transaction fees.'
    },
    steps: {
      fr: [
        'Contrairement au Mobile Money classique, vous n’avez pas besoin d’aller déposer ou retirer du cash chez un agent.',
        'L’argent circule directement de compte à compte en quelques millisecondes.',
        'Chaque nouveau compte reçoit 50 000 FCFA dès l’ouverture pour commencer immédiatement.'
      ],
      en: [
        'Unlike traditional Mobile Money, you never have to visit an agent to deposit or withdraw cash.',
        'Money moves directly from account to account in milliseconds.',
        'Every new account starts with 50,000 FCFA on signup so users can try it right away.'
      ]
    },
    pitch: {
      fr: '« Avec Certi-Pay, pas besoin de faire la queue au kiosque ni de payer des frais : tu reçois 50 000 FCFA à l’inscription et tu paies ou encaisses instantanément à 0 % de frais. »',
      en: '"With Certi-Pay, there are no kiosk lines and zero fees: you receive 50,000 FCFA when you join and you can send or receive money instantly at 0% fee."'
    },
    benefit: {
      fr: 'Zéro déplacement, zéro rupture de liquidités, zéro frais.',
      en: 'Zero travel, zero cash shortages, zero fees.'
    }
  },
  {
    id: 'auth',
    num: '02',
    icon: UserCheck,
    tag: { fr: 'DÉMARRAGE EN 1 MINUTE', en: '1-MINUTE ONBOARDING' },
    title: {
      fr: 'Créer un compte & se connecter (PIN + Question secrète)',
      en: 'Sign Up & Log In (PIN + Secret Question)'
    },
    summary: {
      fr: 'N’importe qui peut ouvrir un compte personnel en moins d’une minute avec un nom, un code PIN à 4 chiffres et une question secrète.',
      en: 'Anyone can open a personal account in under a minute using their name, a 4-digit PIN, and a secret recovery question.'
    },
    steps: {
      fr: [
        'Cliquez sur « S’inscrire / Se connecter » puis choisissez Créer un compte.',
        'Entrez votre nom complet, un code PIN à 4 chiffres et votre réponse secrète de sécurité.',
        'Votre identifiant unique (ex : CR-4821) et votre solde de bienvenue de 50 000 FCFA sont créés aussitôt.'
      ],
      en: [
        'Click "Register / Sign-In" and select Create Account.',
        'Enter your name, choose a 4-digit PIN, and set your personal secret question.',
        'Your unique ID (e.g. CR-4821) and 50,000 FCFA starting balance are ready immediately.'
      ]
    },
    pitch: {
      fr: '« Pas de paperasse compliquée : tu choisis juste ton nom, un code PIN à 4 chiffres et ton compte est prêt en 30 secondes. »',
      en: '"No heavy paperwork: just pick your name and a 4-digit PIN, and your account is ready in 30 seconds."'
    },
    benefit: {
      fr: 'Inscription ouverte à tous, sécurisée et instantanée.',
      en: 'Open to everyone, fast, and protected.'
    }
  },
  {
    id: 'transfer',
    num: '03',
    targetTab: 'transfer',
    icon: Send,
    tag: { fr: 'ENVOYER DE L’ARGENT', en: 'SEND MONEY' },
    title: {
      fr: 'Virement P2P instantané (0 % frais)',
      en: 'Instant P2P Transfer (0% Fee)'
    },
    summary: {
      fr: 'Envoyez de l’argent directement à un autre membre Certi-Pay en tapant son code CR-XXXX, son @nom ou son e-mail.',
      en: 'Send money directly to another Certi-Pay member using their CR-XXXX code, @username, or email.'
    },
    steps: {
      fr: [
        'Ouvrez l’onglet « Virement P2P ».',
        'Saisissez l’identifiant du destinataire (CR-XXXX, @pseudo ou e-mail) et vérifiez que son nom s’affiche.',
        'Choisissez la devise (FCFA, USD, EUR, CTR…), entrez le montant puis validez : le transfert arrive instantanément avec 0 % de frais.'
      ],
      en: [
        'Open the "P2P Transfer" tab.',
        'Type the recipient ID (CR-XXXX, @username, or email) and confirm their name.',
        'Pick the currency (FCFA, USD, EUR, CTR…), enter the amount, and send—funds arrive instantly with 0% fee.'
      ]
    },
    pitch: {
      fr: '« Si tu veux envoyer 10 000 FCFA à quelqu’un, il reçoit exactement 10 000 FCFA sur-le-champ, sans aucune retenue. »',
      en: '"If you send 10,000 FCFA to someone, they receive the exact 10,000 FCFA immediately with zero deductions."'
    },
    benefit: {
      fr: 'Le destinataire reçoit 100 % du montant envoyé.',
      en: 'The recipient gets 100% of the amount sent.'
    }
  },
  {
    id: 'swap',
    num: '04',
    targetTab: 'swap',
    icon: ArrowRightLeft,
    tag: { fr: 'CHANGER DE DEVISE', en: 'CURRENCY EXCHANGE' },
    title: {
      fr: 'Conversion multi-devises instantanée',
      en: 'Instant Multi-Currency Conversion'
    },
    summary: {
      fr: 'Transformez vos FCFA en Dollars (USD), Euros (EUR), Livres (GBP) ou points CTR directement dans votre application, sans frais.',
      en: 'Convert your FCFA into US Dollars (USD), Euros (EUR), Pounds (GBP), or CTR points right inside the app at zero fee.'
    },
    steps: {
      fr: [
        'Allez dans l’onglet « Conversion ».',
        'Sélectionnez la devise de départ (ex : FCFA) et la devise souhaitée (ex : USD ou EUR).',
        'Entrez le montant pour voir le résultat exact puis cliquez sur Convertir : vos deux soldes sont mis à jour immédiatement.'
      ],
      en: [
        'Go to the "Conversion" tab.',
        'Pick the source currency (e.g. FCFA) and target currency (e.g. USD or EUR).',
        'Enter the amount to preview the live conversion and confirm—both balances update right away.'
      ]
    },
    pitch: {
      fr: '« Tu peux gérer et convertir tes FCFA, Euros et Dollars au même endroit en un clic, sans aller au bureau de change. »',
      en: '"You can hold and convert FCFA, Euros, and Dollars in one click without visiting an exchange counter."'
    },
    benefit: {
      fr: 'Un seul portefeuille pour toutes les grandes devises.',
      en: 'One wallet for every major currency.'
    }
  },
  {
    id: 'gimac',
    num: '05',
    targetTab: 'gimac',
    icon: Landmark,
    tag: { fr: 'INTEROPÉRABILITÉ CEMAC & QR BEAC', en: 'CEMAC INTEROPERABILITY & BEAC QR' },
    title: {
      fr: 'GIMAC — 24 Opérations CEMAC & QR Code BEAC',
      en: 'GIMAC — 24 CEMAC Intents & BEAC QR'
    },
    summary: {
      fr: 'Émettez et encaissez en FCFA ("950") vers les 59 banques, 6 Trésors publics et opérateurs Mobile Money de la CEMAC, ou payez par QR Code communautaire BEAC.',
      en: 'Send and receive XAF ("950") across 59 CEMAC banks, 6 treasuries, mobile money operators, and BEAC community QR codes.'
    },
    steps: {
      fr: [
        'Dans l’onglet « GIMAC », choisissez parmi les 24 opérations (transfert mobile, banque ↔ wallet, facture, recharge, cash-in/out ou remittance).',
        'Sélectionnez le participant cible dans le répertoire CEMAC ou scannez un QR Code communautaire BEAC.',
        'Validez : Certi-Pay protège chaque envoi contre les doubles débits grâce à la boucle /payment/inquiry.'
      ],
      en: [
        'In the "GIMAC" tab, pick any of the 24 intents (mobile transfer, bank ↔ wallet, bill payment, cash-in/out, or remittance).',
        'Choose the destination bank or MNO from the CEMAC directory or parse a BEAC QR Code.',
        'Submit: Certi-Pay resolves unknown states safely via /payment/inquiry to prevent double debits.'
      ]
    },
    pitch: {
      fr: '« Depuis Certi-Pay, tu peux virer directement vers MTN MoMo, Orange Money, Afriland, BICEC, Ecobank ou payer un QR BEAC sans changer d’application. »',
      en: '"From Certi-Pay you can settle directly to MTN MoMo, Orange Money, CEMAC banks, or pay BEAC merchant QR codes."'
    },
    benefit: {
      fr: 'Connexion directe au switch régional GIMACPAY sans double débit.',
      en: 'Direct GIMACPAY regional switch connectivity with anti-double-debit protection.'
    }
  },
  {
    id: 'receive',
    num: '06',
    targetTab: 'receive',
    icon: QrCode,
    tag: { fr: 'ENCAISSER EN FACE À FACE', en: 'RECEIVE IN PERSON' },
    title: {
      fr: 'Recevoir & Carte ID / QR Code personnel',
      en: 'Receive & Personal QR / ID Card'
    },
    summary: {
      fr: 'Retrouvez au même endroit votre code CR-XXXX, votre @identifiant et votre QR Code officiel pour recevoir de l’argent facilement.',
      en: 'Find your CR-XXXX code, @username, and personal QR code in one place so anyone can pay you effortlessly.'
    },
    steps: {
      fr: [
        'Ouvrez l’onglet « Recevoir & ID ».',
        'Copiez votre code CR-XXXX en un clic ou montrez votre QR Code à l’écran.',
        'Dès que l’autre personne valide son virement, le montant apparaît immédiatement sur votre solde.'
      ],
      en: [
        'Open the "Receive & ID" tab.',
        'Copy your CR-XXXX code in one tap or show your QR code on screen.',
        'As soon as the sender confirms, the funds appear in your balance immediately.'
      ]
    },
    pitch: {
      fr: '« Montre juste ton QR Code ou donne ton code CR : tu es payé sur-le-champ sans donner tes coordonnées bancaires. »',
      en: '"Just show your QR code or share your CR code—you get paid instantly without sharing bank details."'
    },
    benefit: {
      fr: 'Encaissement rapide en boutique, entre amis ou à distance.',
      en: 'Fast checkouts in stores, between friends, or remotely.'
    }
  },
  {
    id: 'history',
    num: '07',
    targetTab: 'history',
    icon: FileText,
    tag: { fr: 'SUIVI & PREUVES', en: 'TRACKING & PROOFS' },
    title: {
      fr: 'Grand livre & Reçus certifiés',
      en: 'Ledger & Certified Receipts'
    },
    summary: {
      fr: 'Consultez toutes vos transactions passées et ouvrez un reçu officiel détaillé pour chaque opération.',
      en: 'Review all past transactions and open an official timestamped receipt for every operation.'
    },
    steps: {
      fr: [
        'Ouvrez l’onglet « Grand livre ».',
        'Filtrez par Tout, Virements P2P ou Conversions, ou cherchez un nom ou un numéro de reçu.',
        'Cliquez sur n’importe quelle ligne pour afficher son reçu certifié avec date, montant et référence unique.'
      ],
      en: [
        'Open the "Ledger" tab.',
        'Filter by All, P2P Transfers, or Conversions, or search by name or receipt number.',
        'Click any row to view its certified receipt with timestamp, amount, and unique reference.'
      ]
    },
    pitch: {
      fr: '« Chaque paiement génère automatiquement un reçu officiel vérifiable : zéro malentendu avec les clients ou les proches. »',
      en: '"Every payment automatically generates an official verifiable receipt—no disputes with clients or friends."'
    },
    benefit: {
      fr: 'Comptabilité claire et preuve de paiement disponible à tout moment.',
      en: 'Clear bookkeeping and instant proof of payment.'
    }
  },
  {
    id: 'referral',
    num: '08',
    targetTab: 'referral',
    icon: Gift,
    tag: { fr: 'RECRUTEMENT & GAINS', en: 'ACQUISITION & REWARDS' },
    title: {
      fr: 'Parrainage, lien d’invitation & missions quotidiennes',
      en: 'Referrals, Invite Link & Daily Missions'
    },
    summary: {
      fr: 'C’est l’outil principal des user acquisitors : partagez votre lien ?ref=CR-XXXX pour recruter des membres actifs et gagner des récompenses.',
      en: 'The core tool for user acquisitors: share your ?ref=CR-XXXX link to recruit active members and earn rewards.'
    },
    steps: {
      fr: [
        'Ouvrez l’onglet « Parrainage » et copiez votre lien d’invitation unique (?ref=CR-XXXX).',
        'Quand un nouveau membre crée son compte via votre lien, il devient votre filleul et commence avec 50 000 FCFA.',
        'Validez vos 3 missions quotidiennes (toutes les 24h) et montez en palier pour cumuler des points CTR et primes.'
      ],
      en: [
        'Open the "Referral" tab and copy your personal invite link (?ref=CR-XXXX).',
        'When a new user creates an account via your link, they are linked to you and receive 50,000 FCFA.',
        'Complete your 3 daily 24h missions and climb tiers to earn CTR points and bonuses.'
      ]
    },
    pitch: {
      fr: '« Inscris-toi via mon lien pour recevoir tes 50 000 FCFA de bienvenue dès maintenant et tester les virements gratuits. »',
      en: '"Sign up with my invite link to get your 50,000 FCFA welcome balance right away and try free transfers."'
    },
    benefit: {
      fr: 'Chaque nouvelle inscription via votre lien fait progresser vos gains et votre statut.',
      en: 'Every signup through your link boosts your rewards and tier.'
    }
  },
  {
    id: 'network',
    num: '09',
    targetTab: 'network',
    icon: Users,
    tag: { fr: 'CARNET D’ADRESSES', en: 'ADDRESS BOOK' },
    title: {
      fr: 'Réseau Pro & Contacts Certi-Pay',
      en: 'Pro Network & Contacts'
    },
    summary: {
      fr: 'Retrouvez les membres vérifiés du réseau pour leur envoyer un paiement en un clic sans avoir à redemander leur code.',
      en: 'Browse verified network members so you can pay them in one click without asking for their ID again.'
    },
    steps: {
      fr: [
        'Allez dans « Réseau Pro ».',
        'Recherchez un contact par nom, @identifiant ou code CR.',
        'Sélectionnez-le pour lancer un virement direct.'
      ],
      en: [
        'Open "Pro Network".',
        'Search for any contact by name, @username, or CR code.',
        'Select them to start a direct transfer.'
      ]
    },
    pitch: {
      fr: '« Tous tes contacts et partenaires restent accessibles au même endroit pour payer plus vite. »',
      en: '"All your contacts and partners stay accessible in one place for faster payments."'
    },
    benefit: {
      fr: 'Gain de temps et zéro erreur de destinataire.',
      en: 'Saves time and prevents sending errors.'
    }
  },
  {
    id: 'profile',
    num: '10',
    targetTab: 'profile',
    icon: Wallet,
    tag: { fr: 'MON PORTEFEUILLE', en: 'MY WALLET' },
    title: {
      fr: 'Coffre multi-devises & Informations du compte',
      en: 'Multi-Currency Vault & Account Info'
    },
    summary: {
      fr: 'Visualisez votre solde global converti en FCFA, le détail de chaque devise détenue et vos paramètres de compte.',
      en: 'See your total balance converted to FCFA, each individual currency wallet, and your account details.'
    },
    steps: {
      fr: [
        'Ouvrez « Coffre » dans le menu.',
        'Vérifiez votre titulaire de compte, vos protocoles actifs et vos soldes multi-devises.',
        'Changez à tout moment la devise d’affichage depuis la barre du haut (FCFA, USD, EUR…).'
      ],
      en: [
        'Open "Vault" from the menu.',
        'Check your account holder details, active zero-fee protocols, and multi-currency balances.',
        'Switch the display currency anytime in the top bar (FCFA, USD, EUR…).'
      ]
    },
    pitch: {
      fr: '« Tu sais toujours exactement combien tu possèdes au total, dans la devise de ton choix. »',
      en: '"You always know your exact total balance in whichever currency you prefer."'
    },
    benefit: {
      fr: 'Visibilité totale et claire sur tous vos avoirs.',
      en: 'Clear, instant visibility across all your holdings.'
    }
  },
  {
    id: 'updates',
    num: '11',
    targetTab: 'updates',
    icon: RefreshCw,
    tag: { fr: 'APP MOBILE & MISES À JOUR', en: 'MOBILE APP & UPDATES' },
    title: {
      fr: 'Installer sur téléphone & onglet Mises à jour',
      en: 'Install on Phone & App Updates'
    },
    summary: {
      fr: 'Installez Certi-Pay directement sur l’écran d’accueil de votre téléphone ou ordinateur et gardez l’application toujours à jour.',
      en: 'Install Certi-Pay right onto your phone or desktop home screen and keep it updated with one tap.'
    },
    steps: {
      fr: [
        'Cliquez sur le bouton « Installer l’application » dans l’en-tête (ou « Sur l’écran d’accueil » sur iPhone).',
        'Lorsqu’une nouvelle version est publiée, une alerte vous propose automatiquement de mettre l’appli à jour.',
        'Vous pouvez aussi ouvrir l’onglet « Mises à jour » et appuyer sur « Mettre l’appli à jour » à tout moment.'
      ],
      en: [
        'Tap "Install App" in the header (or "Add to Home Screen" on iPhone).',
        'Whenever a new update is published, a prompt automatically offers to update your installed app.',
        'You can also open the "Updates" tab anytime and tap "Update app".'
      ]
    },
    pitch: {
      fr: '« Pas besoin de passer par un store lourd : elle s’installe sur ton téléphone en 2 secondes et se met à jour en un bouton. »',
      en: '"No heavy app store download needed—it installs on your phone in seconds and updates with one button."'
    },
    benefit: {
      fr: 'Accès direct depuis l’icône téléphone et dernière version garantie.',
      en: 'Home-screen access and always the latest version.'
    }
  }
];

export const FormationHub: React.FC = () => {
  const { language, setLanguage, setPayTab } = useApp() as any;
  const [searchQuery, setSearchQuery] = useState('');
  const isFr = language === 'fr';

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleModules = TRAINING_MODULES.filter((mod) => {
    if (!normalizedQuery) return true;
    const textFr = `${mod.title.fr} ${mod.summary.fr} ${mod.pitch.fr} ${mod.steps.fr.join(' ')}`.toLowerCase();
    const textEn = `${mod.title.en} ${mod.summary.en} ${mod.pitch.en} ${mod.steps.en.join(' ')}`.toLowerCase();
    return textFr.includes(normalizedQuery) || textEn.includes(normalizedQuery);
  });

  return (
    <div className="max-w-5xl mx-auto space-y-6 font-mono">
      {/* Header Banner */}
      <div className="bg-white border border-[#E2E8F0] p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-2.5 py-1 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] text-[10px] font-black uppercase tracking-widest">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>
                {isFr
                  ? 'CENTRE DE FORMATION • USER ACQUISITORS'
                  : 'TRAINING ACADEMY • USER ACQUISITORS'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-black text-[#0F172A] tracking-tight uppercase">
              {isFr
                ? 'Maîtriser Certi-Pay & Recruter Facilement'
                : 'Master Certi-Pay & Onboard New Members'}
            </h1>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed max-w-3xl">
              {isFr
                ? "Retrouvez ici l'explication simple, claire et étape par étape de chaque fonctionnalité de Certi-Pay, avec les phrases exactes pour expliquer ses avantages à vos futurs utilisateurs."
                : 'Find a clear, simple, step-by-step explanation of every Certi-Pay feature, along with easy talking points to explain the benefits to new members.'}
            </p>
          </div>

          {/* Direct Language Switcher FR / EN */}
          <div className="flex items-center gap-1.5 shrink-0 self-start">
            <button
              type="button"
              onClick={() => setLanguage('fr')}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                isFr
                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
              }`}
            >
              Français
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                !isFr
                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* 4 Key Arguments in 30 seconds for Recruiters */}
        <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#0F172A]">
            <Sparkles className="w-4 h-4 text-[#2563EB]" />
            <span>
              {isFr
                ? 'Les 4 arguments simples à retenir pour convaincre en 30 secondes'
                : '4 Simple Points to Convince Someone in 30 Seconds'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="bg-white border border-[#E2E8F0] p-3 space-y-1">
              <div className="font-black text-[#2563EB] uppercase text-[10px]">
                {isFr ? '1. 0 % Frais' : '1. 0% Fees'}
              </div>
              <p className="text-[#475569] leading-snug">
                {isFr
                  ? 'Aucun frais sur les envois, réceptions et conversions de devises.'
                  : 'Zero fees on sending, receiving, or converting currencies.'}
              </p>
            </div>
            <div className="bg-white border border-[#E2E8F0] p-3 space-y-1">
              <div className="font-black text-[#2563EB] uppercase text-[10px]">
                {isFr ? '2. Zéro Cash / Kiosque' : '2. No Cash / No Kiosk'}
              </div>
              <p className="text-[#475569] leading-snug">
                {isFr
                  ? 'Tout se passe en ligne, sans jamais chercher un agent ou des billets.'
                  : 'Everything stays digital—no waiting in line or looking for cash agents.'}
              </p>
            </div>
            <div className="bg-white border border-[#E2E8F0] p-3 space-y-1">
              <div className="font-black text-[#2563EB] uppercase text-[10px]">
                {isFr ? '3. 50 000 FCFA offerts' : '3. 50,000 FCFA Bonus'}
              </div>
              <p className="text-[#475569] leading-snug">
                {isFr
                  ? 'Chaque nouveau membre reçoit 50 000 FCFA dès l’ouverture du compte.'
                  : 'Every new member receives 50,000 FCFA upon creating an account.'}
              </p>
            </div>
            <div className="bg-white border border-[#E2E8F0] p-3 space-y-1">
              <div className="font-black text-[#2563EB] uppercase text-[10px]">
                {isFr ? '4. Prêt en 30 sec' : '4. Ready in 30 Sec'}
              </div>
              <p className="text-[#475569] leading-snug">
                {isFr
                  ? 'Juste un nom, un code PIN à 4 chiffres et votre lien d’invitation.'
                  : 'Just a name, a 4-digit PIN, and your referral invite link.'}
              </p>
            </div>
          </div>
        </div>

        {/* Search bar for training topics */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isFr
                ? 'Rechercher une fonctionnalité (ex : virement, lien, parrainage, QR code, mise à jour...)'
                : 'Search a feature (e.g. transfer, link, referral, QR code, update...)'
            }
            className="w-full pl-9 pr-4 py-2.5 bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#2563EB] focus:bg-white outline-none text-xs text-[#0F172A]"
          />
        </div>
      </div>

      {/* Feature-by-Feature Training Modules */}
      <div className="space-y-4">
        {visibleModules.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] p-8 text-center text-xs text-[#64748B]">
            {isFr
              ? 'Aucun module ne correspond à votre recherche.'
              : 'No training module matches your search.'}
          </div>
        ) : (
          visibleModules.map((mod) => {
            const Icon = mod.icon;
            const currentSteps = isFr ? mod.steps.fr : mod.steps.en;

            return (
              <article
                key={mod.id}
                className="bg-white border border-[#E2E8F0] p-5 sm:p-6 shadow-xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-black text-[#2563EB] uppercase tracking-widest">
                          {mod.num} • {isFr ? mod.tag.fr : mod.tag.en}
                        </span>
                      </div>
                      <h2 className="text-base sm:text-lg font-display font-black text-[#0F172A] mt-0.5">
                        {isFr ? mod.title.fr : mod.title.en}
                      </h2>
                    </div>
                  </div>

                  {mod.targetTab && (
                    <button
                      type="button"
                      onClick={() => setPayTab(mod.targetTab)}
                      className="self-start sm:self-center px-3 py-1.5 bg-[#EFF6FF] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-[#BFDBFE] hover:border-[#2563EB] text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
                    >
                      <span>{isFr ? 'Ouvrir cet onglet' : 'Open this tab'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#334155] leading-relaxed font-medium">
                  {isFr ? mod.summary.fr : mod.summary.en}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Step by step usage */}
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2.5">
                    <div className="text-[10px] font-black uppercase tracking-wider text-[#0F172A]">
                      {isFr ? 'Comment l’utiliser (étape par étape)' : 'How to use it (step by step)'}
                    </div>
                    <ul className="space-y-2 text-xs text-[#475569]">
                      {currentSteps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* How to explain + Benefit */}
                  <div className="space-y-3 flex flex-col justify-between">
                    <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-4 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#2563EB]">
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>
                          {isFr
                            ? 'Comment l’expliquer simplement à un nouveau membre'
                            : 'How to explain it simply to a new member'}
                        </span>
                      </div>
                      <p className="text-xs text-[#0F172A] leading-relaxed italic">
                        {isFr ? mod.pitch.fr : mod.pitch.en}
                      </p>
                    </div>

                    <div className="bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-900">
                      <strong className="uppercase text-[10px] tracking-wider block text-emerald-700 mb-0.5">
                        {isFr ? 'Avantage clé' : 'Key benefit'}
                      </strong>
                      {isFr ? mod.benefit.fr : mod.benefit.en}
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Bottom Quick Action for User Acquisitors */}
      <div className="bg-[#0F172A] text-white p-5 sm:p-6 border border-[#0F172A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-[10px] font-black uppercase tracking-widest text-blue-400">
            {isFr ? 'PRÊT À RECRUTER ?' : 'READY TO ACQUIRE USERS?'}
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-snug">
            {isFr
              ? 'Récupérez votre lien de parrainage personnel (?ref=CR-XXXX) et commencez à inviter de nouveaux membres actifs dès maintenant.'
              : 'Grab your personal referral link (?ref=CR-XXXX) and start inviting new active members right now.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPayTab('referral')}
          className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors shrink-0"
        >
          <Gift className="w-4 h-4" />
          <span>{isFr ? 'Aller au Parrainage' : 'Go to Referrals'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
