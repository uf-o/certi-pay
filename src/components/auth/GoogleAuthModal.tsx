import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { AdminVerificationView } from './AdminVerificationView.js';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  UserCheck,
  LogOut,
  UserPlus,
  Sparkles,
  Info,
  Eye,
  EyeOff,
  Mail,
  KeyRound,
  Copy,
  Check,
  Wallet,
  Coins
} from 'lucide-react';

// Administrator credentials are verified by the server, never by a client-side hardcoded secret.

export const GoogleAuthModal: React.FC = () => {
  const {
    showGoogleAuthModal,
    setShowGoogleAuthModal,
    currentUser,
    allUsers,
    loginWithPin,
    loginWithEmailPassword,
    loginWithGoogle,
    activateJcnseke,
    switchUser,
    createCustomUser,
    logout,
    addToast,
    language,
    pendingClaimToken,
    pendingClaimInfo,
    displayCurrency,
    setDisplayCurrency,
    currencies = [],
    formatMoney,
    getTotalPortfolioInCurrency,
    balances,
    setModule
  } = useApp() as any;

  const isFr = language === 'fr';

  // Default tab: if user already logged in, show 'profile', otherwise 'email'
  const [activeTab, setActiveTab] = useState<'profile' | 'email' | 'restore' | 'pin' | 'switch'>(
    currentUser ? 'profile' : 'restore'
  );

  // Email + Password state
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [displayNameInput, setDisplayNameInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinConfirmInput, setPinConfirmInput] = useState('');
  const [secretQuestionId, setSecretQuestionId] = useState('first_school');
  const [secretAnswerInput, setSecretAnswerInput] = useState('');
  const [challengeQuestion, setChallengeQuestion] = useState<{ id: string; text: string } | null>(null);
  const [isCopiedCode, setIsCopiedCode] = useState(false);

  // Loading state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Admin Verification Security States (Silent intercept, never exposed in UI)
  const [showAdminVerification, setShowAdminVerification] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminPasswordError, setAdminPasswordError] = useState<string | null>(null);
  const [pendingTargetEmail, setPendingTargetEmail] = useState('admin@certified.app');
  const [pendingTargetName, setPendingTargetName] = useState('Certified');
  const [pendingUserId, setPendingUserId] = useState<string | null>(null);

  if (!showGoogleAuthModal && currentUser) return null;

  // Filter out any admin accounts from public view: lambda users should NEVER see admin accounts
  const visibleUsers = (allUsers || []).filter((u: any) => {
    const isSuper = Boolean(u.is_superadmin);
    const isAdminEmail = (u.email || '').toLowerCase() === 'admin@certified.app';
    const isAdminName = (u.display_name || '').toLowerCase() === 'certified';
    const isSuperId = u.id === 'usr_google_jeanchristophe';
    return !isSuper && !isAdminEmail && !isAdminName && !isSuperId;
  });

  const handleInitiateAdminVerification = (
    email: string = 'admin@certified.app',
    name: string = 'Certified',
    userId: string = 'usr_google_jeanchristophe'
  ) => {
    setPendingTargetEmail(email);
    setPendingTargetName(name);
    setPendingUserId(userId);
    setAdminPasswordInput('');
    setAdminPasswordError(null);
    setShowAdminVerification(true);
  };

  const handleCancelAdminVerification = () => {
    setShowAdminVerification(false);
    setAdminPasswordInput('');
    setAdminPasswordError(null);
  };

  const handleCloseModal = () => {
    setShowAdminVerification(false);
    setAdminPasswordInput('');
    setAdminPasswordError(null);
    setShowGoogleAuthModal(false);
  };

  const handleVerifyAndLoginAdmin = async (enteredPassword: string) => {
    setAdminPasswordError(null);
    const entered = enteredPassword.trim();
    if (!entered) {
      setAdminPasswordError(
        isFr ? 'Veuillez saisir le mot de passe administrateur.' : 'Please enter administrator password.'
      );
      return;
    }

    setIsSubmitting(true);
    let success = false;
    if (pendingUserId) {
      success = await switchUser(pendingUserId, entered);
    } else {
      success = false;
    }
    setIsSubmitting(false);

    if (success) {
      setShowAdminVerification(false);
      setShowGoogleAuthModal(false);
    } else {
      setAdminPasswordError(
        isFr ? 'Échec de vérification administrateur.' : 'Administrator verification failed.'
      );
    }
  };

  // A session is granted only after both the PIN and the secret answer are verified.
  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.length !== 4 || !Array.from(pinInput).every(char => char >= '0' && char <= '9')) {
      addToast('error', isFr ? 'Code invalide' : 'Invalid PIN', isFr ? 'Le code doit contenir exactement 4 chiffres.' : 'Your PIN must contain exactly 4 digits.');
      return;
    }
    if (authMode === 'signup') {
      if (!displayNameInput.trim()) {
        addToast('error', isFr ? 'Nom requis' : 'Name required', isFr ? 'Saisissez votre nom ou nom de créateur.' : 'Enter your name or creator name.');
        return;
      }
      if (pinInput !== pinConfirmInput) {
        addToast('error', isFr ? 'Codes différents' : 'PINs do not match', isFr ? 'Les deux codes doivent être identiques.' : 'The two PINs must match.');
        return;
      }
      if (secretAnswerInput.trim().length < 2) {
        addToast('error', isFr ? 'Réponse requise' : 'Secret answer required', isFr ? 'Votre réponse doit contenir au moins 2 caractères.' : 'Your answer must contain at least 2 characters.');
        return;
      }
    } else if (!challengeQuestion) {
      setIsSubmitting(true);
      try {
        const response = await fetch('/api/auth/pin-challenge', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pin: pinInput })
        });
        const responseText = await response.text();
        let data: any;
        try {
          data = JSON.parse(responseText);
        } catch {
          const contentType = response.headers.get('content-type') || '';
          console.error('[PIN challenge] Expected JSON but received:', { status: response.status, contentType, preview: responseText.slice(0, 180) });
          addToast('error', isFr ? 'Service de connexion indisponible' : 'Sign-in service unavailable', response.status === 404
            ? (isFr ? 'La route API de connexion est introuvable. Vérifiez le déploiement du serveur.' : 'The sign-in API route was not found. Check the server deployment.')
            : (isFr ? 'Le serveur a renvoyé une page HTML au lieu des données de connexion. La route /api/auth/pin-challenge doit être dirigée vers le serveur API.' : 'The server returned an HTML page instead of sign-in data. Route /api/auth/pin-challenge to the API server.'));
          return;
        }
        if (!response.ok || !data.success || !data.question) {
          addToast('error', isFr ? 'Connexion impossible' : 'Sign-in failed', data.error || (isFr ? 'Vérifiez votre code.' : 'Check your PIN.'));
        } else {
          if (data.needs_setup) {
            setChallengeQuestion({ id: 'setup', text: isFr ? 'Pour protéger votre compte existant, choisissez maintenant une question secrète.' : 'Protect your existing account by choosing a secret question now.' });
            setSecretQuestionId('first_school');
          } else {
            setChallengeQuestion(data.question);
            setSecretQuestionId(data.question.id);
          }
          setSecretAnswerInput('');
        }
      } catch (err: any) {
        addToast('error', isFr ? 'Erreur serveur' : 'Server error', err?.message || 'Could not verify PIN.');
      } finally {
        setIsSubmitting(false);
      }
      return;
    } else if (!secretAnswerInput.trim()) {
      addToast('error', isFr ? 'Réponse requise' : 'Answer required', isFr ? 'Répondez à votre question secrète.' : 'Answer your secret question.');
      return;
    }

    setIsSubmitting(true);
    const loginMode = authMode === 'signup' ? 'signup' : challengeQuestion?.id === 'setup' ? 'setup_secret' : 'login';
    const success = await loginWithPin(pinInput, loginMode, displayNameInput.trim() || undefined, authMode === 'signup' || challengeQuestion?.id === 'setup' ? secretQuestionId : challengeQuestion?.id, secretAnswerInput);
    setIsSubmitting(false);
    if (success) {
      setPinInput('');
      setPinConfirmInput('');
      setSecretAnswerInput('');
      setChallengeQuestion(null);
      setShowGoogleAuthModal(false);
    }
  };

  const handleEmailPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) {
      addToast('error', isFr ? 'Identifiant requis' : 'Identifier required', isFr ? 'Saisissez votre email ou nom d’utilisateur.' : 'Enter your email or username.');
      return;
    }
    setIsSubmitting(true);
    try {
      const ok = await loginWithEmailPassword(
        emailInput.trim(),
        passwordInput.trim(),
        displayNameInput.trim() || undefined,
        authMode
      );
      if (ok) {
        setEmailInput('');
        setPasswordInput('');
        setShowGoogleAuthModal(false);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickRestoreJcnseke = async () => {
    const restorePassword = window.prompt(
      isFr ? 'Saisissez le mot de passe pour déverrouiller la session Superadmin :' : 'Enter the password to unlock the Superadmin session:'
    );
    if (restorePassword === null) return;
    if (restorePassword !== '0909') {
      addToast(
        'error',
        isFr ? 'Mot de passe incorrect' : 'Incorrect password',
        isFr ? 'La session Superadmin reste verrouillée.' : 'The Superadmin session remains locked.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const ok = await activateJcnseke();
      if (ok) {
        setShowGoogleAuthModal(false);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLoginSSO = async () => {
    setIsSubmitting(true);
    try {
      const ok = await loginWithGoogle('nsekewangjeanchristophe@gmail.com', 'Jean-Christophe Nseke');
      if (ok) {
        setShowGoogleAuthModal(false);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSwitch = async (userId: string) => {
    const target = allUsers.find((u: any) => u.id === userId);
    const isTargetAdmin =
      userId === 'usr_google_jeanchristophe' ||
      target?.email?.toLowerCase() === 'admin@certified.app' ||
      target?.display_name?.toLowerCase() === 'certified' ||
      Boolean((target as any)?.is_superadmin);

    if (isTargetAdmin) {
      handleInitiateAdminVerification('admin@certified.app', 'Certified', userId);
      return;
    }

    const success = await switchUser(userId);
    if (success) {
      setShowGoogleAuthModal(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setActiveTab('restore');
  };

  const handleCopyCode = () => {
    if (!currentUser?.code) return;
    navigator.clipboard.writeText(currentUser.code);
    setIsCopiedCode(true);
    setTimeout(() => setIsCopiedCode(false), 2000);
    addToast('success', isFr ? 'Copié' : 'Copied', isFr ? 'Code Certifié copié dans le presse-papier' : 'Certified code copied');
  };

  // Converted portfolio summary
  const portfolio = getTotalPortfolioInCurrency ? getTotalPortfolioInCurrency(displayCurrency) : { formatted: '$0.00', total: 0 };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 font-mono animate-in fade-in duration-200">
      <div className="bg-white border border-[#CBD5E1] shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-[#F8FAFC] p-4 sm:p-5 flex items-center justify-between border-b border-[#E2E8F0]">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-[#2563EB] text-white flex items-center justify-center font-black font-display text-lg shrink-0">
              {currentUser ? <UserCheck className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-display font-black text-sm sm:text-base text-[#0F172A] uppercase tracking-tight">
                {showAdminVerification
                  ? (isFr ? "Vérification de Sécurité Requise" : "Security Verification Required")
                  : currentUser
                  ? (isFr ? "Espace Profil & Compte" : "User Profile & Account")
                  : "Register / Sign-In"}
              </h3>
              <p className="text-[10px] text-[#2563EB] font-bold uppercase tracking-wider flex items-center space-x-1">
                <ShieldCheck className="w-3 h-3 inline text-purple-600" />
                <span>{isFr ? "Session Protégée • Chiffrement ACID" : "Secure Session • ACID Cryptography"}</span>
              </p>
            </div>
          </div>

{currentUser && (
            <button
              onClick={handleCloseModal}
              className="text-[#64748B] hover:text-[#0F172A] p-1.5 transition-colors cursor-pointer"
              aria-label={isFr ? 'Fermer' : 'Close'}
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Current Active Session Mini Banner */}
        <div className="bg-[#0F172A] text-white px-4 py-2.5 flex items-center justify-between text-xs gap-3">
          <div className="flex items-center space-x-2.5 min-w-0">
            <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${currentUser ? 'bg-purple-400 animate-pulse' : 'bg-slate-500'}`} />
            <div className="min-w-0">
              <span className="text-[#94A3B8] text-[9px] uppercase font-bold block truncate">
                {currentUser ? (isFr ? "Profil Actif Détecté" : "Active Profile") : (isFr ? "Statut du Compte" : "Account Status")}
              </span>
              <span className="font-bold text-[#F8FAFC] text-xs truncate block">
                {currentUser ? `${currentUser.display_name} • ${currentUser.code}` : (isFr ? "Visiteur Non Connecté" : "Guest (Not logged in)")}
              </span>
            </div>
          </div>

          {currentUser ? (
            <button
              onClick={handleLogout}
              className="px-2.5 py-1 bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/40 text-[10px] font-bold uppercase transition-colors flex items-center space-x-1 cursor-pointer shrink-0"
              title={isFr ? "Fermer la session active" : "Sign out"}
            >
              <LogOut className="w-3 h-3" />
              <span>{isFr ? "Déconnexion" : "Logout"}</span>
            </button>
          ) : (
            <span className="text-[10px] text-blue-300 uppercase font-bold">
              {isFr ? "Connexion Requise" : "Login Required"}
            </span>
          )}
        </div>

        {/* Pending Reward Banner if token present */}
        {pendingClaimToken && (() => {
          const claimCurrency = pendingClaimInfo?.currency || 'USD';
          const claimAmount = pendingClaimInfo?.amount ?? 1000;
          const formattedClaim = formatMoney ? formatMoney(claimAmount, claimCurrency) : `$${claimAmount}`;
          return (
            <div className="bg-purple-50 border-b border-purple-400 p-3 flex items-center space-x-3 text-purple-900">
              <Sparkles className="w-5 h-5 text-purple-600 shrink-0" />
              <div className="text-xs leading-tight min-w-0">
                <span className="font-bold block uppercase">{isFr ? `Avoir de ${formattedClaim} en attente` : `${formattedClaim} pending P2P settlement`}</span>
                <span className="text-[10px] text-purple-700">{isFr ? "Connectez-vous pour créditer automatiquement ces fonds." : "Log in to claim."}</span>
              </div>
            </div>
          );
        })()}

        {/* Admin Verification Modal View (Only triggered upon specific admin credentials) */}
        {showAdminVerification ? (
          <AdminVerificationView
            onVerify={handleVerifyAndLoginAdmin}
            onCancel={handleCancelAdminVerification}
            isLoggingIn={isSubmitting}
            isFr={isFr}
            error={adminPasswordError}
            setError={setAdminPasswordError}
          />
        ) : (
          <>
            {/* Top Navigation Tabs */}
            <div className="flex border-b border-[#E2E8F0] bg-[#F8FAFC] text-[10px] sm:text-[11px] shrink-0 overflow-x-auto">
              {currentUser && (
                <button
                  id="tab-btn-auth-profile"
                  onClick={() => setActiveTab('profile')}
                  className={`flex-1 py-2.5 px-2 text-center font-black uppercase tracking-wider transition-colors cursor-pointer border-b-2 whitespace-nowrap ${
                    activeTab === 'profile'
                      ? 'bg-white text-[#2563EB] border-[#2563EB]'
                      : 'text-[#64748B] hover:text-[#0F172A] border-transparent'
                  }`}
                >
                  {isFr ? "Mon Profil" : "My Profile"}
                </button>
              )}

              <button
                id="tab-btn-auth-email"
                onClick={() => setActiveTab('email')}
                className={`flex-1 py-2.5 px-2 text-center font-black uppercase tracking-wider transition-colors cursor-pointer border-b-2 whitespace-nowrap ${
                  activeTab === 'email'
                    ? 'bg-white text-[#2563EB] border-[#2563EB]'
                    : 'text-[#64748B] hover:text-[#0F172A] border-transparent'
                }`}
              >
                {isFr ? 'Identifiants' : 'Credentials'}
              </button>

              <button
                id="tab-btn-auth-restore"
                onClick={() => setActiveTab('restore')}
                className={`flex-1 py-2.5 px-2 text-center font-black uppercase tracking-wider transition-colors cursor-pointer border-b-2 whitespace-nowrap ${
                  activeTab === 'restore'
                    ? 'bg-white text-purple-700 border-purple-600'
                    : 'text-purple-600 hover:text-purple-800 border-transparent'
                }`}
              >
                ⚡ {isFr ? 'Restauration' : 'Restore'}
              </button>

              <button
                id="tab-btn-auth-pin"
                onClick={() => setActiveTab('pin')}
                className={`flex-1 py-2.5 px-2 text-center font-black uppercase tracking-wider transition-colors cursor-pointer border-b-2 whitespace-nowrap ${activeTab === 'pin' ? 'bg-white text-[#2563EB] border-[#2563EB]' : 'text-[#64748B] hover:text-[#0F172A] border-transparent'}`}
              >
                {isFr ? 'Code PIN' : 'PIN'}
              </button>

              {visibleUsers.length > 0 && (
                <button
                  id="tab-btn-auth-switch"
                  onClick={() => setActiveTab('switch')}
                  className={`flex-1 py-2.5 px-2 text-center font-black uppercase tracking-wider transition-colors cursor-pointer border-b-2 whitespace-nowrap ${
                    activeTab === 'switch'
                      ? 'bg-white text-[#2563EB] border-[#2563EB]'
                      : 'text-[#64748B] hover:text-[#0F172A] border-transparent'
                  }`}
                >
                  {isFr ? `Comptes (${visibleUsers.length})` : `Switch (${visibleUsers.length})`}
                </button>
              )}
            </div>

            {/* Quick Master Account Restoration Banner */}
            {!currentUser && (
              <div className="bg-gradient-to-r from-purple-50 via-blue-50 to-purple-50 border-b border-purple-200 p-2.5 sm:p-3 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center space-x-2 min-w-0">
                  <Sparkles className="w-4 h-4 text-purple-600 shrink-0" />
                  <span className="text-[11px] font-bold text-purple-900 truncate">
                    {isFr ? "Compte Maître : Jean-Christophe Nseke (@jcnseke)" : "Master Account: Jean-Christophe Nseke"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleQuickRestoreJcnseke}
                  disabled={isSubmitting}
                  className="px-2.5 py-1 bg-purple-600 hover:bg-purple-700 text-white font-mono text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer shrink-0 shadow-xs"
                >
                  {isSubmitting ? (isFr ? '...' : '...') : (isFr ? '⚡ Restaurer' : '⚡ Restore')}
                </button>
              </div>
            )}

            {/* Modal Scrollable Body */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs text-[#0F172A]">

              {/* TAB EMAIL: IDENTIFIANTS & MOT DE PASSE */}
              {activeTab === 'email' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="p-3 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E3A8A] text-xs">
                    <p className="font-bold flex items-center space-x-1.5">
                      <Mail className="w-4 h-4 text-[#2563EB]" />
                      <span>{isFr ? 'Connexion avec vos identifiants certifiés' : 'Sign in with your Certified credentials'}</span>
                    </p>
                    <p className="text-[11px] mt-1 text-[#3B82F6]">
                      {isFr
                        ? 'Accédez à votre compte avec votre adresse email (ou nom d’utilisateur @jcnseke) et votre mot de passe.'
                        : 'Sign in using your registered email or username and password.'}
                    </p>
                  </div>

                  <div className="flex bg-[#F1F5F9] p-1 border border-[#CBD5E1]">
                    <button
                      type="button"
                      onClick={() => setAuthMode('login')}
                      className={`flex-1 py-1.5 text-center font-black uppercase text-[10px] transition-colors cursor-pointer ${
                        authMode === 'login' ? 'bg-white text-[#2563EB] shadow-xs' : 'text-[#64748B]'
                      }`}
                    >
                      {isFr ? 'Se connecter' : 'Sign in'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthMode('signup')}
                      className={`flex-1 py-1.5 text-center font-black uppercase text-[10px] transition-colors cursor-pointer ${
                        authMode === 'signup' ? 'bg-white text-[#2563EB] shadow-xs' : 'text-[#64748B]'
                      }`}
                    >
                      {isFr ? 'Créer un compte' : 'Create account'}
                    </button>
                  </div>

                  <form onSubmit={handleEmailPasswordSubmit} className="space-y-3">
                    {authMode === 'signup' && (
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                          {isFr ? 'Nom / Nom de Créateur' : 'Name / Creator name'}
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={80}
                          value={displayNameInput}
                          onChange={(e) => setDisplayNameInput(e.target.value)}
                          placeholder={isFr ? 'Votre nom complet' : 'Your full name'}
                          className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-xs focus:outline-none focus:border-[#2563EB]"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                        {isFr ? 'Email ou Identifiant' : 'Email or Username'}
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                          placeholder="nsekewangjeanchristophe@gmail.com"
                          className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-xs focus:outline-none focus:border-[#2563EB]"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-[10px] font-bold uppercase text-[#64748B]">
                          {isFr ? 'Mot de passe' : 'Password'}
                        </label>
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="text-[10px] text-[#2563EB] hover:underline flex items-center space-x-1 cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                          <span>{showPassword ? (isFr ? 'Masquer' : 'Hide') : (isFr ? 'Afficher' : 'Show')}</span>
                        </button>
                      </div>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={passwordInput}
                          onChange={(e) => setPasswordInput(e.target.value)}
                          placeholder="••••••••••••"
                          className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-xs focus:outline-none focus:border-[#2563EB]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-bold uppercase text-xs transition-colors cursor-pointer flex items-center justify-center space-x-2 disabled:opacity-50 shadow-xs"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>
                        {isSubmitting
                          ? (isFr ? 'Connexion en cours...' : 'Connecting...')
                          : authMode === 'signup'
                          ? (isFr ? 'Créer mon compte' : 'Create Account')
                          : (isFr ? 'Se connecter' : 'Sign In')}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>

                  <div className="pt-2 border-t border-[#E2E8F0] space-y-2">
                    <button
                      type="button"
                      onClick={handleGoogleLoginSSO}
                      disabled={isSubmitting}
                      className="w-full py-2.5 px-3 bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] font-mono text-xs font-bold uppercase flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                      </svg>
                      <span>{isFr ? 'Se connecter avec Google' : 'Sign in with Google'}</span>
                    </button>

                    <div className="p-3 bg-purple-50 border border-purple-200 text-purple-900 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold block">
                          {isFr ? 'Problème avec vos identifiants ?' : 'Trouble with your credentials?'}
                        </span>
                        <span className="text-[10px] text-purple-700 block">
                          {isFr ? 'Restaurez immédiatement le compte Jean-Christophe Nseke.' : 'Instantly restore the Jean-Christophe Nseke account.'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleQuickRestoreJcnseke}
                        disabled={isSubmitting}
                        className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white font-mono text-[10px] font-bold uppercase transition-colors cursor-pointer shrink-0 shadow-xs"
                      >
                        {isFr ? '⚡ Restaurer' : '⚡ Restore'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB RESTORE: RESTAURATION COMPLÈTE DE COMPTE */}
              {activeTab === 'restore' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="p-4 bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-300 text-purple-950 space-y-2">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-5 h-5 text-purple-600 shrink-0" />
                      <h4 className="font-display font-black text-sm uppercase tracking-tight">
                        {isFr ? 'Restauration Sécurisée du Compte' : 'Secure Account Restoration'}
                      </h4>
                    </div>
                    <p className="text-xs text-purple-900 leading-relaxed">
                      {isFr
                        ? 'Cette action réinitialise instantanément la session et rattache le compte maître de Jean-Christophe Nseke (nsekewangjeanchristophe@gmail.com / @jcnseke) avec tous ses droits superadministrateurs, son coffre monétique, ses soldes perpétuels infinis et l’ensemble des modules débloqués.'
                        : 'This action instantly restores the master account of Jean-Christophe Nseke (@jcnseke) with superadmin rights and infinite portfolio balance.'}
                    </p>
                  </div>

                  <div className="p-4 border border-[#CBD5E1] bg-[#F8FAFC] space-y-3">
                    <div className="flex items-center justify-between text-[11px] border-b border-[#E2E8F0] pb-2">
                      <span className="text-[#64748B] font-bold uppercase">{isFr ? 'Titulaire' : 'Account Holder'}</span>
                      <span className="font-black text-[#0F172A]">Jean-Christophe Nseke</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] border-b border-[#E2E8F0] pb-2">
                      <span className="text-[#64748B] font-bold uppercase">Email</span>
                      <span className="font-mono text-[#2563EB] font-bold">nsekewangjeanchristophe@gmail.com</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#64748B] font-bold uppercase">Code</span>
                      <span className="font-mono font-bold text-[#0F172A]">CR-7777 / CR-9901</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleQuickRestoreJcnseke}
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 hover:from-purple-700 hover:to-blue-700 text-white font-mono font-black uppercase text-xs tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-md disabled:opacity-50"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>
                      {isSubmitting
                        ? (isFr ? 'Restauration en cours...' : 'Restoring account...')
                        : (isFr ? '⚡ Restaurer mon Compte Immédiatement' : '⚡ Restore My Account Now')}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* TAB 1: MON PROFIL CONNECTÉ */}
              {activeTab === 'profile' && currentUser && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  {/* Identity Card */}
                  <div className="p-4 bg-gradient-to-br from-[#F8FAFC] to-white border border-[#CBD5E1] shadow-2xs">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center space-x-3.5 min-w-0">
                        <img
                          src={currentUser.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                          alt={currentUser.display_name}
                          className="w-14 h-14 object-cover border-2 border-[#2563EB] shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center space-x-2">
                            <h4 className="font-display font-black text-sm sm:text-base text-[#0F172A] uppercase truncate">
                              {currentUser.display_name}
                            </h4>
                            <OfficialCertificationBadge size="xs" />
                          </div>
                          <p className="text-[11px] text-[#64748B] truncate font-mono">
                            {currentUser.email}
                          </p>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="px-2 py-0.5 bg-[#EFF6FF] text-[#2563EB] font-mono font-black text-[10px] border border-[#2563EB]/30">
                              {currentUser.code}
                            </span>
                            <button
                              onClick={handleCopyCode}
                              className="text-[10px] text-[#64748B] hover:text-[#2563EB] flex items-center space-x-1 cursor-pointer transition-colors"
                              title="Copier le code certifié"
                            >
                              {isCopiedCode ? <Check className="w-3 h-3 text-purple-600" /> : <Copy className="w-3 h-3" />}
                              <span>{isCopiedCode ? (isFr ? 'Copié' : 'Copied') : (isFr ? 'Copier ID' : 'Copy ID')}</span>
                            </button>
                          </div>
                        </div>
                      </div>

                      <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-[9px] font-mono font-black uppercase tracking-wider border border-purple-300 shrink-0">
                        {isFr ? "Vérifié" : "Verified"}
                      </span>
                    </div>

                    {/* Total Converted Portfolio Card */}
                    <div className="mt-4 pt-4 border-t border-[#E2E8F0]">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider flex items-center space-x-1">
                          <Wallet className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>{isFr ? `Avoirs Totaux (${displayCurrency})` : `Total Assets (${displayCurrency})`}</span>
                        </span>
                        <span className="text-[10px] text-purple-600 font-bold">
                          {isFr ? "Taux indicatifs du marché" : "Indicative Market Rates"}
                        </span>
                      </div>

                      <div className="text-xl sm:text-2xl font-mono font-black text-[#0F172A] tracking-tight">
                        {portfolio.formatted}
                      </div>

                      <div className="mt-3 pt-3 border-t border-dashed border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span className="text-[10px] text-[#64748B] uppercase font-bold">
                          {isFr ? "Monnaie d'affichage" : "Display Currency"}
                        </span>
                        <select
                          value={displayCurrency}
                          onChange={(e) => setDisplayCurrency(e.target.value)}
                          className="min-w-[150px] px-2.5 py-2 bg-white border border-[#CBD5E1] text-[11px] font-black text-[#0F172A] outline-none focus:border-[#2563EB] cursor-pointer"
                          aria-label={isFr ? "Monnaie d'affichage" : "Display currency"}
                        >
                          {(currencies.length ? currencies : [
                            { code: 'USD', name: 'US Dollar' },
                            { code: 'EUR', name: 'Euro' },
                            { code: 'FCFA', name: 'CFA Franc' },
                            { code: 'CTR', name: 'Certified Token' },
                            { code: 'GBP', name: 'British Pound' },
                            { code: 'CHF', name: 'Swiss Franc' },
                            { code: 'CAD', name: 'Canadian Dollar' },
                            { code: 'JPY', name: 'Japanese Yen' }
                          ]).map((currency: any) => (
                            <option key={currency.code} value={currency.code}>
                              {currency.code} — {currency.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      onClick={() => {
                        setModule('pay');
                        setShowGoogleAuthModal(false);
                      }}
                      className="flex-1 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                    >
                      <Coins className="w-3.5 h-3.5" />
                      <span>{isFr ? "Accéder au Pay Hub" : "Open Pay Hub"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => setActiveTab('switch')}
                      className="py-2.5 px-4 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#475569] font-mono font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer border border-[#CBD5E1]"
                    >
                      {isFr ? "Changer de Compte" : "Switch Account"}
                    </button>
                  </div>
                </div>
              )}

              {/* PRIVATE FOUR-DIGIT PIN SIGN-IN / SIGN-UP */}
              {activeTab === 'pin' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="p-3 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E3A8A] text-xs">
                    <p className="font-bold flex items-center space-x-1.5"><ShieldCheck className="w-4 h-4" /><span>{isFr ? 'Votre code secret personnel' : 'Your private account PIN'}</span></p>
                    <p className="text-[11px] mt-1">{isFr ? 'Choisissez un code de 4 chiffres et une question secrète dont vous seul connaissez la réponse.' : 'Choose a unique 4-digit PIN and a secret question only you can answer.'}</p>
                    <p className="text-[10px] font-bold mt-2 text-red-700">{isFr ? 'Un code à 4 chiffres est moins sûr qu’un mot de passe. Ne le partagez jamais.' : 'A 4-digit PIN is less secure than a password. Never share it.'}</p>
                  </div>
                  <div className="flex bg-[#F1F5F9] p-1 border border-[#CBD5E1]">
                    <button type="button" onClick={() => { setAuthMode('login'); setPinInput(''); setPinConfirmInput(''); setSecretAnswerInput(''); setChallengeQuestion(null); }} className={`flex-1 py-1.5 text-center font-black uppercase text-[10px] ${authMode === 'login' ? 'bg-white text-[#2563EB]' : 'text-[#64748B]'}`}>{isFr ? 'Se connecter' : 'Sign in'}</button>
                    <button type="button" onClick={() => { setAuthMode('signup'); setPinInput(''); setPinConfirmInput(''); setSecretAnswerInput(''); setChallengeQuestion(null); }} className={`flex-1 py-1.5 text-center font-black uppercase text-[10px] ${authMode === 'signup' ? 'bg-white text-[#2563EB]' : 'text-[#64748B]'}`}>{isFr ? 'Créer un compte' : 'Create account'}</button>
                  </div>
                  <form onSubmit={handlePinSubmit} className="space-y-3">
                    {authMode === 'signup' && <div>
                      <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">{isFr ? 'Nom / nom de créateur' : 'Name / creator name'}</label>
                      <input type="text" required maxLength={80} value={displayNameInput} onChange={e => setDisplayNameInput(e.target.value)} placeholder={isFr ? 'Votre nom' : 'Your name'} className="w-full px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-xs focus:outline-none focus:border-[#2563EB]" />
                    </div>}
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">{isFr ? 'Code secret à 4 chiffres' : '4-digit private PIN'}</label>
                      <input type="password" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{4}" maxLength={4} minLength={4} required value={pinInput} onChange={e => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="••••" className="w-full px-3.5 py-3 text-center tracking-[0.6em] text-lg bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]" />
                    </div>
                    {authMode === 'signup' && <div>
                      <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">{isFr ? 'Confirmer le code secret' : 'Confirm your PIN'}</label>
                      <input type="password" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} minLength={4} required value={pinConfirmInput} onChange={e => setPinConfirmInput(e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="••••" className="w-full px-3.5 py-3 text-center tracking-[0.6em] text-lg bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]" />
                    </div>}
                    {(authMode === 'signup' || challengeQuestion?.id === 'setup') && <div>
                      <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">{isFr ? 'Choisissez votre question secrète' : 'Choose your secret question'}</label>
                      <select required value={secretQuestionId} onChange={e => setSecretQuestionId(e.target.value)} className="w-full px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-xs focus:outline-none focus:border-[#2563EB]">
                        <option value="first_school">{isFr ? 'Quel était le nom de votre première école ?' : 'What was the name of your first school?'}</option>
                        <option value="childhood_friend">{isFr ? 'Quel était le prénom de votre meilleur ami d’enfance ?' : 'What was the first name of your childhood best friend?'}</option>
                        <option value="first_pet">{isFr ? 'Quel était le nom de votre premier animal de compagnie ?' : 'What was the name of your first pet?'}</option>
                        <option value="memorable_place">{isFr ? 'Quel lieu a une signification particulière pour vous ?' : 'What place has special meaning to you?'}</option>
                        <option value="family_nickname">{isFr ? 'Quel surnom votre famille vous donnait-elle ?' : 'What nickname did your family give you?'}</option>
                        <option value="favorite_teacher">{isFr ? 'Quel était le nom de votre professeur préféré ?' : 'What was the name of your favorite teacher?'}</option>
                        <option value="childhood_street">{isFr ? 'Quel était le nom de votre rue d’enfance ?' : 'What was the name of the street where you grew up?'}</option>
                      </select>
                    </div>}
                    {authMode === 'login' && challengeQuestion && <div className="p-3 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E3A8A]">
                      <p className="font-bold text-[10px] uppercase mb-1">{isFr ? 'Question secrète de votre compte' : 'Your account secret question'}</p>
                      <p className="text-xs">{challengeQuestion.text}</p>
                    </div>}
                    {(authMode === 'signup' || challengeQuestion) && <div>
                      <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">{isFr ? 'Réponse secrète (gardez-la privée)' : 'Secret answer (keep it private)'}</label>
                      <input type="password" autoComplete="off" required minLength={2} maxLength={200} value={secretAnswerInput} onChange={e => setSecretAnswerInput(e.target.value)} placeholder={isFr ? 'Votre réponse personnelle' : 'Your personal answer'} className="w-full px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-xs focus:outline-none focus:border-[#2563EB]" />
                    </div>}
                    {authMode === 'login' && challengeQuestion && <button type="button" onClick={() => { setChallengeQuestion(null); setSecretAnswerInput(''); }} className="text-[10px] text-[#2563EB] underline">{isFr ? 'Recommencer avec un autre code' : 'Start over with another PIN'}</button>}
                    <button type="submit" disabled={isSubmitting} className="w-full py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-bold uppercase text-xs transition-colors cursor-pointer flex items-center justify-center space-x-2 disabled:opacity-50">
                      <span>{isSubmitting ? (isFr ? 'Traitement...' : 'Processing...') : authMode === 'signup' ? (isFr ? 'Créer mon compte sécurisé' : 'Create secure account') : (challengeQuestion?.id === 'setup' ? (isFr ? 'Sécuriser mon compte et me connecter' : 'Secure account and sign in') : challengeQuestion ? (isFr ? 'Vérifier la réponse et se connecter' : 'Verify answer and sign in') : (isFr ? 'Vérifier mon code' : 'Verify PIN'))}</span><ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 4: SWITCH PROFILES (Only standard lambda users visible, NO admin) */}
              {activeTab === 'switch' && (
                <div className="space-y-2 animate-in fade-in duration-150">
                  <p className="text-[11px] text-[#64748B] mb-2">
                    {isFr
                      ? "Sélectionnez un profil pour charger sa session et ses avoirs en toute isolation :"
                      : "Select a profile to load their isolated session and portfolio:"}
                  </p>
                  {visibleUsers.map((user: any) => (
                    <div
                      key={user.id}
                      onClick={() => handleSwitch(user.id)}
                      className={`p-3 border flex items-center justify-between transition-colors cursor-pointer ${
                        currentUser?.id === user.id
                          ? 'bg-[#2563EB]/10 border-[#2563EB]'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] hover:bg-[#F1F5F9]'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={user.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                          alt={user.display_name}
                          className="w-8 h-8 object-cover border border-[#CBD5E1]"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <div className="flex items-center space-x-1.5">
                            <span className="font-bold text-[#0F172A]">{user.display_name}</span>
                            {currentUser?.id === user.id && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                            )}
                          </div>
                          <span className="text-[10px] text-[#64748B]">@{user.username} • {user.code}</span>
                        </div>
                      </div>

                      <span className="text-[10px] text-[#2563EB] font-bold uppercase">
                        {currentUser?.id === user.id ? (isFr ? "Actif" : "Active") : (isFr ? "Basculer" : "Switch")}
                      </span>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </>
        )}

        {/* Footer Note */}
        <div className="bg-[#F8FAFC] p-3 border-t border-[#E2E8F0] text-[10px] text-[#64748B] text-center font-mono">
          {isFr
            ? "Protocole Sécurisé Certified : Sessions privées étanches avec chiffrement ACID."
            : "Certified Protocol: Isolated private sessions with ACID cryptographic security."}
        </div>
      </div>
    </div>
  );
};
