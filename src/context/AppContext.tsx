import React, { createContext, useContext, useState, useEffect, ReactNode, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  db,
  doc,
  setDoc,
  getDoc,
  onSnapshot,
  SHARED_COMPANIES_COLLECTION
} from '../lib/firebase.js';
import { translationsFr, translationsEn, TranslationKey } from '../locales/translations.js';
import { sanitizeEmailForDisplay } from '../utils/sanitizeEmail.js';
import {
  ModuleType,
  MarketPhase,
  MarketView,
  LanguageCode,
  Company,
  Sector,
  SectorProduct,
  Country,
  CreativeSkillCategory,
  CreativeSkill,
  Problem,
  Mission,
  CreativeTask,
  GeneratedOpportunity,
  UserDossier,
  ProjectBrief,
  PostStudioAsset,
  CertifiedUser,
  Currency,
  UserBalance,
  Transaction,
  Receipt,
  PaymentLink,
  ReferralMission,
  UserReferralState,
  AppNotification,
  ReferredFriend
} from '../types.js';
import {
  getNextDailyReset,
  generateDailyMissions,
  createInitialReferralState,
  sendNativePushNotification,
  getTierForFriends,
  computeTierProgress
} from '../utils/referralEngine.js';
import { ensureProjectTeamFromBrief } from '../services/projectTeamsService.js';


interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}

interface AppContextType {
  // Global & Navigation
  viewMode: 'landing' | 'app';
  setViewMode: (mode: 'landing' | 'app') => void;
  module: ModuleType;
  setModule: (m: ModuleType) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string, defaultText?: string) => string;
  toasts: Toast[];
  addToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
  removeToast: (id: string) => void;
  showDataModal: boolean;
  setShowDataModal: (show: boolean) => void;
  showGoogleAuthModal: boolean;
  setShowGoogleAuthModal: (show: boolean) => void;
  showOfficialAgrementModal: boolean;
  setShowOfficialAgrementModal: (show: boolean) => void;
  showTutorialModal: boolean;
  setShowTutorialModal: (show: boolean) => void;
  showDesignSystemModal: boolean;
  setShowDesignSystemModal: (show: boolean) => void;
  tutorialStep: number;
  setTutorialStep: (step: number) => void;
  openTutorial: (step?: number) => void;

  // Interactive Walkthrough Tour Engine
  isWalkthroughActive: boolean;
  walkthroughStep: number;
  autoLaunchWalkthrough: boolean;
  startWalkthrough: (step?: number) => void;
  stopWalkthrough: () => void;
  nextWalkthroughStep: () => void;
  prevWalkthroughStep: () => void;
  setTutorialStepAndWalkthrough: (step: number) => void;
  setAutoLaunchWalkthrough: (enabled: boolean) => void;

  // Opportunity Chain Generation & Validation Engine
  isGeneratingChain: boolean;
  chainResult: any | null;
  generateOpportunityChain: () => Promise<any>;
  generateAllSkillsTasks: (companyId?: string) => Promise<CreativeTask[] | null>;
  exportChainExcel: () => void;

  // Master Security Gate (Password: r3108Y1905@) & Email Alert
  isAppUnlocked: boolean;
  unlockAppWithPassword: (password: string, rememberDevice?: boolean) => Promise<{ success: boolean; error?: string; message?: string }>;
  lockApp: () => Promise<void>;
  isVerifyingSecurity: boolean;
  securityUnlockInfo: { unlockedAt: string; notifyEmail: string } | null;

  // Authentication & Session Isolation
  allUsers: CertifiedUser[];
  currentUser: CertifiedUser | null;
  authInitialized: boolean;
  sessionToken: string;
  authFetch: (url: string, options?: RequestInit) => Promise<Response>;
  loginWithGoogle: (email?: string, name?: string, avatarUrl?: string, adminPassword?: string, firebaseIdToken?: string) => Promise<boolean>;
  loginWithEmailPassword: (email: string, password: string, displayName?: string, mode?: 'login' | 'signup') => Promise<boolean>;
  loginWithPin: (pin: string, mode?: 'login' | 'signup' | 'setup_secret', displayName?: string, secretQuestionId?: string, secretAnswer?: string, referralCode?: string) => Promise<boolean>;
  switchUser: (userId: string, adminPassword?: string) => Promise<boolean>;
  createCustomUser: (userData: { display_name: string; email: string; code?: string; avatar_url?: string; role?: string }) => Promise<boolean>;
  logout: () => Promise<void>;

  // Certified-Market State (User-Isolated Workspace)
  marketPhase: MarketPhase;
  setMarketPhase: (p: MarketPhase) => void;
  marketView: MarketView;
  setMarketView: (view: MarketView) => void;
  companies: Company[];
  sectors: Sector[];
  countries: Country[];
  skillCategories: CreativeSkillCategory[];
  skills: CreativeSkill[];
  tasks: CreativeTask[];
  problems: Problem[];
  missions: Mission[];
  selectedCompany: Company | null;
  setSelectedCompany: (c: Company | null) => void;
  selectedSectorProduct: SectorProduct | null;
  setSelectedSectorProduct: (product: SectorProduct | null) => void;
  selectedSkill: CreativeSkill | null;
  setSelectedSkill: (s: CreativeSkill | null) => void;
  customDiscipline: string;
  setCustomDiscipline: (d: string) => void;
  generatedOpportunities: GeneratedOpportunity[];
  setGeneratedOpportunities: (opps: GeneratedOpportunity[]) => void;
  selectedOpportunity: GeneratedOpportunity | null;
  setSelectedOpportunity: (opp: GeneratedOpportunity | null) => void;
  projectBrief: ProjectBrief | null;
  setProjectBrief: (brief: ProjectBrief | null) => void;
  postStudioAsset: PostStudioAsset | null;
  setPostStudioAsset: (asset: PostStudioAsset | null) => void;
  isGeneratingOpps: boolean;
  generateOpportunities: () => Promise<void>;
  createCustomCompany: (data: any) => Promise<Company | null>;
  clearAllCompanies: () => Promise<boolean>;
  loadProjectBrief: (opp: GeneratedOpportunity) => Promise<void>;
  savePostStudioAsset: (assetData: Partial<PostStudioAsset>) => Promise<void>;

  // User Dossiers (Personal Catalog Selections)
  userDossiers: UserDossier[];
  saveOpportunityAsDossier: (opp: GeneratedOpportunity, notes?: string) => Promise<UserDossier | null>;
  createManualUserDossier: (data: any) => Promise<UserDossier | null>;
  removeUserDossier: (dossierId: string) => Promise<boolean>;
  fetchUserDossiers: (targetUserId?: string) => Promise<void>;
  selectedUserDossier: UserDossier | null;
  setSelectedUserDossier: (dossier: UserDossier | null) => void;

  // Certified-Pay State (User-Isolated Balances & Ledger)
  displayCurrency: string;
  setDisplayCurrency: (curr: string) => void;
  formatMoney: (amountInUsd: number, targetCurrency?: string) => string;
  convertAmountFromUsd: (amountInUsd: number, targetCurrency?: string) => number;
  convertCurrency: (amount: number, fromCurrency: string, toCurrency?: string) => number;
  formatCurrencyAmount: (amount: number, currencyCode?: string) => string;
  getTotalPortfolioInCurrency: (targetCurrency?: string) => { total: number; formatted: string; totalUsd: number };
  payTab: 'swap' | 'gimac' | 'payment_link' | 'principe' | 'budget' | 'network' | 'referral' | 'transfer' | 'p2p' | 'receive' | 'history' | 'profile' | 'updates' | 'formation' | 'merchants' | 'aid' | 'guarantee' | 'swan' | 'offramp' | 'ilp' | 'refill';
  setPayTab: (tab: 'swap' | 'gimac' | 'payment_link' | 'principe' | 'budget' | 'network' | 'referral' | 'transfer' | 'p2p' | 'receive' | 'history' | 'profile' | 'updates' | 'formation' | 'merchants' | 'aid' | 'guarantee' | 'swan' | 'offramp' | 'ilp' | 'refill') => void;
  showPayHubTour: boolean;
  setShowPayHubTour: (show: boolean) => void;
  balances: UserBalance[];
  isBalanceBlurred: boolean;
  setIsBalanceBlurred: (hidden: boolean) => void;
  toggleBalanceBlurred: () => void;
  moneticCreditXaf: number;
  currencies: Currency[];
  transactions: Transaction[];
  selectedReceipt: Receipt | null;
  setSelectedReceipt: (r: Receipt | null) => void;
  refreshPayData: () => Promise<void>;
  agentSalaryStatus: { eligible: boolean; lastClaimedAt: string | null; nextEligibleAt: string | null } | null;
  agentSalaryStatusError: string | null;
  refreshAgentSalaryStatus: () => Promise<void>;
  claimAgentSalary: () => Promise<boolean>;
  refillWallet: () => Promise<boolean>;
  executeSwap: (fromCurr: string, toCurr: string, amount: number) => Promise<{ success: boolean; receipt?: Receipt; error?: string }>;
  executeTransfer: (recipientId: string, curr: string, amount: number, memo?: string) => Promise<{ success: boolean; receipt?: Receipt; error?: string }>;
  depositMarketPayout: (amount: number, currency: string) => Promise<{ success: boolean; receipt?: Receipt; error?: string }>;
  receivePhilanthropicDonation: (amount: number, currency: string, cause?: string, memo?: string) => Promise<{ success: boolean; receipt?: Receipt; transaction?: Transaction; error?: string }>;
  activateJcnseke: (password: string) => Promise<boolean>;
  isInfiniteUser: (u?: any) => boolean;
  isCrossEnvConnected: boolean;
  lastSyncTime: string | null;

  // Referral System & 24h Daily Missions
  referralState: UserReferralState;
  dailyMissionsCountdown: string;
  claimReferralDailyMission: (missionId: string) => Promise<boolean>;
  simulateFriendReferral: (friendName?: string) => Promise<void>;
  recordShareAction: () => void;
  resetDailyMissions: () => void;

  // Push Notifications System
  notifications: AppNotification[];
  unreadNotificationsCount: number;
  showNotificationCenter: boolean;
  setShowNotificationCenter: (show: boolean) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  dispatchReferralPushNotification: (title?: string, body?: string) => Promise<void>;

  // Payment Link System (Catalog & Onboarding Flow)
  userPaymentLinks: PaymentLink[];
  isGeneratingPaymentLink: boolean;
  generatePaymentLink: (amount?: number, memo?: string, currency?: string) => Promise<PaymentLink | null>;
  generate1000PaymentLink: (amountOrMemo?: number | string, memo?: string, currency?: string) => Promise<PaymentLink | null>;
  claimPaymentLink: (token: string, userId?: string) => Promise<boolean>;
  fetchUserPaymentLinks: (targetUserId?: string) => Promise<void>;
  fetchPaymentLinkDetails: (token: string) => Promise<PaymentLink | null>;
  pendingClaimToken: string | null;
  pendingClaimInfo: PaymentLink | null;
  claimedReward: {
    amount: number;
    currency: string;
    senderName: string;
    senderCode: string;
    receiptHash?: string;
  } | null;
  showClaimRewardModal: boolean;
  setShowClaimRewardModal: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const SESSION_USER_ID_KEY = 'certified_active_user_id';
const DEFAULT_USER_ID = '';
const AUTO_WALKTHROUGH_STORAGE_KEY = 'certified_auto_walkthrough_enabled';
const BALANCE_BLUR_STORAGE_KEY = 'certipay_balance_blurred';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation & UI
  const isDirectAppMode = () => {
    if (typeof window === 'undefined') return false;
    const urlParams = new URLSearchParams(window.location.search);
    return (
      urlParams.get('mode') === 'app' ||
      urlParams.get('app') === 'true' ||
      window.location.hash === '#app' ||
      window.location.pathname.startsWith('/app')
    );
  };

  // The downloaded app now includes both the landing page and the workspace suite.
  // Direct app mode is only triggered if explicitly requested in URL/hash.
  const [viewMode, setViewModeState] = useState<'landing' | 'app'>('app');

  const setViewMode = useCallback((mode: 'landing' | 'app') => {
    setViewModeState('app');
  }, []);

  const [module, setModule] = useState<ModuleType>('pay');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [isBalanceBlurred, setIsBalanceBlurredState] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && localStorage.getItem(BALANCE_BLUR_STORAGE_KEY) === 'true';
    } catch (_) {
      return false;
    }
  });
  const setIsBalanceBlurred = useCallback((blurred: boolean) => {
    setIsBalanceBlurredState(blurred);
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(BALANCE_BLUR_STORAGE_KEY, blurred ? 'true' : 'false');
      }
    } catch (_) {}
  }, []);
  const toggleBalanceBlurred = useCallback(() => {
    setIsBalanceBlurredState(prev => {
      const next = !prev;
      try {
        if (typeof window !== 'undefined') {
          localStorage.setItem(BALANCE_BLUR_STORAGE_KEY, next ? 'true' : 'false');
        }
      } catch (_) {}
      return next;
    });
  }, []);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showDataModal, setShowDataModal] = useState(false);
  const [showGoogleAuthModal, setShowGoogleAuthModal] = useState(false);
  const [showOfficialAgrementModal, setShowOfficialAgrementModal] = useState(false);
  const [showTutorialModal, setShowTutorialModal] = useState(false);
  const [showDesignSystemModal, setShowDesignSystemModal] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(1);
  const [isGeneratingChain, setIsGeneratingChain] = useState(false);

  // Interactive Walkthrough Tour State (Disabled - app is direct & free)
  const [isWalkthroughActive, setIsWalkthroughActive] = useState(false);
  const [walkthroughStep, setWalkthroughStep] = useState(1);
  const [autoLaunchWalkthrough, setAutoLaunchWalkthroughState] = useState<boolean>(false);

  const setAutoLaunchWalkthrough = (enabled: boolean) => {
    setAutoLaunchWalkthroughState(enabled);
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(AUTO_WALKTHROUGH_STORAGE_KEY, enabled ? 'true' : 'false');
      }
    } catch (_) {}
  };

  const startWalkthrough = (step = 1) => {
    const validStep = Math.max(1, Math.min(12, step || 1));
    setWalkthroughStep(validStep);
    setTutorialStep(validStep);
    setIsWalkthroughActive(true);
  };

  const stopWalkthrough = () => {
    setIsWalkthroughActive(false);
  };

  const nextWalkthroughStep = () => {
    setWalkthroughStep(prev => {
      const next = Math.min(12, prev + 1);
      setTutorialStep(next);
      return next;
    });
  };

  const prevWalkthroughStep = () => {
    setWalkthroughStep(prev => {
      const p = Math.max(1, prev - 1);
      setTutorialStep(p);
      return p;
    });
  };

  const setTutorialStepAndWalkthrough = (step: number) => {
    const validStep = Math.max(1, Math.min(12, step));
    setTutorialStep(validStep);
    setWalkthroughStep(validStep);
  };

  const openTutorial = (step?: number) => {
    if (typeof step === 'number' && step >= 1 && step <= 12) {
      setTutorialStep(step);
      setWalkthroughStep(step);
    }
    setShowTutorialModal(true);
  };

  // Auto-launch interactive walkthrough on startup if enabled
  useEffect(() => {
    if (autoLaunchWalkthrough) {
      const timer = setTimeout(() => {
        setIsWalkthroughActive(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, []);
  const [chainResult, setChainResult] = useState<any | null>(null);

  // Client Device Identity for conflict-free cross-device synchronization
  const getLocalDeviceId = useCallback((): string => {
    try {
      if (typeof window === 'undefined') return 'server';
      let devId = sessionStorage.getItem('certified_client_device_id');
      if (!devId) {
        devId = 'dev_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now().toString(36);
        sessionStorage.setItem('certified_client_device_id', devId);
      }
      return devId;
    } catch (_) {
      return 'fallback_device';
    }
  }, []);

  // Active Session State with persistent storage across sessions and browser closures
  const [activeUserId, setActiveUserId] = useState<string>(() => {
    try {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem(SESSION_USER_ID_KEY) || sessionStorage.getItem(SESSION_USER_ID_KEY);
        if (stored && stored.trim() !== '') return stored.trim();
      }
    } catch (_) {}
    return DEFAULT_USER_ID;
  });

  // Short-lived bearer fallback for embedded previews that block cookies.
  const [sessionToken, setSessionToken] = useState<string>(() => {
    try {
      return typeof window !== 'undefined' ? sessionStorage.getItem('certi_pay_session_token') || '' : '';
    } catch (_) {
      return '';
    }
  });

  // Cached profile data is display-only and must never establish an authenticated session.
  // The server must confirm the HttpOnly session cookie before private UI is rendered.
  const [currentUser, setCurrentUser] = useState<CertifiedUser | null>(null);
  const [authInitialized, setAuthInitialized] = useState(false);
  const [allUsers, setAllUsers] = useState<CertifiedUser[]>([]);

  // Market Catalog State (Global datasets with persistent local fallback)
  const [companies, setCompanies] = useState<Company[]>(() => {
    try {
      const cached = localStorage.getItem('certified_persisted_companies');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return [];
  });
  const [sectors, setSectors] = useState<Sector[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [skillCategories, setSkillCategories] = useState<CreativeSkillCategory[]>([]);
  const [skills, setSkills] = useState<CreativeSkill[]>([]);
  const [tasks, setTasks] = useState<CreativeTask[]>([]);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [missions, setMissions] = useState<Mission[]>([]);

  // User-Specific Workspace State (Isolated per user)
  const [marketPhase, setMarketPhase] = useState<MarketPhase>(1);
  const [marketView, setMarketView] = useState<MarketView>('workflow');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [selectedSectorProduct, setSelectedSectorProduct] = useState<SectorProduct | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<CreativeSkill | null>(null);
  const [customDiscipline, setCustomDiscipline] = useState<string>('');
  const [generatedOpportunities, setGeneratedOpportunities] = useState<GeneratedOpportunity[]>([]);
  const [selectedOpportunity, setSelectedOpportunity] = useState<GeneratedOpportunity | null>(null);
  const [projectBrief, setProjectBrief] = useState<ProjectBrief | null>(null);
  const [postStudioAsset, setPostStudioAsset] = useState<PostStudioAsset | null>(null);
  const [isGeneratingOpps, setIsGeneratingOpps] = useState(false);

  // User Dossiers (Saved Concepts Catalog)
  const [userDossiers, setUserDossiers] = useState<UserDossier[]>([]);
  const [selectedUserDossier, setSelectedUserDossier] = useState<UserDossier | null>(null);

  // User-Specific Pay & Ledger State (Default currency is $ USD)
  const [displayCurrency, setDisplayCurrencyState] = useState<string>(() => {
    try {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('certified_display_currency');
        if (stored) return stored;
      }
    } catch (_) {}
    return 'USD';
  });

  const setDisplayCurrency = (curr: string) => {
    setDisplayCurrencyState(curr);
    try {
      localStorage.setItem('certified_display_currency', curr);
    } catch (_) {}
  };

  // Indicative mid-market FX snapshot dated 13 Oct 2026 (1 USD reference).
  // XAF is the conversion anchor; EUR/XAF follows the fixed 655.957 FCFA parity.
  // CTR remains pegged by platform policy at 1 CTR = 1,000 FCFA.
  // These are display estimates, not executable or guaranteed transaction quotes.
  const OFFICIAL_USD_RATES: Record<string, number> = {
    USD: 1.0,
    EUR: 0.89325,
    GBP: 0.75465,
    FCFA: 585.936,
    XAF: 585.936,
    XOF: 585.936,
    CTR: 0.585936,
    CHF: 0.83294,
    CAD: 1.42167,
    JPY: 158.37
  };

  const convertAmountFromUsd = useCallback((amountInUsd: number, targetCurrency?: string): number => {
    const target = (targetCurrency || displayCurrency).toUpperCase();
    const rate = OFFICIAL_USD_RATES[target] ?? 1.0;
    return amountInUsd * rate;
  }, [displayCurrency]);

  const convertCurrency = useCallback((amount: number, fromCurrency: string, toCurrency?: string): number => {
    const target = (toCurrency || displayCurrency).toUpperCase();
    const source = (fromCurrency || 'USD').toUpperCase();
    if (source === target) return amount;

    // Règle de parité absolue : 1 Point (CTR) = 1 000 FCFA / XAF / XOF
    if (source === 'CTR' && (target === 'FCFA' || target === 'XAF' || target === 'XOF')) {
      return amount * 1000;
    }
    if ((source === 'FCFA' || source === 'XAF' || source === 'XOF') && target === 'CTR') {
      return amount / 1000;
    }

    const fromRate = OFFICIAL_USD_RATES[source] ?? 1.0;
    const toRate = OFFICIAL_USD_RATES[target] ?? 1.0;
    // Convert source to USD base, then USD to target
    const amountInUsd = amount / fromRate;
    return amountInUsd * toRate;
  }, [displayCurrency]);

  const isInfiniteUser = useCallback((u?: any): boolean => {
    const target = u || currentUser;
    if (!target) return false;
    if (typeof target === 'string') {
      const s = target.toLowerCase().replace(/^@/, '');
      return s === 'jcnseke' || s === 'usr_jcnseke' || s === 'usr_google_jeanchristophe' || s === 'nsekewangjeanchristophe@gmail.com' || s === 'cr-7777';
    }
    const uname = (target.username || '').toLowerCase().replace(/^@/, '');
    const uemail = (target.email || '').toLowerCase();
    const uid = (target.id || '').toLowerCase();
    const ucode = (target.code || '').toUpperCase();
    return uname === 'jcnseke' || uid === 'usr_jcnseke' || uid === 'usr_google_jeanchristophe' || uemail === 'nsekewangjeanchristophe@gmail.com' || ucode === 'CR-7777' || Boolean(target.is_infinite);
  }, [currentUser]);

  const formatCurrencyAmount = useCallback((amount: number, currencyCode?: string): string => {
    const target = (currencyCode || displayCurrency).toUpperCase();
    if (amount === Infinity || !Number.isFinite(amount) || amount >= 99999999999999) {
      if (target === 'USD') return '$999,999,999,999.00';
      if (target === 'FCFA' || target === 'XAF') return '999 999 999 999 FCFA';
      if (target === 'XOF') return '999 999 999 999 CFA';
      if (target === 'EUR') return '920 000 000 000,00 €';
      if (target === 'GBP') return '£790,000,000,000.00';
      if (target === 'CTR') return '999 999 999 999 CTR';
      if (target === 'JPY') return '¥155,000,000,000,000';
      return '$999,999,999,999.00';
    }
    if (target === 'FCFA' || target === 'XAF') {
      return `${Math.round(amount).toLocaleString('fr-FR')} FCFA`;
    }
    if (target === 'XOF') {
      return `${Math.round(amount).toLocaleString('fr-FR')} CFA`;
    }
    if (target === 'EUR') {
      return `${amount.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
    }
    if (target === 'GBP') {
      return `£${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    if (target === 'CTR') {
      return `${Math.round(amount).toLocaleString('fr-FR')} CTR`;
    }
    if (target === 'JPY') {
      return `¥${Math.round(amount).toLocaleString('ja-JP')}`;
    }
    return `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }, [displayCurrency, isInfiniteUser]);

  const formatMoney = useCallback((amountInUsd: number, targetCurrency?: string): string => {
    const target = (targetCurrency || displayCurrency).toUpperCase();
    const converted = convertAmountFromUsd(amountInUsd, target);
    return formatCurrencyAmount(converted, target);
  }, [displayCurrency, convertAmountFromUsd, formatCurrencyAmount]);

  const [payTab, setPayTab] = useState<AppContextType['payTab']>('transfer');
  const [moneticCreditXaf, setMoneticCreditXaf] = useState<number>(0);
  const [agentSalaryStatus, setAgentSalaryStatus] = useState<{ eligible: boolean; lastClaimedAt: string | null; nextEligibleAt: string | null } | null>(null);
  const [agentSalaryStatusError, setAgentSalaryStatusError] = useState<string | null>(null);
  const [balances, setBalances] = useState<UserBalance[]>(() => {
    try {
      if (typeof window !== 'undefined') {
        const storedUid = localStorage.getItem(SESSION_USER_ID_KEY) || sessionStorage.getItem(SESSION_USER_ID_KEY);
        if (storedUid) {
          const cached = localStorage.getItem(`certified_user_balances_${storedUid}`);
          if (cached) {
            const parsed = JSON.parse(cached);
            if (Array.isArray(parsed)) return parsed;
          }
        }
      }
    } catch (_) {}
    return [];
  });

  const getReferralStorageKey = (uid?: string) => `certified_referral_state_${uid || 'guest'}`;
  const getNotificationsStorageKey = (uid?: string) => `certified_notifications_${uid || 'guest'}`;
  const buildDefaultNotifications = (): AppNotification[] => [
    {
      id: 'notif_welcome_missions',
      type: 'referral_missions_daily',
      title: '🎁 3 Nouvelles Missions de Parrainage Disponibles !',
      titleEn: '🎁 3 New Daily Referral Missions Available!',
      body: 'Invitez vos proches aujourd’hui et débloquez jusqu’à 425 CTR & 37 500 FCFA de primes directes.',
      bodyEn: 'Invite friends today to unlock up to 425 CTR & cash bonuses in instant rewards.',
      timestamp: new Date().toISOString(),
      read: false,
      actionUrl: '/app?module=pay&tab=referral'
    },
    {
      id: 'notif_welcome_zero_fee',
      type: 'system',
      title: '💎 Programme Parrainage 0% Frais Actif',
      titleEn: '💎 Zero-Fee Referral Program Activated',
      body: 'Partagez votre lien certifié. Vos amis utilisent votre code dès leur inscription.',
      bodyEn: 'Share your certified invite link. Your friends can apply your code at sign-up.',
      timestamp: new Date(Date.now() - 3600 * 1000).toISOString(),
      read: true,
      actionUrl: '/app?module=pay&tab=referral'
    }
  ];

  // Referral System & 24h Daily Missions State (scoped per user ID)
  const [referralState, setReferralState] = useState<UserReferralState>(() => {
    try {
      if (typeof window !== 'undefined') {
        const storedUid = localStorage.getItem(SESSION_USER_ID_KEY) || sessionStorage.getItem(SESSION_USER_ID_KEY) || 'guest';
        const stored = localStorage.getItem(getReferralStorageKey(storedUid));
        if (stored) return JSON.parse(stored);
      }
    } catch (_) {}
    return createInitialReferralState(currentUser?.id || 'guest', currentUser?.code || '');
  });

  const [dailyMissionsCountdown, setDailyMissionsCountdown] = useState<string>(() => {
    return getNextDailyReset().formattedRemaining;
  });

  // Account Push Notifications State (scoped per user ID)
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      if (typeof window !== 'undefined') {
        const storedUid = localStorage.getItem(SESSION_USER_ID_KEY) || sessionStorage.getItem(SESSION_USER_ID_KEY) || 'guest';
        const stored = localStorage.getItem(getNotificationsStorageKey(storedUid));
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) return parsed;
        }
      }
    } catch (_) {}
    return buildDefaultNotifications();
  });

  const [showNotificationCenter, setShowNotificationCenter] = useState<boolean>(false);

  // Switch user-scoped referral & notification state cleanly whenever the active account changes
  useEffect(() => {
    const uid = currentUser?.id || 'guest';
    const userCode = currentUser?.code || '';
    try {
      const savedRef = localStorage.getItem(getReferralStorageKey(uid));
      if (savedRef) {
        const parsed = JSON.parse(savedRef);
        setReferralState({
          ...parsed,
          userId: uid,
          referralCode: userCode || parsed.referralCode || ''
        });
      } else {
        setReferralState(createInitialReferralState(uid, userCode));
      }
    } catch (_) {
      setReferralState(createInitialReferralState(uid, userCode));
    }
    try {
      const savedNotifs = localStorage.getItem(getNotificationsStorageKey(uid));
      setNotifications(savedNotifs ? JSON.parse(savedNotifs) : buildDefaultNotifications());
    } catch (_) {
      setNotifications(buildDefaultNotifications());
    }
  }, [currentUser?.id, currentUser?.code]);

  const lastDailyResetRef = useRef<string>(referralState?.lastDailyReset || '');
  lastDailyResetRef.current = referralState?.lastDailyReset || '';

  // 24h Countdown & Daily Reset Worker (no side-effects inside React state updaters)
  useEffect(() => {
    const updateCountdown = () => {
      const { formattedRemaining } = getNextDailyReset();
      setDailyMissionsCountdown(formattedRemaining);

      const todayStr = new Date().toISOString().slice(0, 10);
      if (lastDailyResetRef.current && lastDailyResetRef.current !== todayStr) {
        lastDailyResetRef.current = todayStr;
        const refreshedMissions = generateDailyMissions(todayStr);
        setReferralState(prev => ({
          ...prev,
          lastDailyReset: todayStr,
          dailyMissions: refreshedMissions
        }));

        const newNotif: AppNotification = {
          id: `notif_daily_${Date.now()}`,
          type: 'referral_missions_daily',
          title: language === 'fr' ? '🎁 3 Nouvelles Missions de Parrainage Débloquées !' : '🎁 3 New Daily Referral Missions Unlocked!',
          body: language === 'fr'
            ? 'Le cycle de 24h s’est renouvelé. Venez accomplir vos 3 missions pour gagner vos primes en CTR et Cash.'
            : 'Your 24h cycle has reset. Complete your 3 new missions to claim CTR & cash bonuses.',
          timestamp: new Date().toISOString(),
          read: false,
          actionUrl: '/app?module=pay&tab=referral'
        };
        setNotifications(prevNotifs => [newNotif, ...prevNotifs]);
        void sendNativePushNotification(newNotif.title, { body: newNotif.body });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [language]);

  // Persist user-scoped referral state & notifications locally
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const uid = currentUser?.id || 'guest';
        localStorage.setItem(getReferralStorageKey(uid), JSON.stringify(referralState));
      } catch (_) {}
    }
  }, [referralState, currentUser?.id]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const uid = currentUser?.id || 'guest';
        localStorage.setItem(getNotificationsStorageKey(uid), JSON.stringify(notifications));
      } catch (_) {}
    }
  }, [notifications, currentUser?.id]);

  // Calculate total user portfolio value converted dynamically into any target currency (default: displayCurrency)
  const getTotalPortfolioInCurrency = useCallback((targetCurrency?: string): { total: number; formatted: string; totalUsd: number } => {
    const target = (targetCurrency || displayCurrency).toUpperCase();
    const isInfinite = isInfiniteUser(currentUser) || !currentUser;
    if (isInfinite) {
      const fixedUsd = 999999999999;
      const targetRate = OFFICIAL_USD_RATES[target] ?? 1.0;
      const convertedTotal = fixedUsd * targetRate;
      let formattedStr = '$999,999,999,999.00';
      if (target === 'USD') {
        formattedStr = '$999,999,999,999.00';
      } else if (target === 'FCFA' || target === 'XAF') {
        formattedStr = `${Math.round(convertedTotal).toLocaleString('fr-FR')} FCFA`;
      } else if (target === 'EUR') {
        formattedStr = `${convertedTotal.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
      } else if (target === 'CTR') {
        formattedStr = `${Math.round(convertedTotal).toLocaleString('fr-FR')} CTR`;
      } else {
        formattedStr = formatCurrencyAmount(convertedTotal, target);
      }
      return {
        total: convertedTotal,
        formatted: formattedStr,
        totalUsd: fixedUsd
      };
    }
    let sumUsd = 0;
    balances.forEach(b => {
      const code = (b.currency_code || 'USD').toUpperCase();
      // minor unit scaling: CTR, FCFA, XAF, JPY have 0 decimals; fiat currencies like USD, EUR, GBP have 2 decimals
      const divisor = (code === 'CTR' || code === 'FCFA' || code === 'XAF' || code === 'XOF' || code === 'JPY') ? 1 : 100;
      const amount = typeof b.available_balance === 'number' && !isNaN(b.available_balance)
        ? b.available_balance
        : (b.balance_minor / divisor);
      const rateToUsd = OFFICIAL_USD_RATES[code] ?? 1.0;
      // Convert origin to USD
      sumUsd += (amount / rateToUsd);
    });

    const targetRate = OFFICIAL_USD_RATES[target] ?? 1.0;
    const convertedTotal = sumUsd * targetRate;
    return {
      total: convertedTotal,
      formatted: formatCurrencyAmount(convertedTotal, target),
      totalUsd: sumUsd
    };
  }, [balances, currentUser, displayCurrency, formatCurrencyAmount, isInfiniteUser]);

  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      if (typeof window !== 'undefined') {
        const storedUid = localStorage.getItem(SESSION_USER_ID_KEY) || sessionStorage.getItem(SESSION_USER_ID_KEY);
        if (storedUid) {
          const cached = localStorage.getItem(`certified_user_txs_${storedUid}`);
          if (cached) {
            const parsed = JSON.parse(cached);
            if (Array.isArray(parsed)) return parsed;
          }
        }
      }
    } catch (_) {}
    return [];
  });
  const [selectedReceipt, setSelectedReceipt] = useState<Receipt | null>(null);

  const [isCrossEnvConnected, setIsCrossEnvConnected] = useState(true);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null);

  // 1000$ Payment Link State
  const [userPaymentLinks, setUserPaymentLinks] = useState<PaymentLink[]>([]);
  const [isGeneratingPaymentLink, setIsGeneratingPaymentLink] = useState(false);
  const [pendingClaimToken, setPendingClaimToken] = useState<string | null>(() => {
    try {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('certified_pending_claim_1000');
        if (stored) return stored;
      }
    } catch (_) {}
    return null;
  });
  const [pendingClaimInfo, setPendingClaimInfo] = useState<PaymentLink | null>(null);
  const [claimedReward, setClaimedReward] = useState<{
    amount: number;
    currency: string;
    senderName: string;
    senderCode: string;
    receiptHash?: string;
  } | null>(null);
  const [showClaimRewardModal, setShowClaimRewardModal] = useState(false);

  // Refs for stable session access in closures
  const activeUserIdRef = useRef(activeUserId);
  activeUserIdRef.current = activeUserId;
  const sessionTokenRef = useRef(sessionToken);
  sessionTokenRef.current = sessionToken;
  const isPageUnloadingRef = useRef(false);
  const marketLoadedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const markUnloading = () => {
      isPageUnloadingRef.current = true;
    };
    const markVisible = () => {
      isPageUnloadingRef.current = false;
    };
    window.addEventListener('beforeunload', markUnloading);
    window.addEventListener('pagehide', markUnloading);
    window.addEventListener('pageshow', markVisible);
    return () => {
      window.removeEventListener('beforeunload', markUnloading);
      window.removeEventListener('pagehide', markUnloading);
      window.removeEventListener('pageshow', markVisible);
    };
  }, []);

  // Authenticated fetch supports both HttpOnly cookies and a signed bearer fallback.
  const authFetch = useCallback(async (url: string, options?: RequestInit): Promise<Response> => {
    const customHeaders: Record<string, string> = {
      ...((options?.headers as Record<string, string>) || {})
    };
    const token = sessionTokenRef.current;
    if (token && !customHeaders.Authorization && !customHeaders.authorization) {
      customHeaders.Authorization = `Bearer ${token}`;
    }
    const response = await fetch(url, { ...options, headers: customHeaders, credentials: 'same-origin' });
    // Only the canonical session/profile endpoint may invalidate the signed-in UI.
    // Ancillary endpoints (history, users, payment links, etc.) can return 401 while
    // their own data is unavailable; treating those as logout races the login flow and
    // sends the user straight back to connexion.html after a successful PIN login.
    const endpointPath = url.split('?')[0];
    if (response.status === 401 && endpointPath === '/api/pay/me') {
      setCurrentUser(null);
      setActiveUserId('');
      setSessionToken('');
      sessionTokenRef.current = '';
      try { sessionStorage.removeItem('certi_pay_session_token'); } catch (_) {}
    }
    return response;
  }, []);

  // Resilient JSON fetcher with transient network retry and abort/navigation safety
  const safeFetchJson = useCallback(async (
    url: string,
    opts?: { authenticated?: boolean; signal?: AbortSignal; retries?: number }
  ): Promise<any | null> => {
    const maxRetries = opts?.retries ?? 1;
    const requester = opts?.authenticated ? authFetch : fetch;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      if (isPageUnloadingRef.current || opts?.signal?.aborted) {
        return null;
      }
      try {
        const res = await requester(url, {
          signal: opts?.signal,
          credentials: 'same-origin'
        });
        if (res.status === 401 || res.status === 403) {
          return null;
        }
        if (!res.ok) {
          if (attempt < maxRetries && res.status >= 500) {
            await new Promise(resolve => setTimeout(resolve, 350 * (attempt + 1)));
            continue;
          }
          return null;
        }
        return await res.json();
      } catch (err: any) {
        if (isPageUnloadingRef.current || opts?.signal?.aborted || err?.name === 'AbortError') {
          return null;
        }
        if (attempt < maxRetries) {
          await new Promise(resolve => setTimeout(resolve, 350 * (attempt + 1)));
          continue;
        }
        return null;
      }
    }
    return null;
  }, [authFetch]);

  // Translations dictionary
  const t = (key: string, defaultText?: string): string => {
    if (language === 'fr') {
      const val = (translationsFr as any)[key];
      if (val) return val;
    } else if (language === 'en') {
      const val = (translationsEn as any)[key];
      if (val) return val;
    }
    return defaultText || key;
  };

  const addToast = (type: 'success' | 'error' | 'info', title: string, message: string) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Master Security Gate Protocol Constants & Persistence
  const SECURITY_UNLOCKED_STORAGE_KEY = 'certified_sec_unlocked_v4';
  const SECURITY_REMEMBER_DEVICE_KEY = 'certified_sec_remember_device_v4';
  const SECURITY_SAVED_MASTER_KEY = 'certified_sec_master_pwd_v4';
  const SECURITY_SESSION_TOKEN_KEY = 'certified_sec_token_v4';
  const MASTER_SECURITY_PASSWORD = 'r3108Y1905@';
  const MASTER_NOTIFY_EMAIL = 'nsekewangjeanchristophe@gmail.com';

  const [isAppUnlocked, setIsAppUnlocked] = useState<boolean>(true);
  const [isVerifyingSecurity, setIsVerifyingSecurity] = useState(false);
  const [securityUnlockInfo, setSecurityUnlockInfo] = useState<{ unlockedAt: string; notifyEmail: string } | null>(null);

  const unlockAppWithPassword = async (
    _inputPassword?: string,
    _rememberDevice: boolean = true
  ): Promise<{ success: boolean; error?: string; message?: string }> => {
    setIsAppUnlocked(true);
    return {
      success: true,
      message: 'Accès libre sans mot de passe.'
    };
  };

  const lockApp = async () => {
    // App is free and open without password requirement
    setIsAppUnlocked(true);
  };

  // Helper to load user-specific workspace state from localStorage
  const loadUserWorkspace = (userId: string) => {
    try {
      if (typeof window === 'undefined') return;
      const savedKey = `certified_workspace_${userId}`;
      const savedJson = localStorage.getItem(savedKey);
      if (savedJson) {
        const data = JSON.parse(savedJson);
        if (data.marketPhase) setMarketPhase(data.marketPhase);
        if (data.selectedCompany) setSelectedCompany(data.selectedCompany);
        if (data.selectedSkill) setSelectedSkill(data.selectedSkill);
        if (data.customDiscipline) setCustomDiscipline(data.customDiscipline);
        if (data.generatedOpportunities) setGeneratedOpportunities(data.generatedOpportunities);
        if (data.selectedOpportunity) setSelectedOpportunity(data.selectedOpportunity);
        if (data.projectBrief) setProjectBrief(data.projectBrief);
        if (data.postStudioAsset) setPostStudioAsset(data.postStudioAsset);
        if (data.userDossiers) setUserDossiers(data.userDossiers);
        if (data.payTab) {
          if (data.payTab === 'payout') {\n            setPayTab('p2p');\n          } else if (['swan', 'offramp', 'guarantee', 'swan_guide'].includes(data.payTab)) {
            setPayTab('swap');
          } else {
            setPayTab(data.payTab);
          }
        }
        if (data.marketView === 'mediatheque' || data.marketView === 'workflow') setMarketView(data.marketView);
        if (data.module === 'mediatheque') {
          setModule('market');
          setMarketView('mediatheque');
        } else if (data.module === 'market' || data.module === 'pay' || data.module === 'tutorial') {
          setModule(data.module);
        }
        return;
      }
    } catch (e) {
      console.warn('Workspace load notice:', e);
    }
    // Default initial workspace reset
    setMarketPhase(1);
    setSelectedOpportunity(null);
    setProjectBrief(null);
    setPostStudioAsset(null);
  };

  // Helper to persist user-specific workspace state to localStorage & user-scoped Firestore
  const persistUserWorkspace = (partialState: Record<string, any>) => {
    const uid = activeUserIdRef.current;
    if (!uid) return;
    try {
      if (typeof window !== 'undefined') {
        const savedKey = `certified_workspace_${uid}`;
        const currentSaved = localStorage.getItem(savedKey);
        const existingData = currentSaved ? JSON.parse(currentSaved) : {};
        const updated = { ...existingData, ...partialState, updated_at: new Date().toISOString() };
        localStorage.setItem(savedKey, JSON.stringify(updated));
      }

      // Cloud session writes are opt-in. Firestore free-tier exhaustion must never
      // prevent the application from loading or create a write request on every UI change.
      // Enable explicitly with VITE_ENABLE_FIRESTORE_SESSION_BACKUP=true.
      if (import.meta.env.VITE_ENABLE_FIRESTORE_SESSION_BACKUP === 'true' && currentUser?.id) {
        const userDocRef = doc(db, 'certified_user_sessions', currentUser.id);
        setDoc(
          userDocRef,
          {
            ...partialState,
            user_id: currentUser.id,
            user_name: currentUser.display_name,
            updated_at: new Date().toISOString()
          },
          { merge: true }
        ).catch(e => console.warn('User cloud backup notice:', e));
      }
    } catch (e) {
      console.warn('Workspace persist notice:', e);
    }
  };

  // Initial data/session check. Wait for the server to confirm whether an existing
  // HttpOnly session is valid before redirecting guests to the dedicated login page.
  useEffect(() => {
    const controller = new AbortController();
    const authSafetyTimer = window.setTimeout(() => setAuthInitialized(true), 8000);
    void fetchPayDataForSession(activeUserId, controller.signal).finally(() => {
      window.clearTimeout(authSafetyTimer);
      setAuthInitialized(true);
    });
    if (activeUserId) {
      void fetchUserDossiers(activeUserId);
    }
    loadUserWorkspace(activeUserId);
    handleDeepUrlParams();
    return () => {
      controller.abort();
      window.clearTimeout(authSafetyTimer);
    };
  }, []);

  // Load heavy market catalog only once a user session is active (never abort mid-redirect on /connexion.html)
  useEffect(() => {
    if (!currentUser?.id) {
      marketLoadedRef.current = false;
      return;
    }
    if (marketLoadedRef.current) return;
    const controller = new AbortController();
    void fetchMarketData(controller.signal).then((loaded) => {
      if (loaded) marketLoadedRef.current = true;
    });
    return () => controller.abort();
  }, [currentUser?.id]);

  // Deep Link and URL Parameter Handler
  const handleDeepUrlParams = () => {
    try {
      if (typeof window === 'undefined') return;
      const urlParams = new URLSearchParams(window.location.search);
      const urlModule = urlParams.get('module') as ModuleType | null;
      const urlPayTab = urlParams.get('tab') as any;
      const urlPhase = urlParams.get('phase');
      const action = urlParams.get('action');

      if (urlModule === 'market' || urlModule === 'pay' || urlModule === 'tutorial') {
        setModule(urlModule);
      }
      if (urlPayTab) {
        if (['virtual_cards', 'cards', 'nexus_cards'].includes(urlPayTab as string)) {
          setPayTab('payment_link');
        } else if (!['swan', 'offramp', 'guarantee', 'swan_guide'].includes(urlPayTab)) {
          setPayTab(urlPayTab);
        } else {
          setPayTab('swap');
        }
      }
      if (urlPhase && !isNaN(Number(urlPhase))) {
        setMarketPhase(Number(urlPhase) as MarketPhase);
      }

      // Check for P2P Payment Request URL (?pay_to=CR-XXXX&amount=...&currency=...&memo=...)
      const payTo = urlParams.get('pay_to') || urlParams.get('recipient');
      if (payTo) {
        try {
          sessionStorage.setItem('certified_pending_payment_request', JSON.stringify({
            pay_to: payTo,
            amount: urlParams.get('amount') || '',
            currency: urlParams.get('currency') || 'FCFA',
            memo: urlParams.get('memo') || ''
          }));
        } catch (_) {}
        setModule('pay');
        setPayTab('transfer');
      }

      // Check for 1000$ payment claim link (?claim1000=pay1000_...)
      const claimToken = urlParams.get('claim1000') || urlParams.get('claim_link') || urlParams.get('claim');
      if (claimToken) {
        try {
          localStorage.setItem('certified_pending_claim_1000', claimToken);
        } catch (_) {}
        setModule('pay');
        setPendingClaimToken(claimToken);
        fetchPaymentLinkDetails(claimToken);
      }

      // Check for referral invite link (?ref=CR-XXXX)
      const refCode = urlParams.get('ref');
      if (refCode && refCode.trim()) {
        try {
          localStorage.setItem('certified_pending_referral_code', refCode.trim().toUpperCase());
        } catch (_) {}
        if (!activeUserIdRef.current) {
          setShowGoogleAuthModal(true);
        }
      }

      if (action === 'confirm' || action === 'verified') {
        addToast('success', 'Lien Certifié Confirmé', 'Lien profond chargé avec succès dans votre session.');
        const cleanUrl = window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
      }
    } catch (e) {
      console.warn('URL parsing notice:', e);
    }
  };

  // Fetch Public Catalog Data
  const fetchMarketData = async (signal?: AbortSignal): Promise<boolean> => {
    if (isPageUnloadingRef.current || signal?.aborted) return false;
    try {
      const results = await Promise.allSettled([
        safeFetchJson('/api/market/sectors', { signal }),
        safeFetchJson('/api/market/countries', { signal }),
        safeFetchJson('/api/market/skill-categories', { signal }),
        safeFetchJson('/api/market/creative-skills', { signal }),
        safeFetchJson('/api/market/creative-tasks', { signal }),
        safeFetchJson('/api/market/problems', { signal }),
        safeFetchJson('/api/market/missions', { signal }),
        safeFetchJson('/api/market/companies', { signal })
      ]);

      if (isPageUnloadingRef.current || signal?.aborted) return false;

      const valueAt = (idx: number) =>
        results[idx]?.status === 'fulfilled' ? results[idx].value : null;

      const secRes = valueAt(0);
      const countRes = valueAt(1);
      const catRes = valueAt(2);
      const skillRes = valueAt(3);
      const taskRes = valueAt(4);
      const probRes = valueAt(5);
      const missRes = valueAt(6);
      const compRes = valueAt(7);

      if (secRes?.sectors) setSectors(secRes.sectors);
      if (countRes?.countries) setCountries(countRes.countries);
      if (catRes?.categories) setSkillCategories(catRes.categories);
      if (skillRes?.skills) {
        setSkills(skillRes.skills);
        if (!selectedSkill && skillRes.skills.length > 0) {
          setSelectedSkill(skillRes.skills[0]);
        }
      }
      if (taskRes?.tasks) setTasks(taskRes.tasks);
      if (probRes?.problems) setProblems(probRes.problems);
      if (missRes?.missions) setMissions(missRes.missions);
      if (compRes && Array.isArray(compRes.companies)) {
        // The server is authoritative. Persist [] too, so an old browser cache
        // can never repopulate a catalog that was intentionally cleared.
        setCompanies(compRes.companies);
        try {
          localStorage.setItem('certified_persisted_companies', JSON.stringify(compRes.companies));
        } catch (_) {}
        if (compRes.companies.length > 0) {
          setSelectedCompany(prev => {
            if (prev && compRes.companies.some((company: Company) => company.id === prev.id)) return prev;
            return compRes.companies[0];
          });
        } else {
          setSelectedCompany(null);
        }
      }
      return Boolean(secRes || countRes || skillRes || compRes);
    } catch (err) {
      if (!isPageUnloadingRef.current && !signal?.aborted) {
        console.warn('Market master catalog sync notice:', err);
      }
      return false;
    }
  };

  // Fetch User-Specific Financial & Profile Data
  const fetchPayDataForSession = async (targetUserId: string, signal?: AbortSignal) => {
    if (isPageUnloadingRef.current || signal?.aborted) return;
    try {
      const [meAttempt, currsAttempt] = await Promise.allSettled([
        safeFetchJson('/api/pay/me', { authenticated: true, signal }),
        safeFetchJson('/api/pay/currencies', { signal })
      ]);

      if (isPageUnloadingRef.current || signal?.aborted) return;

      const meRes = meAttempt.status === 'fulfilled' ? meAttempt.value : null;
      const currsRes = currsAttempt.status === 'fulfilled' ? currsAttempt.value : null;

      if (currsRes?.currencies) setCurrencies(currsRes.currencies);

      const resolvedUserId = meRes?.user?.id || targetUserId;
      if (!resolvedUserId) {
        setIsCrossEnvConnected(true);
        return;
      }

      const [txsAttempt, usersAttempt] = await Promise.allSettled([
        safeFetchJson(`/api/pay/history?user_id=${encodeURIComponent(resolvedUserId)}`, { authenticated: true, signal }),
        safeFetchJson('/api/pay/users', { authenticated: true, signal })
      ]);

      if (isPageUnloadingRef.current || signal?.aborted) return;

      const txsRes = txsAttempt.status === 'fulfilled' ? txsAttempt.value : null;
      const usersRes = usersAttempt.status === 'fulfilled' ? usersAttempt.value : null;

      if (meRes?.user) {
        setCurrentUser(meRes.user);
        setBalances(meRes.balances || []);
        setMoneticCreditXaf(Number(meRes.monetic_credit_xaf) || 0);
        try {
          if (typeof window !== 'undefined') {
            localStorage.setItem(SESSION_USER_ID_KEY, meRes.user.id);
            localStorage.setItem(`certified_user_profile_${meRes.user.id}`, JSON.stringify(meRes.user));
            localStorage.setItem(`certified_user_balances_${meRes.user.id}`, JSON.stringify(meRes.balances || []));
          }
        } catch (_) {}
        if (meRes.token) {
          setSessionToken(meRes.token);
          sessionTokenRef.current = meRes.token;
        }
        // Sync authoritative referral stats & claimed missions from server
        try {
          const refRes = await safeFetchJson(
            `/api/pay/referral/status?user_id=${encodeURIComponent(meRes.user.id)}`,
            { authenticated: true, signal }
          );
          if (refRes?.success) {
            const serverFriends: ReferredFriend[] = Array.isArray(refRes.recentReferrals) ? refRes.recentReferrals : [];
            const claimedSet = new Set<string>(Array.isArray(refRes.claimedMissionIds) ? refRes.claimedMissionIds : []);
            setReferralState(prev => {
              const isSameUser = prev.userId === meRes.user.id;
              const baseCount = isSameUser ? (prev.totalFriendsInvited || 0) : 0;
              const existingKeys = new Set(
                serverFriends.flatMap(f => [f.referred_user_id, f.code, f.id].filter(Boolean) as string[])
              );
              const localOnly = isSameUser
                ? (prev.recentReferrals || []).filter(
                    f => f && !existingKeys.has(f.referred_user_id || '') && !existingKeys.has(f.code) && !existingKeys.has(f.id)
                  )
                : [];
              const mergedFriends = [...serverFriends, ...localOnly];
              const mergedCount = Math.max(baseCount, Number(refRes.totalFriendsInvited) || 0, mergedFriends.length);
              const tierCalc = computeTierProgress(mergedCount);
              const updatedMissions = (prev.dailyMissions || []).map(m => {
                const isServerClaimed = claimedSet.has(m.id) || m.isClaimed;
                let count = m.currentCount;
                if (m.type === 'invite_one') count = Math.min(m.targetCount, Math.max(count, mergedCount));
                if (m.type === 'invite_three') count = Math.min(m.targetCount, Math.max(count, mergedCount));
                if (isServerClaimed) count = m.targetCount;
                return {
                  ...m,
                  currentCount: count,
                  isCompleted: isServerClaimed || count >= m.targetCount,
                  isClaimed: isServerClaimed
                };
              });
              return {
                ...prev,
                userId: meRes.user.id,
                referralCode: meRes.user.code || refRes.referralCode || prev.referralCode,
                totalFriendsInvited: mergedCount,
                totalEarningsCtr: Math.max(isSameUser ? (prev.totalEarningsCtr || 0) : 0, Number(refRes.totalEarningsCtr) || 0),
                tier: tierCalc.tier,
                tierProgress: tierCalc.tierProgress,
                nextTierTarget: tierCalc.nextTierTarget,
                dailyMissions: updatedMissions,
                recentReferrals: mergedFriends
              };
            });
          }
        } catch (_) {}
      } else if (targetUserId) {
        // This refresh runs after authentication and may fail independently (for example,
        // when an ancillary /api/pay endpoint is temporarily unauthorized or unavailable).
        // Do not undo a successful login or reopen the auth screen just because this
        // secondary profile refresh did not return a user. The login response remains
        // the authoritative initial profile; only logout/session validation clears it.
        console.warn('[Auth] Profile refresh returned no user; preserving the authenticated session profile.');
      }
      if (txsRes?.transactions) {
        setTransactions(txsRes.transactions);
        if (resolvedUserId) {
          try {
            localStorage.setItem(`certified_user_txs_${resolvedUserId}`, JSON.stringify(txsRes.transactions));
          } catch (_) {}
        }
      }
      if (usersRes?.users) setAllUsers(usersRes.users);
      setLastSyncTime(new Date().toLocaleTimeString());
      setIsCrossEnvConnected(true);
    } catch (err) {
      if (!isPageUnloadingRef.current && !signal?.aborted) {
        console.warn('Session financial sync notice:', err);
        setIsCrossEnvConnected(false);
      }
    }
  };

  const refreshPayData = async () => {
    await fetchPayDataForSession(activeUserIdRef.current);
  };

  // Helper to synchronize account state to Firestore in real-time across devices
  const syncAccountToFirestore = useCallback(async (userId: string, currentBalances: UserBalance[], lastTx?: Transaction) => {
    // Disabled by default: balances and transactions are handled by the authenticated
    // application backend. Enable Firestore backup only when a separate quota is provisioned.
    if (import.meta.env.VITE_ENABLE_FIRESTORE_SESSION_BACKUP !== 'true' || !userId || !db) return;
    try {
      const userRef = doc(db, 'certified_user_accounts', userId);
      await setDoc(userRef, {
        userId,
        balances: currentBalances,
        last_transaction: lastTx || null,
        updated_at: new Date().toISOString(),
        updated_by_device: getLocalDeviceId()
      }, { merge: true });

      // Signal global P2P sync so other clients and peers update immediately
      const globalSyncRef = doc(db, 'certified_sync', 'certified_cross_env_pay');
      await setDoc(globalSyncRef, {
        last_event: 'account_update',
        target_user_id: userId,
        updated_at: new Date().toISOString(),
        updated_by_device: getLocalDeviceId()
      }, { merge: true });
    } catch (err) {
      console.warn('[Sync] Non-blocking firestore account sync notice:', err);
    }
  }, [getLocalDeviceId]);

  // Real-Time Cross-Device Synchronization with Firebase Firestore
  useEffect(() => {
    // Keep Firestore real-time listeners off by default; avoid consuming reads or
    // reconnect loops when the configured Firebase database has exhausted its quota.
    if (import.meta.env.VITE_ENABLE_FIRESTORE_SESSION_BACKUP !== 'true' || !activeUserId || !db) return;

    // 1. Subscribe to the specific logged-in user's account document
    const userDocRef = doc(db, 'certified_user_accounts', activeUserId);
    const unsubUser = onSnapshot(userDocRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (data && data.updated_by_device !== getLocalDeviceId()) {
          console.log('[Sync] Received real-time update from another device for user:', activeUserId);
          if (Array.isArray(data.balances) && data.balances.length > 0) {
            setBalances(data.balances);
            try {
              localStorage.setItem(`certified_user_balances_${activeUserId}`, JSON.stringify(data.balances));
            } catch (_) {}
          }
          if (data.last_transaction) {
            setTransactions(prev => {
              if (prev.some(t => t.id === data.last_transaction.id)) return prev;
              const next = [data.last_transaction, ...prev];
              try {
                localStorage.setItem(`certified_user_txs_${activeUserId}`, JSON.stringify(next));
              } catch (_) {}
              return next;
            });
          }
          fetchPayDataForSession(activeUserId);
        }
      }
    }, (error) => {
      console.warn('[Sync] Real-time user sync notice:', error);
    });

    // 2. Subscribe to the global cross-environment P2P channel
    const globalSyncRef = doc(db, 'certified_sync', 'certified_cross_env_pay');
    const unsubGlobal = onSnapshot(globalSyncRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (data && data.updated_by_device !== getLocalDeviceId()) {
          console.log('[Sync] Global P2P activity detected, updating session...');
          fetchPayDataForSession(activeUserId);
        }
      }
    }, (error) => {
      console.warn('[Sync] Global P2P sync notice:', error);
    });

    return () => {
      unsubUser();
      unsubGlobal();
    };
  }, [activeUserId, getLocalDeviceId]);

  // Navigation Setters with local session persistence
  const setModuleAndPersist = (m: ModuleType) => {
    setModule(m);
    persistUserWorkspace({ module: m });
  };

  const setMarketPhaseAndPersist = (p: MarketPhase) => {
    setMarketPhase(p);
    setMarketView('workflow');
    persistUserWorkspace({ marketPhase: p });
  };

  const setMarketViewAndPersist = (view: MarketView) => {
    setMarketView(view);
    persistUserWorkspace({ marketView: view });
  };

  const setPayTabAndPersist = (tab: AppContextType['payTab']) => {
    setPayTab(tab);
    persistUserWorkspace({ payTab: tab });
    if (
      activeUserIdRef.current &&
      ['history', 'transfer', 'receive', 'gimac', 'payment_link', 'swap', 'referral'].includes(tab)
    ) {
      void fetchPayDataForSession(activeUserIdRef.current);
    }
  };

  const setSelectedCompanyAndPersist = (c: Company | null) => {
    setSelectedCompany(c);
    if (c) persistUserWorkspace({ selectedCompany: c });
  };

  const setSelectedSkillAndPersist = (s: CreativeSkill | null) => {
    setSelectedSkill(s);
    if (s) persistUserWorkspace({ selectedSkill: s });
  };

  const setSelectedOpportunityAndPersist = (opp: GeneratedOpportunity | null) => {
    setSelectedOpportunity(opp);
    if (opp) persistUserWorkspace({ selectedOpportunity: opp });
  };

  // Google Login SSO Flow (Isolated to this browser instance)
  const loginWithGoogle = async (
    email: string = 'admin@certified.app',
    name: string = 'Certified',
    avatarUrl?: string,
    adminPassword?: string,
    firebaseIdToken?: string
  ) => {
    try {
      const res = await fetch('/api/auth/google-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          name,
          avatar_url: avatarUrl,
          admin_password: adminPassword,
          id_token: firebaseIdToken
        })
      });
      const data = await res.json();
      if (data.success && data.user) {
        // Save isolated session locally
        setActiveUserId(data.user.id);
        activeUserIdRef.current = data.user.id;
        if (data.token) {
          setSessionToken(data.token);
          sessionTokenRef.current = data.token;
          try { sessionStorage.setItem('certi_pay_session_token', data.token); } catch (_) {}
        }

        try {
          localStorage.setItem(SESSION_USER_ID_KEY, data.user.id);
          sessionStorage.setItem(SESSION_USER_ID_KEY, data.user.id);
          if (data.token) {
          }
          localStorage.setItem(`certified_user_profile_${data.user.id}`, JSON.stringify(data.user));
          if (data.balances) {
            localStorage.setItem(`certified_user_balances_${data.user.id}`, JSON.stringify(data.balances));
          }
        } catch (_) {}

        setCurrentUser(data.user);
        setBalances(data.balances || []);
        loadUserWorkspace(data.user.id);
        await fetchPayDataForSession(data.user.id);

        try {
          confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
        } catch (_) {}

        addToast(
          'success',
          'Session Active',
          `Connecté en tant que ${data.user.display_name} (${sanitizeEmailForDisplay(data.user.email)}). Session totalement isolée.`
        );
        return true;
      } else {
        addToast(
          'error',
          data.requires_admin_password ? 'Accès Administrateur Refusé' : 'Échec de connexion',
          data.error || 'Impossible de finaliser la connexion.'
        );
        return false;
      }
    } catch (err: any) {
      addToast('error', 'Erreur d’authentification', err.message);
      return false;
    }
  };

  // Private four-digit PIN login/signup. The server returns the same user, balance,
  // and workspace payload used by existing account sessions.
  const loginWithPin = async (
    pin: string,
    mode: 'login' | 'signup' | 'setup_secret' = 'login',
    displayName?: string,
    secretQuestionId?: string,
    secretAnswer?: string,
    referralCode?: string
  ): Promise<boolean> => {
    try {
      let effectiveReferralCode = referralCode?.trim().toUpperCase();
      if (mode === 'signup' && !effectiveReferralCode && typeof window !== 'undefined') {
        try {
          effectiveReferralCode = (localStorage.getItem('certified_pending_referral_code') || '').trim().toUpperCase() || undefined;
        } catch (_) {}
      }
      const res = await fetch('/api/auth/pin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pin,
          mode,
          display_name: displayName,
          secret_question_id: secretQuestionId,
          secret_answer: secretAnswer,
          referral_code: effectiveReferralCode
        })
      });
      const responseText = await res.text();
      let data: any;
      try {
        data = JSON.parse(responseText);
      } catch {
        const contentType = res.headers.get('content-type') || '';
        console.error('[PIN auth] Expected JSON from /api/auth/pin-login but received:', { status: res.status, contentType, preview: responseText.slice(0, 180) });
        addToast('error', mode === 'signup' ? 'Inscription indisponible' : 'Connexion indisponible', res.status === 404
          ? 'Le service de connexion est introuvable. Vérifiez le déploiement des routes API.'
          : 'Le serveur a renvoyé une page HTML au lieu des données de connexion. La route /api/auth/pin-login doit être dirigée vers le serveur API, pas vers la page web.');
        return false;
      }
      if (!res.ok && !data?.error) {
        addToast('error', mode === 'signup' ? 'Inscription impossible' : 'Connexion impossible', `Erreur serveur (${res.status}).`);
        return false;
      }
      if (data.success && data.user) {
        if (mode === 'signup') {
          try { localStorage.removeItem('certified_pending_referral_code'); } catch (_) {}
        }
        setActiveUserId(data.user.id);
        activeUserIdRef.current = data.user.id;
        if (data.token) {
          setSessionToken(data.token);
          sessionTokenRef.current = data.token;
          try { sessionStorage.setItem('certi_pay_session_token', data.token); } catch (_) {}
        }
        try {
          localStorage.setItem(SESSION_USER_ID_KEY, data.user.id);
          sessionStorage.setItem(SESSION_USER_ID_KEY, data.user.id);
          localStorage.setItem(`certified_user_profile_${data.user.id}`, JSON.stringify(data.user));
          if (data.balances) {
            localStorage.setItem(`certified_user_balances_${data.user.id}`, JSON.stringify(data.balances));
          }
        } catch (_) {}
        setCurrentUser(data.user);
        setBalances(data.balances || []);
        setAllUsers((prev: any[]) => {
          if (!Array.isArray(prev)) return [data.user];
          return prev.some((u: any) => u.id === data.user.id)
            ? prev.map((u: any) => (u.id === data.user.id ? data.user : u))
            : [...prev, data.user];
        });
        loadUserWorkspace(data.user.id);
        // The authenticated user and balances are already in the login response.
        // Load non-essential catalogs/history after the app has opened instead of blocking auth.
        void fetchPayDataForSession(data.user.id).catch((err) => console.warn('[Auth] Background financial refresh failed:', err));
        void fetchUserDossiers(data.user.id).catch((err) => console.warn('[Auth] Background dossier refresh failed:', err));
        try { confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } }); } catch (_) {}
        addToast(
          'success',
          mode === 'signup' ? 'Compte créé' : 'Connexion réussie',
          mode === 'signup'
            ? 'Votre compte et vos données sont associés à votre code secret.'
            : `Bienvenue ${data.user.display_name}. Vos soldes et progressions ont été restaurés.`
        );
        return true;
      }
      addToast('error', mode === 'signup' ? 'Inscription impossible' : 'Connexion impossible', data.error || 'Vérifiez votre code secret.');
      return false;
    } catch (err: any) {
      addToast('error', 'Erreur serveur', err?.message || 'Impossible de joindre le service de connexion.');
      return false;
    }
  };

  // Email + Password Login or Sign Up Flow (Session-Isolated)
  const loginWithEmailPassword = async (
    email: string,
    password: string,
    displayName?: string,
    mode: 'login' | 'signup' = 'login'
  ): Promise<boolean> => {
    try {
      const res = await fetch('/api/auth/email-password-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          display_name: displayName,
          mode
        })
      });
      const data = await res.json();
      if (data.success && data.user) {
        setActiveUserId(data.user.id);
        activeUserIdRef.current = data.user.id;
        if (data.token) {
          setSessionToken(data.token);
          sessionTokenRef.current = data.token;
          try { sessionStorage.setItem('certi_pay_session_token', data.token); } catch (_) {}
        }

        try {
          sessionStorage.setItem(SESSION_USER_ID_KEY, data.user.id);
        } catch (_) {}

        setCurrentUser(data.user);
        setBalances(data.balances || []);
        loadUserWorkspace(data.user.id);
        await fetchPayDataForSession(data.user.id);

        try {
          confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
        } catch (_) {}

        addToast(
          'success',
          mode === 'signup' ? 'Compte Créé avec Succès' : 'Connexion Réussie',
          `Bienvenue ${data.user.display_name} (${data.user.code}). Vos avoirs et votre coffre sont actifs.`
        );
        return true;
      } else {
        addToast(
          'error',
          data.requires_admin_password ? 'Accès Administrateur Restreint' : 'Échec de connexion',
          data.error || 'Vérifiez vos identifiants de connexion.'
        );
        return false;
      }
    } catch (err: any) {
      addToast('error', 'Erreur serveur', err.message || 'Impossible de joindre le service d’authentification');
      return false;
    }
  };

  // Switch Active User (Session-Isolated)
  const switchUser = async (userId: string, adminPassword?: string) => {
    try {
      const res = await fetch('/api/auth/switch-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId, admin_password: adminPassword })
      });
      const data = await res.json();
      if (data.success && data.user) {
        setActiveUserId(data.user.id);
        activeUserIdRef.current = data.user.id;
        if (data.token) {
          setSessionToken(data.token);
          sessionTokenRef.current = data.token;
          try { sessionStorage.setItem('certi_pay_session_token', data.token); } catch (_) {}
        }

        try {
          localStorage.setItem(SESSION_USER_ID_KEY, data.user.id);
          sessionStorage.setItem(SESSION_USER_ID_KEY, data.user.id);
          if (data.token) {
          }
          localStorage.setItem(`certified_user_profile_${data.user.id}`, JSON.stringify(data.user));
          if (data.balances) {
            localStorage.setItem(`certified_user_balances_${data.user.id}`, JSON.stringify(data.balances));
          }
        } catch (_) {}

        setCurrentUser(data.user);
        setBalances(data.balances || []);
        loadUserWorkspace(data.user.id);
        await fetchPayDataForSession(data.user.id);
        await fetchUserDossiers(data.user.id);

        addToast('info', 'Session Basculée', `Vous êtes maintenant connecté sur le compte ${data.user.display_name} (${data.user.code}).`);
        return true;
      } else {
        addToast(
          'error',
          data.requires_admin_password ? 'Accès Administrateur Refusé' : 'Erreur de basculement',
          data.error || 'Impossible de changer d’utilisateur.'
        );
        return false;
      }
    } catch (err: any) {
      addToast('error', 'Erreur de basculement', err.message);
      return false;
    }
  };

  // Create Custom Persona / Clean User Session
  const createCustomUser = async (userData: {
    display_name: string;
    email: string;
    code?: string;
    avatar_url?: string;
    role?: string;
  }) => {
    try {
      const res = await fetch('/api/auth/create-custom-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const data = await res.json();
      if (data.success && data.user) {
        setActiveUserId(data.user.id);
        activeUserIdRef.current = data.user.id;
        if (data.token) {
          setSessionToken(data.token);
          sessionTokenRef.current = data.token;
          try { sessionStorage.setItem('certi_pay_session_token', data.token); } catch (_) {}
        }

        try {
          localStorage.setItem(SESSION_USER_ID_KEY, data.user.id);
          sessionStorage.setItem(SESSION_USER_ID_KEY, data.user.id);
          if (data.token) {
          }
          localStorage.setItem(`certified_user_profile_${data.user.id}`, JSON.stringify(data.user));
          if (data.balances) {
            localStorage.setItem(`certified_user_balances_${data.user.id}`, JSON.stringify(data.balances));
          }
        } catch (_) {}

        setCurrentUser(data.user);
        setBalances(data.balances || []);
        loadUserWorkspace(data.user.id);
        await fetchPayDataForSession(data.user.id);
        await fetchUserDossiers(data.user.id);

        addToast('success', 'Nouveau Profil Créé', `Profil indépendant créé pour ${data.user.display_name} (${data.user.code}).`);
        return true;
      } else {
        addToast('error', 'Erreur de Création', data.error || 'Impossible de créer ce profil.');
        return false;
      }
    } catch (err: any) {
      addToast('error', 'Erreur Réseau', err.message);
      return false;
    }
  };

  // Logout cleanly to guest session
  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', headers: sessionTokenRef.current ? { Authorization: `Bearer ${sessionTokenRef.current}` } : {} });
    } catch (_) {}

    try {
      localStorage.removeItem(SESSION_USER_ID_KEY);
      sessionStorage.removeItem(SESSION_USER_ID_KEY);
      sessionStorage.removeItem('certi_pay_session_token');
    } catch (_) {}

    setActiveUserId('');
    activeUserIdRef.current = '';
    setSessionToken('');
    sessionTokenRef.current = '';
    setCurrentUser(null);
    setBalances([]);
    setTransactions([]);
    setAgentSalaryStatus(null);
    setAgentSalaryStatusError(null);
    setUserDossiers([]);
    setSelectedUserDossier(null);

    addToast('info', 'Session Déconnectée', 'Vous êtes maintenant déconnecté. Aucune donnée factice n’est affichée.');
  };

  // Generate 100-row Opportunity Chain & Validate Engine
  const generateOpportunityChain = async () => {
    setIsGeneratingChain(true);
    try {
      const res = await authFetch('/api/market/generate-opportunity-chain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await res.json();
      if (data.success) {
        setChainResult(data);
        await fetchMarketData();
        try {
          confetti({ particleCount: 150, spread: 100, origin: { y: 0.5 } });
        } catch (_) {}
        addToast(
          'success',
          'Base de 1000 Entreprises & Opportunités Sauvegardée',
          '1000 entreprises et opportunités générées et sauvegardées durablement dans la base de données (Cloud Firestore & Disque Local). Persistance garantie même après les mises à jour !'
        );
        return data;
      } else {
        addToast('error', 'Erreur de Génération', data.error || 'Impossible de générer la chaîne d’opportunités.');
        return null;
      }
    } catch (err: any) {
      addToast('error', 'Erreur Réseau', err.message);
      return null;
    } finally {
      setIsGeneratingChain(false);
    }
  };

  // Generate Fresh Digital Tasks for All 91 Digital Skills
  const generateAllSkillsTasks = async (companyId?: string) => {
    try {
      const res = await authFetch('/api/market/generate-all-skills-tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company_id: companyId || selectedCompany?.id })
      });
      const data = await res.json();
      if (data.success && data.tasks) {
        setTasks(data.tasks);
        await fetchMarketData();
        addToast('success', 'Tâches Digitales Générées', `${data.tasks.length || 91} nouvelles tâches digitales générées pour l’ensemble des métiers.`);
        return data.tasks;
      } else {
        addToast('error', 'Erreur de Génération', data.error || 'Impossible de générer les tâches pour tous les métiers.');
        return null;
      }
    } catch (err: any) {
      addToast('error', 'Erreur Réseau', err.message);
      return null;
    }
  };

  // Direct Excel Report Download
  const exportChainExcel = () => {
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', '/api/market/export-chain-excel');
    downloadAnchor.setAttribute('download', 'CATALOG_VALIDATION_REPORT.xlsx');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addToast('success', 'Workbook Exporté', 'Téléchargement de CATALOG_VALIDATION_REPORT.xlsx en cours.');
  };

  // Generate 7 Specialized Opportunities (Isolated to current session)
  const generateOpportunities = async () => {
    if (!selectedCompany) {
      addToast('error', 'Sélectionnez une Entreprise', 'Veuillez sélectionner une entreprise avant de générer des opportunités.');
      return;
    }

    setIsGeneratingOpps(true);
    try {
      const res = await authFetch('/api/market/generate-opportunities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company_id: selectedCompany.id,
          company: selectedCompany,
          creative_skill_id: selectedSkill?.id,
          custom_discipline: customDiscipline,
          ui_language: language
        })
      });
      const data = await res.json();
      if (data.success && data.opportunities) {
        setGeneratedOpportunities(data.opportunities);
        persistUserWorkspace({ generatedOpportunities: data.opportunities });
        addToast('success', 'Opportunités Générées', `7 opportunités métier structurées pour ${selectedCompany.name}.`);
      } else {
        addToast('error', 'Erreur de Génération', data.error || 'Échec de la génération des opportunités.');
      }
    } catch (err: any) {
      addToast('error', 'Erreur Réseau', err.message);
    } finally {
      setIsGeneratingOpps(false);
    }
  };

  // Create Custom Company
  const createCustomCompany = async (formData: any): Promise<Company | null> => {
    try {
      const payload = {
        ...formData,
        problem_title: formData.problem_title || formData.problem_key_title || 'Optimisation de la valeur créative et conversion',
        problem_key_title: formData.problem_key_title || formData.problem_title || 'Optimisation de la valeur créative et conversion',
        mission_title: formData.mission_title || formData.mission_key_title || 'Conception et déploiement de solutions certifiées',
        mission_key_title: formData.mission_key_title || formData.mission_title || 'Conception et déploiement de solutions certifiées',
        description: formData.description || `${formData.name} — Entreprise innovante.`,
        entity_type: formData.entity_type || 'Scaleup'
      };

      const res = await authFetch('/api/market/companies/custom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success && data.company) {
        // Update immediately, then reconcile with the authoritative server catalog.
        setCompanies(prev => [data.company, ...prev.filter(company => company.id !== data.company.id)]);
        setSelectedCompany(data.company);
        setSelectedSectorProduct(null);

        try {
          const companiesRes = await authFetch('/api/market/companies');
          const companiesData = await companiesRes.json();
          if (Array.isArray(companiesData.companies)) {
            setCompanies(companiesData.companies);
            localStorage.setItem('certified_persisted_companies', JSON.stringify(companiesData.companies));
          }
        } catch (syncErr) {
          console.warn('Company catalog reconciliation notice:', syncErr);
        }

        // The authenticated app backend is the source of truth for companies.
        // Do not mirror every company creation into the exhausted Firestore free tier.
        if (import.meta.env.VITE_ENABLE_FIRESTORE_SESSION_BACKUP === 'true') {
          try {
            const compDocRef = doc(db, SHARED_COMPANIES_COLLECTION, data.company.id);
            await setDoc(compDocRef, { ...data.company, synced_at: new Date().toISOString() });
          } catch (fErr) {
            console.warn('Optional Firestore company backup notice:', fErr);
          }
        }

        persistUserWorkspace({ selectedCompany: data.company });
        addToast('success', 'Entreprise Créée', `${data.company.name} enregistrée avec succès.`);
        return data.company;
      } else {
        addToast('error', 'Échec de Création', data.error || 'Impossible d’enregistrer cette entreprise.');
        return null;
      }
    } catch (err: any) {
      addToast('error', 'Erreur', err.message);
      return null;
    }
  };

  // Clear all companies from database (0 registered companies)
  const clearAllCompanies = async (): Promise<boolean> => {
    try {
      const res = await authFetch('/api/market/companies/clear', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await res.json();
      if (data.success) {
        setCompanies([]);
        setSelectedCompany(null);
        try {
          localStorage.setItem('certified_persisted_companies', JSON.stringify([]));
        } catch (_) {}
        persistUserWorkspace({ selectedCompany: null });
        addToast(
          'info',
          language === 'fr' ? 'Base d’Entreprises Vidée' : 'Companies Database Cleared',
          language === 'fr'
            ? '0 entreprises enregistrées. Vous pouvez maintenant ajouter vos dossiers manuellement.'
            : '0 companies registered. You can now add your dossiers manually.'
        );
        return true;
      }
      return false;
    } catch (err: any) {
      addToast('error', 'Erreur', err.message);
      return false;
    }
  };

  // Create manual user dossier
  const createManualUserDossier = async (dossierData: any): Promise<UserDossier | null> => {
    try {
      const res = await authFetch('/api/market/user-dossiers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dossierData)
      });
      const data = await res.json();
      if (data.success && data.dossier) {
        setUserDossiers(prev => [data.dossier, ...prev.filter(d => d.id !== data.dossier.id)]);
        persistUserWorkspace({ userDossiers: [data.dossier, ...userDossiers] });
        addToast(
          'success',
          language === 'fr' ? 'Dossier Ajouté' : 'Dossier Added',
          language === 'fr'
            ? `Le dossier "${data.dossier.opportunity_name}" a été enregistré dans votre catalogue.`
            : `Dossier "${data.dossier.opportunity_name}" registered in your catalog.`
        );
        return data.dossier;
      } else {
        addToast('error', 'Erreur', data.error || 'Impossible d’ajouter le dossier.');
        return null;
      }
    } catch (err: any) {
      addToast('error', 'Erreur', err.message);
      return null;
    }
  };

  // Load Project Brief (Phase 3)
  const loadProjectBrief = async (opp: GeneratedOpportunity) => {
    setSelectedOpportunity(opp);
    try {
      const res = await authFetch('/api/market/generate-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          opportunity_id: opp.id,
          creator_name: currentUser?.display_name || 'Créateur Indépendant',
          creator_handle: currentUser ? `@${currentUser.username}` : '@creator'
        })
      });
      const data = await res.json();
      if (data.success && data.brief) {
        setProjectBrief(data.brief);
        setMarketPhase(3);
        await fetchUserDossiers();

        // Automatically form project team and check max 3 active projects limit
        const teamRes = ensureProjectTeamFromBrief({
          brief: data.brief,
          opportunity: opp,
          company: selectedCompany,
          currentUser
        });
        if (teamRes.error) {
          addToast('info', 'Information Équipe & Projets', teamRes.error);
        } else if (teamRes.isNew) {
          addToast('success', 'Équipe Projet Créée', `Votre équipe pour « ${data.brief.title || opp.name} » est prête dans le sous-onglet Équipes & Projets.`);
        }

        persistUserWorkspace({
          selectedOpportunity: opp,
          projectBrief: data.brief,
          marketPhase: 3
        });
      }
    } catch (err: any) {
      addToast('error', 'Erreur de Chargement du Brief', err.message);
    }
  };

  // Save Post Studio Asset (Phase 4)
  const savePostStudioAsset = async (assetData: Partial<PostStudioAsset>) => {
    if (!projectBrief || !selectedOpportunity) return;
    try {
      const asset: PostStudioAsset = {
        id: `asset_${Date.now()}`,
        project_id: projectBrief.id,
        asset_title: assetData.asset_title || `${selectedOpportunity.name} Key Visual`,
        visual_prompt: assetData.visual_prompt || selectedOpportunity.visual_concept_description,
        art_style: assetData.art_style || 'Architectural Precision & Monogram Vector',
        color_palette: assetData.color_palette || ['#2563EB', '#0F172A', '#F8FAFC', '#94A3B8'],
        typography_vibe: assetData.typography_vibe || 'Space Grotesk & JetBrains Mono',
        svg_preview_data: assetData.svg_preview_data,
        aspect_ratio: assetData.aspect_ratio || '16:9',
        generated_at: new Date().toISOString(),
        creator_notes: assetData.creator_notes || 'Approved master visual asset.',
        status: 'approved'
      };

      const res = await authFetch('/api/market/post-studio/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(asset)
      });
      const data = await res.json();
      if (data.success) {
        setPostStudioAsset(data.asset);
        persistUserWorkspace({ postStudioAsset: data.asset });
        addToast('success', 'Asset Scellé dans Post Studio', 'Identité visuelle et livrables prêts pour le règlement Phase 5.');
      }
    } catch (err: any) {
      addToast('error', 'Erreur de Sauvegarde Asset', err.message);
    }
  };

  // ==========================================
  // USER DOSSIERS (Personal Catalog Selections)
  // ==========================================

  // Fetch user dossiers for current user
  const fetchUserDossiers = async (targetUserId?: string) => {
    try {
      const uid = targetUserId || activeUserIdRef.current;
      if (!uid) return;
      const data = await safeFetchJson(`/api/market/user-dossiers?user_id=${encodeURIComponent(uid)}`, {
        authenticated: true
      });
      if (data?.success && Array.isArray(data.dossiers)) {
        setUserDossiers(data.dossiers);
        persistUserWorkspace({ userDossiers: data.dossiers });
      }
    } catch (err) {
      if (!isPageUnloadingRef.current) {
        console.warn('Error fetching user dossiers:', err);
      }
    }
  };

  // Save selected concept as a User Dossier in user's catalog
  const saveOpportunityAsDossier = async (opp: GeneratedOpportunity, notes?: string): Promise<UserDossier | null> => {
    try {
      const res = await authFetch('/api/market/user-dossiers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          opportunity: opp,
          notes: notes || '',
          status: 'saved'
        })
      });
      const data = await res.json();
      if (data.success && data.dossier) {
        setUserDossiers(prev => {
          const filtered = prev.filter(d => d.id !== data.dossier.id && d.opportunity_id !== opp.id);
          const next = [data.dossier, ...filtered];
          persistUserWorkspace({ userDossiers: next });
          return next;
        });
        addToast(
          'success',
          language === 'fr' ? 'Dossier Enregistré dans le Catalogue' : 'Dossier Saved in Catalog',
          language === 'fr'
            ? `Le concept "${opp.name}" a été ajouté à vos dossiers utilisateur.`
            : `The concept "${opp.name}" has been saved to your user dossiers catalog.`
        );
        return data.dossier;
      } else {
        addToast('error', 'Erreur', data.error || 'Impossible de sauvegarder le dossier.');
        return null;
      }
    } catch (err: any) {
      addToast('error', 'Erreur de Sauvegarde', err.message);
      return null;
    }
  };

  // Remove a User Dossier from catalog
  const removeUserDossier = async (dossierId: string): Promise<boolean> => {
    try {
      const res = await authFetch(`/api/market/user-dossiers/${dossierId}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        setUserDossiers(prev => {
          const next = prev.filter(d => d.id !== dossierId);
          persistUserWorkspace({ userDossiers: next });
          return next;
        });
        if (selectedUserDossier?.id === dossierId) {
          setSelectedUserDossier(null);
        }
        addToast(
          'info',
          language === 'fr' ? 'Dossier Supprimé' : 'Dossier Removed',
          language === 'fr' ? 'Le dossier a été retiré de votre catalogue.' : 'Dossier removed from your catalog.'
        );
        return true;
      }
      return false;
    } catch (err: any) {
      addToast('error', 'Erreur', err.message);
      return false;
    }
  };

  // Swap Currency Atomic ACID (Session-Isolated)
  const executeSwap = async (fromCurr: string, toCurr: string, amount: number) => {
    try {
      const res = await authFetch('/api/pay/swap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: currentUser?.id || activeUserIdRef.current,
          from_currency: fromCurr,
          to_currency: toCurr,
          amount
        })
      });
      const data = await res.json();
      if (data.success) {
        setBalances(data.updated_balances || []);
        if (data.transaction) {
          setTransactions(prev => [data.transaction, ...prev]);
        }
        if (data.receipt) {
          setSelectedReceipt(data.receipt);
        }
        const uid = currentUser?.id || activeUserIdRef.current;
        if (uid) {
          try {
            localStorage.setItem(`certified_user_balances_${uid}`, JSON.stringify(data.updated_balances || []));
            if (data.transaction) {
              const currentTxs = JSON.parse(localStorage.getItem(`certified_user_txs_${uid}`) || '[]');
              localStorage.setItem(`certified_user_txs_${uid}`, JSON.stringify([data.transaction, ...currentTxs]));
            }
          } catch (_) {}
          void syncAccountToFirestore(uid, data.updated_balances || [], data.transaction);
        }
        try {
          confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
        } catch (_) {}
        addToast('success', 'Swap Exécuté', `Conversion atomique effectuée : ${amount} ${fromCurr} vers ${toCurr}.`);
        return { success: true, receipt: data.receipt };
      } else {
        addToast('error', 'Échec du Swap', data.error || 'Fonds insuffisants ou erreur de taux.');
        return { success: false, error: data.error };
      }
    } catch (err: any) {
      addToast('error', 'Erreur du Swap', err.message);
      return { success: false, error: err.message };
    }
  };

  // P2P Transfer Atomic ACID (Session-Isolated)
  const executeTransfer = async (recipientId: string, curr: string, amount: number, memo?: string) => {
    try {
      const res = await authFetch('/api/pay/transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender_id: currentUser?.id || activeUserIdRef.current,
          recipient_identifier: recipientId,
          currency: curr,
          amount,
          memo
        })
      });
      const data = await res.json();
      if (data.success) {
        setBalances(data.updated_balances || []);
        if (data.transaction) {
          setTransactions(prev => [data.transaction, ...prev.filter(t => t.id !== data.transaction.id)]);
        }
        if (data.receipt) {
          setSelectedReceipt(data.receipt);
        }
        const uid = currentUser?.id || activeUserIdRef.current;
        if (uid) {
          try {
            localStorage.setItem(`certified_user_balances_${uid}`, JSON.stringify(data.updated_balances || []));
            if (data.transaction) {
              const currentTxs = JSON.parse(localStorage.getItem(`certified_user_txs_${uid}`) || '[]');
              const deduped = [data.transaction, ...currentTxs.filter((t: any) => t?.id !== data.transaction.id)];
              localStorage.setItem(`certified_user_txs_${uid}`, JSON.stringify(deduped));
            }
          } catch (_) {}
          void syncAccountToFirestore(uid, data.updated_balances || [], data.transaction);
        }
        try {
          confetti({ particleCount: 75, spread: 80, origin: { y: 0.6 } });
        } catch (_) {}
        addToast('success', 'Transfert Réalisé', `Transfert instantané de ${amount} ${curr} envoyé à ${recipientId}.`);
        return { success: true, receipt: data.receipt };
      } else {
        addToast('error', 'Échec du Transfert', data.error || 'Impossible de finaliser le transfert.');
        return { success: false, error: data.error };
      }
    } catch (err: any) {
      addToast('error', 'Erreur de Transfert', err.message);
      return { success: false, error: err.message };
    }
  };

  // Refill Wallet (+$1,000 USD & +100 CTR)
  const refillWallet = async (): Promise<boolean> => {
    try {
      const uid = currentUser?.id || activeUserIdRef.current;
      if (!uid) {
        setShowGoogleAuthModal(true);
        addToast(
          'error',
          language === 'fr' ? 'Connexion Requise' : 'Sign-In Required',
          language === 'fr' ? 'Connectez-vous pour recharger votre portefeuille.' : 'Sign in to refill your wallet.'
        );
        return false;
      }

      const res = await authFetch('/api/pay/refill-wallet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: uid })
      });
      const data = await res.json();
      if (data.success) {
        if (data.updated_balances) {
          setBalances(data.updated_balances);
          try {
            localStorage.setItem(`certified_user_balances_${uid}`, JSON.stringify(data.updated_balances));
          } catch (_) {}
        }
        if (data.transaction) {
          setTransactions(prev => [data.transaction, ...prev]);
        }
        if (data.receipt) {
          setSelectedReceipt(data.receipt);
        }
        void syncAccountToFirestore(uid, data.updated_balances || [], data.transaction);
        try {
          confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
        } catch (_) {}
        addToast(
          'success',
          language === 'fr' ? 'Portefeuille Rechargé (+1 000 $ & +100 CTR)' : 'Wallet Refilled (+$1,000 & +100 CTR)',
          language === 'fr'
            ? 'Votre portefeuille a été crédité instantanément de 1 000,00 $ USD et 100 CTR.'
            : 'Your wallet has been credited with $1,000.00 USD and 100 CTR.'
        );
        return true;
      } else {
        addToast(
          'error',
          language === 'fr' ? 'Échec de la Recharge' : 'Refill Failed',
          data.error || (language === 'fr' ? 'Impossible de recharger le portefeuille.' : 'Could not refill wallet.')
        );
        return false;
      }
    } catch (err: any) {
      addToast('error', 'Erreur Réseau', err?.message || 'Erreur lors du rechargement');
      return false;
    }
  };

  const refreshAgentSalaryStatus = async (): Promise<void> => {
    setAgentSalaryStatus(null);
    setAgentSalaryStatusError(null);
  };

  const claimAgentSalary = async (): Promise<boolean> => {
    return false;
  };

  // Market Payout Deposit (Phase 5 -> Pay bridge, Session-Isolated with Automatic 1-Click Retry)
  const depositMarketPayout = async (amount: number, currency: string) => {
    const targetUserId = currentUser?.id || activeUserIdRef.current;
    if (!targetUserId || !currentUser) {
      addToast(
        'error',
        'Connexion Requise',
        'Veuillez vous enregistrer ou vous connecter avant de réclamer votre paiement afin d’assurer le versement direct sur votre compte.'
      );
      setShowGoogleAuthModal(true);
      return { success: false, error: 'Authentification requise avant le paiement.' };
    }
    const targetProjectId = projectBrief?.id || `proj_${Date.now()}`;
    const targetCompanyName = selectedCompany?.name || projectBrief?.company?.name || 'Entreprise Partenaire';
    const targetDeliverableTitle = selectedOpportunity?.name || projectBrief?.project_title || 'Livrable Projet Certifié';
    const safeAmount = Number(amount) > 0 ? Number(amount) : 4500;
    const safeCurrency = currency || 'USD';

    const payload = {
      user_id: targetUserId,
      project_id: targetProjectId,
      company_name: targetCompanyName,
      deliverable_title: targetDeliverableTitle,
      currency: safeCurrency,
      amount: safeAmount
    };

    // Attempt request with automatic immediate retry if needed to ensure 100% first-click success
    let lastError = 'Impossible de créditer le règlement.';
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const res = await authFetch('/api/pay/deposit-market-payout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            setBalances(data.updated_balances || []);
            if (data.transaction) {
              setTransactions(prev => [data.transaction, ...prev]);
            }
            if (data.receipt) {
              setSelectedReceipt(data.receipt);
            }
            if (targetUserId) {
              try {
                localStorage.setItem(`certified_user_balances_${targetUserId}`, JSON.stringify(data.updated_balances || []));
                if (data.transaction) {
                  const currentTxs = JSON.parse(localStorage.getItem(`certified_user_txs_${targetUserId}`) || '[]');
                  localStorage.setItem(`certified_user_txs_${targetUserId}`, JSON.stringify([data.transaction, ...currentTxs]));
                }
              } catch (_) {}
              void syncAccountToFirestore(targetUserId, data.updated_balances || [], data.transaction);
            }
            try {
              confetti({ particleCount: 120, spread: 90, origin: { y: 0.5 } });
            } catch (_) {}
            addToast('success', 'Règlement Déposé dans Certified-Pay', `Paiement de ${safeAmount} ${safeCurrency} crédité sur votre compte sans frais.`);
            return { success: true, receipt: data.receipt };
          } else {
            lastError = data.error || lastError;
          }
        } else {
          try {
            const errData = await res.json();
            if (errData.error) lastError = errData.error;
          } catch (_) {}
        }
      } catch (err: any) {
        lastError = err.message || lastError;
      }

      // If first attempt failed, brief pause then retry automatically once
      if (attempt === 1) {
        await new Promise(r => setTimeout(r, 200));
      }
    }

    addToast('error', 'Échec du Règlement', lastError);
    return { success: false, error: lastError };
  };

  // 11th TAB: PHILANTHROPIC AID & DONATION RECEPTION
  const receivePhilanthropicDonation = async (amount: number, currency: string, cause?: string, memo?: string) => {
    const targetUserId = currentUser?.id || activeUserIdRef.current;
    if (!targetUserId || !currentUser) {
      addToast(
        'error',
        'Connexion Requise',
        'Veuillez vous inscrire ou vous connecter pour recevoir ce don philanthropique sur votre compte.'
      );
      setShowGoogleAuthModal(true);
      return { success: false, error: 'Authentification requise pour recevoir des dons.' };
    }

    const safeAmount = Number(amount) > 0 ? Number(amount) : 250;
    const safeCurrency = (currency || 'EUR').toUpperCase();
    const safeCause = cause || 'Aide solidaire universelle';

    const payload = {
      user_id: targetUserId,
      currency: safeCurrency,
      amount: safeAmount,
      cause: safeCause,
      memo
    };

    let lastError = 'Impossible de recevoir le don philanthropique.';
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const res = await authFetch('/api/pay/aid/receive-donation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            setBalances(data.updated_balances || []);
            if (data.transaction) {
              setTransactions(prev => [data.transaction, ...prev]);
            }
            if (data.receipt) {
              setSelectedReceipt(data.receipt);
            }
            if (targetUserId) {
              try {
                localStorage.setItem(`certified_user_balances_${targetUserId}`, JSON.stringify(data.updated_balances || []));
                if (data.transaction) {
                  const currentTxs = JSON.parse(localStorage.getItem(`certified_user_txs_${targetUserId}`) || '[]');
                  localStorage.setItem(`certified_user_txs_${targetUserId}`, JSON.stringify([data.transaction, ...currentTxs]));
                }
              } catch (_) {}
              void syncAccountToFirestore(targetUserId, data.updated_balances || [], data.transaction);
            }
            try {
              confetti({ particleCount: 160, spread: 100, origin: { y: 0.5 } });
            } catch (_) {}
            addToast('success', 'Don Philanthropique Reçu !', `Montant de ${safeAmount} ${safeCurrency} crédité avec succès sur votre compte.`);
            return { success: true, receipt: data.receipt, transaction: data.transaction };
          } else {
            lastError = data.error || lastError;
          }
        } else {
          try {
            const errData = await res.json();
            if (errData.error) lastError = errData.error;
          } catch (_) {}
        }
      } catch (err: any) {
        lastError = err.message || lastError;
      }

      if (attempt === 1) {
        await new Promise(r => setTimeout(r, 200));
      }
    }

    addToast('error', 'Échec de Réception', lastError);
    return { success: false, error: lastError };
  };

  // DIRECT ACTIVATION FOR @jcnseke (INFINITE WEALTH VAULT)
  const activateJcnseke = async (password: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/auth/activate-jcnseke', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (data.success && data.user) {
        setActiveUserId(data.user.id);
        activeUserIdRef.current = data.user.id;
        if (data.token) {
          setSessionToken(data.token);
          sessionTokenRef.current = data.token;
          try { sessionStorage.setItem('certi_pay_session_token', data.token); } catch (_) {}
        }
        try {
          localStorage.setItem(SESSION_USER_ID_KEY, data.user.id);
          sessionStorage.setItem(SESSION_USER_ID_KEY, data.user.id);
          localStorage.setItem(`certified_user_profile_${data.user.id}`, JSON.stringify(data.user));
          if (data.balances) {
            localStorage.setItem(`certified_user_balances_${data.user.id}`, JSON.stringify(data.balances));
          }
        } catch (_) {}

        setCurrentUser(data.user);
        setBalances(data.balances || []);
        loadUserWorkspace(data.user.id);
        await fetchPayDataForSession(data.user.id);
        try { confetti({ particleCount: 150, spread: 100, origin: { y: 0.5 } }); } catch (_) {}
        addToast('success', 'Session @jcnseke Activée', 'Ressources infinies (∞) accordées. Votre solde reste perpétuellement infini.');
        return true;
      }
      return false;
    } catch (e: any) {
      addToast('error', 'Erreur @jcnseke', e.message);
      return false;
    }
  };

  // Fetch Payment Link Details
  const fetchPaymentLinkDetails = async (token: string): Promise<PaymentLink | null> => {
    try {
      const res = await fetch(`/api/pay/payment-link/${token}`);
      const data = await res.json();
      if (data.success && data.link) {
        setPendingClaimInfo(data.link);
        return data.link;
      }
    } catch (err) {
      console.warn('Notice fetching link details:', err);
    }
    return null;
  };

  // Fetch User Payment Links
  const fetchUserPaymentLinks = async (targetUserId?: string): Promise<void> => {
    const uid = targetUserId || currentUser?.id || activeUserIdRef.current;
    if (!uid) return;
    try {
      const res = await authFetch(`/api/pay/user-payment-links?user_id=${uid}`);
      const data = await res.json();
      if (data.success && data.links) {
        setUserPaymentLinks(data.links);
      }
    } catch (err) {
      console.warn('Notice fetching user links:', err);
    }
  };

  // Generate Payment Link with custom or default amount (Available in Catalog & Certified-Pay Hub)
  const generatePaymentLink = async (amount: number = 1000, memo?: string, currency: string = 'USD'): Promise<PaymentLink | null> => {
    if (!currentUser) {
      setShowGoogleAuthModal(true);
      addToast(
        'info',
        language === 'fr' ? 'Connexion Requise' : 'Login Required',
        language === 'fr'
          ? 'Vous devez être connecté pour générer un lien de paiement.'
          : 'You must be logged in to generate a payment link.'
      );
      return null;
    }

    const targetAmount = Math.max(1, Number(amount) || 1000);
    setIsGeneratingPaymentLink(true);
    try {
      const res = await authFetch('/api/pay/generate-payment-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender_id: currentUser.id,
          amount: targetAmount,
          currency: currency || 'USD',
          memo
        })
      });
      const data = await res.json();
      setIsGeneratingPaymentLink(false);

      if (data.success && data.link) {
        setUserPaymentLinks(prev => [data.link, ...prev.filter(l => l.id !== data.link.id)]);
        if (data.updated_balances) {
          setBalances(data.updated_balances);
          try {
            localStorage.setItem(`certified_user_balances_${currentUser.id}`, JSON.stringify(data.updated_balances));
          } catch (_) {}
          void syncAccountToFirestore(currentUser.id, data.updated_balances);
        }

        // Payment links are persisted by the application backend. Optional Firestore
        // mirroring is disabled unless explicitly enabled for a separately provisioned DB.
        if (import.meta.env.VITE_ENABLE_FIRESTORE_SESSION_BACKUP === 'true') {
          try {
            await setDoc(doc(db, 'certified_payment_links', data.link.token), {
              ...data.link,
              syncedAt: new Date().toISOString()
            });
          } catch (backupError) {
            console.warn('Optional Firestore payment-link backup notice:', backupError);
          }
        }

        addToast(
          'success',
          language === 'fr' ? `Lien de ${targetAmount} ${currency} généré !` : `${targetAmount} ${currency} Payment Link Generated!`,
          language === 'fr'
            ? `Copiez le lien et envoyez-le à n'importe qui. Les fonds seront crédités après conversion en USD au taux disponible, tout en conservant la devise ${currency} sur la fiche de paiement.`
            : `Copy the link and send it to anyone. The amount will be converted to USD for the recipient's primary balance while the payment details retain ${currency}.`
        );
        return data.link;
      } else {
        addToast('error', 'Erreur de génération', data.error || 'Impossible de créer le lien.');
        return null;
      }
    } catch (err: any) {
      setIsGeneratingPaymentLink(false);
      addToast('error', 'Erreur Réseau', err.message);
      return null;
    }
  };

  // Backwards-compatible alias for 1000$ or custom payment link
  const generate1000PaymentLink = async (amountOrMemo?: number | string, memo?: string, currency?: string): Promise<PaymentLink | null> => {
    if (typeof amountOrMemo === 'number') {
      return generatePaymentLink(amountOrMemo, memo, currency);
    }
    return generatePaymentLink(1000, amountOrMemo, currency);
  };

  // Claim 1000$ Payment Link
  const claimPaymentLink = async (token: string, userId?: string): Promise<boolean> => {
    const targetUserId = userId || currentUser?.id || activeUserIdRef.current;
    if (!targetUserId) {
      setShowGoogleAuthModal(true);
      return false;
    }

    try {
      const res = await authFetch('/api/pay/claim-payment-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          user_id: targetUserId
        })
      });
      const data = await res.json();

      if (data.success && data.link) {
        if (typeof data.monetic_credit_xaf === 'number') setMoneticCreditXaf(data.monetic_credit_xaf);
        try {
          localStorage.removeItem('certified_pending_claim_1000');
        } catch (_) {}
        setPendingClaimToken(null);
        setPendingClaimInfo(null);

        // Update balances
        if (data.updated_balances) {
          setBalances(data.updated_balances);
          try {
            localStorage.setItem(`certified_user_balances_${targetUserId}`, JSON.stringify(data.updated_balances));
          } catch (_) {}
          void syncAccountToFirestore(targetUserId, data.updated_balances, data.transaction);
        } else {
          await fetchPayDataForSession(targetUserId);
        }

        // Immediately append claimed transaction into ledger history state
        if (data.transaction && data.alreadyClaimed !== true) {
          setTransactions(prev => [data.transaction, ...prev.filter(t => t.id !== data.transaction.id)]);
          try {
            const currentTxs = JSON.parse(localStorage.getItem(`certified_user_txs_${targetUserId}`) || '[]');
            const deduped = [data.transaction, ...currentTxs.filter((t: any) => t?.id !== data.transaction.id)];
            localStorage.setItem(`certified_user_txs_${targetUserId}`, JSON.stringify(deduped));
          } catch (_) {}
        }

        // A repeat visit is intentionally silent: no second credit, reward popup, or history entry.
        if (data.alreadyClaimed === true) {
          try {
            const cleanUrl = window.location.pathname;
            window.history.replaceState({}, document.title, cleanUrl);
          } catch (_) {}
          return true;
        }

        // Confetti celebration
        try {
          confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
        } catch (_) {}

        // Set claimed reward modal state
        setClaimedReward({
          amount: data.link.amount || 1000,
          currency: data.link.currency || 'USD',
          senderName: data.link.sender_name || 'Utilisateur Certifié',
          senderCode: data.link.sender_code || 'CR-XXXX',
          receiptHash: data.transaction?.receipt_hash || data.receipt?.receipt_hash
        });
        setShowClaimRewardModal(true);

        // Clean query parameter from address bar
        try {
          const cleanUrl = window.location.pathname;
          window.history.replaceState({}, document.title, cleanUrl);
        } catch (_) {}

        return true;
      } else {
        // Link might already be claimed or invalid
        if (data.error && data.error.includes('déjà été réclamé')) {
          try {
            localStorage.removeItem('certified_pending_claim_1000');
          } catch (_) {}
          setPendingClaimToken(null);
        }
        addToast('info', 'Lien de Paiement', data.error || 'Statut du lien vérifié.');
        return false;
      }
    } catch (err: any) {
      console.warn('Notice claiming link:', err);
      return false;
    }
  };

  // Reactive Effect: Handle pending claim token
  useEffect(() => {
    if (pendingClaimToken) {
      if (currentUser?.id) {
        // User is logged in -> instantly add 1000$ to their account
        claimPaymentLink(pendingClaimToken, currentUser.id);
      } else {
        // User not logged in -> open Google Auth / registration modal
        setShowGoogleAuthModal(true);
      }
    }
  }, [currentUser?.id, pendingClaimToken]);

  // REFERRAL MISSIONS & NOTIFICATION HANDLERS
  const markNotificationAsRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const markAllNotificationsAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const dispatchReferralPushNotification = useCallback(async (customTitle?: string, customBody?: string) => {
    const title = customTitle || (language === 'fr'
      ? '🎁 3 Nouvelles Missions de Parrainage Disponibles !'
      : '🎁 3 New Daily Referral Missions Available!');
    const body = customBody || (language === 'fr'
      ? 'Invitez vos proches aujourd’hui et débloquez jusqu’à 425 CTR & 30 000 FCFA de primes directes.'
      : 'Invite friends today to unlock up to 425 CTR & $60 in instant rewards.');

    const newNotif: AppNotification = {
      id: `notif_push_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      type: 'referral_missions_daily',
      title,
      body,
      timestamp: new Date().toISOString(),
      read: false,
      actionUrl: '/app?module=pay&tab=referral'
    };

    setNotifications(prev => [newNotif, ...prev]);

    // Send native push notification to browser if permitted
    await sendNativePushNotification(title, { body });

    // Broadcast to backend
    try {
      await authFetch('/api/notifications/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body })
      });
    } catch (_) {}

    addToast('info', title, body);
  }, [language, authFetch, addToast]);

  const claimReferralDailyMission = useCallback(async (missionId: string): Promise<boolean> => {
    const uid = currentUser?.id || activeUserIdRef.current;
    if (!uid) {
      addToast(
        'info',
        language === 'fr' ? 'Connexion requise' : 'Sign in required',
        language === 'fr'
          ? 'Connectez-vous ou créez votre compte pour réclamer vos récompenses de parrainage.'
          : 'Sign in or create an account to claim your referral rewards.'
      );
      setShowGoogleAuthModal(true);
      return false;
    }

    const mission = referralState.dailyMissions.find(m => m.id === missionId);
    if (!mission || !mission.isCompleted || mission.isClaimed) {
      return false;
    }

    try {
      const fiatAmt = mission.rewardFiat?.amount || 0;
      const fiatCurr = mission.rewardFiat?.currency || 'FCFA';
      const res = await authFetch('/api/pay/referral/claim-reward', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: uid,
          reward_type: 'daily_mission',
          mission_id: mission.id,
          mission_title: mission.title,
          currency: 'CTR',
          amount: mission.rewardCtr,
          fiat_amount: fiatAmt,
          fiat_currency: fiatCurr,
          memo: `Récompense Mission de Parrainage : ${mission.title}`
        })
      });
      const data = await res.json();
      if (data.success) {
        if (data.updated_balances) {
          setBalances(data.updated_balances);
          try {
            localStorage.setItem(`certified_user_balances_${uid}`, JSON.stringify(data.updated_balances));
          } catch (_) {}
        } else {
          setBalances(prev => prev.map(b => b.currency_code === 'CTR' ? { ...b, available_balance: (b.available_balance || 0) + mission.rewardCtr } : b));
        }

        if (data.transaction) {
          setTransactions(prev => [data.transaction, ...prev.filter(t => t.id !== data.transaction.id)]);
          try {
            const existingTxs = JSON.parse(localStorage.getItem(`certified_user_txs_${uid}`) || '[]');
            const deduped = [data.transaction, ...existingTxs.filter((t: any) => t?.id !== data.transaction.id)];
            localStorage.setItem(`certified_user_txs_${uid}`, JSON.stringify(deduped));
          } catch (_) {}
        }

        // Mark mission as claimed
        setReferralState(prev => {
          const updatedMissions = prev.dailyMissions.map(m => m.id === missionId ? { ...m, isClaimed: true } : m);
          const updatedEarnings = prev.totalEarningsCtr + mission.rewardCtr;
          return {
            ...prev,
            totalEarningsCtr: updatedEarnings,
            dailyMissions: updatedMissions
          };
        });

        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (_) {}

        const rewardSummary = fiatAmt > 0
          ? `+${mission.rewardCtr} CTR & +${fiatAmt.toLocaleString('fr-FR')} ${fiatCurr}`
          : `+${mission.rewardCtr} CTR`;
        addToast(
          'success',
          language === 'fr' ? 'Récompense Réclamée !' : 'Reward Claimed!',
          language === 'fr'
            ? `${rewardSummary} ont été crédités avec succès sur votre solde Pay Hub.`
            : `${rewardSummary} successfully credited to your Pay Hub balance.`
        );

        if (data.receipt) {
          setSelectedReceipt(data.receipt);
        }

        return true;
      } else {
        addToast('error', 'Erreur', data.error || 'Impossible de réclamer la récompense.');
        return false;
      }
    } catch (err: any) {
      addToast('error', 'Erreur', err.message);
      return false;
    }
  }, [referralState, currentUser?.id, authFetch, language, addToast]);

  const simulateFriendReferral = useCallback(async (friendName?: string) => {
    const uid = currentUser?.id || activeUserIdRef.current;
    if (!uid) {
      addToast(
        'info',
        language === 'fr' ? 'Connexion requise' : 'Sign in required',
        language === 'fr'
          ? 'Connectez-vous pour tester l’inscription d’un filleul sur votre compte.'
          : 'Sign in to test friend onboarding on your account.'
      );
      setShowGoogleAuthModal(true);
      return;
    }

    const friendId = `f_${Date.now()}`;
    const defaultName = friendName || `Ami Créateur ${Math.floor(100 + Math.random() * 900)}`;
    const friendCode = `CR-${Math.floor(1000 + Math.random() * 9000)}`;

    const newFriend: ReferredFriend = {
      id: friendId,
      name: defaultName,
      code: friendCode,
      date: new Date().toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US'),
      status: 'active_transactor',
      rewardEarnedCtr: 100,
      rewardEarnedFiat: '10 000 FCFA'
    };

    setReferralState(prev => {
      const newTotal = prev.totalFriendsInvited + 1;
      const tierCalc = computeTierProgress(newTotal);

      // Advance Mission 2 and Mission 3
      const updatedMissions = prev.dailyMissions.map(m => {
        if (m.type === 'invite_one') {
          const newCount = Math.min(m.targetCount, m.currentCount + 1);
          return { ...m, currentCount: newCount, isCompleted: newCount >= m.targetCount };
        }
        if (m.type === 'invite_three') {
          const newCount = Math.min(m.targetCount, m.currentCount + 1);
          return { ...m, currentCount: newCount, isCompleted: newCount >= m.targetCount };
        }
        return m;
      });

      return {
        ...prev,
        totalFriendsInvited: newTotal,
        tier: tierCalc.tier,
        tierProgress: tierCalc.tierProgress,
        nextTierTarget: tierCalc.nextTierTarget,
        dailyMissions: updatedMissions,
        recentReferrals: [newFriend, ...prev.recentReferrals]
      };
    });

    addToast(
      'success',
      language === 'fr' ? 'Nouveau Filleul Enregistré !' : 'New Referral Onboarded!',
      language === 'fr'
        ? `${defaultName} (${friendCode}) a rejoint votre réseau Certified. Vos missions ont progressé !`
        : `${defaultName} (${friendCode}) joined via your link. Missions updated!`
    );
  }, [currentUser?.id, language, addToast]);

  const recordShareAction = useCallback(() => {
    setReferralState(prev => {
      const updatedMissions = prev.dailyMissions.map(m => {
        if (m.type === 'share') {
          return { ...m, currentCount: 1, isCompleted: true };
        }
        return m;
      });
      return { ...prev, dailyMissions: updatedMissions };
    });
  }, []);

  const resetDailyMissions = useCallback(() => {
    const todayStr = new Date().toISOString().slice(0, 10);
    const refreshed = generateDailyMissions(todayStr);
    setReferralState(prev => ({
      ...prev,
      lastDailyReset: todayStr,
      dailyMissions: refreshed
    }));
    void dispatchReferralPushNotification(
      language === 'fr' ? '🎁 Nouvelles Missions 24H Activées !' : '🎁 New 24H Missions Activated!',
      language === 'fr'
        ? '3 nouvelles missions de parrainage ont été générées dans votre compte. Gagnez jusqu’à 425 CTR aujourd’hui.'
        : '3 fresh referral missions generated. Earn up to 425 CTR today.'
    );
  }, [dispatchReferralPushNotification, language]);

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        authInitialized,
        module,
        setModule: setModuleAndPersist,
        language,
        setLanguage,
        t,
        toasts,
        addToast,
        removeToast,
        showDataModal,
        setShowDataModal,
        showGoogleAuthModal,
        setShowGoogleAuthModal,
        showOfficialAgrementModal,
        setShowOfficialAgrementModal,
        showTutorialModal,
        setShowTutorialModal,
        showDesignSystemModal,
        setShowDesignSystemModal,
        tutorialStep,
        setTutorialStep,
        openTutorial,
        isWalkthroughActive,
        walkthroughStep,
        autoLaunchWalkthrough,
        startWalkthrough,
        stopWalkthrough,
        nextWalkthroughStep,
        prevWalkthroughStep,
        setTutorialStepAndWalkthrough,
        setAutoLaunchWalkthrough,
        isGeneratingChain,
        chainResult,
        generateOpportunityChain,
        generateAllSkillsTasks,
        exportChainExcel,
        allUsers,
        currentUser,
        sessionToken,
        authFetch,
        loginWithGoogle,
        loginWithEmailPassword,
    loginWithPin,
        switchUser,
        createCustomUser,
        logout,
        marketPhase,
        setMarketPhase: setMarketPhaseAndPersist,
        marketView,
        setMarketView: setMarketViewAndPersist,
        companies,
        sectors,
        countries,
        skillCategories,
        skills,
        tasks,
        problems,
        missions,
        selectedCompany,
        setSelectedCompany: setSelectedCompanyAndPersist,
        selectedSectorProduct,
        setSelectedSectorProduct,
        selectedSkill,
        setSelectedSkill: setSelectedSkillAndPersist,
        customDiscipline,
        setCustomDiscipline,
        generatedOpportunities,
        setGeneratedOpportunities,
        selectedOpportunity,
        setSelectedOpportunity: setSelectedOpportunityAndPersist,
        projectBrief,
        setProjectBrief,
        postStudioAsset,
        setPostStudioAsset,
        isGeneratingOpps,
        generateOpportunities,
        createCustomCompany,
        clearAllCompanies,
        loadProjectBrief,
        savePostStudioAsset,
        userDossiers,
        saveOpportunityAsDossier,
        createManualUserDossier,
        removeUserDossier,
        fetchUserDossiers,
        selectedUserDossier,
        setSelectedUserDossier,
        displayCurrency,
        setDisplayCurrency,
        formatMoney,
        convertAmountFromUsd,
        convertCurrency,
        formatCurrencyAmount,
        getTotalPortfolioInCurrency,
        payTab,
        setPayTab: setPayTabAndPersist,
        showPayHubTour: false,
        setShowPayHubTour: () => {},
        balances,
        isBalanceBlurred,
        setIsBalanceBlurred,
        toggleBalanceBlurred,
        moneticCreditXaf,
        currencies,
        transactions,
        selectedReceipt,
        setSelectedReceipt,
        refreshPayData,
        refillWallet,
        agentSalaryStatus,
        agentSalaryStatusError,
        refreshAgentSalaryStatus,
        claimAgentSalary,
        executeSwap,
        executeTransfer,
        depositMarketPayout,
        receivePhilanthropicDonation,
        activateJcnseke,
        isInfiniteUser,
        isCrossEnvConnected,
        lastSyncTime,
        userPaymentLinks,
        isGeneratingPaymentLink,
        generatePaymentLink,
        generate1000PaymentLink,
        claimPaymentLink,
        fetchUserPaymentLinks,
        fetchPaymentLinkDetails,
        pendingClaimToken,
        pendingClaimInfo,
        claimedReward,
        showClaimRewardModal,
        setShowClaimRewardModal,
        isAppUnlocked,
        unlockAppWithPassword,
        lockApp,
        isVerifyingSecurity,
        securityUnlockInfo,
        viewMode,
        setViewMode,
        referralState,
        dailyMissionsCountdown,
        claimReferralDailyMission,
        simulateFriendReferral,
        recordShareAction,
        resetDailyMissions,
        notifications,
        unreadNotificationsCount,
        showNotificationCenter,
        setShowNotificationCenter,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        dispatchReferralPushNotification
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};