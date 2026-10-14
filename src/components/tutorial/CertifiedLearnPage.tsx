import React from 'react';
import { useApp } from '../../context/AppContext.js';
import { CertifiedTutorialPage } from './CertifiedTutorialPage.js';
import {
  BookOpen, Layers, CreditCard, Search, Sparkles, FileText, Wallet,
  ArrowRight, Lock, Globe2, Languages, UserCheck, Smartphone, FileDown,
  Database, Image, Music, QrCode, History, RefreshCw, Send, Link2,
  ShieldCheck, HelpCircle, Gift, Compass
} from 'lucide-react';

type LearnItem = {
  icon: React.ElementType;
  title: string;
  simple: string;
  steps: string[];
};

const LearnCard: React.FC<{ item: LearnItem; index: number }> = ({ item, index }) => {
  const Icon = item.icon;
  return (
    <article className="bg-white border border-[#E2E8F0] p-5 sm:p-6 shadow-sm hover:border-[#2563EB] transition-colors">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 shrink-0 bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#2563EB]" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[9px] font-mono font-black uppercase tracking-widest text-[#2563EB] mb-1">
            LEARN {String(index + 1).padStart(2, '0')}
          </div>
          <h3 className="text-base sm:text-lg font-display font-black uppercase tracking-tight text-[#0F172A]">
            {item.title}
          </h3>
          <p className="mt-2 text-sm text-[#475569] leading-relaxed">
            {item.simple}
          </p>
          <ol className="mt-4 space-y-2">
            {item.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#475569]">
                <span className="w-5 h-5 shrink-0 rounded-full bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] flex items-center justify-center font-mono font-black text-[9px]">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
};

export const CertifiedLearnPage: React.FC = () => {
  const { language } = useApp() as any;
  const isFr = language === 'fr';

  const items: LearnItem[] = isFr ? [
    {
      icon: Layers,
      title: 'Market — commencer un projet',
      simple: 'Market sert à trouver une entreprise, choisir un métier créatif et construire un projet étape par étape.',
      steps: [
        'Ouvre Market.',
        'Clique sur « Étapes Market » puis commence par la Découverte.',
        'Choisis une entreprise et le métier créatif qui correspond à ton savoir-faire.',
        'Passe aux Idées pour obtenir 7 concepts.',
        'Choisis un concept, construis le Brief, puis vérifie le récapitulatif.',
        'Quand le projet est prêt, passe au Post Studio puis au Règlement.'
      ]
    },
    {
      icon: Search,
      title: 'Découverte — trouver une entreprise',
      simple: 'Cette étape sert simplement à chercher une entreprise qui peut avoir besoin de ton travail.',
      steps: [
        'Choisis un pays ou un secteur.',
        'Parcours les entreprises proposées.',
        'Ouvre une entreprise pour voir ses informations.',
        'Sélectionne celle sur laquelle tu veux travailler.'
      ]
    },
    {
      icon: Sparkles,
      title: 'Idées — obtenir 7 concepts',
      simple: 'Après avoir choisi une entreprise, CERTIFIED peut proposer 7 idées de projet adaptées.',
      steps: [
        'Lance la génération des idées.',
        'Lis les 7 concepts.',
        'Compare-les tranquillement.',
        'Choisis celui que tu veux transformer en projet.'
      ]
    },
    {
      icon: FileText,
      title: 'Brief — définir le projet',
      simple: 'Le Brief transforme ton idée en travail concret : livrables, détails et conditions du projet.',
      steps: [
        'Ouvre le concept choisi.',
        'Complète ou vérifie les informations du projet.',
        'Vérifie les livrables et le montant.',
        'Valide le Brief lorsque tout est correct.'
      ]
    },
    {
      icon: Image,
      title: 'Post Studio — vérifier le rendu',
      simple: 'Cette étape sert à vérifier le résultat créatif et à préparer sa présentation.',
      steps: [
        'Regarde le rendu du projet.',
        'Vérifie que le travail correspond au Brief.',
        'Utilise les options de partage si tu veux présenter le projet.',
        'Tu peux ensuite passer au règlement.'
      ]
    },
    {
      icon: Database,
      title: 'Générateur 100 lignes',
      simple: 'Cet outil sert à générer ou charger rapidement un grand volume de lignes de données.',
      steps: [
        'Ouvre ton menu de profil.',
        'Clique sur « Générateur 100 Lignes ».',
        'Utilise le générateur selon les champs proposés.',
        'Vérifie les données avant de les utiliser.'
      ]
    },
    {
      icon: Image,
      title: 'Médiathèque',
      simple: 'La Médiathèque sert à consulter et gérer les ressources visuelles et les assets de l’écosystème.',
      steps: [
        'Dans Market, ouvre « Médiathèque ».',
        'Déverrouille-la avec le mot de passe si demandé.',
        'Choisis la catégorie ou l’asset à consulter.',
        'Utilise les outils disponibles sur la fiche de l’asset.'
      ]
    },
    {
      icon: Music,
      title: 'Audiothèque',
      simple: 'L’Audiothèque est l’espace réservé aux ressources audio.',
      steps: [
        'Dans Market, ouvre « Audiothèque ».',
        'Entre le mot de passe si l’accès est verrouillé.',
        'Parcours les ressources audio disponibles.',
        'Utilise les contrôles proposés pour consulter les fichiers.'
      ]
    },
    {
      icon: Globe2,
      title: 'Mondothèque — générateur de mondes 3D & master prompts',
      simple: 'La Mondothèque synthétise un univers 3D complet à partir de 4 racines fondamentales : Cosmologie, Ancrage, Paradigme et Échelle.',
      steps: [
        'Dans Market, clique sur l’onglet « Mondothèque » situé à côté de l’Audiothèque.',
        'Entre le mot de passe si l’accès est verrouillé.',
        'Sélectionne les 4 axes : Cosmologie, Ancrage, Paradigme et Échelle pour définir ton univers.',
        'Ajuste si souhaité les paramètres de climat, relief et énergie dans « Paramètres Climat/Matière ».',
        'Consulte le Master Prompt de Worldbuilding synthétisé en direct dans le panneau de droite.',
        'Copie le Master Prompt pour ton moteur 3D ou exporte la fiche monde en JSON.'
      ]
    },
    {
      icon: CreditCard,
      title: 'Money — vue d’ensemble',
      simple: 'Money est la partie financière de CERTIFIED. Elle permet de convertir, envoyer, recevoir et consulter les opérations.',
      steps: [
        'Ouvre Money.',
        'Connecte ton compte si une connexion est nécessaire.',
        'Choisis le service dont tu as besoin.',
        'Vérifie toujours le montant et la monnaie avant de confirmer.'
      ]
    },
    {
      icon: RefreshCw,
      title: 'Conversion instantanée',
      simple: 'Convertis un montant d’une monnaie vers une autre.',
      steps: [
        'Ouvre Money → Conversion instantanée.',
        'Choisis la monnaie de départ.',
        'Choisis la monnaie d’arrivée.',
        'Entre le montant puis vérifie le résultat.',
        'Confirme seulement lorsque tout est correct.'
      ]
    },
    {
      icon: Link2,
      title: 'Lien de paiement',
      simple: 'Crée un lien que tu peux partager pour demander un paiement.',
      steps: [
        'Ouvre Money → Lien de paiement.',
        'Prépare le montant demandé.',
        'Génère le lien.',
        'Copie-le et partage-le avec la personne concernée.'
      ]
    },
    {
      icon: Gift,
      title: 'Referral & Rewards — parrainer et gagner des récompenses',
      simple: 'Cette section permet d’utiliser ton code ou ton lien de parrainage pour inviter de nouvelles personnes et suivre les récompenses liées au programme.',
      steps: [
        'Ouvre « Referral & Rewards ».',
        'Copie ton code ou ton lien de parrainage personnel.',
        'Partage-le avec la personne que tu souhaites inviter.',
        'Lorsque la personne s’inscrit avec ton parrainage, son inscription est associée à ton compte selon les règles du programme.',
        'Retourne dans « Referral & Rewards » pour suivre les parrainages et les récompenses disponibles.'
      ]
    },
    {
      icon: Send,
      title: 'Virement P2P',
      simple: 'Envoie des fonds directement à un autre compte CERTIFIED.',
      steps: [
        'Ouvre Money → Virement P2P.',
        'Indique le destinataire avec son identifiant.',
        'Entre le montant et la monnaie.',
        'Relis les informations.',
        'Confirme le virement.'
      ]
    },
    {
      icon: QrCode,
      title: 'Recevoir & ID',
      simple: 'Cette section permet de partager ton identité CERTIFIED pour recevoir un paiement.',
      steps: [
        'Ouvre Money → Recevoir & ID.',
        'Affiche ton nom d’utilisateur ou ton code CERTIFIED.',
        'Tu peux utiliser le QR Code lorsque cette option est proposée.',
        'Partage uniquement les informations nécessaires.'
      ]
    },
    {
      icon: History,
      title: 'Grand livre & reçus',
      simple: 'Retrouve tes opérations et ouvre leurs reçus.',
      steps: [
        'Ouvre Money → Grand Livre & Reçus.',
        'Utilise les filtres pour afficher les virements ou conversions.',
        'Utilise la recherche pour retrouver une opération.',
        'Clique sur une opération pour consulter son reçu lorsqu’il est disponible.'
      ]
    },
    {
      icon: Wallet,
      title: 'Coffre multi-devises',
      simple: 'Consulte tes soldes dans les différentes monnaies disponibles.',
      steps: [
        'Ouvre Money → Coffre Multi-Devises.',
        'Regarde les soldes affichés.',
        'Choisis une monnaie d’affichage si le sélecteur est disponible.',
        'Utilise cette vue pour comprendre la composition de ton portefeuille.'
      ]
    },
    {
      icon: Globe2,
      title: 'Choisir la monnaie d’affichage',
      simple: 'Le sélecteur de monnaie change la façon dont les montants du grand livre sont affichés.',
      steps: [
        'Ouvre le sélecteur de monnaie.',
        'Choisis la monnaie souhaitée.',
        'Les montants affichés sont recalculés dans cette monnaie lorsque la conversion est disponible.'
      ]
    },
    {
      icon: UserCheck,
      title: 'Google Auth & profil',
      simple: 'Connecte-toi pour associer ton espace, tes soldes et tes opérations à ton compte.',
      steps: [
        'Clique sur « Google Auth ».',
        'Connecte-toi ou inscris-toi.',
        'Ouvre ton profil pour consulter tes informations.',
        'Déconnecte-toi depuis le même menu lorsque tu as terminé.'
      ]
    },
    {
      icon: Lock,
      title: 'Verrouiller l’application',
      simple: 'Le bouton de verrouillage protège l’accès à l’application.',
      steps: [
        'Clique sur « Verrouiller » dans l’en-tête.',
        'L’application passe en mode sécurisé.',
        'Utilise le mot de passe maître pour reprendre l’accès.'
      ]
    },
    {
      icon: Languages,
      title: 'Langue',
      simple: 'Change la langue de l’interface depuis le sélecteur de langue.',
      steps: [
        'Ouvre le sélecteur de langue.',
        'Choisis la langue disponible.',
        'L’interface utilise immédiatement la langue sélectionnée là où les traductions sont disponibles.'
      ]
    },
    {
      icon: Smartphone,
      title: 'Installer l’application',
      simple: 'Le bouton PWA permet d’installer CERTIFIED comme une application sur un appareil compatible.',
      steps: [
        'Clique sur le bouton d’installation lorsqu’il apparaît.',
        'Accepte l’installation proposée par le navigateur.',
        'Lance ensuite CERTIFIED depuis l’icône installée.'
      ]
    },
    {
      icon: FileDown,
      title: 'Manuel PDF',
      simple: 'Le bouton PDF permet de générer le manuel utilisateur.',
      steps: [
        'Ouvre le menu de profil ou le bouton PDF du bas de page.',
        'Lance la génération du manuel.',
        'Ouvre ou enregistre le PDF généré.'
      ]
    },
    {
      icon: HelpCircle,
      title: 'Visites guidées',
      simple: 'Les visites guidées montrent directement où cliquer dans l’application.',
      steps: [
        'Depuis Learn, tu peux consulter les 12 étapes du tutoriel existant.',
        'Utilise « Lancer la visite guidée » pour suivre les étapes dans l’interface.',
        'Dans Money, utilise aussi le guide interactif du Money/Pay Hub pour découvrir ses services.'
      ]
    },
    {
      icon: Compass,
      title: 'Hub & présentation de l’écosystème',
      simple: 'Ce bouton ouvre la page qui présente CERTIFIED, son écosystème et ses partenaires.',
      steps: [
        'Dans l’en-tête, clique sur « Hub Écosystème ».',
        'Lis la présentation et les différentes sections.',
        'Utilise « Lancer l’application » pour revenir à CERTIFIED.'
      ]
    },
    {
      icon: UserCheck,
      title: 'Menu profil — compte et réglages',
      simple: 'Le menu profil regroupe les actions importantes liées à ton compte.',
      steps: [
        'Clique sur ton avatar en haut à droite.',
        'Consulte ton profil et tes soldes.',
        'Depuis ce menu, tu peux aussi ouvrir le générateur, le manuel PDF ou verrouiller l’application.'
      ]
    },
    {
      icon: Wallet,
      title: 'Budget projet — réclamer et utiliser un budget',
      simple: 'Chaque projet possède son propre budget, séparé du salaire. Le budget peut être augmenté sans plafond et sert à financer les besoins du projet.',
      steps: [
        'Ouvre Pay Hub → Budget projet.',
        'Sélectionne le projet en cours.',
        'Entre le montant à allouer puis clique sur « Réclamer budget ».',
        'Le montant augmente le budget disponible du projet sans modifier ton salaire.',
        'Pour une dépense, indique le montant, le prestataire, la catégorie et l’objet.',
        'Génère le lien de paiement et envoie-le au prestataire.',
        'Le montant reste réservé jusqu’à la validation du lien par le prestataire.',
        'Après validation, le montant passe de disponible à dépensé et le prestataire est crédité.'
      ]
    },
    {
      icon: UserCheck,
      title: 'Réseau professionnel & Chat',
      simple: 'Le réseau permet de rechercher d’autres utilisateurs, de les ajouter comme professionnels liés et de discuter directement avec eux.',
      steps: [
        'Ouvre Pay Hub → Réseau professionnel & Chat.',
        'Recherche une personne par nom, identifiant ou code CERTIFIED.',
        'Clique sur « Ajouter » pour créer le lien professionnel.',
        'Lorsqu’un professionnel est lié, son statut apparaît comme « Lié ».',
        'Clique sur « Chat » pour ouvrir la conversation.',
        'Écris ton message puis envoie-le.'
      ]
    },
    {
      icon: Layers,
      title: 'Navigation principale',
      simple: 'Les trois grandes catégories servent à passer rapidement d’une partie de CERTIFIED à une autre.',
      steps: [
        'Market = créer et suivre un projet.',
        'Money = gérer les opérations financières.',
        'Learn = apprendre à utiliser toutes les fonctions de l’application.'
      ]
    }
  ] : [
    {
      icon: Layers, title: 'Market — start a project',
      simple: 'Market helps you find a company, choose a creative skill and build a project step by step.',
      steps: ['Open Market.', 'Start with Discovery.', 'Choose a company and creative skill.', 'Generate 7 Ideas.', 'Choose one, build the Brief, review it.', 'Finish with Post Studio and Settlement.']
    },
    {
      icon: Search, title: 'Discovery — find a company',
      simple: 'Use Discovery to find a company that may need your creative work.',
      steps: ['Choose a country or sector.', 'Browse companies.', 'Open a company to inspect it.', 'Select your target company.']
    },
    {
      icon: Sparkles, title: 'Ideas — get 7 concepts',
      simple: 'After selecting a company, CERTIFIED can propose 7 project concepts.',
      steps: ['Start idea generation.', 'Read the 7 concepts.', 'Compare them.', 'Choose one.']
    },
    {
      icon: FileText, title: 'Brief — define the project',
      simple: 'The Brief turns an idea into clear project work, deliverables and terms.',
      steps: ['Open the selected concept.', 'Review the project information.', 'Check deliverables and amount.', 'Confirm the Brief.']
    },
    {
      icon: Image, title: 'Post Studio — review the result',
      simple: 'Review the creative result and prepare its presentation.',
      steps: ['Inspect the result.', 'Check it against the Brief.', 'Use sharing options if needed.', 'Continue to settlement.']
    },
    {
      icon: Database, title: '100-Row Generator',
      simple: 'Generate or load a large block of data quickly.',
      steps: ['Open your profile menu.', 'Choose 100-Row Generator.', 'Use the available fields.', 'Review the generated data.']
    },
    {
      icon: Image, title: 'Media Library',
      simple: 'Browse visual resources and assets.',
      steps: ['Market → Media Library.', 'Unlock it if requested.', 'Choose an asset or category.', 'Use the tools available on its asset page.']
    },
    {
      icon: Music, title: 'Audio Library',
      simple: 'Browse the application’s audio resources.',
      steps: ['Market → Audio Library.', 'Enter the password if locked.', 'Browse the audio resources.', 'Use the available playback controls.']
    },
    {
      icon: Globe2, title: 'Worldbuilder (Mondothèque) — 3D Worlds & Master Prompts',
      simple: 'The Mondothèque synthesizes a complete 3D world from 4 foundational roots: Cosmology, Grounding, Paradigm, and Scale.',
      steps: [
        'In Market, click on the “Mondothèque” tab next to Audio Library.',
        'Enter the password if locked.',
        'Select the 4 axes: Cosmology, Grounding, Paradigm, and Scale to shape your world.',
        'Fine-tune climate, terrain, and energy parameters in “World Parameters”.',
        'Review the live-synthesized 3D Master Worldbuilding Prompt on the right.',
        'Copy the Master Prompt or export the complete world configuration in JSON.'
      ]
    },
    {
      icon: CreditCard, title: 'Money — overview',
      simple: 'Money is the financial area for conversions, sending, receiving and transaction history.',
      steps: ['Open Money.', 'Sign in if needed.', 'Choose the service.', 'Always review amount and currency before confirming.']
    },
    {
      icon: RefreshCw, title: 'Instant Conversion',
      simple: 'Convert an amount from one currency to another.',
      steps: ['Money → Instant Conversion.', 'Choose the source currency.', 'Choose the destination currency.', 'Enter the amount and review the result.', 'Confirm when correct.']
    },
    {
      icon: Link2, title: 'Payment Link',
      simple: 'Create a payment link that you can share.',
      steps: ['Money → Payment Link.', 'Prepare the requested amount.', 'Generate the link.', 'Copy and share it.']
    },
    {
      icon: Gift,
      title: 'Referral & Rewards — invite and earn rewards',
      simple: 'This section lets you use your personal referral code or link to invite new people and track rewards connected to the referral program.',
      steps: [
        'Open “Referral & Rewards”.',
        'Copy your personal referral code or link.',
        'Share it with the person you want to invite.',
        'When that person signs up through your referral, the referral is associated with your account according to the program rules.',
        'Return to “Referral & Rewards” to track referrals and available rewards.'
      ]
    },
    {
      icon: Send, title: 'P2P Transfer',
      simple: 'Send funds directly to another CERTIFIED account.',
      steps: ['Money → P2P Transfer.', 'Enter the recipient ID.', 'Enter amount and currency.', 'Review.', 'Confirm.']
    },
    {
      icon: QrCode, title: 'Receive & ID',
      simple: 'Share your CERTIFIED identity so someone can send you funds.',
      steps: ['Money → Receive & ID.', 'Show your username or CERTIFIED code.', 'Use the QR code when available.', 'Share only what is necessary.']
    },
    {
      icon: History, title: 'Ledger & Receipts',
      simple: 'Find transactions and open their receipts.',
      steps: ['Money → Ledger & Receipts.', 'Use filters.', 'Search by receipt, description or recipient.', 'Open a transaction to view its receipt when available.']
    },
    {
      icon: Wallet, title: 'Multi-Currency Vault',
      simple: 'View balances across available currencies.',
      steps: ['Money → Multi-Currency Vault.', 'Review balances.', 'Choose a display currency when available.', 'Use the view to understand your portfolio.']
    },
    {
      icon: Globe2, title: 'Display currency',
      simple: 'Change the currency used to display ledger amounts.',
      steps: ['Open the currency selector.', 'Choose a currency.', 'Amounts are displayed in that currency when conversion data is available.']
    },
    {
      icon: UserCheck, title: 'Google Auth & profile',
      simple: 'Sign in to connect your workspace, balances and transactions to your account.',
      steps: ['Click Google Auth.', 'Sign in or register.', 'Open your profile for account information.', 'Log out from the same menu when finished.']
    },
    {
      icon: Lock, title: 'Lock the application',
      simple: 'Lock the app when you want to protect access.',
      steps: ['Click Lock in the header.', 'The app enters secure mode.', 'Use the master password to regain access.']
    },
    {
      icon: Languages, title: 'Language',
      simple: 'Change the interface language.',
      steps: ['Open the language selector.', 'Choose a language.', 'The interface updates where translations are available.']
    },
    {
      icon: Smartphone, title: 'Install the app',
      simple: 'The PWA button can install CERTIFIED like an app on supported devices.',
      steps: ['Click the install button when shown.', 'Accept the browser installation prompt.', 'Open CERTIFIED from the installed icon.']
    },
    {
      icon: FileDown, title: 'User manual PDF',
      simple: 'Generate the user manual as a PDF.',
      steps: ['Open the profile menu or footer PDF button.', 'Generate the manual.', 'Open or save the PDF.']
    },
    {
      icon: HelpCircle, title: 'Guided tours',
      simple: 'Guided tours show you where to click inside the application.',
      steps: ['Use the 12 existing tutorial steps from Learn.', 'Launch the guided tour to follow the interface.', 'Use the Money/Pay Hub interactive tour for its financial services.']
    },
    {
      icon: Compass,
      title: 'Ecosystem Hub & presentation',
      simple: 'This button opens the page that presents CERTIFIED, its ecosystem and partners.',
      steps: ['Click Ecosystem Hub in the header.', 'Read the presentation sections.', 'Use Launch App to return to CERTIFIED.']
    },
    {
      icon: UserCheck,
      title: 'Profile menu — account and settings',
      simple: 'The profile menu groups the main actions related to your account.',
      steps: ['Click your avatar in the top-right corner.', 'Review your profile and balances.', 'From this menu you can also open the generator, PDF manual or lock the app.']
    },
    {
      icon: Wallet,
      title: 'Project Budget — claim and use a project budget',
      simple: 'Every project has its own budget, separate from salary. The budget can be increased without a maximum cap and is used to fund project needs.',
      steps: [
        'Open Money → Project Budget.',
        'Select the active project.',
        'Enter the amount to allocate and click “Claim Budget”.',
        'The amount increases the project budget without changing your salary.',
        'For a project expense, enter the amount, provider, category and purpose.',
        'Generate the payment link and send it to the provider.',
        'The amount remains reserved until the provider validates the link.',
        'After validation, the amount moves from available to spent and the provider is credited.'
      ]
    },
    {
      icon: UserCheck,
      title: 'Professional Network & Chat',
      simple: 'The network lets you search for other users, add them as linked professionals and chat with them directly.',
      steps: [
        'Open Money → Professional Network & Chat.',
        'Search by name, username or CERTIFIED code.',
        'Click “Add” to create a professional link.',
        'Linked professionals are shown with the “Linked” status.',
        'Click “Chat” to open the conversation.',
        'Write and send your message.'
      ]
    },
    {
      icon: Layers,
      title: 'Main navigation',
      simple: 'The three main categories let you move quickly through CERTIFIED.',
      steps: ['Market = create and manage a project.', 'Money = manage financial operations.', 'Learn = learn how to use every part of the application.']
    }
  ];

  return (
    <div className="space-y-8">
      <section className="bg-white border border-[#CBD5E1] p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 shrink-0 bg-[#2563EB] text-white flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-black uppercase tracking-widest text-[#2563EB]">
              CERTIFIED / LEARN
            </div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-display font-black uppercase tracking-tight text-[#0F172A]">
              {isFr ? 'Comment utiliser CERTIFIED' : 'How to use CERTIFIED'}
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-[#475569] leading-relaxed">
              {isFr
                ? 'Des explications simples. Chaque bloc répond à une seule question : « Qu’est-ce que je fais maintenant ? »'
                : 'Simple explanations. Each block answers one question: “What do I do now?”'}
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {items.map((item, index) => <LearnCard key={item.title} item={item} index={index} />)}
      </section>

      <section className="bg-[#0F172A] text-white p-6 sm:p-8 border border-[#334155]">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#38BDF8] mt-0.5 shrink-0" />
          <div>
            <h2 className="font-display font-black uppercase tracking-tight">
              {isFr ? 'Règle simple avant une opération financière' : 'Simple rule before a financial action'}
            </h2>
            <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
              {isFr
                ? 'Avant de confirmer un paiement, une conversion ou un virement : vérifie toujours le destinataire, le montant et la monnaie.'
                : 'Before confirming a payment, conversion or transfer: always check the recipient, amount and currency.'}
            </p>
          </div>
        </div>
      </section>

      <div className="pt-4 border-t border-[#E2E8F0]">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-4 h-4 text-[#2563EB]" />
          <h2 className="text-lg font-display font-black uppercase text-[#0F172A]">
            {isFr ? 'Tutoriel guidé en 12 étapes' : '12-step guided tutorial'}
          </h2>
        </div>
        <CertifiedTutorialPage />
      </div>
    </div>
  );
};
