import crypto from 'crypto';
import {
  masterDb,
  CR7777_FCFA_BALANCE,
  SUPERADMIN_MAX_BALANCE,
  SUPERADMIN_ID,
  SUPERADMIN_NAME,
  SUPERADMIN_CODE,
  isInfiniteUser
} from './db.js';
import { PersistedStorageManager } from './persistedStorage.js';
import { Transaction, Receipt } from '../types.js';

// ==========================================
// AFRIKPAY B2B DATA CATALOGUE SPECIFICATION
// ==========================================

export interface AfrikPayService {
  id: string;
  category: 'ENERGY_WATER' | 'TELECOM_INTERNET' | 'EDUCATION' | 'GOVERNMENT_TAX' | 'TRANSPORT' | 'INSURANCE' | 'STREAMING_ENTERTAINMENT';
  name: string;
  provider: string;
  logo: string;
  referenceLabel: string;
  referencePlaceholder: string;
  referencePattern?: string;
  hasSubscribedResolver: boolean;
  isPrepaidToken: boolean;
  minAmount: number;
  maxAmount: number;
  currency: string;
  description: string;
}

export const AFRIKPAY_SERVICES_CATALOG: AfrikPayService[] = [
  // --- ÉNERGIE & EAU ---
  {
    id: 'ENEO_PREPAID',
    category: 'ENERGY_WATER',
    name: 'Eneo Électricité Prépayée',
    provider: 'Eneo Cameroun S.A.',
    logo: '⚡',
    referenceLabel: 'Numéro de Compteur (STS)',
    referencePlaceholder: 'Ex: 01429817290 (11 chiffres)',
    referencePattern: '^[0-9]{11,13}$',
    hasSubscribedResolver: true,
    isPrepaidToken: true, // Renvoie le token à 20 chiffres
    minAmount: 1000,
    maxAmount: 500000,
    currency: 'XAF',
    description: 'Achat de kWh prépayés Eneo avec génération instantanée du Token STS 20 chiffres pour votre compteur.'
  },
  {
    id: 'ENEO_POSTPAID',
    category: 'ENERGY_WATER',
    name: 'Eneo Électricité Post-payée',
    provider: 'Eneo Cameroun S.A.',
    logo: '💡',
    referenceLabel: 'Numéro de Contrat / Facture',
    referencePlaceholder: 'Ex: 201884920',
    referencePattern: '^[0-9]{8,12}$',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 500,
    maxAmount: 2000000,
    currency: 'XAF',
    description: 'Règlement de facture mensuelle Eneo avec apurement immédiat et résolution du nom d\'abonné.'
  },
  {
    id: 'CAMWATER',
    category: 'ENERGY_WATER',
    name: 'Camwater Distribution d\'Eau',
    provider: 'Cameroon Water Utilities Corp.',
    logo: '💧',
    referenceLabel: 'Numéro d\'Abonné / Contrat',
    referencePlaceholder: 'Ex: 400192837',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 1000,
    maxAmount: 1000000,
    currency: 'XAF',
    description: 'Paiement direct des factures d\'eau potable Camwater sur l\'ensemble du territoire national.'
  },

  // --- 1. FAI & TÉLÉCOMS / INTERNET FIXE ET FIBRE & AIRTIME ---
  {
    id: 'CAMTEL_BLUE',
    category: 'TELECOM_INTERNET',
    name: 'Camtel Blue (Data & Fibre)',
    provider: 'Cameroon Telecommunications',
    logo: '🌐',
    referenceLabel: 'Numéro de Ligne ou Compte Blue',
    referencePlaceholder: 'Ex: 237222000000 ou 237233000000',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 1000,
    maxAmount: 300000,
    currency: 'XAF',
    description: 'Recharges forfaits Fako, Blue Home, Blue One et forfaits data très haut débit Camtel.'
  },
  {
    id: 'ORANGE_FIBRE',
    category: 'TELECOM_INTERNET',
    name: 'Orange Internet Fibre & Flybox',
    provider: 'Orange Cameroun',
    logo: '📶',
    referenceLabel: 'Numéro de Compte Box Fibre',
    referencePlaceholder: 'Ex: 699000000',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 5000,
    maxAmount: 200000,
    currency: 'XAF',
    description: 'Paiement et renouvellement de l\'abonnement mensuel Orange Fibre et forfaits Flybox 4G+.'
  },
  {
    id: 'MTN_HOME',
    category: 'TELECOM_INTERNET',
    name: 'MTN Home / Wifly Broadband',
    provider: 'MTN Cameroon',
    logo: '📡',
    referenceLabel: 'Numéro de Routeur / Ligne Wifly',
    referencePlaceholder: 'Ex: 677000000',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 5000,
    maxAmount: 200000,
    currency: 'XAF',
    description: 'Recharge d\'abonnement internet résidentiel et professionnel MTN Home Wifly.'
  },
  {
    id: 'YOOMEE_4G',
    category: 'TELECOM_INTERNET',
    name: 'Yoomee 4G LTE',
    provider: 'Yoomee Mobile Cameroun',
    logo: '🚀',
    referenceLabel: 'Numéro Yoomee Mobile',
    referencePlaceholder: 'Ex: 620000000',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 1000,
    maxAmount: 100000,
    currency: 'XAF',
    description: 'Recharge de crédit internet Yoomee et forfaits All-in-One data.'
  },
  {
    id: 'VODAFONE_SMILE',
    category: 'TELECOM_INTERNET',
    name: 'Vodafone / Smile Internet',
    provider: 'Smile Telecoms Group',
    logo: '🌍',
    referenceLabel: 'Identifiant Client ou N° SIM Smile',
    referencePlaceholder: 'Ex: SM-992019',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 2000,
    maxAmount: 150000,
    currency: 'XAF',
    description: 'Recharges forfaits 4G LTE et forfaits illimités Vodafone/Smile dans la sous-région.'
  },
  {
    id: 'ORANGE_AIRTIME',
    category: 'TELECOM_INTERNET',
    name: 'Orange Crédit d\'Appel (Airtime)',
    provider: 'Orange Cameroun',
    logo: '📲',
    referenceLabel: 'Numéro de Téléphone Orange',
    referencePlaceholder: 'Ex: 690000000',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 100,
    maxAmount: 250000,
    currency: 'XAF',
    description: 'Recharge directe de temps de communication et forfaits voix/SMS pour n\'importe quel numéro Orange.'
  },
  {
    id: 'MTN_AIRTIME',
    category: 'TELECOM_INTERNET',
    name: 'MTN Crédit d\'Appel (Airtime)',
    provider: 'MTN Cameroon',
    logo: '📞',
    referenceLabel: 'Numéro de Téléphone MTN',
    referencePlaceholder: 'Ex: 670000000',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 100,
    maxAmount: 250000,
    currency: 'XAF',
    description: 'Recharge directe de temps d\'antenne MTN en temps réel sans frais additionnels.'
  },

  // --- 2. ÉDUCATION, ÉCOLES & UNIVERSITÉS ---
  {
    id: 'UNIV_YAOUNDE_1',
    category: 'EDUCATION',
    name: 'Université de Yaoundé I (Ngoa-Ekellé)',
    provider: 'Ministère de l\'Enseignement Supérieur',
    logo: '🎓',
    referenceLabel: 'Numéro Matricule Étudiant',
    referencePlaceholder: 'Ex: 22U0192',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 5000,
    maxAmount: 100000,
    currency: 'XAF',
    description: 'Règlement certifié des droits universitaires annuels et préinscriptions académiques.'
  },
  {
    id: 'UNIV_YAOUNDE_2',
    category: 'EDUCATION',
    name: 'Université de Yaoundé II (Soa)',
    provider: 'Ministère de l\'Enseignement Supérieur',
    logo: '⚖️',
    referenceLabel: 'Numéro Matricule Étudiant',
    referencePlaceholder: 'Ex: 21J0481',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 5000,
    maxAmount: 100000,
    currency: 'XAF',
    description: 'Droits universitaires, Faculté des Sciences Juridiques et Économiques.'
  },
  {
    id: 'UNIV_DOUALA',
    category: 'EDUCATION',
    name: 'Université de Douala',
    provider: 'Ministère de l\'Enseignement Supérieur',
    logo: '🏛️',
    referenceLabel: 'Numéro Matricule Étudiant',
    referencePlaceholder: 'Ex: 23D1920',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 5000,
    maxAmount: 100000,
    currency: 'XAF',
    description: 'Paiement officiel des droits de scolarité universitaire et délivrance d\'attestation de quittance.'
  },
  {
    id: 'UNIV_DSCHANG',
    category: 'EDUCATION',
    name: 'Université de Dschang',
    provider: 'Ministère de l\'Enseignement Supérieur',
    logo: '📜',
    referenceLabel: 'Matricule Étudiant',
    referencePlaceholder: 'Ex: CM-UDS-2022-019',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 5000,
    maxAmount: 100000,
    currency: 'XAF',
    description: 'Frais de scolarité, campus de Dschang, Foumban, Bandjoun, Ebolowa.'
  },
  {
    id: 'UNIV_BUEA',
    category: 'EDUCATION',
    name: 'University of Buea',
    provider: 'Ministry of Higher Education',
    logo: '📖',
    referenceLabel: 'Student Matriculation Number',
    referencePlaceholder: 'Ex: UB02194',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 5000,
    maxAmount: 100000,
    currency: 'XAF',
    description: 'Official academic tuition and university fees payment for University of Buea.'
  },
  {
    id: 'GRANDES_ECOLES',
    category: 'EDUCATION',
    name: 'Grandes Écoles & Instituts Privés',
    provider: 'Fédération des IPES & Écoles Conventionnées',
    logo: '🏫',
    referenceLabel: 'Code École + Matricule',
    referencePlaceholder: 'Ex: UCAC-2024-9102',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 10000,
    maxAmount: 1500000,
    currency: 'XAF',
    description: 'Paiement des tranches de scolarité pour les universités privées (UCAC, Siantou, ISTDI, Ndi Samba).'
  },
  {
    id: 'CONCOURS_OFFICIELS',
    category: 'EDUCATION',
    name: 'Concours Administratifs & Écoles d\'Ingénieurs',
    provider: 'Minesup / Minfopra Concours',
    logo: '📑',
    referenceLabel: 'Code Dossier de Candidature',
    referencePlaceholder: 'Ex: CAND-POLY-2025-0192',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 15000,
    maxAmount: 50000,
    currency: 'XAF',
    description: 'Paiement des frais de dossier pour Polytechnique, ENAM, ENS, FMSB, IUT.'
  },

  // --- 3. SERVICES PUBLICS, TAXES & IMPÔTS ---
  {
    id: 'DGI_TIMBRES',
    category: 'GOVERNMENT_TAX',
    name: 'Timbres Fiscaux Dématérialisés (DGI)',
    provider: 'Direction Générale des Impôts',
    logo: '🏛️',
    referenceLabel: 'Numéro d\'Avis d\'Imposition / CNI',
    referencePlaceholder: 'Ex: TIMB-2025-99210',
    hasSubscribedResolver: true,
    isPrepaidToken: true, // Renvoie le code de timbre électronique
    minAmount: 1000,
    maxAmount: 200000,
    currency: 'XAF',
    description: 'Achat de timbres fiscaux numériques officiels pour passeports, cartes grises et actes notariés.'
  },
  {
    id: 'DGI_VIGNETTES',
    category: 'GOVERNMENT_TAX',
    name: 'Vignette Automobile Annuelle',
    provider: 'Direction Générale des Impôts',
    logo: '🚗',
    referenceLabel: 'Numéro d\'Immatriculation Véhicule',
    referencePlaceholder: 'Ex: CE192AB',
    hasSubscribedResolver: true,
    isPrepaidToken: true,
    minAmount: 15000,
    maxAmount: 250000,
    currency: 'XAF',
    description: 'Acquittement officiel de la vignette automobile avec certificat électronique DGI.'
  },
  {
    id: 'DOUANES_PORT',
    category: 'GOVERNMENT_TAX',
    name: 'Redevances Portuaires & Douanes',
    provider: 'Guichet Unique du Commerce Extérieur (GUCE)',
    logo: '⚓',
    referenceLabel: 'Numéro de Bordereau GUCE',
    referencePlaceholder: 'Ex: GUCE-2025-88192',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 5000,
    maxAmount: 5000000,
    currency: 'XAF',
    description: 'Règlement dématérialisé des taxes de débarquement, transit et droits douaniers simplifiés.'
  },

  // --- 4. TRANSPORT, VOYAGES & BILLETTERIE ---
  {
    id: 'TOURISTIQUE_EXPRESS',
    category: 'TRANSPORT',
    name: 'Touristique Express (Voyages Interurbains)',
    provider: 'Touristique Express S.A.',
    logo: '🚌',
    referenceLabel: 'Numéro de Réservation Billet',
    referencePlaceholder: 'Ex: TE-DLA-YDE-881',
    hasSubscribedResolver: true,
    isPrepaidToken: true,
    minAmount: 5000,
    maxAmount: 45000,
    currency: 'XAF',
    description: 'Achat et émission de billets de voyage VIP / Classique vers le Grand Nord et le Centre-Littoral.'
  },
  {
    id: 'FINEXS_VOYAGES',
    category: 'TRANSPORT',
    name: 'Finexs Voyages (Douala - Yaoundé)',
    provider: 'Finexs Voyages',
    logo: '🚍',
    referenceLabel: 'Code de Réservation Siège',
    referencePlaceholder: 'Ex: FX-2025-0912',
    hasSubscribedResolver: true,
    isPrepaidToken: true,
    minAmount: 4000,
    maxAmount: 30000,
    currency: 'XAF',
    description: 'Achat direct de ticket de voyage VIP sur l\'axe lourd Douala - Yaoundé avec choix du siège.'
  },
  {
    id: 'GENERAL_EXPRESS',
    category: 'TRANSPORT',
    name: 'General Express Voyages',
    provider: 'General Express Voyages',
    logo: '🚐',
    referenceLabel: 'Code Dossier Voyageur',
    referencePlaceholder: 'Ex: GEX-88192',
    hasSubscribedResolver: true,
    isPrepaidToken: true,
    minAmount: 3500,
    maxAmount: 30000,
    currency: 'XAF',
    description: 'Billetterie interurbaine desservant l\'Ouest, le Nord-Ouest et le Littoral.'
  },
  {
    id: 'CAMRAIL_SETRAG',
    category: 'TRANSPORT',
    name: 'Camrail / Setrag Billetterie Ferroviaire',
    provider: 'Camrail (Bolloré / SITARAIL group)',
    logo: '🚆',
    referenceLabel: 'Numéro Dossier Train',
    referencePlaceholder: 'Ex: TR-DLA-NGA-09',
    hasSubscribedResolver: true,
    isPrepaidToken: true,
    minAmount: 8000,
    maxAmount: 60000,
    currency: 'XAF',
    description: 'Réservation de couchettes et places assises sur le train de nuit Ngaoundéré-Yaoundé et Transgabonais.'
  },
  {
    id: 'PEAGES_AUTOROUTIERS',
    category: 'TRANSPORT',
    name: 'Péage Automatique & Télébadge',
    provider: 'Péages Automatiques du Cameroun (PAC)',
    logo: '🛣️',
    referenceLabel: 'Numéro de Badge Électronique ou Immatriculation',
    referencePlaceholder: 'Ex: PAC-BADGE-0918',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 500,
    maxAmount: 50000,
    currency: 'XAF',
    description: 'Recharge de carte ou télébadge pour franchissement rapide des postes de péage modernes.'
  },

  // --- 5. ASSURANCES, SANTÉ & COTISATIONS ---
  {
    id: 'ACTIVA_ASSURANCES',
    category: 'INSURANCE',
    name: 'Activa Assurances (Auto, Santé, Primes)',
    provider: 'Groupe Activa',
    logo: '🛡️',
    referenceLabel: 'Numéro de Police d\'Assurance',
    referencePlaceholder: 'Ex: POL-ACT-2025-01',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 10000,
    maxAmount: 1000000,
    currency: 'XAF',
    description: 'Renouvellement instantané de police d\'assurance automobile et paiement des primes de couverture santé.'
  },
  {
    id: 'CHANAS_ASSURANCES',
    category: 'INSURANCE',
    name: 'Chanas Assurances',
    provider: 'Chanas Assurances S.A.',
    logo: '📑',
    referenceLabel: 'Numéro de Contrat Chanas',
    referencePlaceholder: 'Ex: CH-AUTO-88192',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 10000,
    maxAmount: 800000,
    currency: 'XAF',
    description: 'Paiement de primes d\'assurance automobile, habitation et multirisques.'
  },
  {
    id: 'AXA_ASSURANCES',
    category: 'INSURANCE',
    name: 'AXA Assurances CEMAC',
    provider: 'AXA Cameroun S.A.',
    logo: '🏢',
    referenceLabel: 'Numéro de Contrat AXA',
    referencePlaceholder: 'Ex: AXA-CM-09182',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 15000,
    maxAmount: 2000000,
    currency: 'XAF',
    description: 'Règlement des cotisations d\'assurances AXA vie, prévoyance et automobile.'
  },
  {
    id: 'SANLAM_ASSURANCES',
    category: 'INSURANCE',
    name: 'Sanlam Assurances (Ex-Saham)',
    provider: 'Sanlam Pan-Africa',
    logo: '🏥',
    referenceLabel: 'Code Souscripteur Sanlam',
    referencePlaceholder: 'Ex: SLM-2025-881',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 10000,
    maxAmount: 1000000,
    currency: 'XAF',
    description: 'Paiement de primes Sanlam assurance auto, multirisque et épargne retraite.'
  },
  {
    id: 'CNPS_COTISATIONS',
    category: 'INSURANCE',
    name: 'CNPS Cotisations Volontaires',
    provider: 'Caisse Nationale de Prévoyance Sociale',
    logo: '🤝',
    referenceLabel: 'Numéro Assuré Social CNPS',
    referencePlaceholder: 'Ex: 400-881920-00',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 5000,
    maxAmount: 500000,
    currency: 'XAF',
    description: 'Paiement des cotisations sociales volontaires pour travailleurs indépendants et professions libérales.'
  },

  // --- 6. DIVERTISSEMENT, STREAMING & CARTES CADEAUX ---
  {
    id: 'CANAL_PLUS',
    category: 'STREAMING_ENTERTAINMENT',
    name: 'Canal+ Horizons (Abonnements & Réabonnements)',
    provider: 'Canal+ International',
    logo: '📺',
    referenceLabel: 'Numéro de Carte Décodeur (14 chiffres)',
    referencePlaceholder: 'Ex: 01429817290123',
    referencePattern: '^[0-9]{14}$',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 5000,
    maxAmount: 60000,
    currency: 'XAF',
    description: 'Réactivation immédiate de vos bouquets Canal+ (Access, Evasion, Tout Canal+, English Plus).'
  },
  {
    id: 'STARTIMES',
    category: 'STREAMING_ENTERTAINMENT',
    name: 'Startimes Télévision Numérique',
    provider: 'StarTimes Media',
    logo: '📡',
    referenceLabel: 'Numéro Carte Décodeur StarTimes',
    referencePlaceholder: 'Ex: 01928374610',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 2500,
    maxAmount: 25000,
    currency: 'XAF',
    description: 'Recharge instantanée de décodeur StarTimes pour les bouquets Basic, Classic et Super.'
  },
  {
    id: 'DSTV_GOTV',
    category: 'STREAMING_ENTERTAINMENT',
    name: 'DStv / GOtv Television',
    provider: 'MultiChoice Africa',
    logo: '🎬',
    referenceLabel: 'IUC / SmartCard Number',
    referencePlaceholder: 'Ex: 1092837461',
    hasSubscribedResolver: true,
    isPrepaidToken: false,
    minAmount: 3000,
    maxAmount: 85000,
    currency: 'XAF',
    description: 'Renew your DStv or GOtv subscription with instant channel unlock.'
  },
  {
    id: 'NETFLIX_GIFT',
    category: 'STREAMING_ENTERTAINMENT',
    name: 'Netflix Carte Cadeau Digitale',
    provider: 'Netflix Inc.',
    logo: '🍿',
    referenceLabel: 'Email de Réception du Code',
    referencePlaceholder: 'Ex: mon.email@domaine.com',
    hasSubscribedResolver: false,
    isPrepaidToken: true, // Code PIN envoyé
    minAmount: 7000,
    maxAmount: 50000,
    currency: 'XAF',
    description: 'Code d\'activation instantané Netflix à appliquer sur netflix.com/redeem.'
  },
  {
    id: 'SPOTIFY_PREMIUM',
    category: 'STREAMING_ENTERTAINMENT',
    name: 'Spotify Premium Digital Code',
    provider: 'Spotify AB',
    logo: '🎵',
    referenceLabel: 'Email de Réception',
    referencePlaceholder: 'Ex: mon.email@domaine.com',
    hasSubscribedResolver: false,
    isPrepaidToken: true,
    minAmount: 3500,
    maxAmount: 30000,
    currency: 'XAF',
    description: 'Code carte cadeau Spotify Premium pour écouter sans publicité et hors ligne.'
  },
  {
    id: 'PLAYSTATION_NETWORK',
    category: 'STREAMING_ENTERTAINMENT',
    name: 'PlayStation Network (PSN Card)',
    provider: 'Sony Interactive Entertainment',
    logo: '🎮',
    referenceLabel: 'Email de Réception',
    referencePlaceholder: 'Ex: gamer@gmail.com',
    hasSubscribedResolver: false,
    isPrepaidToken: true,
    minAmount: 10000,
    maxAmount: 100000,
    currency: 'XAF',
    description: 'Codes de recharge porte-monnaie PlayStation Store pour jeux, DLC et abonnements PS Plus.'
  },
  {
    id: 'GOOGLE_PLAY',
    category: 'STREAMING_ENTERTAINMENT',
    name: 'Google Play Store Gift Code',
    provider: 'Google LLC',
    logo: '📱',
    referenceLabel: 'Email de Réception',
    referencePlaceholder: 'Ex: utilisateur@gmail.com',
    hasSubscribedResolver: false,
    isPrepaidToken: true,
    minAmount: 5000,
    maxAmount: 100000,
    currency: 'XAF',
    description: 'Cartes cadeaux Google Play Store pour achats d\'applications, jeux et livres.'
  },
  {
    id: 'APPLE_GIFT_CARD',
    category: 'STREAMING_ENTERTAINMENT',
    name: 'Apple Gift Card (App Store & iTunes)',
    provider: 'Apple Inc.',
    logo: '🍏',
    referenceLabel: 'Email de Réception',
    referencePlaceholder: 'Ex: compte.apple@icloud.com',
    hasSubscribedResolver: false,
    isPrepaidToken: true,
    minAmount: 6000,
    maxAmount: 150000,
    currency: 'XAF',
    description: 'Code Apple Gift Card utilisable sur iPhone, iPad, Mac et abonnements iCloud+.'
  }
];

// ==========================================
// NEXUS & AFRIKPAY CORE BUSINESS SERVICES
// ==========================================

export class NexusAfrikPayService {
  // Mock name resolver mapping for realistic mobile money phone numbers in CEMAC
  private static MOCK_PHONE_OWNERS: Record<string, string> = {
    '237690000000': 'NGUEMO CYRILLE PACOME',
    '237691234567': 'FOUDA JEAN-BAPTISTE',
    '237699887766': 'KAMDEM ALAIN BRICE',
    '237670000000': 'FOTSO MARCELINE',
    '237671234567': 'TCHINDA VALENTIN',
    '237677889900': 'NSEKE WANG JEAN-CHRISTOPHE',
    '237655000000': 'BIYA ARNAUD GAEL',
    '237620000000': 'YOOMEE SUBSCRIBER DESK'
  };

  // In-memory Virtual Cards Store (BaaS Nexus Gateway)
  private static nexusVirtualCards: Map<string, any[]> = new Map();

  /**
   * Résoudre un utilisateur par ID, Code (ex: CR-7777), Username ou Email
   */
  public static resolveUser(userId: string) {
    if (!userId) return undefined;
    const clean = String(userId).trim();
    return masterDb.getUser(clean) ||
      masterDb.getUserByCode(clean) ||
      masterDb.getUserByUsername(clean) ||
      masterDb.getUserByEmail(clean);
  }

  /**
   * AFRIKPAY: Obtenir le catalogue complet des services
   */
  public static getCatalog(categoryFilter?: string): AfrikPayService[] {
    if (!categoryFilter || categoryFilter === 'ALL') {
      return [...AFRIKPAY_SERVICES_CATALOG];
    }
    return AFRIKPAY_SERVICES_CATALOG.filter(s => s.category === categoryFilter);
  }

  /**
   * AFRIKPAY: Vérification et Résolution de Facture / Compteur
   * Implémente GET /api/oss/reference-fees/partner
   */
  public static verifyReference(serviceId: string, referenceNumber: string): {
    status: 'VALID' | 'INVALID';
    serviceId: string;
    serviceName: string;
    referenceNumber: string;
    subscriberName: string;
    amountDue: number;
    currency: string;
    reference: string;
    message?: string;
  } {
    const service = AFRIKPAY_SERVICES_CATALOG.find(s => s.id === serviceId);
    if (!service) {
      throw new Error(`Service introuvable: ${serviceId}`);
    }

    const cleanRef = referenceNumber.trim();
    if (!cleanRef || cleanRef.length < 3) {
      return {
        status: 'INVALID',
        serviceId,
        serviceName: service.name,
        referenceNumber: cleanRef,
        subscriberName: 'Non trouvé',
        amountDue: 0,
        currency: 'XAF',
        reference: '',
        message: 'Numéro de référence trop court ou invalide.'
      };
    }

    // Seeded simulated resolution names based on hash for stability
    const names = [
      'M. NOUBOSSE PIERRE',
      'MME FOE MARIE-CHANTAL',
      'DR. MBELLA KWEDI ALAIN',
      'STE INDUSTRIELLE DU LITTORAL',
      'NSEKE WANG JEAN-CHRISTOPHE',
      'M. TALLA EMMANUEL',
      'MME BIHINA THERESE',
      'SOCIETE CIVILE IMMOBILIERE PRO'
    ];
    const hash = crypto.createHash('md5').update(`${serviceId}:${cleanRef}`).digest('hex');
    const nameIndex = parseInt(hash.substring(0, 4), 16) % names.length;
    const subscriberName = names[nameIndex];

    // For Eneo Postpaid / Camwater, determine realistic amounts
    let amountDue = 25000;
    if (serviceId === 'ENEO_POSTPAID') {
      const amounts = [12500, 24800, 37200, 56000, 89400];
      amountDue = amounts[parseInt(hash.substring(4, 8), 16) % amounts.length];
    } else if (serviceId === 'CAMWATER') {
      const amounts = [6800, 14200, 22100, 35000];
      amountDue = amounts[parseInt(hash.substring(4, 8), 16) % amounts.length];
    } else if (serviceId === 'CANAL_PLUS') {
      const amounts = [5000, 10000, 15000, 25000, 45000];
      amountDue = amounts[parseInt(hash.substring(4, 8), 16) % amounts.length];
    } else if (serviceId === 'UNIV_YAOUNDE_1' || serviceId === 'UNIV_DOUALA') {
      amountDue = 50000;
    } else {
      amountDue = service.minAmount || 5000;
    }

    return {
      status: 'VALID',
      serviceId,
      serviceName: service.name,
      referenceNumber: cleanRef,
      subscriberName,
      amountDue,
      currency: 'XAF',
      reference: `AP-REF-${hash.substring(0, 8).toUpperCase()}`,
      message: `Abonné identifié avec succès auprès des serveurs de ${service.provider}.`
    };
  }

  /**
   * AFRIKPAY: Exécution du Paiement de Facture / Service
   * Implémente POST /api/oss/payment/partner
   * Débite le solde Certi-Pay et renvoie la quittance et le Token (pour Eneo prépayé)
   */
  public static async payService(params: {
    userId: string;
    serviceId: string;
    accountReference: string;
    amount: number;
    paymentCurrency?: string;
    customFields?: Record<string, any>;
  }): Promise<{
    success: boolean;
    transactionId: string;
    status: string;
    receiptToken?: string; // Token STS 20 chiffres pour Eneo prépayé
    subscriberName: string;
    amountPaidXaf: number;
    receipt: Receipt;
    message: string;
  }> {
    const { userId, serviceId, accountReference, amount } = params;
    const service = AFRIKPAY_SERVICES_CATALOG.find(s => s.id === serviceId);
    if (!service) {
      throw new Error(`Fournisseur de service introuvable: ${serviceId}`);
    }

    if (amount < service.minAmount || amount > service.maxAmount) {
      throw new Error(`Le montant doit être compris entre ${service.minAmount.toLocaleString()} et ${service.maxAmount.toLocaleString()} FCFA.`);
    }

    const user = this.resolveUser(userId);
    if (!user) {
      throw new Error('Utilisateur non trouvé.');
    }

    const isSuper = isInfiniteUser(user.id) || isInfiniteUser(user.code) || isInfiniteUser(user);

    // Resolve balances in FCFA/XAF
    const balances = masterDb.getUserBalances(user.id);
    const fcfaBal = balances.find(b => b.currency_code === 'FCFA' || b.currency_code === 'XAF');
    const currentFcfaMinor = fcfaBal ? fcfaBal.balance_minor : 0;
    const requiredMinor = amount * 100; // XAF has 2 decimals or 0 in display, 100 minor units per XAF in Certi-Pay

    if (!isSuper && currentFcfaMinor < requiredMinor) {
      throw new Error(`Solde FCFA insuffisant. Requis: ${amount.toLocaleString()} FCFA, Disponible: ${(currentFcfaMinor / 100).toLocaleString()} FCFA.`);
    }

    // Atomic debit of user's balance
    const userMap = (masterDb as any).balances.get(userId) || new Map<string, number>();
    if (!isSuper) {
      userMap.set('FCFA', Math.max(0, currentFcfaMinor - requiredMinor));
      userMap.set('XAF', Math.max(0, currentFcfaMinor - requiredMinor));
      (masterDb as any).balances.set(userId, userMap);
    } else {
      userMap.set('FCFA', CR7777_FCFA_BALANCE);
      userMap.set('XAF', CR7777_FCFA_BALANCE);
      (masterDb as any).balances.set(userId, userMap);
    }

    // Generate unique 20-digit STS token for Eneo prepaid or digital receipt code
    let receiptToken: string | undefined;
    if (service.isPrepaidToken) {
      const part1 = Math.floor(1000 + Math.random() * 9000);
      const part2 = Math.floor(1000 + Math.random() * 9000);
      const part3 = Math.floor(1000 + Math.random() * 9000);
      const part4 = Math.floor(1000 + Math.random() * 9000);
      const part5 = Math.floor(1000 + Math.random() * 9000);
      receiptToken = `${part1}-${part2}-${part3}-${part4}-${part5}`;
    }

    // Lookup subscriber name
    const resolved = this.verifyReference(serviceId, accountReference);
    const subscriberName = resolved.subscriberName;

    // Create official Financial Transaction & Receipt
    const txId = `tx_bill_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
    const invoiceNumber = `FAC-AP-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

    const tx: Transaction = {
      id: txId,
      type: 'BILL_PAYMENT',
      status: 'COMPLETED',
      sender_user_id: user.id,
      sender_username: user.username,
      sender_display_name: user.display_name,
      sender_code: user.code,
      sender_email: user.email,
      recipient_id: service.id,
      recipient_user_id: service.id,
      recipient_username: service.provider,
      recipient_display_name: service.name,
      recipient_code: `BILL-${service.id.substring(0, 6)}`,
      recipient_identifier: accountReference,
      source_currency: 'FCFA',
      destination_currency: 'FCFA',
      source_amount: amount,
      destination_amount: amount,
      exchange_rate: 1.0,
      fee_amount: 0.0,
      fee_currency: 'FCFA',
      description: `Paiement ${service.name} (${accountReference}) - Titulaire : ${subscriberName}`,
      memo: receiptToken ? `Token STS : ${receiptToken}` : `Réf : ${accountReference}`,
      invoice_number: invoiceNumber,
      receipt_hash: masterDb.generateReceiptHash(txId, amount, 'FCFA', user.code, service.id),
      created_at: new Date().toISOString(),
      metadata: {
        service_id: service.id,
        service_name: service.name,
        provider: service.provider,
        account_reference: accountReference,
        subscriber_name: subscriberName,
        receipt_token: receiptToken,
        gateway: 'AFRIKPAY_B2B_OPENAPI_V3',
        external_transaction_id: `AP-${Date.now()}`
      }
    };

    (masterDb as any).transactions.set(tx.id, tx);
    void PersistedStorageManager.appendFinancialTransaction(tx);
    const receipt = masterDb.createReceiptFromTransaction(tx);

    masterDb.recordAuditLog(
      'AFRIKPAY_BILL_PAID',
      user.id,
      `Facture ${service.name} de ${amount.toLocaleString()} FCFA acquittée avec succès (Réf: ${accountReference}, Abonné: ${subscriberName})`
    );

    return {
      success: true,
      transactionId: tx.id,
      status: 'SUCCESSFUL',
      receiptToken,
      subscriberName,
      amountPaidXaf: amount,
      receipt,
      message: receiptToken
        ? `Recharge Eneo réussie ! Votre code STS à 20 chiffres est : ${receiptToken}`
        : `Paiement de ${amount.toLocaleString()} FCFA pour ${service.name} confirmé par ${service.provider}.`
    };
  }

  /**
   * AFRIKPAY: Consultation du solde Marchand (Profile API)
   * GET /api/oss/profile/partner
   */
  public static getAfrikPayProfile() {
    return {
      walletUser: 'CERTIFIED_PAY_DIRECT_B2B',
      accountStatus: 'ACTIVE',
      settlementZone: 'CEMAC_BEAC',
      accounts: [
        {
          accountType: 'DEPOSIT',
          label: 'Compte de Réserve pour Paiements de Factures',
          currentBalance: 85400000,
          currency: 'XAF',
          status: 'OPERATIONAL'
        },
        {
          accountType: 'COMMISSION',
          label: 'Commissions Marchandes Rémunérées',
          currentBalance: 1245000,
          currency: 'XAF',
          status: 'ACTIVE'
        }
      ]
    };
  }

  // ==========================================
  // NEXUS AFRICA MOBILE MONEY GATEWAY
  // ==========================================

  /**
   * NEXUS: Résolution du Propriétaire d'un Compte Mobile Money
   * Implémente POST /payment-gateway/api/v1/payment-methods/resolve-details
   */
  public static resolveMobileMoneyPhone(phoneNumber: string): {
    valid: boolean;
    provider: 'ORANGE_MONEY' | 'MTN_MOMO' | 'WAVE' | 'UNKNOWN';
    ownerName: string;
    formattedPhone: string;
    message?: string;
  } {
    const raw = phoneNumber.replace(/[^0-9]/g, '');
    let clean = raw;
    if (clean.startsWith('00237')) clean = clean.substring(5);
    else if (clean.startsWith('237')) clean = clean.substring(3);
    else if (clean.startsWith('+237')) clean = clean.substring(4);

    if (clean.length !== 9) {
      return {
        valid: false,
        provider: 'UNKNOWN',
        ownerName: '',
        formattedPhone: phoneNumber,
        message: 'Numéro de téléphone invalide. Doit comporter 9 chiffres (ex: 690000000).'
      };
    }

    const fullInternational = `237${clean}`;
    let provider: 'ORANGE_MONEY' | 'MTN_MOMO' | 'WAVE' = 'ORANGE_MONEY';

    // Cameroon numbering plan:
    // Orange: 69, 655, 656, 657, 658, 659
    // MTN: 67, 68, 650, 651, 652, 653, 654
    // Camtel: 62
    if (clean.startsWith('67') || clean.startsWith('68') || clean.startsWith('650') || clean.startsWith('651') || clean.startsWith('652') || clean.startsWith('653') || clean.startsWith('654')) {
      provider = 'MTN_MOMO';
    } else if (clean.startsWith('69') || clean.startsWith('655') || clean.startsWith('656') || clean.startsWith('657') || clean.startsWith('658') || clean.startsWith('659')) {
      provider = 'ORANGE_MONEY';
    } else {
      provider = 'ORANGE_MONEY';
    }

    // Check direct mock dictionary or generate stable certified identity
    let ownerName = this.MOCK_PHONE_OWNERS[fullInternational];
    if (!ownerName) {
      const names = [
        'KAMDEM JEAN-PIERRE',
        'FOKOU ARNAUD BRICE',
        'TCHOUA MARIE CLAUDE',
        'NGO NTAMACK BEATRICE',
        'EBANGA DIEUDONNE',
        'MBIANDA SYLVIE PAULE',
        'DJOMO CHRISTIAN'
      ];
      const hash = crypto.createHash('md5').update(fullInternational).digest('hex');
      ownerName = names[parseInt(hash.substring(0, 4), 16) % names.length];
    }

    return {
      valid: true,
      provider,
      ownerName,
      formattedPhone: `+237 ${clean.substring(0, 3)} ${clean.substring(3, 5)} ${clean.substring(5, 7)} ${clean.substring(7, 9)}`,
      message: `Compte ${provider === 'MTN_MOMO' ? 'MTN Mobile Money' : 'Orange Money'} vérifié avec succès.`
    };
  }

  /**
   * NEXUS: Cash-In (Dépôt Automatique Mobile Money -> Solde Certi-Pay)
   * Implémente POST /payment-gateway/api/v1/transaction-intents/cash-in
   */
  public static async executeCashIn(params: {
    userId: string;
    phoneNumber: string;
    provider: 'ORANGE_MONEY' | 'MTN_MOMO';
    amount: number;
    currency?: string;
  }) {
    const { userId, phoneNumber, provider, amount } = params;
    const user = this.resolveUser(userId);
    if (!user) throw new Error('Utilisateur non trouvé.');
    if (amount < 100) throw new Error('Montant minimum de dépôt: 100 FCFA.');

    const resolved = this.resolveMobileMoneyPhone(phoneNumber);
    if (!resolved.valid) throw new Error(resolved.message || 'Numéro invalide.');

    // Credit user's FCFA balance in Certi-Pay
    const isSuper = isInfiniteUser(user.id) || isInfiniteUser(user.code) || isInfiniteUser(user);
    const userMap = (masterDb as any).balances.get(user.id) || new Map<string, number>();
    const currentFcfaMinor = userMap.get('FCFA') || 0;
    const addedMinor = amount * 100;

    if (!isSuper) {
      userMap.set('FCFA', currentFcfaMinor + addedMinor);
      userMap.set('XAF', currentFcfaMinor + addedMinor);
      (masterDb as any).balances.set(user.id, userMap);
    }

    const txId = `tx_cashin_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
    const invoiceNum = `IN-NX-${Date.now().toString(36).toUpperCase()}`;

    const tx: Transaction = {
      id: txId,
      type: 'MOMO_CASH_IN',
      status: 'COMPLETED',
      sender_user_id: provider,
      sender_username: `${provider.toLowerCase()}_gateway`,
      sender_display_name: `${provider === 'MTN_MOMO' ? 'MTN Mobile Money' : 'Orange Money'} Push USSD`,
      sender_code: provider,
      recipient_id: user.id,
      recipient_user_id: user.id,
      recipient_username: user.username,
      recipient_display_name: user.display_name,
      recipient_code: user.code,
      source_currency: 'FCFA',
      destination_currency: 'FCFA',
      source_amount: amount,
      destination_amount: amount,
      exchange_rate: 1.0,
      fee_amount: 0.0,
      fee_currency: 'FCFA',
      description: `Recharge automatique par ${provider === 'MTN_MOMO' ? 'MTN MoMo' : 'Orange Money'} (${resolved.formattedPhone})`,
      memo: `Débit initié sur le compte de ${resolved.ownerName}`,
      invoice_number: invoiceNum,
      receipt_hash: masterDb.generateReceiptHash(txId, amount, 'FCFA', provider, user.code),
      created_at: new Date().toISOString(),
      metadata: {
        provider,
        phone_number: phoneNumber,
        owner_name: resolved.ownerName,
        nexus_intent_id: `TI-${Date.now()}`,
        status: 'SUCCESSFUL'
      }
    };

    (masterDb as any).transactions.set(tx.id, tx);
    void PersistedStorageManager.appendFinancialTransaction(tx);
    const receipt = masterDb.createReceiptFromTransaction(tx);

    masterDb.recordAuditLog(
      'NEXUS_MOMO_CASH_IN',
      user.id,
      `Recharge de ${amount.toLocaleString()} FCFA créditée via ${provider} (${resolved.ownerName})`
    );

    return {
      success: true,
      transactionId: tx.id,
      amount,
      provider,
      ownerName: resolved.ownerName,
      receipt,
      updated_balances: masterDb.getUserBalances(user.id),
      message: `Votre compte Certi-Pay a été crédité de ${amount.toLocaleString()} FCFA depuis votre compte ${provider === 'MTN_MOMO' ? 'MTN MoMo' : 'Orange Money'}.`
    };
  }

  /**
   * NEXUS: Cash-Out (Décaissement / Retrait vers Mobile Money)
   * Couvre les 2 parcours majeurs :
   * 1. Auto-Retrait (vers son propre numéro)
   * 2. Recharge du numéro d'un proche (tiers vérifié)
   */
  public static async executeCashOut(params: {
    userId: string;
    phoneNumber: string;
    provider: 'ORANGE_MONEY' | 'MTN_MOMO';
    amount: number;
    transferType: 'AUTO_WITHDRAWAL' | 'RECHARGE_RELATIVE';
    memo?: string;
  }) {
    const { userId, phoneNumber, provider, amount, transferType, memo } = params;
    const user = this.resolveUser(userId);
    if (!user) throw new Error('Utilisateur non trouvé.');
    if (amount < 100) throw new Error('Montant minimum de retrait: 100 FCFA.');

    const isSuper = isInfiniteUser(user.id) || isInfiniteUser(user.code) || isInfiniteUser(user);
    const balances = masterDb.getUserBalances(user.id);
    const fcfaBal = balances.find(b => b.currency_code === 'FCFA' || b.currency_code === 'XAF');
    const currentFcfaMinor = fcfaBal ? fcfaBal.balance_minor : 0;
    const requiredMinor = amount * 100;

    if (!isSuper && currentFcfaMinor < requiredMinor) {
      throw new Error(`Solde FCFA insuffisant. Requis: ${amount.toLocaleString()} FCFA, Disponible: ${(currentFcfaMinor / 100).toLocaleString()} FCFA.`);
    }

    const resolved = this.resolveMobileMoneyPhone(phoneNumber);
    if (!resolved.valid) throw new Error(resolved.message || 'Numéro invalide.');

    // Atomic debit of user's balance
    const userMap = (masterDb as any).balances.get(user.id) || new Map<string, number>();
    if (!isSuper) {
      userMap.set('FCFA', Math.max(0, currentFcfaMinor - requiredMinor));
      userMap.set('XAF', Math.max(0, currentFcfaMinor - requiredMinor));
      (masterDb as any).balances.set(user.id, userMap);
    }

    const txId = `tx_cashout_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
    const invoiceNum = `OUT-NX-${Date.now().toString(36).toUpperCase()}`;

    const actionLabel = transferType === 'AUTO_WITHDRAWAL'
      ? 'Auto-Retrait vers mon compte Mobile Money'
      : `Recharge envoyée au numéro d'un proche (${resolved.ownerName})`;

    const tx: Transaction = {
      id: txId,
      type: 'MOMO_CASH_OUT',
      status: 'COMPLETED',
      sender_user_id: user.id,
      sender_username: user.username,
      sender_display_name: user.display_name,
      sender_code: user.code,
      sender_email: user.email,
      recipient_id: provider,
      recipient_user_id: provider,
      recipient_username: resolved.ownerName,
      recipient_display_name: `${resolved.ownerName} (${provider})`,
      recipient_code: `MOMO-${cleanDigits(phoneNumber).slice(-4)}`,
      recipient_identifier: phoneNumber,
      source_currency: 'FCFA',
      destination_currency: 'FCFA',
      source_amount: amount,
      destination_amount: amount,
      exchange_rate: 1.0,
      fee_amount: 0.0,
      fee_currency: 'FCFA',
      description: actionLabel,
      memo: memo || `Transfert instantané ${provider} vers ${resolved.formattedPhone}`,
      invoice_number: invoiceNum,
      receipt_hash: masterDb.generateReceiptHash(txId, amount, 'FCFA', user.code, provider),
      created_at: new Date().toISOString(),
      metadata: {
        transfer_type: transferType,
        provider,
        phone_number: phoneNumber,
        owner_name: resolved.ownerName,
        nexus_payout_id: `PO-${Date.now()}`,
        status: 'COMPLETED'
      }
    };

    (masterDb as any).transactions.set(tx.id, tx);
    void PersistedStorageManager.appendFinancialTransaction(tx);
    const receipt = masterDb.createReceiptFromTransaction(tx);

    masterDb.recordAuditLog(
      'NEXUS_MOMO_CASH_OUT',
      user.id,
      `${actionLabel} : ${amount.toLocaleString()} FCFA envoyés à ${resolved.ownerName} via ${provider}`
    );

    return {
      success: true,
      transactionId: tx.id,
      amount,
      provider,
      recipientName: resolved.ownerName,
      recipientPhone: resolved.formattedPhone,
      receipt,
      updated_balances: masterDb.getUserBalances(user.id),
      message: `Virement de ${amount.toLocaleString()} FCFA transmis avec succès sur le compte ${provider === 'MTN_MOMO' ? 'MTN MoMo' : 'Orange Money'} de ${resolved.ownerName}.`
    };
  }

  /**
   * NEXUS: Pont Inter-Opérateurs (Orange Money 🔁 MTN MoMo)
   * Parcours utilisateur n°3 : Dépôt direct depuis un opérateur puis re-transfert instantané vers l'autre opérateur
   */
  public static async executeInterOperatorBridge(params: {
    userId: string;
    sourcePhone: string;
    sourceProvider: 'ORANGE_MONEY' | 'MTN_MOMO';
    destPhone: string;
    destProvider: 'ORANGE_MONEY' | 'MTN_MOMO';
    amount: number;
    memo?: string;
  }) {
    const { userId, sourcePhone, sourceProvider, destPhone, destProvider, amount, memo } = params;
    if (sourceProvider === destProvider) {
      throw new Error('Le pont inter-opérateurs s\'effectue entre deux réseaux distincts (Orange Money 🔁 MTN MoMo).');
    }

    const user = this.resolveUser(userId);
    if (!user) throw new Error('Utilisateur non trouvé.');
    if (amount < 200) throw new Error('Montant minimum de conversion inter-opérateurs: 200 FCFA.');

    const sourceResolved = this.resolveMobileMoneyPhone(sourcePhone);
    const destResolved = this.resolveMobileMoneyPhone(destPhone);

    if (!sourceResolved.valid) throw new Error(`Numéro source invalide : ${sourceResolved.message}`);
    if (!destResolved.valid) throw new Error(`Numéro destinataire invalide : ${destResolved.message}`);

    const txId = `tx_bridge_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
    const invoiceNum = `BRIDGE-${Date.now().toString(36).toUpperCase()}`;

    const tx: Transaction = {
      id: txId,
      type: 'INTER_OPERATOR_BRIDGE',
      status: 'COMPLETED',
      sender_user_id: user.id,
      sender_username: user.username,
      sender_display_name: user.display_name,
      sender_code: user.code,
      sender_email: user.email,
      recipient_id: destProvider,
      recipient_user_id: destProvider,
      recipient_username: destResolved.ownerName,
      recipient_display_name: `${destResolved.ownerName} (${destProvider})`,
      recipient_code: `BRIDGE-${destProvider.substring(0, 3)}`,
      recipient_identifier: destPhone,
      source_currency: 'FCFA',
      destination_currency: 'FCFA',
      source_amount: amount,
      destination_amount: amount,
      exchange_rate: 1.0,
      fee_amount: 0.0,
      fee_currency: 'FCFA',
      description: `Pont Inter-Opérateurs : ${sourceProvider === 'ORANGE_MONEY' ? 'Orange Money' : 'MTN MoMo'} ➡️ ${destProvider === 'MTN_MOMO' ? 'MTN MoMo' : 'Orange Money'}`,
      memo: memo || `Passerelle interbancaire de ${sourceResolved.ownerName} vers ${destResolved.ownerName}`,
      invoice_number: invoiceNum,
      receipt_hash: masterDb.generateReceiptHash(txId, amount, 'FCFA', sourceProvider, destProvider),
      created_at: new Date().toISOString(),
      metadata: {
        bridge: `${sourceProvider}_TO_${destProvider}`,
        source_phone: sourcePhone,
        source_owner: sourceResolved.ownerName,
        source_provider: sourceProvider,
        dest_phone: destPhone,
        dest_owner: destResolved.ownerName,
        dest_provider: destProvider,
        nexus_bridge_id: `BR-${Date.now()}`
      }
    };

    (masterDb as any).transactions.set(tx.id, tx);
    void PersistedStorageManager.appendFinancialTransaction(tx);
    const receipt = masterDb.createReceiptFromTransaction(tx);

    masterDb.recordAuditLog(
      'NEXUS_INTER_OPERATOR_BRIDGE',
      user.id,
      `Pont Inter-Opérateurs de ${amount.toLocaleString()} FCFA exécuté : ${sourceProvider} (${sourceResolved.ownerName}) ➡️ ${destProvider} (${destResolved.ownerName})`
    );

    return {
      success: true,
      transactionId: tx.id,
      amount,
      source: {
        provider: sourceProvider,
        owner: sourceResolved.ownerName,
        phone: sourceResolved.formattedPhone
      },
      destination: {
        provider: destProvider,
        owner: destResolved.ownerName,
        phone: destResolved.formattedPhone
      },
      receipt,
      message: `Pont réussi ! ${amount.toLocaleString()} FCFA transférés depuis ${sourceProvider === 'ORANGE_MONEY' ? 'Orange Money' : 'MTN MoMo'} (${sourceResolved.ownerName}) vers ${destProvider === 'MTN_MOMO' ? 'MTN MoMo' : 'Orange Money'} (${destResolved.ownerName}).`
    };
  }

  // ==========================================
  // NEXUS BAAS VIRTUAL CARDS (VISA/MASTERCARD)
  // ==========================================

  /**
   * Créer une carte virtuelle Visa / Mastercard internationale
   * Implémente /baas-gateway/v1/api/cards/virtual-registration
   */
  public static async createNexusVirtualCard(params: {
    userId: string;
    brand: 'visa' | 'mastercard';
    cardholderName: string;
    cardType: 'virtual_reloadable' | 'virtual_single_use';
    spendingLimitFcfa: number;
    initialFundingFcfa: number;
  }) {
    const { userId, brand, cardholderName, cardType, spendingLimitFcfa, initialFundingFcfa } = params;
    const user = this.resolveUser(userId);
    if (!user) throw new Error('Utilisateur non trouvé.');

    const isSuper = isInfiniteUser(user.id) || isInfiniteUser(user.code) || isInfiniteUser(user);
    if (initialFundingFcfa > 0 && !isSuper) {
      const balances = masterDb.getUserBalances(user.id);
      const fcfaBal = balances.find(b => b.currency_code === 'FCFA' || b.currency_code === 'XAF');
      const currentFcfaMinor = fcfaBal ? fcfaBal.balance_minor : 0;
      if (currentFcfaMinor < initialFundingFcfa * 100) {
        throw new Error(`Solde FCFA insuffisant pour recharger la carte. Requis: ${initialFundingFcfa.toLocaleString()} FCFA.`);
      }
      const userMap = (masterDb as any).balances.get(user.id) || new Map<string, number>();
      userMap.set('FCFA', Math.max(0, currentFcfaMinor - initialFundingFcfa * 100));
      userMap.set('XAF', Math.max(0, currentFcfaMinor - initialFundingFcfa * 100));
      (masterDb as any).balances.set(user.id, userMap);
    }

    // Generate compliant 16-digit PAN
    const bin = brand === 'visa' ? '411111' : '550000';
    const accountDigits = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10)).join('');
    const partial = bin + accountDigits;
    const checkDigit = calculateLuhnCheckDigit(partial);
    const pan = partial + checkDigit;
    const last4 = pan.slice(-4);

    const now = new Date();
    const expiryMonth = String(now.getMonth() + 1).padStart(2, '0');
    const expiryYear = String(now.getFullYear() + 3).slice(-2);
    const cvv = String(Math.floor(100 + Math.random() * 900));

    const cardId = `ncard_${Date.now().toString(36)}_${crypto.randomBytes(3).toString('hex')}`;
    const newCard = {
      id: cardId,
      userId: user.id,
      brand,
      cardType,
      cardholderName: cardholderName || user.display_name,
      panMasked: `${pan.slice(0, 4)} •••• •••• ${last4}`,
      panFull: pan,
      last4,
      expiryMonth,
      expiryYear,
      cvv,
      spendingLimitFcfa,
      balanceFcfa: initialFundingFcfa,
      currency: 'XAF',
      status: 'ACTIVE', // ACTIVE, FROZEN, TERMINATED
      createdAt: new Date().toISOString(),
      partyId: `party_${user.id}`
    };

    const userCards = this.nexusVirtualCards.get(user.id) || [];
    userCards.push(newCard);
    this.nexusVirtualCards.set(user.id, userCards);
    if (userId !== user.id) {
      this.nexusVirtualCards.set(userId, userCards);
    }

    // Record creation transaction
    const txId = `tx_ncard_${Date.now()}`;
    const tx: Transaction = {
      id: txId,
      type: 'VIRTUAL_CARD_CREATED',
      status: 'COMPLETED',
      sender_user_id: user.id,
      sender_username: user.username,
      sender_display_name: user.display_name,
      sender_code: user.code,
      sender_email: user.email,
      source_currency: 'FCFA',
      destination_currency: 'USD',
      source_amount: initialFundingFcfa,
      destination_amount: initialFundingFcfa / 600,
      exchange_rate: 600,
      fee_amount: 0.0,
      fee_currency: 'FCFA',
      description: `Émission Carte Virtuelle ${brand.toUpperCase()} (${newCard.panMasked})`,
      memo: `BaaS Nexus Gateway • Titulaire: ${newCard.cardholderName}`,
      invoice_number: `CARD-NEXUS-${Date.now().toString(36).toUpperCase()}`,
      receipt_hash: masterDb.generateReceiptHash(txId, initialFundingFcfa, 'FCFA', user.code, brand),
      created_at: new Date().toISOString(),
      metadata: { card_id: cardId, brand, last4 }
    };

    (masterDb as any).transactions.set(tx.id, tx);
    void PersistedStorageManager.appendFinancialTransaction(tx);
    const receipt = masterDb.createReceiptFromTransaction(tx);

    masterDb.recordAuditLog(
      'NEXUS_VIRTUAL_CARD_ISSUED',
      user.id,
      `Carte virtuelle ${brand.toUpperCase()} émise pour ${newCard.cardholderName} (Last4: ${last4}, Recharge: ${initialFundingFcfa} FCFA)`
    );

    return {
      success: true,
      card: {
        id: newCard.id,
        brand: newCard.brand,
        cardType: newCard.cardType,
        cardholderName: newCard.cardholderName,
        panMasked: newCard.panMasked,
        last4: newCard.last4,
        expiryMonth: newCard.expiryMonth,
        expiryYear: newCard.expiryYear,
        balanceFcfa: newCard.balanceFcfa,
        currency: newCard.currency,
        status: newCard.status,
        createdAt: newCard.createdAt
      },
      receipt,
      message: `Votre carte virtuelle ${brand.toUpperCase()} a été émise avec succès !`
    };
  }

  /**
   * Lister les cartes virtuelles d'un utilisateur
   */
  public static listNexusVirtualCards(userId: string) {
    const user = this.resolveUser(userId);
    const resolvedId = user ? user.id : userId;
    const list = this.nexusVirtualCards.get(resolvedId) || (user ? this.nexusVirtualCards.get(userId) : []) || [];
    return list.map(c => ({
      id: c.id,
      brand: c.brand,
      cardType: c.cardType,
      cardholderName: c.cardholderName,
      panMasked: c.panMasked,
      last4: c.last4,
      expiryMonth: c.expiryMonth,
      expiryYear: c.expiryYear,
      balanceFcfa: c.balanceFcfa,
      spendingLimitFcfa: c.spendingLimitFcfa,
      currency: c.currency,
      status: c.status,
      createdAt: c.createdAt
    }));
  }

  /**
   * Geler / Dégeler une carte virtuelle (Freeze / Unfreeze)
   * Implémente PUT /baas-gateway/v1/api/cards/freeze
   */
  public static toggleFreezeNexusCard(userId: string, cardId: string, freeze: boolean) {
    const user = this.resolveUser(userId);
    const resolvedId = user ? user.id : userId;
    const list = this.nexusVirtualCards.get(resolvedId) || (user ? this.nexusVirtualCards.get(userId) : []) || [];
    const card = list.find(c => c.id === cardId);
    if (!card) throw new Error('Carte virtuelle introuvable.');

    card.status = freeze ? 'FROZEN' : 'ACTIVE';
    return {
      success: true,
      cardId,
      status: card.status,
      message: freeze ? 'Votre carte a été gelée avec succès. Tout paiement sera rejeté.' : 'Votre carte a été réactivée avec succès.'
    };
  }

  /**
   * Visualisation sécurisée conforme PCI-DSS (Révéler PAN, CVV, Date)
   * Implémente GET /baas-gateway/v1/api/cards/{cardId}/view-details
   */
  public static getNexusCardSecureDetails(userId: string, cardId: string) {
    const user = this.resolveUser(userId);
    const resolvedId = user ? user.id : userId;
    const list = this.nexusVirtualCards.get(resolvedId) || (user ? this.nexusVirtualCards.get(userId) : []) || [];
    const card = list.find(c => c.id === cardId);
    if (!card) throw new Error('Carte virtuelle introuvable.');

    return {
      success: true,
      cardId,
      pan: card.panFull,
      cvv: card.cvv,
      expiry: `${card.expiryMonth}/${card.expiryYear}`,
      cardholderName: card.cardholderName,
      status: card.status,
      pciCompliantToken: crypto.randomBytes(16).toString('hex'),
      expiresInSeconds: 60
    };
  }

  /**
   * Recharger une carte virtuelle depuis le solde Certi-Pay
   */
  public static async fundNexusCard(userId: string, cardId: string, amountFcfa: number) {
    const user = this.resolveUser(userId);
    if (!user) throw new Error('Utilisateur non trouvé.');
    const resolvedId = user.id;

    const list = this.nexusVirtualCards.get(resolvedId) || this.nexusVirtualCards.get(userId) || [];
    const card = list.find(c => c.id === cardId);
    if (!card) throw new Error('Carte virtuelle introuvable.');
    if (amountFcfa <= 0) throw new Error('Montant de recharge invalide.');

    const isSuper = isInfiniteUser(user.id) || isInfiniteUser(user.code) || isInfiniteUser(user);
    if (!isSuper) {
      const balances = masterDb.getUserBalances(user.id);
      const fcfaBal = balances.find(b => b.currency_code === 'FCFA' || b.currency_code === 'XAF');
      const currentFcfaMinor = fcfaBal ? fcfaBal.balance_minor : 0;
      if (currentFcfaMinor < amountFcfa * 100) {
        throw new Error(`Solde FCFA insuffisant. Requis: ${amountFcfa.toLocaleString()} FCFA.`);
      }
      const userMap = (masterDb as any).balances.get(user.id) || new Map<string, number>();
      userMap.set('FCFA', Math.max(0, currentFcfaMinor - amountFcfa * 100));
      userMap.set('XAF', Math.max(0, currentFcfaMinor - amountFcfa * 100));
      (masterDb as any).balances.set(user.id, userMap);
    }

    card.balanceFcfa += amountFcfa;

    return {
      success: true,
      cardId,
      newCardBalanceFcfa: card.balanceFcfa,
      updated_balances: masterDb.getUserBalances(user.id),
      message: `Votre carte a été rechargée de ${amountFcfa.toLocaleString()} FCFA.`
    };
  }
}

// Luhn check digit calculator helper
function calculateLuhnCheckDigit(input: string): string {
  const digits = input.split('').map(Number);
  let sum = 0;
  for (let i = digits.length - 1, pos = 0; i >= 0; i--, pos++) {
    let n = digits[i];
    if (pos % 2 === 0) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
  }
  return String((10 - (sum % 10)) % 10);
}

function cleanDigits(val: string): string {
  return String(val || '').replace(/\D/g, '');
}
