import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { sanitizeEmailForDisplay } from '../../utils/sanitizeEmail.js';
import {
  Heart,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  Coins,
  FileText,
  UserCheck,
  UserPlus,
  LogIn,
  RefreshCw,
  Gift,
  Building,
  Globe2,
  AlertCircle,
  HelpCircle,
  Clock,
  Award
} from 'lucide-react';

export const PhilanthropicAidHub: React.FC = () => {
  const {
    currentUser,
    balances = [],
    currencies = [],
    receivePhilanthropicDonation,
    setSelectedReceipt,
    setPayTab,
    setShowGoogleAuthModal,
    login,
    register,
    addToast,
    language = 'fr'
  } = useApp() as any;

  const isFr = language === 'fr';

  // Form State
  const [selectedCurrency, setSelectedCurrency] = useState<string>('EUR');
  const [requestedAmount, setRequestedAmount] = useState<string>('250');
  const [selectedCause, setSelectedCause] = useState<string>('Soutien humanitaire & aide d’urgence');
  const [customCause, setCustomCause] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [latestDonationReceipt, setLatestDonationReceipt] = useState<any | null>(null);

  // In-Hub Auth State (for users not yet logged in)
  const [authMode, setAuthMode] = useState<'LOGIN' | 'REGISTER'>('REGISTER');
  const [authEmail, setAuthEmail] = useState<string>('');
  const [authPassword, setAuthPassword] = useState<string>('');
  const [authDisplayName, setAuthDisplayName] = useState<string>('');
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);

  // Quick preset amounts
  const presetAmounts = [50, 100, 250, 500, 1000, 2500, 5000];

  // Philanthropic causes
  const causesList = [
    { id: 'humanitaire', label: isFr ? 'Soutien humanitaire & secours d’urgence' : 'Humanitarian relief & emergency aid' },
    { id: 'sante', label: isFr ? 'Soins médicaux, santé & médicaments' : 'Medical care, health & prescriptions' },
    { id: 'alimentation', label: isFr ? 'Alimentation & produits de première nécessité' : 'Food security & essential supplies' },
    { id: 'education', label: isFr ? 'Éducation, fournitures scolaires & formation' : 'Education, school supplies & training' },
    { id: 'logement', label: isFr ? 'Logement, énergie & maintien du foyer' : 'Housing, utilities & shelter support' },
    { id: 'autre', label: isFr ? 'Autre projet d’entraide solidaire' : 'Other solidary mutual aid project' }
  ];

  // Currency options with metadata
  const supportedCurrencies = [
    { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺' },
    { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸' },
    { code: 'FCFA', symbol: 'FCFA', name: 'Franc CFA (XAF/XOF)', flag: '🇨🇲' },
    { code: 'GBP', symbol: '£', name: 'Livre Sterling', flag: '🇬🇧' },
    { code: 'CAD', symbol: 'C$', name: 'Dollar Canadien', flag: '🇨🇦' },
    { code: 'CHF', symbol: 'CHF', name: 'Franc Suisse', flag: '🇨🇭' },
    { code: 'CTR', symbol: 'CTR', name: 'Points Natifs Certified', flag: '🌟' }
  ];

  // Handle Quick Login
  const handleQuickLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail.trim() || !authPassword.trim()) {
      addToast('error', isFr ? 'Champs Incomplets' : 'Missing fields', isFr ? 'Veuillez saisir votre identifiant/email et mot de passe.' : 'Please enter your username/email and password.');
      return;
    }
    setIsAuthenticating(true);
    try {
      const ok = await login(authEmail.trim(), authPassword.trim());
      if (ok) {
        addToast('success', isFr ? 'Connexion Réussie' : 'Signed in', isFr ? 'Votre profil bénéficiaire est actif.' : 'Your beneficiary profile is active.');
      }
    } finally {
      setIsAuthenticating(false);
    }
  };

  // Handle Quick Register
  const handleQuickRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail.trim() || !authPassword.trim() || !authDisplayName.trim()) {
      addToast('error', isFr ? 'Champs Incomplets' : 'Missing fields', isFr ? 'Veuillez renseigner votre nom, email et mot de passe.' : 'Please enter name, email and password.');
      return;
    }
    setIsAuthenticating(true);
    try {
      const cleanUsername = authEmail.split('@')[0].replace(/[^a-zA-Z0-9._-]/g, '').toLowerCase() || 'beneficiaire';
      const ok = await register({
        username: cleanUsername,
        display_name: authDisplayName.trim(),
        email: authEmail.trim(),
        password: authPassword.trim()
      });
      if (ok) {
        addToast('success', isFr ? 'Compte Bénéficiaire Créé' : 'Account created', isFr ? 'Bienvenue ! Vous pouvez maintenant recevoir vos dons.' : 'Welcome! You can now receive donations.');
      }
    } finally {
      setIsAuthenticating(false);
    }
  };

  // One-click quick activation for instant test
  const handleActivateInstantAccount = async () => {
    setIsAuthenticating(true);
    try {
      const randId = Math.floor(1000 + Math.random() * 9000);
      const testEmail = `beneficiaire.${randId}@solidarite.org`;
      const ok = await register({
        username: `beneficiaire_${randId}`,
        display_name: `Bénéficiaire Solidaire #${randId}`,
        email: testEmail,
        password: 'Password123!'
      });
      if (ok) {
        addToast('success', isFr ? 'Compte Solidaire Activé' : 'Solidary account activated', isFr ? 'Profil configuré immédiatement pour recevoir vos dons.' : 'Profile ready to receive grants.');
      }
    } finally {
      setIsAuthenticating(false);
    }
  };

  // Handle Submit Donation Reception
  const handleReceiveDonation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      addToast('error', isFr ? 'Connexion requise' : 'Login required', isFr ? 'Veuillez vous connecter ou vous inscrire ci-dessus avant de recevoir votre don.' : 'Please sign in or register above before receiving your donation.');
      return;
    }

    const numericAmount = parseFloat(requestedAmount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      addToast('error', isFr ? 'Montant Invalide' : 'Invalid Amount', isFr ? 'Veuillez saisir un montant demandé strictement positif.' : 'Please enter a positive requested amount.');
      return;
    }

    const finalCause = customCause.trim() ? customCause.trim() : selectedCause;

    setIsSubmitting(true);
    try {
      const result = await receivePhilanthropicDonation(numericAmount, selectedCurrency, finalCause);
      if (result.success && result.receipt) {
        setLatestDonationReceipt(result.receipt);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Current balance for chosen currency
  const safeBalances = Array.isArray(balances) ? balances : [];
  const currentCurrencyBalance = safeBalances.find((b: any) => b?.currency_code === selectedCurrency)?.balance_formatted || '0.00';

  return (
    <div className="max-w-4xl mx-auto space-y-6 font-mono text-xs">
      {/* PHILANTHROPIC HERO BANNER */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#002470] via-[#0A3282] to-[#00184A] text-white p-6 sm:p-8 border-2 border-[#1E40AF] shadow-xl">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 backdrop-blur-xs border border-white/20 text-[10px] font-black uppercase tracking-widest text-emerald-300">
              <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse" />
              <span>{isFr ? "CERTIFIED-PAY • APPLICATION PHILANTHROPIQUE UNIVERSELLE" : "CERTIFIED-PAY • UNIVERSAL PHILANTHROPIC APPLICATION"}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-display font-black tracking-tight text-white uppercase">
              {isFr ? "Fonds Solidaire & Réception de Dons" : "Philanthropic Fund & Grant Reception"}
            </h1>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans font-medium">
              {isFr
                ? "Certi-Pay réinvente l'entraide financière : recevez directement et instantanément des dons sans aucuns frais sur votre compte dans la devise de votre choix, sécurisés par le protocole W3C Web Payments."
                : "Certi-Pay redefines financial mutual aid: receive instant fee-free philanthropic grants into your account in your chosen currency, backed by W3C Web Payments protocol."}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 shrink-0 flex flex-col items-center justify-center text-center space-y-1.5 min-w-[180px]">
            <Award className="w-8 h-8 text-amber-300" />
            <span className="text-[10px] uppercase font-black tracking-widest text-slate-300">
              {isFr ? "FRAIS PRÉLEVÉS" : "PLATFORM FEES"}
            </span>
            <div className="text-2xl font-display font-black text-emerald-400">0.00%</div>
            <span className="text-[9px] text-slate-300">
              {isFr ? "100% reversé au bénéficiaire" : "100% credited to beneficiary"}
            </span>
          </div>
        </div>

        {/* Global Key Metrics Bar */}
        <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-lg sm:text-xl font-display font-black text-white">142,500+ €</div>
            <div className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">{isFr ? "Dons alloués" : "Grants allocated"}</div>
          </div>
          <div>
            <div className="text-lg sm:text-xl font-display font-black text-emerald-300">0 ms</div>
            <div className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">{isFr ? "Délai de versement" : "Settlement delay"}</div>
          </div>
          <div>
            <div className="text-lg sm:text-xl font-display font-black text-amber-300">7 Devises</div>
            <div className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">{isFr ? "EUR, USD, FCFA..." : "Multi-currency"}</div>
          </div>
          <div>
            <div className="text-lg sm:text-xl font-display font-black text-sky-300">SHA-256</div>
            <div className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">{isFr ? "Reçu scellé W3C" : "W3C sealed receipt"}</div>
          </div>
        </div>
      </div>

      {/* SECTION 1: USER AUTHENTICATION / BENEFICIARY IDENTITY */}
      {!currentUser ? (
        <div className="bg-white border-2 border-[#CBD5E1] p-6 shadow-sm space-y-5">
          <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
            <div>
              <div className="flex items-center space-x-2 text-rose-600 font-black uppercase text-[11px] tracking-wider mb-1">
                <AlertCircle className="w-4 h-4" />
                <span>{isFr ? "ÉTAPE 1 : IDENTIFICATION OU CRÉATION DE COMPTE BÉNÉFICIAIRE" : "STEP 1: BENEFICIARY SIGN-IN OR REGISTRATION"}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-display font-black text-[#0F172A] uppercase">
                {isFr ? "Connectez-vous ou inscrivez-vous pour activer la réception" : "Sign in or register to unlock grant reception"}
              </h2>
              <p className="text-[#64748B] text-[11px] font-mono mt-0.5">
                {isFr
                  ? "Pour que le don vous soit immédiatement crédité en monnaie digitale, veuillez vous identifier ou ouvrir un compte bénéficiaire gratuit."
                  : "To have the donation instantly credited to your digital vault, please sign in or open a free beneficiary account."}
              </p>
            </div>

            <button
              onClick={handleActivateInstantAccount}
              disabled={isAuthenticating}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-300 font-bold uppercase tracking-wider text-[10px] cursor-pointer shrink-0 transition-all"
              title={isFr ? "Créer un profil instantané de test en 1 clic" : "Create instant test profile with 1 click"}
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isFr ? "Activation 1-Clic Démo" : "1-Click Instant Activation"}</span>
            </button>
          </div>

          {/* Toggle Login / Register */}
          <div className="flex items-center space-x-2 border-b border-[#E2E8F0] pb-3">
            <button
              type="button"
              onClick={() => setAuthMode('REGISTER')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 font-bold uppercase tracking-wider text-[11px] border cursor-pointer transition-all ${
                authMode === 'REGISTER'
                  ? 'bg-[#002470] text-white border-[#002470] shadow-xs'
                  : 'bg-[#F8FAFC] text-[#64748B] border-[#CBD5E1] hover:text-[#0F172A]'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>{isFr ? "Inscription Bénéficiaire (Gratuite)" : "Beneficiary Registration"}</span>
            </button>

            <button
              type="button"
              onClick={() => setAuthMode('LOGIN')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 font-bold uppercase tracking-wider text-[11px] border cursor-pointer transition-all ${
                authMode === 'LOGIN'
                  ? 'bg-[#002470] text-white border-[#002470] shadow-xs'
                  : 'bg-[#F8FAFC] text-[#64748B] border-[#CBD5E1] hover:text-[#0F172A]'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{isFr ? "Connexion au Compte" : "Sign In"}</span>
            </button>
          </div>

          {/* Form */}
          {authMode === 'REGISTER' ? (
            <form onSubmit={handleQuickRegister} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-[#64748B] mb-1">
                    {isFr ? "Nom complet ou Titre du Bénéficiaire :" : "Full Name / Beneficiary Title:"}
                  </label>
                  <input
                    type="text"
                    required
                    value={authDisplayName}
                    onChange={(e) => setAuthDisplayName(e.target.value)}
                    placeholder={isFr ? "ex: Marie Dubois / Association Solidarité" : "e.g. John Doe / Helping Hand"}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono text-[#0F172A] focus:bg-white focus:border-[#2563EB] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-[#64748B] mb-1">
                    {isFr ? "Adresse Email :" : "Email Address:"}
                  </label>
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="beneficiaire@exemple.org"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono text-[#0F172A] focus:bg-white focus:border-[#2563EB] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-[#64748B] mb-1">
                  {isFr ? "Mot de passe sécurisé :" : "Secure Password:"}
                </label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono text-[#0F172A] focus:bg-white focus:border-[#2563EB] outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isAuthenticating}
                  className="px-5 py-2.5 bg-[#002470] hover:bg-[#00184A] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer shadow-xs disabled:opacity-50"
                >
                  {isAuthenticating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <UserPlus className="w-3.5 h-3.5" />}
                  <span>{isFr ? "Créer mon Compte Bénéficiaire" : "Create Beneficiary Account"}</span>
                </button>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowGoogleAuthModal(true)}
                    className="px-3 py-2 bg-white hover:bg-slate-50 border border-[#CBD5E1] text-[#0F172A] font-bold text-[10px] uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer"
                  >
                    <span>{isFr ? "Ou via Google / Authentification avancée" : "Or via Google / Auth Modal"}</span>
                    <ArrowRight className="w-3 h-3 text-[#2563EB]" />
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <form onSubmit={handleQuickLogin} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-[#64748B] mb-1">
                    {isFr ? "Identifiant, Email ou Code (@user ou CR-XXXX) :" : "Username, Email or Code:"}
                  </label>
                  <input
                    type="text"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="alex.creator ou user@example.com"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono text-[#0F172A] focus:bg-white focus:border-[#2563EB] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-[#64748B] mb-1">
                    {isFr ? "Mot de passe :" : "Password:"}
                  </label>
                  <input
                    type="password"
                    required
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono text-[#0F172A] focus:bg-white focus:border-[#2563EB] outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="submit"
                  disabled={isAuthenticating}
                  className="px-5 py-2.5 bg-[#002470] hover:bg-[#00184A] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center space-x-2 cursor-pointer shadow-xs disabled:opacity-50"
                >
                  {isAuthenticating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <LogIn className="w-3.5 h-3.5" />}
                  <span>{isFr ? "Se Connecter" : "Sign In"}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      ) : (
        /* CONNECTED BENEFICIARY CARD */
        <div className="bg-[#EFF6FF] border-2 border-[#2563EB] p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5 min-w-0">
            <div className="w-12 h-12 bg-[#002470] border border-[#1E40AF] text-white flex items-center justify-center font-display font-black text-lg shrink-0 shadow-xs">
              {(currentUser.display_name || currentUser.username || 'B').charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                <span className="font-display font-black text-sm sm:text-base text-[#0F172A] uppercase">
                  {currentUser.display_name || currentUser.username}
                </span>
                <span className="px-2 py-0.5 bg-emerald-600 text-white font-mono text-[9px] font-black uppercase tracking-wider">
                  BÉNÉFICIAIRE CERTIFIÉ • ÉLIGIBLE
                </span>
              </div>
              <div className="text-[11px] text-[#64748B] flex items-center space-x-2 mt-0.5">
                <span className="font-bold text-[#002470]">@{currentUser.username}</span>
                <span>•</span>
                <span>Code : <strong>{currentUser.code || 'CR-8842'}</strong></span>
                <span>•</span>
                <span>{sanitizeEmailForDisplay(currentUser.email)}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 shrink-0 self-end sm:self-center">
            <div className="text-right">
              <div className="text-[9px] font-bold text-[#64748B] uppercase">{isFr ? "Solde actuel" : "Current Balance"}</div>
              <div className="text-sm font-display font-black text-[#0F172A]">
                {currentCurrencyBalance} {selectedCurrency}
              </div>
            </div>

            <button
              onClick={() => setShowGoogleAuthModal(true)}
              className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#0F172A] border border-[#CBD5E1] text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all"
            >
              {isFr ? "Changer de profil" : "Switch profile"}
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: FORMULAIRE DE RÉCEPTION DE DONS */}
      <div className="bg-white border-2 border-[#CBD5E1] p-6 shadow-md space-y-6">
        <div className="border-b border-[#E2E8F0] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2 text-[#002470] font-black text-xs uppercase tracking-wider mb-1">
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span>{isFr ? "FORMULAIRE OFFICIEL DE RÉCEPTION DE DONS" : "OFFICIAL DONATION RECEPTION FORM"}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-black text-[#0F172A] uppercase">
              {isFr ? "Demande de Dotation Philanthropique Immédiate" : "Instant Philanthropic Grant Request"}
            </h2>
            <p className="text-[#64748B] text-[11px] mt-0.5">
              {isFr
                ? "Sélectionnez votre devise monétaire et le montant souhaité. Le montant est immédiatement crédité sur votre compte sans délai et sans frais."
                : "Select your currency and desired amount. The amount is immediately credited to your account with zero delay and zero fees."}
            </p>
          </div>

          <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-emerald-50 border border-emerald-300 text-emerald-800 text-[10px] font-bold uppercase tracking-wider shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>{isFr ? "Crédit Immédiat Garanti" : "Guaranteed Instant Credit"}</span>
          </div>
        </div>

        <form onSubmit={handleReceiveDonation} className="space-y-6">
          {/* FIELD 1: DEVISE MONÉTAIRE */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="select-currency" className="block text-xs uppercase font-black text-[#0F172A]">
                1. {isFr ? "Devise monétaire :" : "Monetary Currency:"}
              </label>
              <span className="text-[10px] text-[#64748B] font-mono">
                {isFr ? "Devise choisie :" : "Selected:"} <strong className="text-[#002470]">{selectedCurrency}</strong>
              </span>
            </div>

            {/* Currency Selector Dropdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <select
                  id="select-currency"
                  value={selectedCurrency}
                  onChange={(e) => setSelectedCurrency(e.target.value)}
                  className="w-full px-3.5 py-3 bg-[#F8FAFC] border-2 border-[#CBD5E1] focus:border-[#002470] focus:bg-white text-sm font-mono font-bold text-[#0F172A] outline-none cursor-pointer"
                >
                  {supportedCurrencies.map(curr => (
                    <option key={curr.code} value={curr.code}>
                      {curr.flag} {curr.code} — {curr.name} ({curr.symbol})
                    </option>
                  ))}
                </select>
              </div>

              {/* Quick Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                {['EUR', 'USD', 'FCFA', 'GBP'].map(code => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setSelectedCurrency(code)}
                    className={`px-2.5 py-2.5 text-xs font-mono font-black border cursor-pointer transition-all shrink-0 ${
                      selectedCurrency === code
                        ? 'bg-[#002470] text-white border-[#002470]'
                        : 'bg-white hover:bg-slate-100 text-[#0F172A] border-[#CBD5E1]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* FIELD 2: MONTANT DEMANDÉ */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="input-amount" className="block text-xs uppercase font-black text-[#0F172A]">
                2. {isFr ? "Montant demandé :" : "Requested Amount:"}
              </label>
              <span className="text-[10px] text-[#64748B] font-mono">
                {isFr ? "Montant net qui sera crédité :" : "Net credited amount:"}{' '}
                <strong className="text-emerald-600 text-sm">{requestedAmount || '0'} {selectedCurrency}</strong>
              </span>
            </div>

            {/* Input with Currency Prefix */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-base font-display font-black text-[#002470]">
                {supportedCurrencies.find(c => c.code === selectedCurrency)?.symbol || selectedCurrency}
              </div>
              <input
                id="input-amount"
                type="number"
                min="1"
                step="any"
                required
                value={requestedAmount}
                onChange={(e) => setRequestedAmount(e.target.value)}
                placeholder="500"
                className="w-full pl-12 pr-24 py-3 bg-[#F8FAFC] border-2 border-[#CBD5E1] focus:border-[#002470] focus:bg-white text-xl sm:text-2xl font-display font-black text-[#0F172A] outline-none"
              />
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-xs font-mono font-black text-[#64748B] uppercase">
                {selectedCurrency}
              </div>
            </div>

            {/* Quick preset amount chips */}
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <span className="text-[10px] text-[#64748B] font-bold uppercase mr-1">
                {isFr ? "Préréglages :" : "Presets:"}
              </span>
              {presetAmounts.map(amt => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setRequestedAmount(amt.toString())}
                  className={`px-2.5 py-1 text-[11px] font-mono font-bold border cursor-pointer transition-all ${
                    requestedAmount === amt.toString()
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-[#F8FAFC] hover:bg-[#E2E8F0] text-[#0F172A] border-[#CBD5E1]'
                  }`}
                >
                  +{amt.toLocaleString()} {selectedCurrency}
                </button>
              ))}
            </div>
          </div>

          {/* FIELD 3: MOTIF DU SOUTIEN / CAUSE (OPTIONNEL) */}
          <div className="space-y-2">
            <label className="block text-xs uppercase font-black text-[#0F172A]">
              3. {isFr ? "Motif de l'aide solidaire (Optionnel) :" : "Purpose / Cause (Optional):"}
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {causesList.map(cause => (
                <button
                  key={cause.id}
                  type="button"
                  onClick={() => {
                    setSelectedCause(cause.label);
                    setCustomCause('');
                  }}
                  className={`p-2.5 text-left border cursor-pointer transition-all text-[11px] font-medium ${
                    selectedCause === cause.label && !customCause
                      ? 'bg-[#EFF6FF] border-[#2563EB] text-[#1E40AF] font-bold shadow-2xs'
                      : 'bg-white hover:bg-slate-50 border-[#CBD5E1] text-[#334155]'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className={`w-2 h-2 rounded-full ${selectedCause === cause.label && !customCause ? 'bg-[#2563EB]' : 'bg-slate-300'}`} />
                    <span>{cause.label}</span>
                  </div>
                </button>
              ))}
            </div>

            <input
              type="text"
              value={customCause}
              onChange={(e) => {
                setCustomCause(e.target.value);
                if (e.target.value.trim()) setSelectedCause(e.target.value.trim());
              }}
              placeholder={isFr ? "Ou précisez un autre motif d'entraide personnalisé..." : "Or type a custom mutual aid reason..."}
              className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono text-[#0F172A] focus:bg-white focus:border-[#002470] outline-none mt-1"
            />
          </div>

          {/* RECAP & CONFIRMATION BOX */}
          <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#64748B] uppercase font-bold">{isFr ? "Montant net alloué :" : "Allocated grant:"}</span>
              <span className="font-display font-black text-base text-[#002470]">{requestedAmount || '0'} {selectedCurrency}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#64748B] uppercase font-bold">{isFr ? "Frais de transaction :" : "Transaction fee:"}</span>
              <span className="font-bold text-emerald-600">0.00 {selectedCurrency} (0.00% Frais Offerts)</span>
            </div>
            <div className="flex items-center justify-between text-xs border-t border-[#E2E8F0] pt-2">
              <span className="text-[#0F172A] uppercase font-black">{isFr ? "Crédit immédiat sur solde :" : "Immediate vault credit:"}</span>
              <span className="font-display font-black text-lg text-emerald-600">+{requestedAmount || '0'} {selectedCurrency}</span>
            </div>
          </div>

          {/* PRIMARY SUBMISSION BUTTON: "RECEVOIR" */}
          <button
            type="submit"
            id="btn-receive-philanthropic-donation"
            disabled={isSubmitting || !currentUser}
            className={`w-full py-4 px-6 text-white font-mono font-black text-sm sm:text-base uppercase tracking-wider flex items-center justify-center space-x-3 cursor-pointer shadow-lg transition-all ${
              !currentUser
                ? 'bg-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-[#002470] via-[#0D47A1] to-[#1565C0] hover:from-[#00184A] hover:to-[#0D47A1] active:scale-[0.99]'
            }`}
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-5 h-5 text-white animate-spin" />
                <span>{isFr ? "Crédit du don en cours..." : "Crediting donation..."}</span>
              </>
            ) : (
              <>
                <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
                <span>{isFr ? "Recevoir le don sur mon compte" : "Receive Grant into my Account"}</span>
                <ArrowRight className="w-5 h-5 text-white" />
              </>
            )}
          </button>

          {!currentUser && (
            <div className="text-center text-[11px] text-rose-600 font-bold uppercase">
              {isFr ? "⚠️ Veuillez vous connecter ou vous inscrire ci-dessus pour activer ce bouton" : "⚠️ Please sign in or register above to activate this button"}
            </div>
          )}
        </form>
      </div>

      {/* LATEST DONATION SUCCESS CARD */}
      {latestDonationReceipt && (
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-500 p-6 shadow-md space-y-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-emerald-600 text-white flex items-center justify-center rounded-full shrink-0 shadow-xs">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800">
                  {isFr ? "TRANSACTION CONFIRMÉE AVEC SUCCÈS" : "TRANSACTION SUCCESSFULLY CONFIRMED"}
                </span>
                <h3 className="text-lg font-display font-black text-emerald-950 uppercase">
                  {isFr ? "Don Philanthropique Reçu sur Votre Compte" : "Philanthropic Grant Credited to Vault"}
                </h3>
              </div>
            </div>

            <button
              onClick={() => setLatestDonationReceipt(null)}
              className="text-emerald-800 hover:text-emerald-950 text-xs font-bold uppercase cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="bg-white p-4 border border-emerald-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <span className="text-[9px] uppercase font-bold text-[#64748B]">{isFr ? "Montant crédité" : "Credited amount"}</span>
              <div className="text-lg font-display font-black text-emerald-600">
                +{latestDonationReceipt.source_amount || requestedAmount} {latestDonationReceipt.source_currency || selectedCurrency}
              </div>
            </div>
            <div>
              <span className="text-[9px] uppercase font-bold text-[#64748B]">{isFr ? "Émetteur du don" : "Donor foundation"}</span>
              <div className="font-bold text-[#0F172A]">{latestDonationReceipt.sender_label || "Fonds Philanthropique Certi-Pay"}</div>
            </div>
            <div>
              <span className="text-[9px] uppercase font-bold text-[#64748B]">{isFr ? "Reçu Officiel SHA-256" : "Official SHA-256 Receipt"}</span>
              <div className="font-mono text-[10px] text-[#2563EB] truncate">
                {latestDonationReceipt.receipt_id || latestDonationReceipt.invoice_number || "DON-PHIL-CERTIFIED"}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
            <button
              onClick={() => setSelectedReceipt(latestDonationReceipt)}
              className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{isFr ? "Ouvrir le Reçu Cryptographique Scellé" : "Open Sealed Receipt"}</span>
            </button>

            <button
              onClick={() => setPayTab('profile')}
              className="px-4 py-2 bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-400 font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <span>{isFr ? "Voir mon Coffre Multi-Devises" : "View Multi-Currency Vault"}</span>
              <ArrowRight className="w-3 h-3 text-emerald-700" />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 4: PHILANTHROPIC CHARTER & COMPLIANCE */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-[#CBD5E1] p-4 space-y-1.5">
          <div className="flex items-center space-x-2 text-[#002470] font-bold uppercase text-[11px]">
            <OfficialCertificationBadge size="xs" />
            <span>{isFr ? "Zéro Commission" : "Zero Commission"}</span>
          </div>
          <p className="text-[10px] text-[#64748B] leading-relaxed">
            {isFr
              ? "Aucune commission n'est prélevée sur les dons reçus. La totalité de la dotation est créditée directement au bénéficiaire."
              : "Zero commission is deducted. 100% of the philanthropic grant is credited directly to the beneficiary."}
          </p>
        </div>

        <div className="bg-white border border-[#CBD5E1] p-4 space-y-1.5">
          <div className="flex items-center space-x-2 text-[#002470] font-bold uppercase text-[11px]">
            <Globe2 className="w-4 h-4 text-[#2563EB]" />
            <span>{isFr ? "Standard W3C Web Payments" : "W3C Web Payments"}</span>
          </div>
          <p className="text-[10px] text-[#64748B] leading-relaxed">
            {isFr
              ? "Conforme au standard international W3C Web Payments. Vos fonds sont utilisables pour des achats sur les sites marchands ou des transferts P2P."
              : "Compliant with W3C Web Payments. Funds are immediately spendable across merchant stores or via P2P transfers."}
          </p>
        </div>

        <div className="bg-white border border-[#CBD5E1] p-4 space-y-1.5">
          <div className="flex items-center space-x-2 text-[#002470] font-bold uppercase text-[11px]">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{isFr ? "Traçabilité & Reçu Scellé" : "Sealed Audit Trail"}</span>
          </div>
          <p className="text-[10px] text-[#64748B] leading-relaxed">
            {isFr
              ? "Chaque versement génère une signature cryptographique SHA-256 et un reçu officiel immuable conforme aux normes d'audit."
              : "Every disbursement generates a SHA-256 cryptographic signature and an immutable official audit receipt."}
          </p>
        </div>
      </div>
    </div>
  );
};
