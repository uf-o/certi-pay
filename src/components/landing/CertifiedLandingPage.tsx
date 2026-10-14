import React, { useState } from 'react';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { PWAInstallButton } from '../PWAInstallButton.js';
import { generateUserManualPdf } from '../../utils/generateUserManualPdf.js';
import { CreativeInterviewsSection } from '../interviews/CreativeInterviewsSection.js';
import { CreativeInterviewWriter } from '../interviews/CreativeInterviewWriter.js';
import { CreativeInterviewReader } from '../interviews/CreativeInterviewReader.js';
import { CreativeInterview } from '../../types/creativeInterview.js';
import {
  Sparkles,
  ArrowRight,
  ExternalLink,
  Laptop,
  Mail,
  ShieldCheck,
  Globe,
  Wallet,
  BookOpen,
  Briefcase,
  Layers,
  GraduationCap,
  Compass,
  CheckCircle2,
  Lock,
  Download,
  FileDown,
  Twitter,
  Instagram,
  ChevronDown,
  ChevronUp,
  Cpu,
  HeartHandshake,
  DollarSign,
  Palette,
  Music,
  Gamepad2,
  Box,
  HelpCircle,
  Zap,
  Award,
  Copy,
  Check,
  Code2
} from 'lucide-react';

interface CertifiedLandingPageProps {
  onLaunchApp: () => void;
  language?: 'fr' | 'en';
  onToggleLanguage?: (lang: 'fr' | 'en') => void;
}

export const CertifiedLandingPage: React.FC<CertifiedLandingPageProps> = ({
  onLaunchApp,
  language: initialLang = 'fr',
  onToggleLanguage
}) => {
  const [lang, setLang] = useState<'fr' | 'en'>(initialLang);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [activePartnerFilter, setActivePartnerFilter] = useState<'all' | 'schools' | 'infra' | 'wellness'>('all');
  const [copiedUrlId, setCopiedUrlId] = useState<string | null>(null);
  const [interviewsMode, setInterviewsMode] = useState<'none' | 'writer' | 'reader'>('none');
  const [readerSelectedId, setReaderSelectedId] = useState<string | null>(null);

  const isFr = lang === 'fr';

  // Subview: Writer
  if (interviewsMode === 'writer') {
    return (
      <CreativeInterviewWriter
        onBack={() => setInterviewsMode('none')}
        onInterviewSubmitted={(created) => {
          setReaderSelectedId(created.id);
          setInterviewsMode('reader');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        language={lang}
      />
    );
  }

  // Subview: Reader
  if (interviewsMode === 'reader') {
    return (
      <CreativeInterviewReader
        onBack={() => {
          setInterviewsMode('none');
          setReaderSelectedId(null);
        }}
        onOpenWriter={() => {
          setInterviewsMode('writer');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        selectedInterviewId={readerSelectedId}
        language={lang}
      />
    );
  }

  const handleCopyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopiedUrlId(id);
      setTimeout(() => setCopiedUrlId(null), 2000);
    }).catch(() => {});
  };

  const switchLanguage = (newLang: 'fr' | 'en') => {
    setLang(newLang);
    if (onToggleLanguage) onToggleLanguage(newLang);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const keyMetrics = [
    {
      value: '91',
      label: isFr ? 'Métiers Digitaux Répertoriés' : 'Digital Disciplines',
      sub: isFr ? 'Tech, UX/UI, IoT, Data & IA, Cybersécurité, Marketing' : 'Tech, UX/UI, IoT, Data & AI, Cybersecurity, Marketing'
    },
    {
      value: '195',
      label: isFr ? 'Pays Couverts' : 'Countries Covered',
      sub: isFr ? 'Missions & opportunités internationales' : 'Global opportunities & client reach'
    },
    {
      value: '0.00%',
      label: isFr ? 'Protocole Zero-Fee' : 'Zero-Fee Protocol',
      sub: isFr ? '100% de la rémunération versée au créatif' : 'Zero commission taken from creators'
    },
    {
      value: '05',
      label: isFr ? 'Phases de Workflow' : 'Workflow Phases',
      sub: isFr ? 'De la découverte au virement garanti' : 'From discovery to secure settlement'
    },
    {
      value: 'P2P',
      label: isFr ? 'Règlements P2P Pay Hub' : 'Pay Hub P2P Settlement',
      sub: isFr ? 'Transactions directes de pair à pair à 0% de commission' : 'Direct peer-to-peer settlement with 0% fee'
    },
    {
      value: '100%',
      label: isFr ? 'Pratique & Autodidactes' : 'Learning by Doing',
      sub: isFr ? 'Résolution de problèmes réels d’entreprises' : 'Real-world problem solving'
    }
  ];

  const partners = [
    {
      id: 'eagle-sound-school',
      title: 'Eagle Sound School',
      category: isFr ? 'École de Son & Audio Engineering' : 'Sound & Audio Engineering School',
      group: 'schools' as const,
      url: 'https://eagle-sound-school.vercel.app/',
      displayUrl: 'eagle-sound-school.vercel.app',
      icon: Music,
      badge: 'AUDIO & ICC',
      color: '#2563EB',
      description: isFr
        ? "École d'excellence internationale dédiée aux arts et technologies du son : ingénierie sonore, production musicale, mixage, mastering stéréophonique & immersif, sound design pour cinéma & jeu vidéo, et leadership stratégique dans les industries culturelles et créatives."
        : "International school of sound engineering, music production, mixing, mastering, spatial audio, cinema & game sound design, and creative industries leadership.",
      roleInEcosystem: isFr
        ? "Forme les créateurs aux standards acoustiques et musicaux les plus rigoureux du marché. Les compétences acquises débloquent directement les missions de production sonore et de sound design rémunérées sur CERTIFIED."
        : "Trains creators to professional acoustic and musical standards, unlocking paid sound design and audio production briefs on CERTIFIED.",
      ecosystemSynergy: isFr
        ? "Suivez vos cours de mixage ou de composition MAO chez Eagle Sound School, puis sélectionnez en parallèle des briefs d'entreprises dans l'Audiothèque CERTIFIED pour monétiser immédiatement vos rendus."
        : "Take mixing or music production courses with Eagle Sound School, while simultaneously fulfilling paid enterprise audio briefs on CERTIFIED.",
      skillsTaught: isFr
        ? ['Sound Design Film & Jeu Vidéo', 'Production Musicale MAO', 'Mixage & Mastering', 'Audiothèque CERTIFIED']
        : ['Film & Game Sound Design', 'Music Production', 'Mixing & Mastering', 'CERTIFIED Audio Library']
    },
    {
      id: 'wrld-image-school',
      title: 'WRLD Image School',
      category: isFr ? 'École d’Image, 3D & Direction Artistique' : 'Visual Arts & Art Direction School',
      group: 'schools' as const,
      url: 'https://wrld-image-school.vercel.app/',
      displayUrl: 'wrld-image-school.vercel.app',
      icon: Palette,
      badge: 'VISUAL & 3D',
      color: '#7C3AED',
      description: isFr
        ? "École d'avant-garde dédiée à la direction artistique contemporaine, l'imagerie numérique haute définition, l'identité de marque, la 3D stylisée, l'animation et le design visuel futuriste pour les marques, le divertissement et le web spatial."
        : "Cutting-edge academy for art direction, high-definition digital imaging, brand identity, stylized 3D, animation, and futuristic visual design.",
      roleInEcosystem: isFr
        ? "Prépare les talents visuels aux exigences esthétiques des marques modernes. Les étudiants créent des chartes graphiques, des univers 3D et des campagnes directement monétisables dans l'application."
        : "Prepares visual talents for modern brand aesthetics, allowing creators to produce brand identities and 3D worlds directly monetizable on CERTIFIED.",
      ecosystemSynergy: isFr
        ? "Apprenez la direction artistique et l'imagerie 3D chez WRLD Image School, tout en appliquant vos projets d'études sur des cas réels d'entreprises mondiales répertoriées dans le Market CERTIFIED."
        : "Master art direction and 3D visual craft with WRLD Image School, while executing real-world brand challenges on CERTIFIED Market.",
      skillsTaught: isFr
        ? ['Direction Artistique & Branding', 'Imagerie Numérique & Concept Art', '3D Stylisée & Rendu', 'Animation & Motion']
        : ['Art Direction & Branding', 'Digital Imaging & Concept Art', 'Stylized 3D & Rendering', 'Animation & Motion']
    },
    {
      id: 'certified-gaming-studio',
      title: 'Certified Gaming Studio',
      category: isFr ? 'École & Studio de Jeu Vidéo' : 'Video Game School & Studio',
      group: 'schools' as const,
      url: 'https://certified-gaming.vercel.app/',
      displayUrl: 'certified-gaming.vercel.app',
      icon: Gamepad2,
      badge: 'GAMING & INTERACTIVE',
      color: '#7C3AED',
      description: isFr
        ? "Studio et pôle de formation dédié à la conception de jeux vidéo, aux univers virtuels interactifs, à la programmation de gameplay, au level design, aux mécaniques temps réel (Unreal Engine, Unity) et aux solutions immersives."
        : "Video game academy and production studio dedicated to game design, interactive 3D worlds, gameplay programming, level design, and real-time engines.",
      roleInEcosystem: isFr
        ? "Fait le pont entre l'apprentissage du jeu vidéo et le marché corporate. Les créateurs de jeux conçoivent des mini-jeux interactifs, des environnements 3D et des briefs de gamification d'entreprise générateurs de revenus."
        : "Connects game design students with corporate interactive projects, optimized 3D assets, and gamification briefs.",
      ecosystemSynergy: isFr
        ? "Apprenez le level design et le gameplay sur Unreal/Unity, et livrez des expériences interactives commandées par des clients internationaux sur CERTIFIED."
        : "Learn level design and gameplay on Unreal/Unity, and deliver interactive experiences commissioned by international brands on CERTIFIED.",
      skillsTaught: isFr
        ? ['Développement Unreal / Unity', 'Level Design & Environnements', 'Programmation Gameplay', 'Gamification d’Entreprise']
        : ['Unreal / Unity Development', 'Level Design & Environments', 'Gameplay Programming', 'Enterprise Gamification']
    },
    {
      id: 'eco-industrial-3d',
      title: isFr ? 'Industrie Écologique & Conception Numérique' : 'Ecological Industry & CAD/CAM Design',
      category: isFr ? 'Ingénierie 3D & Fabrication Additive' : 'Industrial 3D & Additive Manufacturing',
      group: 'schools' as const,
      url: 'https://heroes-azure-two.vercel.app/',
      displayUrl: 'heroes-azure-two.vercel.app',
      icon: Box,
      badge: 'CAD / CAM & ZERO DECHET',
      color: '#2563EB',
      description: isFr
        ? "Pôle d'ingénierie et de conception numérique industrielle (CAD/CAM), modélisation paramétrique, éco-conception circulaire et fabrication additive 3D zéro déchet pour l'industrie physique et le design produit durable."
        : "Digital industrial design, parametric CAD/CAM modeling, circular eco-engineering, and zero-waste 3D additive manufacturing.",
      roleInEcosystem: isFr
        ? "Transforme la modélisation 3D virtuelle en fabrication d'objets réels et écologiques. Les modèles créés alimentent la Médiathèque 3D CERTIFIED et répondent aux besoins industriels concrets."
        : "Bridges the gap between virtual 3D creation and real-world eco-friendly industrial manufacturing.",
      ecosystemSynergy: isFr
        ? "Formez-vous à la modélisation paramétrique et à la fabrication zéro déchet, puis commercialisez vos actifs 3D industriels certifiés auprès d'entreprises manufacturières via l'appli."
        : "Train in parametric modeling and zero-waste manufacturing, then license your certified 3D assets to industrial clients through the app.",
      skillsTaught: isFr
        ? ['Modélisation CAO Paramétrique', 'Éco-Conception Circulaire', 'Impression 3D Zéro Déchet', 'Médiathèque 3D CERTIFIED']
        : ['Parametric CAD Modeling', 'Circular Eco-Engineering', 'Zero-Waste 3D Printing', 'CERTIFIED 3D Media Library']
    },
    {
      id: 'certi-protect',
      title: 'Certi Protect',
      category: isFr ? 'Protection Juridique & Propriété Intellectuelle' : 'Legal IP & Copyright Protection',
      group: 'infra' as const,
      url: 'https://certi-protect.vercel.app/',
      displayUrl: 'certi-protect.vercel.app',
      icon: ShieldCheck,
      badge: 'DROIT D’AUTEUR & CYBER',
      color: '#DC2626',
      description: isFr
        ? "Plateforme juridique et technologique assurant la protection du droit d'auteur des créatifs, l'enregistrement de brevets d'actifs créatifs, l'horodatage d'antériorité cryptographique (SHA-256) et la cyber-sécurisation des contrats."
        : "Legal copyright protection, intellectual property certification, creative asset patents, and digital production cyber-security.",
      roleInEcosystem: isFr
        ? "Garantit que chaque œuvre créée et livrée sur CERTIFIED est juridiquement protégée, inviolable et scellée au nom de son auteur créatif avec preuve d'antériorité opposable."
        : "Ensures every creative asset delivered through CERTIFIED is legally tamper-proof, timestamped, and certified to its creator.",
      ecosystemSynergy: isFr
        ? "Chaque brief finalisé dans la Phase 4 (Post Studio) de l'appli bénéficie d'une certification légale immédiate : vos livrables ne peuvent pas être pillés ou exploités sans votre accord."
        : "Every project brief completed in Phase 4 (Post Studio) receives instant cryptographic IP protection: your deliverables cannot be misappropriated.",
      skillsTaught: isFr
        ? ['Brevets d’Actifs Créatifs', 'Horodatage Cryptographique', 'Cession de Droits Sécurisée', 'Cyber-Sécurité Créative']
        : ['Creative Asset Patents', 'Cryptographic Timestamping', 'Secure Rights Assignment', 'Creative Cyber-Security']
    },
    {
      id: 'mark-devops',
      title: 'Mark DevOps',
      category: isFr ? 'Infrastructure Cloud & DevOps pour Créatifs' : 'Cloud Infrastructure & DevOps Pipelines',
      group: 'infra' as const,
      url: 'https://mark-devops.vercel.app/',
      displayUrl: 'mark-devops.vercel.app',
      icon: Cpu,
      badge: 'CLOUD & AUTOMATION',
      color: '#0284C7',
      description: isFr
        ? "Infrastructures cloud haute disponibilité, automatisation CI/CD, pipelines de rendu distribué, monitoring continu et déploiements scalables pour les technologies créatives, les assets lourds et les équipes nomades."
        : "DevOps cloud infrastructure, CI/CD automation, distributed rendering pipelines, and scalable architectures for creative platforms.",
      roleInEcosystem: isFr
        ? "Fournit l'épine dorsale cloud haute performance garantissant l'accès permanent aux outils, la synchronisation ultra-rapide des dossiers de missions et l'exécution sans latence à l'international."
        : "Provides the backbone cloud architecture ensuring low-latency access to heavy assets, render pipelines, and global data sync.",
      ecosystemSynergy: isFr
        ? "Vous permet de collaborer, de transférer des gigaoctets d'actifs audio, 3D ou vidéo et d'accéder à votre espace CERTIFIED depuis n'importe quel pays sans coupure."
        : "Enables seamless transfer of heavy audio, 3D, and video deliverables while keeping your CERTIFIED workspace synced worldwide.",
      skillsTaught: isFr
        ? ['Pipelines CI/CD Scalables', 'Fermes de Rendu Cloud', 'Hébergement Haute Disponibilité', 'Monitoring & Résilience']
        : ['Scalable CI/CD Pipelines', 'Cloud Render Farms', 'High-Availability Hosting', 'Monitoring & Resilience']
    },
    {
      id: 'thangs-3d',
      title: 'Thangs 3D',
      category: isFr ? 'Bibliothèque Mondiale & Communauté 3D' : 'Global 3D Geometric Community',
      group: 'infra' as const,
      url: 'https://thangs.com/',
      displayUrl: 'thangs.com',
      icon: Layers,
      badge: 'GEOMETRIC SEARCH',
      color: '#4F46E5',
      description: isFr
        ? "Communauté mondiale et moteur de recherche géométrique pour modèles 3D, fichiers CAO, impression 3D et collaboration ouverte entre ingénieurs, designers et artistes tridimensionnels du monde entier."
        : "Global 3D community platform, geometric model search engine, 3D printing collaboration, and open CAD resource repository.",
      roleInEcosystem: isFr
        ? "Sert de référence mondiale de benchmarking et de sourcing géométrique pour enrichir les bibliothèques spatiales et accélérer la production d'actifs 3D certifiés sur l'appli."
        : "Serves as the global 3D geometric repository and benchmarking hub for creators building spatial assets on CERTIFIED.",
      ecosystemSynergy: isFr
        ? "Exploitez les ressources géométriques mondiales de Thangs 3D pour documenter vos briefs de projets 3D et accélérer la modélisation de prototypes sur CERTIFIED."
        : "Leverage global geometric assets on Thangs 3D to benchmark specifications and accelerate CAD deliverables on CERTIFIED.",
      skillsTaught: isFr
        ? ['Recherche Géométrique IA', 'Modèles CAO Collaboratifs', 'Impression 3D & STL', 'Benchmarking Tridimensionnel']
        : ['Geometric AI Search', 'Collaborative CAD Models', '3D Printing & STL', '3D Benchmarking']
    },
    {
      id: 'say-no-to-addictions',
      title: 'Say No To Addictions',
      category: isFr ? 'Santé Mentale & Équilibre de Vie des Créatifs' : 'Mental Wellness & Addiction Prevention',
      group: 'wellness' as const,
      url: 'https://say-no-to-addictions.base44.app/',
      displayUrl: 'say-no-to-addictions.base44.app',
      icon: HeartHandshake,
      badge: 'BIEN-ÊTRE & SANTÉ',
      color: '#2563EB',
      description: isFr
        ? "Plateforme d'accompagnement, de prévention des addictions (écrans, substances, surcharge cognitive) et de soutien psychologique pour préserver la santé mentale et la longévité des créateurs indépendants et nomades."
        : "Support platform for addiction prevention, burnout recovery, cognitive balance, and mental wellness tailored to independent creators.",
      roleInEcosystem: isFr
        ? "Protège le capital humain des créatifs. Le travail freelance et nomade exige un équilibre de vie sain pour créer durablement sans subir d'isolement ou d'épuisement professionnel (burnout)."
        : "Safeguards the human side of creators. Sustainable nomadism requires strong mental health, prevention of burnout, and wellness support.",
      ecosystemSynergy: isFr
        ? "Accédez à des guides d'hygiène mentale, de gestion du stress et de déconnexion pour maintenir une créativité vive et productive sur vos missions CERTIFIED."
        : "Access mental wellness resources, stress management guides, and burnout prevention to sustain high creative performance on CERTIFIED.",
      skillsTaught: isFr
        ? ['Prévention du Burnout', 'Gestion de la Surcharge Écran', 'Équilibre Digital Nomad', 'Soutien Psychologique']
        : ['Burnout Prevention', 'Screen Overload Control', 'Digital Nomad Balance', 'Psychological Support']
    },
    {
      id: 'meta-ai',
      title: 'Meta.AI',
      category: isFr ? 'Intelligence Artificielle & Recherche Avancée' : 'Artificial Intelligence & Creative Models',
      group: 'wellness' as const,
      url: 'https://www.meta.ai/',
      displayUrl: 'meta.ai',
      icon: Zap,
      badge: 'AI PARTNER',
      color: '#2563EB',
      description: isFr
        ? "Partenaire de recherche en intelligence artificielle pour l'assistance créative, les modèles de génération multimodale, la vision par ordinateur et l'accélération des processus de production humaine."
        : "AI research and multimodal intelligence partner, empowering human creators with assistive workflows and state-of-the-art tools.",
      roleInEcosystem: isFr
        ? "Accélère l'exploration créative, le diagnostic des entreprises et l'idéation de concepts sans jamais remplacer la sensibilité artistique et la prise de décision du créateur humain."
        : "Powers creative discovery, market diagnostics, and ideation without ever replacing authentic human artistic sensibility.",
      ecosystemSynergy: isFr
        ? "Utilisez l'IA pour diagnostiquer plus vite les besoins d'entreprises dans la Phase 01 et concevoir des solutions créatives percutantes dans la Phase 02 de l'appli."
        : "Leverage AI to analyze enterprise friction points faster in Phase 01 and engineer compelling concept briefs in Phase 02 of CERTIFIED.",
      skillsTaught: isFr
        ? ['Idéation Assistée par IA', 'Diagnostic d’Entreprise Rapide', 'Modèles Multimodaux', 'Workflow Hybride Humain-IA']
        : ['AI-Assisted Ideation', 'Rapid Enterprise Diagnostics', 'Multimodal Models', 'Human-AI Hybrid Workflow']
    },
    {
      id: 'domestika',
      title: 'Domestika',
      category: isFr ? 'Plateforme de Cours & Communauté Créative' : 'Creative Learning & Global Community',
      group: 'schools' as const,
      url: 'https://www.domestika.org/',
      displayUrl: 'domestika.org',
      icon: GraduationCap,
      badge: 'CREATIVE LEARNING & COMMUNITY',
      color: '#2563EB',
      description: isFr
        ? "Communauté mondiale de créatifs et plateforme internationale de cours pratiques animés par des professionnels réputés : illustration, design graphique, artisanat, animation 3D, typographie, photographie et projets d'atelier concrets."
        : "Leading international creative community and online courses taught by world-class professionals: illustration, graphic design, craft, 3D animation, typography, photography, and creative project development.",
      roleInEcosystem: isFr
        ? "Renforce le savoir-faire technique et méthodologique des professionnels sur les 91 métiers digitaux de l'écosystème CERTIFIED. Les cours et projets guidés permettent d'élever la qualité des livrables pour satisfaire aux exigences des entreprises clientes."
        : "Expands the technical and methodological skill set of talent across the 91 digital crafts on CERTIFIED. Guided courses and projects elevate deliverable quality for demanding international clients.",
      ecosystemSynergy: isFr
        ? "Suivez des cours de spécialisation sur Domestika pour maîtriser de nouvelles techniques créatives, puis mettez directement votre savoir-faire en pratique en décrochant des briefs rémunérés sur CERTIFIED."
        : "Master creative techniques and new tools on Domestika, then immediately apply your craft by delivering paid enterprise briefs on CERTIFIED.",
      skillsTaught: isFr
        ? ['Design Graphique & Typographie', 'Illustration & Concept Art', 'Création Manuelle & Craft', 'Animation 2D/3D & Motion']
        : ['Graphic Design & Typography', 'Illustration & Concept Art', 'Craft & Hands-on Creation', '2D/3D Animation & Motion']
    },
    {
      id: 'processing',
      title: 'Processing Foundation',
      category: isFr ? 'Art Génératif & Programmation Visuelle' : 'Generative Art & Creative Coding',
      group: 'infra' as const,
      url: 'https://processing.org/',
      displayUrl: 'processing.org',
      icon: Code2,
      badge: 'CREATIVE CODING & GENERATIVE ART',
      color: '#2563EB',
      description: isFr
        ? "Environnement et langage de référence mondiale pour les arts visuels numériques, la programmation créative, le design génératif et l'interaction multimédia au service des artistes et designers."
        : "Flexible software sketchbook and language for learning how to code within the visual arts, creative coding, generative design, and interactive media.",
      roleInEcosystem: isFr
        ? "Fournit aux créateurs les outils de programmation créative et de rendu génératif pour concevoir des identités visuelles dynamiques, des œuvres programmées et des simulations interactives pour les marques."
        : "Equips creators with creative coding tools to build dynamic visual systems, generative artworks, and interactive programmed experiences for global enterprises.",
      ecosystemSynergy: isFr
        ? "Programmez vos visuels génératifs et simulations temps réel avec Processing ou p5.js, puis intégrez-les directement aux briefs clients et assets certifiés sur l'application."
        : "Code generative algorithms, interactive canvas systems, and visual scripts with Processing or p5.js, then monetize your assets and solutions on CERTIFIED.",
      skillsTaught: isFr
        ? ['Creative Coding & Algorithmes', 'Design Génératif & Systèmes Visuels', 'Interaction Temps Réel & p5.js', 'Art Numérique Programmable']
        : ['Creative Coding & Algorithms', 'Generative Design & Visual Systems', 'Real-Time Interaction & p5.js', 'Programmed Digital Art']
    }
  ];

  const workflowSteps = [
    {
      step: '01',
      title: isFr ? 'Découverte Entreprise' : 'Enterprise Discovery',
      desc: isFr
        ? "Explorez une base réelle d'entreprises à travers 195 pays et identifiez leurs véritables points de friction économiques et créatifs."
        : "Explore verified enterprise databases across 195 countries and pinpoint real strategic friction points."
    },
    {
      step: '02',
      title: isFr ? 'Génération d’Opportunités' : 'Opportunity Ideation',
      desc: isFr
        ? "Croisez le besoin de l'entreprise avec votre métier digital (parmi les 91 métiers) pour concevoir une solution produit/service innovante."
        : "Match enterprise needs with your digital craft (among the 91 professions) to engineer tailored products and actionable service solutions."
    },
    {
      step: '03',
      title: isFr ? 'Brief de Projet Exécutable' : 'Executable Project Brief',
      desc: isFr
        ? "Structurez un cahier des charges professionnel irréfutable : livrables, jalons, spécifications techniques et conditions financières."
        : "Format a structured, professional project brief detailing deliverables, milestones, and technical specs."
    },
    {
      step: '04',
      title: isFr ? 'Post Studio & Production' : 'Post Studio Production',
      desc: isFr
        ? "Produisez et finalisez vos actifs dans votre station de travail. Certifiez vos livrables avec protection juridique et horodatage."
        : "Produce and polish your assets in your digital workstation, with automated cryptographic verification."
    },
    {
      step: '05',
      title: isFr ? 'Règlement Sécurisé P2P (Zero-Fee)' : 'Secure P2P Settlement (Zero-Fee)',
      desc: isFr
        ? "Recevez votre rémunération intégrale (0% de commission) par virement P2P instantané de pair à pair dans la section Pay Hub de l'application."
        : "Receive 100% of your earnings via instant peer-to-peer P2P settlement directly in the application's Pay Hub."
    }
  ];

  const faqs = [
    {
      q: isFr
        ? "Pourquoi un ordinateur (PC/Mac) est-il indispensable pour travailler et suivre les cours ?"
        : "Why is a desktop/laptop computer required to study and work?",
      a: isFr
        ? "La création professionnelle (DAW audio pour le son, suites 3D pour la modélisation, moteurs Unreal/Unity pour le jeu vidéo, logiciels de montage et de code) requiert une puissance de calcul, des raccourcis clavier et un espace d'écran que les smartphones ne peuvent pas fournir. Un smartphone est pratique pour consulter des alertes, mais votre ordinateur est votre véritable usine créative de production."
        : "Professional creative production (DAWs for sound, 3D CAD suites, Unreal/Unity engines, video editing, and coding) requires dedicated computing power, precision peripherals, and multi-window workflows that mobile devices cannot match. Your computer is your real digital factory."
    },
    {
      q: isFr
        ? "Pourquoi faut-il un compte Google pour utiliser l'écosystème ?"
        : "Why do I need a Google account to use the ecosystem?",
      a: isFr
        ? "Le compte Google assure une authentification sécurisée à deux facteurs (2FA), protège l'accès à votre espace créatif, synchronise vos documents de travail et permet de signer vos dossiers d'opportunités avec une identité numérique vérifiée et reconnue internationalement."
        : "A Google account guarantees secure authentication, multi-factor protection, seamless document sync, and verification of your legal creative identity across all international client agreements."
    },
    {
      q: isFr
        ? "Puis-je suivre des cours chez un partenaire tout en effectuant des missions sur l'appli en même temps ?"
        : "Can I take courses with partners while doing paid missions in parallel?",
      a: isFr
        ? "Oui, c'est précisément le cœur du modèle 'Double-Voie' de CERTIFIED ! Vous n'avez pas besoin d'attendre des années de formation pour commencer à gagner votre vie. Dès vos premières compétences acquises dans une école partenaire (son, image, jeu vidéo ou conception 3D), vous pouvez sélectionner des briefs adaptés sur CERTIFIED pour appliquer vos cours sur le terrain et être rémunéré."
        : "Yes! That is the core of CERTIFIED's Dual-Track model. You don't have to wait years before earning. As soon as you acquire fundamentals in a partner school, you can take matched real-world briefs on CERTIFIED and get paid immediately."
    },
    {
      q: isFr
        ? "Comment fonctionne le mode Digital Nomad Créatif et la gestion financière ?"
        : "How does the Creative Digital Nomad lifestyle work, and how are finances managed?",
      a: isFr
        ? "En tant que créatif sur CERTIFIED, vos missions proviennent d'entreprises du monde entier payant en devises internationales (USD, EUR). Grâce au Pay Hub intégré, toutes les transactions s'effectuent en P2P (Peer-to-Peer direct) de pair à pair sans intermédiaire bancaire bloquant et sans commission (0.00% Zero-Fee). Vous convertissez instantanément vos soldes entre devises et transférez directement de compte à compte par identifiant certifié ou lien de paiement. La stratégie consiste à gagner en devises fortes tout en choisissant de vivre ou voyager dans des régions où le coût de la vie est très avantageux."
        : "As a creator on CERTIFIED, you earn in major international currencies (USD, EUR) from clients worldwide. With our integrated Pay Hub, all transactions operate strictly via direct P2P (Peer-to-Peer) with zero platform fees (0.00% Zero-Fee). You instantly swap balances across currencies and transfer peer-to-peer via certified IDs or payment links. By earning in strong currencies and spending strategically in cost-efficient countries, you achieve true geographical and financial freedom."
    },
    {
      q: isFr
        ? "Comment s'effectuent les paiements et transactions sur l'application ?"
        : "How are payments and transactions handled on the application?",
      a: isFr
        ? "Toutes les transactions s'effectuent exclusivement en P2P (Peer-to-Peer direct de pair à pair) dans la section Pay Hub de l'application : virements instantanés par code identifiant certifié, liens de paiement directs et conversions multi-devises instantanées (USD, EUR, FCFA, CTR), le tout à 0.00% de frais de protocole (Zero-Fee) avec archivage des reçus officiels."
        : "All transactions are executed exclusively in direct P2P (Peer-to-Peer) inside the application's Pay Hub: instant P2P transfers via unique certified IDs, direct payment links, and instant multi-currency swaps (USD, EUR, FCFA, CTR), strictly at 0.00% protocol fees with certified receipts."
    },
    {
      q: isFr
        ? "La méthode convient-elle aux autodidactes sans diplôme ?"
        : "Is this approach suitable for self-taught creators without academic degrees?",
      a: isFr
        ? "Absolument. CERTIFIED valorise la preuve par la pratique ('Proof of Work') plutôt que les diplômes théoriques. Les entreprises qui déposent des briefs recherchent des solutions concrètes à leurs problèmes. Si votre livrable répond au brief avec excellence, vous êtes validé et rémunéré, quelle que soit la manière dont vous avez appris."
        : "Absolutely. CERTIFIED values Proof of Work above all else. Enterprise clients seek concrete solutions to actual business challenges. If your deliverable meets professional specifications, you are certified and paid, regardless of your educational background."
    },
    {
      q: isFr
        ? "Quelle est la relation entre cette landing page et l'application lors du téléchargement ?"
        : "How do this landing page and the application work together when downloading?",
      a: isFr
        ? "Cette landing page et l'application CERTIFIED forment désormais un ensemble unifié complet : vous téléchargez TOUT. La landing page constitue le portail d'information et de référence de l'écosystème (présentation globale, écoles et partenaires, guides pratiques, FAQ). L'application constitue la station de travail opérationnelle (moteur de recherche d'entreprises, générateur d'idées, studio de brief, médiathèque 3D, audiothèque et portefeuille financier PayHub). Lorsque vous téléchargez et installez l'application (PWA), l'intégralité de la suite est installée sur votre appareil, incluant la landing page et l'ensemble des modules opérationnels. Vous pouvez basculer instantanément entre la présentation de l'écosystème et votre espace de travail à tout moment, en un seul clic et même hors-ligne."
        : "This landing page and the CERTIFIED application form a complete unified suite: you download EVERYTHING. The landing page serves as the ecosystem reference portal (full overview, partner schools, practical guides, and FAQ), while the application serves as the operational workspace (company discovery, idea generator, brief studio, 3D media library, audio library, and PayHub wallet). When you download and install the app (PWA), the entire suite is saved to your device, including the landing page and all operational modules. You can toggle seamlessly between the ecosystem hub and your workspace at any time, in one click and even offline."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white flex flex-col tech-grid-subtle">
      {/* Top System Status Bar */}
      <div className="bg-[#0F172A] text-white text-[10px] font-mono py-1.5 px-4 sm:px-6 border-b border-[#1E293B]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
            <span className="font-black uppercase tracking-wider text-[#93C5FD]">
              CERTIFIED ECOSYSTEM // THE CREATIVE HUB
            </span>
            <span className="text-[#64748B] hidden sm:inline">•</span>
            <span className="text-[#94A3B8] hidden sm:inline">
              {isFr ? 'Protocole 0.00% Zero-Fee pour Créateurs' : '0.00% Zero-Fee Protocol for Creators'}
            </span>
          </div>
          <div className="flex items-center space-x-3 text-[10px]">
            <span className="text-[#CBD5E1] hidden md:inline">195 PAYS • 91 MÉTIERS DIGITAUX</span>
            <div className="flex items-center space-x-1 bg-[#1E293B] px-2 py-0.5 border border-[#334155]">
              <button
                type="button"
                onClick={() => switchLanguage('fr')}
                className={`px-1.5 py-0.5 uppercase font-black transition-colors ${
                  isFr ? 'bg-[#2563EB] text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                FR
              </button>
              <span className="text-[#475569]">/</span>
              <button
                type="button"
                onClick={() => switchLanguage('en')}
                className={`px-1.5 py-0.5 uppercase font-black transition-colors ${
                  !isFr ? 'bg-[#2563EB] text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Identity */}
          <div className="flex items-center space-x-3 shrink-0">
            <OfficialCertificationBadge size="sm" />
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-display font-black text-lg sm:text-xl tracking-tight uppercase text-[#0F172A]">
                  CERTIFIED
                </span>
                <span className="px-1.5 py-0.5 bg-[#EFF6FF] text-[#2563EB] font-mono text-[9px] font-black uppercase border border-[#BFDBFE]">
                  HUB
                </span>
              </div>
              <p className="text-[10px] font-mono text-[#64748B] hidden sm:block tracking-wide uppercase">
                {isFr ? 'Écosystème Créatif & Pôle de Missions' : 'Creative Ecosystem & Work Hub'}
              </p>
            </div>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center space-x-6 text-xs font-mono font-bold uppercase tracking-wider text-[#475569]">
            <a href="#section-ecosystem" className="hover:text-[#2563EB] transition-colors">
              {isFr ? 'L’Écosystème' : 'The Ecosystem'}
            </a>
            <a href="#section-partners" className="hover:text-[#2563EB] transition-colors">
              {isFr ? 'Écoles & Partenaires' : 'Schools & Partners'}
            </a>
            <a href="#section-workflow" className="hover:text-[#2563EB] transition-colors">
              {isFr ? 'Workflow' : 'Workflow'}
            </a>
            <a href="#section-nomad" className="hover:text-[#2563EB] transition-colors">
              {isFr ? 'Digital Nomad' : 'Digital Nomad'}
            </a>
            <a href="#section-requirements" className="hover:text-[#2563EB] transition-colors">
              {isFr ? 'Matériel Requis' : 'Requirements'}
            </a>
            <a href="#section-interviews" className="hover:text-[#2563EB] transition-colors">
              {isFr ? 'Interviews' : 'Interviews'}
            </a>
            <a href="#section-faq" className="hover:text-[#2563EB] transition-colors">
              FAQ
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            <PWAInstallButton />
            <button
              id="btn-launch-app-nav"
              type="button"
              onClick={onLaunchApp}
              className="px-3.5 sm:px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-xs uppercase tracking-widest transition-all shadow-sm hover:shadow-md flex items-center space-x-2 active:scale-95 cursor-pointer"
            >
              <span>{isFr ? 'Lancer l’Appli' : 'Launch App'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-[#E2E8F0] bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            {/* Tagline Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] text-[11px] font-mono font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
              <span>
                {isFr
                  ? 'INCUBATEUR DIGITAL : PRATIQUE DU CRAFT • ÉCOLES PARTENAIRES • REVENUS P2P 0% FRAIS'
                  : 'DIGITAL INCUBATOR: CRAFT PRACTICE • PARTNER ACADEMIES • 0% FEE P2P REVENUE'}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-[#0F172A] tracking-tight uppercase leading-[1.05]">
              {isFr ? (
                <>
                  Rejoignez notre incubateur digital
                  <br />
                  <span className="text-[#2563EB] underline decoration-4 underline-offset-8">
                    et perfectionnez votre craft
                  </span>
                </>
              ) : (
                <>
                  Join our digital incubator
                  <br />
                  <span className="text-[#2563EB] underline decoration-4 underline-offset-8">
                    and get better at your craft
                  </span>
                </>
              )}
            </h1>

            {/* Incubator Goal & Mission Statement */}
            <div className="inline-block px-4 py-2 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] text-xs sm:text-sm font-mono font-bold uppercase tracking-wide shadow-2xs">
              {isFr
                ? "L'objectif de l'incubateur est d'aider les créatifs à pratiquer leur craft digital et à s'améliorer."
                : "The goal of the incubator is to help creatives practice their digital craft and get better."}
            </div>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#475569] font-mono leading-relaxed max-w-3xl mx-auto">
              {isFr
                ? "L'objectif de l'incubateur est d'aider les créatifs à pratiquer leur craft digital et à s'améliorer. CERTIFIED est le Hub créatif central qui unit la formation pratique (écoles partenaires, masterclasses, creative coding) et l'accès direct à des missions professionnelles rémunérées à 100% sans commission (0.00% Zero-Fee)."
                : "The goal of the incubator is to help creatives practice their digital craft and get better. CERTIFIED is the central creative hub bridging specialized partner academies (sound, image, video games, 3D CAD, courses) with direct, zero-fee paid industry missions."}
            </p>

            {/* Primary Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 font-mono">
              <button
                id="btn-hero-launch-app"
                type="button"
                onClick={onLaunchApp}
                className="w-full sm:w-auto px-8 py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-sm uppercase tracking-widest shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-3 cursor-pointer active:scale-95"
              >
                <span>{isFr ? 'Accéder à l’Application Web' : 'Enter CERTIFIED App'}</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>

              <a
                href="#section-partners"
                className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] hover:border-[#2563EB] font-black text-sm uppercase tracking-wider transition-colors flex items-center justify-center space-x-2"
              >
                <span>{isFr ? `Découvrir les ${partners.length} Partenaires` : `Explore ${partners.length} Partners`}</span>
                <ChevronDown className="w-4 h-4 text-[#2563EB]" />
              </a>
            </div>

            {/* Prerequisites Banner */}
            <div className="mt-8 p-4 bg-white border border-[#CBD5E1] shadow-xs text-left max-w-2xl mx-auto font-mono">
              <div className="flex items-start space-x-3">
                <Laptop className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <div className="font-black uppercase text-[#0F172A]">
                    {isFr ? 'Conditions Matérielles Requises pour Travailler :' : 'Hardware & Account Requirements:'}
                  </div>
                  <p className="text-[#64748B] leading-relaxed">
                    {isFr
                      ? '1 Ordinateur (PC, Mac, Linux) pour exécuter vos stations logicielles de production et suivre les cours avec confort d’écran + 1 Compte Google pour l’authentification sécurisée et la gestion de vos contrats.'
                      : '1 Desktop / Laptop Computer for high-performance software workstations + 1 Google Account for verified identity, authentication, and secure contract signing.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Section */}
      <section className="py-12 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {keyMetrics.map((metric, idx) => (
              <div
                key={idx}
                className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] font-mono text-center flex flex-col justify-center"
              >
                <div className="font-display font-black text-2xl sm:text-3xl text-[#2563EB] tracking-tight">
                  {metric.value}
                </div>
                <div className="font-black text-[11px] text-[#0F172A] uppercase mt-1 leading-tight">
                  {metric.label}
                </div>
                <p className="text-[10px] text-[#64748B] mt-1 leading-tight line-clamp-2">
                  {metric.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: The Creative Hub & Dual-Track Philosophy */}
      <section id="section-ecosystem" className="py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="text-[10px] font-mono font-black uppercase text-[#2563EB] tracking-widest mb-1">
              {isFr ? '01 // PRINCIPE FONDATEUR' : '01 // CORE PHILOSOPHY'}
            </div>
            <h2 className="font-display font-black text-2xl sm:text-4xl text-[#0F172A] uppercase tracking-tight">
              {isFr
                ? 'Le Rôle Central de CERTIFIED : Le Hub d’Aiguillage Créatif'
                : 'The Central Hub: Orchestrating Training & Paid Execution'}
            </h2>
            <p className="mt-3 text-sm text-[#475569] font-mono leading-relaxed">
              {isFr
                ? "Dans l'économie créative traditionnelle, les créateurs étudient pendant des années sans rémunération, puis luttent pour trouver des clients fiables. CERTIFIED inverse cette dynamique en créant un pont direct entre formation d'excellence et opportunités rémunérées."
                : "In traditional creative education, students spend years accumulating debt before finding clients. CERTIFIED reverses this dynamic by providing a direct bridge between specialized academies and immediate paid briefs."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
            {/* Column 1: School Training */}
            <div className="bg-white border-2 border-[#CBD5E1] p-6 space-y-4 hover:border-[#2563EB] transition-colors shadow-xs">
              <div className="w-10 h-10 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-display font-black text-lg text-[#0F172A] uppercase">
                {isFr ? '1. Les Écoles Partenaires' : '1. Specialized Academies'}
              </h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                {isFr
                  ? "Nos écoles et plateformes partenaires spécialisées (Eagle Sound School pour le son, WRLD Image School pour l'image, Certified Gaming Studio pour le jeu vidéo, Heroes CAD/CAM pour la 3D industrielle, Domestika pour les cours et masterclasses créatives) vous transmettent le savoir-faire technique et artistique le plus exigeant."
                  : "Partner academies and learning platforms provide technical and artistic mastery in dedicated fields: sound engineering, visual art direction, real-time gaming, zero-waste industrial CAD, and Domestika for creative courses and masterclasses."}
              </p>
              <div className="pt-2 text-[10px] text-[#2563EB] font-black uppercase flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isFr ? 'Savoir-Faire & Rigueur' : 'Craft & Excellence'}</span>
              </div>
            </div>

            {/* Column 2: The CERTIFIED Hub */}
            <div className="bg-white border-2 border-[#2563EB] p-6 space-y-4 shadow-md relative">
              <div className="absolute top-3 right-3 px-2 py-0.5 bg-[#2563EB] text-white text-[9px] font-black uppercase">
                HUB CENTRAL
              </div>
              <div className="w-10 h-10 bg-[#2563EB] text-white flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-display font-black text-lg text-[#0F172A] uppercase">
                {isFr ? '2. L’Application CERTIFIED' : '2. The CERTIFIED Platform'}
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed font-semibold">
                {isFr
                  ? "L'application CERTIFIED est la station de travail opérationnelle. Elle diagnostique les besoins des entreprises dans 195 pays, génère des briefs de projets rémunérés adaptés à vos compétences, et assure le règlement P2P garanti sans aucune commission (0.00% Zero-Fee)."
                  : "The CERTIFIED app is your operating control room: scanning enterprise pain points across 195 countries, translating them into executable briefs, and guaranteeing 100% zero-fee P2P settlements."}
              </p>
              <div className="pt-2 text-[10px] text-[#2563EB] font-black uppercase flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isFr ? 'Missions & Portefeuille PayHub' : 'Paid Briefs & PayHub'}</span>
              </div>
            </div>

            {/* Column 3: The Creative Digital Nomad */}
            <div className="bg-white border-2 border-[#CBD5E1] p-6 space-y-4 hover:border-[#2563EB] transition-colors shadow-xs">
              <div className="w-10 h-10 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="font-display font-black text-lg text-[#0F172A] uppercase">
                {isFr ? '3. La Double-Voie Nomade' : '3. The Nomadic Dual Path'}
              </h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                {isFr
                  ? "Vous suivez vos cours en ligne tout en effectuant vos premières missions rémunérées en parallèle. Vous êtes libre géographiquement : gagnez des devises fortes et effectuez des transactions P2P directes sans intermédiaire dans le Pay Hub."
                  : "Study online while fulfilling real client milestones in parallel. Enjoy borderless mobility: earn strong global currencies and manage direct P2P transactions without intermediaries in the Pay Hub."}
              </p>
              <div className="pt-2 text-[10px] text-[#7C3AED] font-black uppercase flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isFr ? 'Liberté Financière & Mobilité' : 'Financial Freedom & Mobility'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Partner Details (The 11 Footer Partners In Depth) */}
      <section id="section-partners" className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-[10px] font-mono font-black uppercase text-[#2563EB] tracking-widest mb-1">
                {isFr ? '02 // ÉCOSYSTÈME ASSOCIÉ & LIENS PARTENAIRES' : '02 // ASSOCIATED ECOSYSTEM & PARTNER LINKS'}
              </div>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-[#0F172A] uppercase tracking-tight">
                {isFr ? 'Les 11 Partenaires Officiels de l’Écosystème CERTIFIED' : 'The 11 Official CERTIFIED Ecosystem Partners'}
              </h2>
              <p className="mt-2 text-sm text-[#475569] font-mono max-w-3xl">
                {isFr
                  ? "Découvrez en détail chaque partenaire officiel référencé dans l'application : leur mission, leur rôle exact dans l'écosystème, leur site web officiel vérifié, et comment suivre leurs cours ou utiliser leurs outils tout en réalisant des missions rémunérées sur l'appli."
                  : "Explore every verified official partner featured in the app footer: their mission, exact role in the ecosystem, official website link, and how to train or collaborate while earning on CERTIFIED."}
              </p>
            </div>
            <div className="text-[10px] font-mono uppercase text-[#64748B] font-bold shrink-0">
              <span className="px-2.5 py-1 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] font-black">
                {partners.length} {isFr ? 'Partenaires Officiels Vérifiés' : 'Verified Official Partners'}
              </span>
            </div>
          </div>

          {/* Partner Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-8 font-mono text-xs">
            <button
              type="button"
              onClick={() => setActivePartnerFilter('all')}
              className={`px-3.5 py-2 uppercase font-black transition-all border cursor-pointer ${
                activePartnerFilter === 'all'
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-xs'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
              }`}
            >
              {isFr ? 'Tous les Partenaires' : 'All Partners'} ({partners.length})
            </button>
            <button
              type="button"
              onClick={() => setActivePartnerFilter('schools')}
              className={`px-3.5 py-2 uppercase font-black transition-all border cursor-pointer ${
                activePartnerFilter === 'schools'
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-xs'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
              }`}
            >
              {isFr ? 'Écoles & Formations' : 'Schools & Academies'} (4)
            </button>
            <button
              type="button"
              onClick={() => setActivePartnerFilter('infra')}
              className={`px-3.5 py-2 uppercase font-black transition-all border cursor-pointer ${
                activePartnerFilter === 'infra'
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-xs'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
              }`}
            >
              {isFr ? 'Infrastructure, Cloud & Droit' : 'Infra, Cloud & IP'} (3)
            </button>
            <button
              type="button"
              onClick={() => setActivePartnerFilter('wellness')}
              className={`px-3.5 py-2 uppercase font-black transition-all border cursor-pointer ${
                activePartnerFilter === 'wellness'
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-xs'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
              }`}
            >
              {isFr ? 'Santé Mentale & IA' : 'Wellness & AI'} (2)
            </button>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-mono">
            {partners
              .filter(p => activePartnerFilter === 'all' || p.group === activePartnerFilter)
              .map(partner => {
                const IconComp = partner.icon;
                const isCopied = copiedUrlId === partner.id;

                return (
                  <div
                    key={partner.id}
                    id={`partner-card-${partner.id}`}
                    className="bg-[#F8FAFC] border-2 border-[#CBD5E1] hover:border-[#2563EB] transition-all p-5 flex flex-col justify-between group shadow-xs hover:shadow-md relative"
                  >
                    <div className="space-y-4">
                      {/* Top Header */}
                      <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                        <div className="flex items-center space-x-3">
                          <div
                            className="w-10 h-10 flex items-center justify-center border text-white shrink-0 shadow-2xs"
                            style={{ backgroundColor: partner.color, borderColor: partner.color }}
                          >
                            <IconComp className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[9px] font-black uppercase px-2 py-0.5 bg-white border border-[#CBD5E1] text-[#475569]">
                              {partner.badge}
                            </span>
                            <h3 className="font-display font-black text-base text-[#0F172A] uppercase mt-1 group-hover:text-[#2563EB] transition-colors">
                              {partner.title}
                            </h3>
                          </div>
                        </div>
                      </div>

                      {/* Official Website Link Bar */}
                      <div className="p-2.5 bg-white border border-[#CBD5E1] flex items-center justify-between gap-2">
                        <div className="flex items-center space-x-1.5 overflow-hidden text-[11px]">
                          <Globe className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                          <a
                            href={partner.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-[#2563EB] hover:underline truncate"
                            title={`Visiter ${partner.url}`}
                          >
                            {partner.displayUrl}
                          </a>
                        </div>
                        <div className="flex items-center space-x-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCopyUrl(partner.id, partner.url)}
                            className="px-2 py-1 bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#475569] hover:text-[#2563EB] border border-[#CBD5E1] text-[10px] font-bold uppercase transition-colors flex items-center gap-1 cursor-pointer"
                            title={isFr ? "Copier le lien" : "Copy link"}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3 h-3 text-[#2563EB]" />
                                <span className="text-[#2563EB]">{isFr ? 'Copié' : 'Copied'}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>{isFr ? 'Copier' : 'Copy'}</span>
                              </>
                            )}
                          </button>
                          <a
                            href={partner.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2 py-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white border border-[#2563EB] text-[10px] font-black uppercase transition-colors flex items-center gap-1 shadow-2xs"
                            title={`Ouvrir ${partner.title}`}
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>

                      {/* Category */}
                      <div className="text-[11px] font-black uppercase text-[#2563EB] tracking-wide">
                        {partner.category}
                      </div>

                      {/* Presentation / Description */}
                      <p className="text-xs text-[#334155] leading-relaxed">
                        {partner.description}
                      </p>

                      {/* Block: Rôle dans l'Écosystème */}
                      <div className="p-3 bg-white border border-[#BFDBFE] space-y-1">
                        <div className="text-[9px] font-black uppercase text-[#2563EB] tracking-wider flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-[#2563EB]" />
                          <span>{isFr ? 'Rôle dans l’Écosystème CERTIFIED :' : 'Role in CERTIFIED Ecosystem:'}</span>
                        </div>
                        <p className="text-[11px] text-[#475569] leading-snug">
                          {partner.roleInEcosystem}
                        </p>
                      </div>

                      {/* Block: Synergie Double-Voie avec l'Application */}
                      <div className="p-3 bg-[#EFF6FF] border border-[#93C5FD] space-y-1">
                        <div className="text-[9px] font-black uppercase text-[#1D4ED8] tracking-wider flex items-center gap-1.5">
                          <Zap className="w-3 h-3 text-[#2563EB]" />
                          <span>{isFr ? 'Synergie Double-Voie (Formation & Missions) :' : 'Dual-Track Synergy (Study & Monetize):'}</span>
                        </div>
                        <p className="text-[11px] text-[#1E3A8A] leading-snug font-medium">
                          {partner.ecosystemSynergy}
                        </p>
                      </div>

                      {/* Skills Taught */}
                      <div className="space-y-1.5 pt-1">
                        <div className="text-[9px] font-black uppercase text-[#64748B]">
                          {isFr ? 'Compétences & Atouts Clés :' : 'Key Skills & Capabilities:'}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {partner.skillsTaught.map((skill, si) => (
                            <span
                              key={si}
                              className="text-[9px] font-bold px-2 py-0.5 bg-white border border-[#CBD5E1] text-[#334155]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer with Direct Official Link Button */}
                    <div className="pt-4 mt-5 border-t border-[#E2E8F0]">
                      <a
                        href={partner.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-3 bg-[#0F172A] hover:bg-[#2563EB] text-white text-[11px] font-black uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 shadow-xs group-hover:bg-[#2563EB]"
                      >
                        <span>{isFr ? `Visiter ${partner.title}` : `Visit ${partner.title}`}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Interactive Ecosystem Summary Table */}
          <div className="mt-14 bg-[#F8FAFC] border-2 border-[#CBD5E1] p-6 space-y-4 font-mono">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#CBD5E1] pb-3">
              <div>
                <span className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider">
                  {isFr ? 'SYNTHÈSE DE NAVIGATION // LES 9 PILIERS' : 'NAVIGATION MATRIX // THE 9 PILLARS'}
                </span>
                <h3 className="font-display font-black text-lg text-[#0F172A] uppercase">
                  {isFr ? 'Récapitulatif des Partenaires & Leurs Liens Web' : 'Partner Directory & Ecosystem Links'}
                </h3>
              </div>
              <span className="text-[10px] text-[#64748B] uppercase font-bold">
                {isFr ? 'Écosystème 100% Interconnecté' : '100% Interconnected Ecosystem'}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#CBD5E1] bg-[#EFF6FF] text-[#1E3A8A] text-[10px] font-black uppercase tracking-wider">
                    <th className="py-2.5 px-3">{isFr ? 'Partenaire' : 'Partner'}</th>
                    <th className="py-2.5 px-3">{isFr ? 'Domaine / Spécialité' : 'Field / Discipline'}</th>
                    <th className="py-2.5 px-3">{isFr ? 'Rôle dans l’Écosystème' : 'Ecosystem Role'}</th>
                    <th className="py-2.5 px-3">{isFr ? 'Synergie avec l’Appli' : 'Synergy with App'}</th>
                    <th className="py-2.5 px-3 text-right">{isFr ? 'Lien Web' : 'Web Link'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] bg-white">
                  {partners.map(p => (
                    <tr key={p.id} className="hover:bg-[#F8FAFC] transition-colors">
                      <td className="py-3 px-3 font-bold text-[#0F172A]">
                        <div className="flex items-center space-x-2">
                          <span
                            className="w-2.5 h-2.5 shrink-0 inline-block"
                            style={{ backgroundColor: p.color }}
                          />
                          <span>{p.title}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-[11px] text-[#2563EB] font-semibold">
                        {p.category}
                      </td>
                      <td className="py-3 px-3 text-[11px] text-[#475569] max-w-xs leading-snug">
                        {p.roleInEcosystem}
                      </td>
                      <td className="py-3 px-3 text-[11px] text-[#1E3A8A] max-w-xs leading-snug font-medium">
                        {p.ecosystemSynergy}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 px-2.5 py-1 bg-[#EFF6FF] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-[#BFDBFE] text-[10px] font-black uppercase transition-colors"
                        >
                          <span>{isFr ? 'Site' : 'Site'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Practical instructions on how to use the ecosystem */}
            <div className="mt-4 p-4 bg-white border border-[#CBD5E1] space-y-2 text-xs text-[#475569] leading-relaxed">
              <div className="font-black text-[#0F172A] uppercase flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#2563EB]" />
                <span>
                  {isFr
                    ? 'Comment naviguer concrètement entre les partenaires et l’application ?'
                    : 'How to practically navigate between partners and the application?'}
                </span>
              </div>
              <p>
                {isFr
                  ? "L'application CERTIFIED reste ouverte dans votre navigateur comme votre station de contrôle opérationnelle : c'est là que vous parcourez les entreprises dans 195 pays, activez des briefs de missions, générez des assets et recevez vos règlements P2P à 0% de commission dans le Pay Hub. En parallèle, ouvrez les liens des écoles et plateformes créatives (Eagle Sound School, WRLD Image School, Certified Gaming Studio, Heroes CAD/CAM, Domestika) pour suivre vos cours et acquérir de nouvelles compétences, Certi Protect pour sceller vos droits d'auteur, Mark DevOps pour vos besoins d'infrastructure cloud, Thangs 3D pour sourcer des modèles, Processing pour le creative coding et l'art génératif, Say No To Addictions pour préserver votre équilibre de vie, et Meta.AI pour accélérer vos recherches."
                  : "Keep the CERTIFIED application open in your browser as your primary workspace: find enterprise briefs across 195 nations, generate deliverables, and receive zero-fee P2P settlements inside the Pay Hub. In parallel tabs, access partner schools and creative platforms (Eagle Sound School, WRLD Image School, Certified Gaming Studio, Heroes CAD/CAM, Domestika) to build technical skills, Certi Protect for cryptographic copyright timestamps, Mark DevOps for cloud workflows, Thangs 3D for geometric assets, Processing for creative coding and generative art, Say No To Addictions for mental wellness, and Meta.AI for accelerated discovery."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: The 5-Phase Workflow */}
      <section id="section-workflow" className="py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="text-[10px] font-mono font-black uppercase text-[#2563EB] tracking-widest mb-1">
              {isFr ? '03 // MÉTHODOLOGIE CERTIFIÉE' : '03 // CERTIFIED METHODOLOGY'}
            </div>
            <h2 className="font-display font-black text-2xl sm:text-4xl text-[#0F172A] uppercase tracking-tight">
              {isFr ? 'Le Workflow de Mission en 5 Phases' : 'The 5-Phase Mission Workflow'}
            </h2>
            <p className="mt-3 text-sm text-[#475569] font-mono leading-relaxed">
              {isFr
                ? "Chaque mission sur CERTIFIED suit une chaîne d'exécution rigoureuse garantissant l'adéquation au marché, la clarté du brief et le règlement P2P garanti."
                : "Every creative contract executed on CERTIFIED follows a standardized 5-phase pipeline ensuring market alignment, brief clarity, and zero-risk P2P settlement."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 font-mono">
            {workflowSteps.map((ws, i) => (
              <div
                key={i}
                className="bg-white border border-[#CBD5E1] p-4 flex flex-col justify-between hover:border-[#2563EB] transition-colors relative"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2 mb-3">
                    <span className="font-display font-black text-xl text-[#2563EB]">{ws.step}</span>
                    <span className="text-[9px] uppercase font-bold text-[#94A3B8]">Phase {i + 1}</span>
                  </div>
                  <h3 className="font-display font-black text-sm text-[#0F172A] uppercase mb-2">
                    {ws.title}
                  </h3>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    {ws.desc}
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-[#F1F5F9] text-[9px] font-black uppercase text-[#2563EB]">
                  {isFr ? 'Validé par protocole' : 'Protocol enforced'}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={onLaunchApp}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-[#0F172A] hover:bg-[#1E293B] text-white font-mono font-black text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>{isFr ? 'Explorer le Workflow sur l’Appli' : 'Explore Workflow inside App'}</span>
              <ArrowRight className="w-4 h-4 text-[#60A5FA]" />
            </button>
          </div>
        </div>
      </section>

      {/* Section: Learning by Doing & For Autodidacts */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center font-mono">
            <div className="space-y-5">
              <div className="text-[10px] font-black uppercase text-[#2563EB] tracking-widest">
                {isFr ? '04 // PÉDAGOGIE ACTION-DRIVEN' : '04 // ACTION-DRIVEN LEARNING'}
              </div>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-[#0F172A] uppercase tracking-tight">
                {isFr
                  ? 'L’Apprentissage par la Pratique & Pour les Autodidactes'
                  : 'Learning by Doing: The Self-Taught Creator Advantage'}
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {isFr
                  ? "Les plus grands créateurs contemporains sont souvent des autodidactes passionnés. La méthode CERTIFIED repose sur l'apprentissage par la résolution de problèmes concrets. Plutôt que d'accumuler des exercices académiques déconnectés, vous travaillez sur de véritables opportunités de marché."
                  : "The world's most innovative creators are self-taught problem solvers. CERTIFIED replaces abstract classroom theory with live market challenges, building genuine expertise 5x faster."}
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start space-x-3 p-3 bg-[#F8FAFC] border border-[#CBD5E1]">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-bold text-[#0F172A] uppercase block">
                      {isFr ? 'Aucune barrière de diplôme préalable' : 'Zero diploma prerequisites'}
                    </span>
                    <span className="text-[#64748B]">
                      {isFr
                        ? 'Seule la qualité technique et artistique de votre livrable fait foi.'
                        : 'Your proof of work and portfolio quality are the only criteria that matter.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-[#F8FAFC] border border-[#CBD5E1]">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-bold text-[#0F172A] uppercase block">
                      {isFr ? 'Construction d’un portfolio vérifiable' : 'Live verified portfolio'}
                    </span>
                    <span className="text-[#64748B]">
                      {isFr
                        ? 'Chaque mission accomplie s’ajoute à votre dossier certifié avec preuve d’antériorité.'
                        : 'Every completed milestone is permanently registered with cryptographic attribution.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-[#F8FAFC] border border-[#CBD5E1]">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-bold text-[#0F172A] uppercase block">
                      {isFr ? 'Progression autonome à votre rythme' : 'Self-paced autonomous growth'}
                    </span>
                    <span className="text-[#64748B]">
                      {isFr
                        ? 'Sélectionnez des missions adaptées à votre niveau actuel et progressez par paliers.'
                        : 'Take missions matched to your current craft level and scale up step by step.'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side illustration / card */}
            <div className="bg-[#0F172A] text-white p-6 sm:p-8 border border-[#1E293B] shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-[#334155] pb-4">
                <div className="flex items-center space-x-2">
                  <OfficialCertificationBadge size="sm" />
                  <span className="font-display font-black text-sm tracking-wider uppercase">
                    CERTIFIED AUTODIDACT ENGINE
                  </span>
                </div>
                <span className="text-[10px] text-[#38BDF8] font-bold">100% PROOF OF WORK</span>
              </div>

              <div className="space-y-4 text-xs text-[#94A3B8] leading-relaxed">
                <div className="p-3 bg-[#1E293B] border border-[#334155]">
                  <div className="text-[#F1F5F9] font-bold uppercase mb-1">
                    {isFr ? '1. Apprentissage ciblé' : '1. Targeted Learning'}
                  </div>
                  <p>
                    {isFr
                      ? "Identifiez les compétences manquantes requises par une mission et formez-vous directement sur ce point auprès de l'école partenaire concernée."
                      : "Pinpoint the exact skill gap required by a brief and bridge it instantly with our partner academy."}
                  </p>
                </div>

                <div className="p-3 bg-[#1E293B] border border-[#334155]">
                  <div className="text-[#F1F5F9] font-bold uppercase mb-1">
                    {isFr ? '2. Application immédiate' : '2. Live Application'}
                  </div>
                  <p>
                    {isFr
                      ? 'Réalisez le livrable dans votre station logicielle sur ordinateur sans délai.'
                      : 'Produce the asset inside your workstation on computer without delay.'}
                  </p>
                </div>

                <div className="p-3 bg-[#1E293B] border border-[#334155]">
                  <div className="text-[#F1F5F9] font-bold uppercase mb-1">
                    {isFr ? '3. Encaissement direct' : '3. Immediate Settlement'}
                  </div>
                  <p>
                    {isFr
                      ? 'Recevez vos fonds sans commission pour réinvestir dans votre autonomie créative.'
                      : 'Collect your funds with zero deductions to reinvest in your creative independence.'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onLaunchApp}
                className="w-full py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-xs uppercase tracking-widest text-center transition-colors cursor-pointer"
              >
                {isFr ? 'Commencer la Pratique Immédiate' : 'Start Practicing on App'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section: The Creative Digital Nomad & Spending Strategy */}
      <section id="section-nomad" className="py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="text-[10px] font-mono font-black uppercase text-[#2563EB] tracking-widest mb-1">
              {isFr ? '05 // NOMADISME & FINANCES' : '05 // NOMADISM & GLOBAL STRATEGY'}
            </div>
            <h2 className="font-display font-black text-2xl sm:text-4xl text-[#0F172A] uppercase tracking-tight">
              {isFr
                ? 'Devenir un Digital Nomad Créatif : Gagner Fort, Dépenser Malin'
                : 'The Strategic Creative Nomad: Earning Global, Spending Smart'}
            </h2>
            <p className="mt-3 text-sm text-[#475569] font-mono leading-relaxed">
              {isFr
                ? "Le travail créatif moderne ne nécessite qu'un bon ordinateur et une connexion internet. Vous pouvez accomplir vos missions depuis Bali, Yaoundé, Lisbonne, Tokyo ou n'importe où dans le monde. La clé du succès réside dans une gestion financière stratégique."
                : "Modern creative craft requires only a laptop and a stable connection. You can operate from Lisbon, Bali, Yaoundé, Tokyo, or anywhere in the world. True freedom comes from strategic financial arbitrage."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
            <div className="bg-white border border-[#CBD5E1] p-6 space-y-3">
              <div className="w-10 h-10 bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center border border-[#2563EB]">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="font-display font-black text-base text-[#0F172A] uppercase">
                {isFr ? 'Revenus en Devises Fortes' : 'Strong Currency Earnings'}
              </h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                {isFr
                  ? "Vos missions s'adressent à des entreprises internationales réparties dans 195 pays. Vous êtes rémunéré en USD ou EUR sans les décotes de plateformes intermédiaires (0.00% Zero-Fee)."
                  : "Your clients are verified companies across 195 nations paying in strong global currencies (USD, EUR) with 0% platform fee."}
              </p>
            </div>

            <div className="bg-white border border-[#CBD5E1] p-6 space-y-3">
              <div className="w-10 h-10 bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center border border-[#2563EB]">
                <Wallet className="w-5 h-5" />
              </div>
              <h3 className="font-display font-black text-base text-[#0F172A] uppercase">
                {isFr ? 'Règlements P2P dans le Pay Hub' : 'Pay Hub P2P Settlement'}
              </h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                {isFr
                  ? "Toutes les transactions s'effectuent en P2P (Peer-to-Peer direct) dans la section Pay Hub : réglements directs entre créatifs et entreprises par code identifiant certifié ou lien de paiement, conversions multi-devises instantanées et 0.00% de frais."
                  : "All transactions operate strictly via direct P2P (Peer-to-Peer) within the Pay Hub: direct transfers between creators and enterprises via certified ID or payment link, instant multi-currency swaps, and 0.00% fees."}
              </p>
            </div>

            <div className="bg-white border border-[#CBD5E1] p-6 space-y-3">
              <div className="w-10 h-10 bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center border border-[#2563EB]">
                <DollarSign className="w-5 h-5" />
              </div>
              <h3 className="font-display font-black text-base text-[#0F172A] uppercase">
                {isFr ? 'Stratégie de Dépense Intelligente' : 'Smart Arbitrage Strategy'}
              </h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                {isFr
                  ? "Vivez ou voyagez là où le coût de la vie est avantageux. Vos revenus internationaux ont un pouvoir d'achat démultiplié, vous permettant d'économiser, de réinvestir dans votre équipement et de voyager librement."
                  : "Live or travel in regions with low cost of living. Your international earnings multiply your local purchasing power, maximizing savings and creative freedom."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Equipment & Account Requirements */}
      <section id="section-requirements" className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="text-[10px] font-mono font-black uppercase text-[#2563EB] tracking-widest mb-1">
              {isFr ? '06 // MODALITÉS TECHNIQUES' : '06 // TECHNICAL PREREQUISITES'}
            </div>
            <h2 className="font-display font-black text-2xl sm:text-4xl text-[#0F172A] uppercase tracking-tight">
              {isFr ? 'Matériel & Comptes Indispensables' : 'Mandatory Setup & Hardware'}
            </h2>
            <p className="mt-3 text-sm text-[#475569] font-mono">
              {isFr
                ? "Pour garantir le sérieux professionnel et la réussite de vos livrables, voici les 2 prérequis fondamentaux :"
                : "To ensure professional execution and client satisfaction, two prerequisites are non-negotiable:"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-mono">
            {/* Requirement 1: Laptop / Computer */}
            <div className="bg-[#F8FAFC] border-2 border-[#CBD5E1] p-6 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] flex items-center justify-center shrink-0">
                  <Laptop className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 border border-[#BFDBFE]">
                    PRÉREQUIS N°1
                  </span>
                  <h3 className="font-display font-black text-lg text-[#0F172A] uppercase mt-1">
                    {isFr ? '1 Ordinateur (Desktop ou Laptop)' : '1 Desktop or Laptop Computer'}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-[#475569] leading-relaxed">
                {isFr
                  ? "Un smartphone ne suffit pas pour exécuter des travaux créatifs de niveau professionnel. Que vous soyez sous Windows, macOS ou Linux, vous aurez besoin de stations de travail audionumériques (Ableton, Pro Tools, FL Studio), logicielles 3D (Blender, CAD/CAM), graphiques (Photoshop, Illustrator, Figma) ou moteurs de jeu (Unreal, Unity)."
                  : "A smartphone is insufficient for professional creative output. Windows, macOS, or Linux workstations are essential to run professional DAWs (Ableton, Pro Tools), 3D suites (Blender, CAD), graphic design tools, or game engines."}
              </p>

              <ul className="text-[11px] text-[#64748B] space-y-1.5 list-disc list-inside">
                <li>{isFr ? 'Affichage grand écran pour lire les briefs et analyser les références' : 'Multi-window display for briefs and references'}</li>
                <li>{isFr ? 'Raccourcis clavier et précision souris/tablette graphique' : 'Keyboard shortcuts & precision input devices'}</li>
                <li>{isFr ? 'Capacité de rendu et de stockage de fichiers lourds' : 'Rendering compute power and local storage'}</li>
              </ul>
            </div>

            {/* Requirement 2: Google Account */}
            <div className="bg-[#F8FAFC] border-2 border-[#CBD5E1] p-6 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 border border-[#BFDBFE]">
                    PRÉREQUIS N°2
                  </span>
                  <h3 className="font-display font-black text-lg text-[#0F172A] uppercase mt-1">
                    {isFr ? '1 Compte Google Vérifié' : '1 Verified Google Account'}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-[#475569] leading-relaxed">
                {isFr
                  ? "Le compte Google est le standard international pour l'authentification sécurisée, la signature d'accords de propriété intellectuelle et le stockage collaboratif. Il permet de vous connecter instantanément à l'application sans mot de passe vulnérable."
                  : "A Google account serves as the international identity standard for authentication, IP agreement signatures, and cloud document exchange. It ensures instant 1-click access with enterprise-grade security."}
              </p>

              <ul className="text-[11px] text-[#64748B] space-y-1.5 list-disc list-inside">
                <li>{isFr ? 'Connexion en 1 clic sans risque de perte d’accès' : '1-click OAuth login with zero password risk'}</li>
                <li>{isFr ? 'Synchronisation automatique de vos dossiers créatifs' : 'Instant synchronization of creative dossiers'}</li>
                <li>{isFr ? 'Authentification requise pour la validation des règlements P2P' : 'Mandatory security check for P2P settlement validation'}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Creative Interviews (Automated Q&A & Community Stories) */}
      <CreativeInterviewsSection
        onOpenWriter={() => {
          setInterviewsMode('writer');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenReader={(id) => {
          setReaderSelectedId(id || null);
          setInterviewsMode('reader');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        language={lang}
      />

      {/* Section: Frequently Asked Questions (FAQ) */}
      <section id="section-faq" className="py-16 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-[10px] font-mono font-black uppercase text-[#2563EB] tracking-widest mb-1">
              {isFr ? '07 // FOIRE AUX QUESTIONS' : '07 // FREQUENTLY ASKED QUESTIONS'}
            </div>
            <h2 className="font-display font-black text-2xl sm:text-4xl text-[#0F172A] uppercase tracking-tight">
              {isFr ? 'Questions Fréquentes & Modalités' : 'Common Questions & Answers'}
            </h2>
            <p className="mt-2 text-sm text-[#475569] font-mono">
              {isFr
                ? 'Tout ce que vous devez savoir pour démarrer sereinement dans l’écosystème.'
                : 'Everything you need to know before launching into the CERTIFIED ecosystem.'}
            </p>
          </div>

          <div className="space-y-3 font-mono">
            {faqs.map((faq, i) => {
              const isOpen = openFaqIndex === i;
              return (
                <div
                  key={i}
                  className="bg-white border border-[#CBD5E1] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(i)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F8FAFC]"
                  >
                    <span className="font-display font-black text-xs sm:text-sm text-[#0F172A] uppercase leading-snug">
                      {faq.q}
                    </span>
                    <span className="text-[#2563EB] shrink-0">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-5 sm:px-5 border-t border-[#F1F5F9] pt-3 text-xs text-[#475569] leading-relaxed bg-[#F8FAFC]/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="py-16 sm:py-20 bg-[#0F172A] text-white border-b border-[#1E293B] relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10 font-mono">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#1E293B] border border-[#334155] text-[#38BDF8] text-[10px] font-black uppercase">
            <Award className="w-3.5 h-3.5" />
            <span>ACCÈS DIRECT À L’ESPACE DE TRAVAIL CERTIFIED</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
            {isFr
              ? 'Prêt à Découvrir Vos Premières Missions Rémunérées ?'
              : 'Ready to Claim Your First Paid Creative Briefs?'}
          </h2>

          <p className="text-sm text-[#94A3B8] max-w-2xl mx-auto leading-relaxed">
            {isFr
              ? "Rejoignez le réseau CERTIFIED dès aujourd'hui. Connectez-vous avec votre compte Google, parcourez les opportunités d'entreprises, et construisez votre indépendance créative."
              : "Step into the CERTIFIED ecosystem now. Connect with your Google account, explore global corporate opportunities, and take control of your creative future."}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="btn-cta-launch-app"
              type="button"
              onClick={onLaunchApp}
              className="w-full sm:w-auto px-8 py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-sm uppercase tracking-widest shadow-xl transition-all flex items-center justify-center space-x-3 cursor-pointer active:scale-95"
            >
              <span>{isFr ? 'Lancer l’Application CERTIFIED' : 'Launch CERTIFIED Platform'}</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>

            <button
              type="button"
              onClick={() => generateUserManualPdf(isFr ? 'fr' : 'en')}
              className="w-full sm:w-auto px-6 py-4 bg-[#1E293B] hover:bg-[#334155] text-white border border-[#475569] font-black text-sm uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 cursor-pointer"
            >
              <FileDown className="w-4 h-4 text-[#38BDF8]" />
              <span>{isFr ? 'Télécharger le Manuel PDF' : 'Download User Manual PDF'}</span>
            </button>
          </div>

          <p className="text-[10px] text-[#64748B] uppercase tracking-wider">
            {isFr
              ? 'Application libre d’utilisation pour tous les créateurs • Protocole 0.00% Zero-Fee'
              : 'Free to use for all creators • 0.00% Zero-Fee Protocol'}
          </p>
        </div>
      </section>

      {/* Footer matching exact app styling */}
      <footer className="border-t border-[#E2E8F0] bg-white pt-10 pb-24 sm:pb-28 text-xs font-mono text-[#64748B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3 text-center sm:text-left">
              <div className="flex items-center space-x-2">
                <OfficialCertificationBadge size="xs" />
                <span className="font-display font-black text-sm tracking-tight text-[#0F172A] uppercase">
                  CERTIFIED
                </span>
              </div>
              <span className="text-[#CBD5E1] hidden sm:inline">•</span>
              <span className="text-[#64748B] tracking-wider uppercase text-[11px]">
                {isFr
                  ? 'Portail Officiel & Hub de Formation / Financement Créatif'
                  : 'Official Creative Hub & Fintech Settlement Portal'}
              </span>
            </div>

            {/* Social Icons & PDF */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => generateUserManualPdf('fr')}
                className="w-8 h-8 flex items-center justify-center bg-[#F8FAFC] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-[#E2E8F0] hover:border-[#2563EB] transition-all cursor-pointer shadow-2xs"
                title="Manuel PDF (Français)"
                aria-label="Manuel PDF (Français)"
              >
                <FileDown className="w-4 h-4" />
              </button>

              <a
                href="https://x.com/certified_ply"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center bg-[#F8FAFC] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-[#E2E8F0] hover:border-[#2563EB] transition-all cursor-pointer shadow-2xs"
                title="X (@certified_ply)"
                aria-label="X (@certified_ply)"
              >
                <Twitter className="w-4 h-4" />
              </a>

              <a
                href="https://www.instagram.com/certified.ply/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center bg-[#F8FAFC] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-[#E2E8F0] hover:border-[#2563EB] transition-all cursor-pointer shadow-2xs"
                title="Instagram (@certified.ply)"
                aria-label="Instagram (@certified.ply)"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 sm:gap-4 text-[10px] uppercase tracking-widest text-center">
              <span className="text-[#2563EB] font-black flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 bg-[#2563EB] animate-pulse" />
                <span>Protocole 0.00% Zero-Fee</span>
              </span>
              <span className="text-[#CBD5E1] hidden xs:inline">•</span>
              <a
                href="https://www.meta.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2563EB] font-black hover:underline"
              >
                META.AI — PARTNER
              </a>
              <span className="text-[#CBD5E1] hidden xs:inline">•</span>
              <span className="text-[#475569] font-bold">195 PAYS & 91 DIGITAL SKILLS</span>
            </div>
          </div>

          {/* Quick Partner Links List in Footer */}
          <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] text-[#64748B]">
            {partners.map(p => (
              <a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2563EB] transition-colors flex items-center gap-1"
              >
                <span>{p.title}</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-60" />
              </a>
            ))}
          </div>

          {/* Footer Bottom Bar */}
          <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#64748B] font-mono gap-2 text-center sm:text-left">
            <span className="text-[10px] text-[#94A3B8] uppercase tracking-wider">
              {isFr ? '© CERTIFIED NETWORK • TOUS DROITS RÉSERVÉS' : '© CERTIFIED NETWORK • ALL RIGHTS RESERVED'}
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setInterviewsMode('reader');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-[#475569] hover:text-[#2563EB] font-bold uppercase text-[10px] cursor-pointer"
              >
                {isFr ? 'Lire les Interviews' : 'Read Interviews'}
              </button>
              <span className="text-[#CBD5E1]">•</span>
              <button
                type="button"
                onClick={() => {
                  setInterviewsMode('writer');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-[#2563EB] font-black uppercase hover:underline text-[10px] cursor-pointer"
              >
                {isFr ? 'Faire Mon Interview' : 'Take My Interview'}
              </button>
              <span className="text-[#CBD5E1]">•</span>
              <button
                type="button"
                onClick={onLaunchApp}
                className="text-[#2563EB] font-black uppercase hover:underline text-[10px] cursor-pointer"
              >
                {isFr ? 'Lancer l’Appli →' : 'Launch App →'}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
