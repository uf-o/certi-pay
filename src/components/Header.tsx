import React, { useState } from 'react';
import { useApp } from '../context/AppContext.js';
import { OfficialCertificationBadge } from './OfficialCertificationBadge.js';
import { sanitizeEmailForDisplay } from '../utils/sanitizeEmail.js';
import { LanguageSelector } from './LanguageSelector.js';
import { CurrencySelector } from './CurrencySelector.js';
import { PWAInstallButton } from './PWAInstallButton.js';
import { NotificationCenter } from './notifications/NotificationCenter.js';
import {
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Zap,
  Gift,
  CheckCircle2,
  ArrowRight,
  UserCheck,
  LogOut,
  Link2,
  Send,
  ListOrdered,
  QrCode,
  FileText,
  Wallet,
  Users,
  BookOpen,
  ArrowRightLeft,
  ArrowLeftRight,
  RefreshCw,
  GraduationCap,
  Eye,
  EyeOff,
  Landmark
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    payTab = 'transfer',
    setPayTab,
    language,
    t,
    currentUser,
    balances = [],
    displayCurrency = 'USD',
    formatCurrencyAmount,
    getTotalPortfolioInCurrency,
    setShowGoogleAuthModal,
    setShowOfficialAgrementModal,
    isBalanceBlurred,
    toggleBalanceBlurred,
    logout
  } = useApp() as any;

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isStepsExpanded, setIsStepsExpanded] = useState(false);
  const isFr = language === 'fr';

  // Balances summary
  const safeBalances = Array.isArray(balances) ? balances : [];
  const ctrBalance = safeBalances.find((b: any) => b?.currency_code === 'CTR')?.balance_formatted || '999,999,999,999';
  const usdBalance = safeBalances.find((b: any) => b?.currency_code === 'USD')?.balance_formatted || '999,999,999,999.00';

  // Total portfolio converted
  const portfolio = getTotalPortfolioInCurrency ? getTotalPortfolioInCurrency(displayCurrency) : { formatted: '$999,999,999,999.00' };

  // Services P2P & Passerelles de Certi-Pay
  const p2pTabs = [
    { id:'principe', num:1, code:'P-01', label:isFr?'Principe':'Principle', fullLabel:isFr?'1. Principe — Monétique 100 % Cashless':'1. Principle — 100% Cashless Monetic', desc:isFr?'Pourquoi adopter Certi-Pay et les paiements dématérialisés':'Why choose Certi-Pay and cashless digital transactions', icon:BookOpen, badge:'CASHLESS' },
    { id:'transfer', num:2, code:'P-02', label:isFr?'Virement P2P':'P2P Transfer', fullLabel:isFr?'2. Virement P2P':'2. P2P Transfer', desc:isFr?'Transfert entre comptes Certi Pay':'Transfers between Certi Pay accounts', icon:Send, badge:'P2P' },
    { id:'p2p', num:3, code:'P-03', label:isFr?'Retraits P2P':'P2P Withdrawals', fullLabel:isFr?'3. Retraits P2P':'3. P2P Withdrawals', desc:isFr?'Échanges protégés Certi-Pay contre Orange Money et MTN MoMo':'Protected Certi-Pay exchanges for Orange Money and MTN MoMo', icon:ArrowLeftRight, badge:'OM / MOMO' },
    { id:'swap', num:4, code:'P-04', label:isFr?'Conversion':'Conversion', fullLabel:isFr?'4. Conversion':'4. Currency exchange', desc:isFr?'Conversion multidevises instantanée':'Instant multi-currency conversion', icon:ArrowRightLeft, badge:'FX' },
    { id:'gimac', num:5, code:'P-05', label:'GIMAC', fullLabel:isFr?'5. GIMAC — Travaux en cours, disponible bientôt':'5. GIMAC — Work in progress, coming soon', desc:isFr?'Travaux en cours, disponible bientôt':'Work in progress, coming soon', icon:Landmark, badge:isFr?'BIENTÔT':'COMING SOON' },
    { id:'receive', num:6, code:'P-06', label:isFr?'Recevoir & ID':'Receive & ID', fullLabel:isFr?'6. Recevoir & QR ID':'6. Receive & QR ID', desc:isFr?'Votre identifiant et QR de réception':'Your receiving ID and QR code', icon:QrCode, badge:'QR' },
    { id:'history', num:7, code:'P-07', label:isFr?'Grand livre':'Ledger', fullLabel:isFr?'7. Grand livre & reçus':'7. Ledger & receipts', desc:isFr?'Historique et reçus des transactions':'Transaction history and receipts', icon:FileText, badge:'AUDIT' },
    { id:'referral', num:8, code:'P-08', label:isFr?'Parrainage':'Referral', fullLabel:isFr?'8. Parrainage':'8. Referral', desc:isFr?'Missions et récompenses':'Missions and rewards', icon:Gift, badge:'BONUS' },
    { id:'network', num:9, code:'P-09', label:isFr?'Réseau Pro':'Pro Network', fullLabel:isFr?'9. Réseau professionnel':'9. Professional network', desc:isFr?'Contacts Certi Pay':'Certi Pay contacts', icon:Users, badge:'CONTACTS' },
    { id:'profile', num:10, code:'P-10', label:isFr?'Coffre':'Vault', fullLabel:isFr?'10. Coffre multidevises':'10. Multi-currency vault', desc:isFr?'Soldes et paramètres du compte':'Account balances and settings', icon:Wallet, badge:'COFFRE' },
    { id:'updates', num:11, code:'P-11', label:isFr?'Mises à jour':'Updates', fullLabel:isFr?'11. Mises à jour':'11. Updates', desc:isFr?'Rechercher et appliquer la dernière mise à jour publiée':'Check and install the latest published update', icon:RefreshCw, badge:'MAJ' },
    { id:'formation', num:12, code:'P-12', label:isFr?'Formation':'Training', fullLabel:isFr?'12. Formation':'12. Training', desc:isFr?'Guide simple de chaque fonctionnalité pour user acquisitors (FR/EN)':'Simple step-by-step guide to every feature for user acquisitors (FR/EN)', icon:GraduationCap, badge:isFr?'GUIDE':'ACADEMY' }
  ];

  const currentTabObj = p2pTabs.find(t => t.id === payTab) || p2pTabs[0];

  return (
    <header id="certified-master-header" className="sticky top-0 z-50 bg-white border-b border-[#E2E8F0] shadow-xs font-mono">
      {/* TIER 1: BRAND IDENTITY & GLOBAL CONTROLS */}
      <div className="max-w-7xl mx-auto px-2.5 sm:px-4 lg:px-6 h-13 sm:h-14 flex items-center justify-between gap-2">
        {/* BRAND LOGO & TITLE */}
        <div
          id="nav-brand-logo"
          onClick={() => {
            setPayTab('transfer');
          }}
          className="flex items-center space-x-1.5 sm:space-x-2.5 cursor-pointer group shrink-0 min-w-0 select-none py-1"
          title={isFr ? "Accueil Certified Pay - Monétique & Virement P2P" : "Certified Pay Home - Electronic Money & P2P"}
        >
          {/* Official Blue Cockade Badge */}
          <div className="shrink-0 transition-transform group-hover:scale-105">
            <OfficialCertificationBadge size="sm" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center space-x-1 sm:space-x-1.5">
              <span className="font-display font-black text-base sm:text-xl md:text-2xl tracking-tighter text-[#0F172A] uppercase leading-none">
                CERTIFIED <span className="text-[#2563EB]">PAY</span>
              </span>
              <span className="inline-block px-1.5 py-0.2 bg-[#2563EB] text-white font-mono text-[8px] font-black tracking-widest uppercase shrink-0">
                P2P MONÉTIQUE
              </span>
            </div>
            <p className="hidden sm:block text-[8px] sm:text-[9px] font-mono text-[#64748B] tracking-wider uppercase truncate mt-0.5">
              {isFr ? "Monétique & Envoi de Monnaie Digitale P2P • 0.00% Frais" : "Electronic Money & P2P Settlement • 0.00% Fees"}
            </p>
          </div>
        </div>

        {/* PRIMARY ACTION CONTROLS: PWA, AUTH, CURRENCY, LANGUAGE, PROFILE */}
        <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0">
          {/* PWA INSTALL BUTTON */}
          <PWAInstallButton />

          {/* REGISTER / SIGN-IN BUTTON */}
          <button
            id="nav-tab-auth"
            onClick={() => setShowGoogleAuthModal(true)}
            className="flex items-center space-x-1.5 px-2.5 py-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white transition-all font-mono font-black text-[10px] sm:text-xs uppercase tracking-wider shadow-2xs cursor-pointer shrink-0"
            title={currentUser ? (isFr ? "Mon Profil & Informations de Compte" : "My Profile & Account Info") : (isFr ? "S'inscrire / Se connecter" : "Register / Sign-In")}
          >
            <UserCheck className="w-3.5 h-3.5 text-white shrink-0" />
            <span className="whitespace-nowrap hidden sm:inline">
              {currentUser
                ? (currentUser.display_name?.split(' ')[0] || currentUser.username || 'Profil')
                : (isFr ? "S'inscrire / Se connecter" : "Register / Sign-In")}
            </span>
            <span className="whitespace-nowrap sm:hidden">
              {currentUser
                ? (currentUser.display_name?.split(' ')[0] || 'Profil')
                : (isFr ? "Connexion" : "Sign In")}
            </span>
            {currentUser && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 animate-pulse" title="Compte connecté" />
            )}
          </button>

          {/* CURRENCY & LANGUAGE SELECTORS */}
          <div className="hidden sm:flex items-center space-x-1 shrink-0">
            <CurrencySelector />
            <LanguageSelector />
          </div>

          {/* NOTIFICATION CENTER */}
          <NotificationCenter />

          {/* USER PROFILE DROPDOWN MENU */}
          <div className="relative shrink-0">
            <button
              id="btn-nav-profile-menu"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-1 bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] p-1 transition-colors cursor-pointer"
              title="Informations du profil & paramètres"
            >
              <div className={`w-6 h-6 ${currentUser ? 'bg-[#2563EB]' : 'bg-slate-500'} text-white flex items-center justify-center font-display font-black text-[11px] uppercase`}>
                {currentUser ? (currentUser.display_name || currentUser.username || 'U').charAt(0).toUpperCase() : '?'}
              </div>
              <ChevronDown className="w-3 h-3 text-[#64748B]" />
            </button>

            {/* Profile Dropdown Menu */}
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-72 bg-white border border-[#E2E8F0] shadow-xl p-4 z-50 font-mono text-xs animate-in fade-in zoom-in-95 duration-100">
                {currentUser ? (
                  <div className="border-b border-[#E2E8F0] pb-3 mb-3">
                    <div className="flex items-center space-x-2 text-[10px] text-[#2563EB] font-black uppercase tracking-wider mb-1">
                      <OfficialCertificationBadge size="xs" />
                      <span>{t('certified_account', 'Compte Certifié Monétique')}</span>
                    </div>
                    <div className="font-bold text-sm text-[#0F172A] truncate">
                      {currentUser.display_name || currentUser.username}
                    </div>
                    <div className="text-[11px] text-[#64748B] truncate">
                      {sanitizeEmailForDisplay(currentUser.email)}
                    </div>
                    <div className="mt-2 inline-block px-2 py-0.5 bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/30 font-black text-[9px] uppercase tracking-widest">
                      ID P2P : {currentUser.code || 'CR-8842'}
                    </div>
                  </div>
                ) : (
                  <div className="border-b border-[#E2E8F0] pb-3 mb-3">
                    <div className="flex items-center space-x-1.5 text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">
                      <span className="w-2 h-2 rounded-full bg-slate-400" />
                      <span>{isFr ? "Non Connecté" : "Logged Out"}</span>
                    </div>
                    <div className="font-bold text-sm text-[#0F172A]">
                      {isFr ? "Visiteur Invité" : "Guest User"}
                    </div>
                    <p className="text-[11px] text-[#64748B] mt-1 leading-snug">
                      {isFr ? "Connectez-vous pour isoler vos soldes et envoyer de la monnaie digitale en P2P." : "Sign in to access your isolated wallet & send digital currency."}
                    </p>
                  </div>
                )}

                {/* Portfolio Summary */}
                <div className="space-y-1.5 mb-3">
                  <div className="text-[10px] text-[#64748B] uppercase font-bold flex items-center justify-between gap-2">
                    <span>{isFr ? `Avoirs Totaux (${displayCurrency})` : `Total Assets (${displayCurrency})`}</span>
                    <div className="flex items-center gap-1.5">
                      <span className={`text-[#2563EB] font-black transition-all duration-200 ${isBalanceBlurred ? 'blur-[5px] select-none' : ''}`}>
                        {portfolio.formatted}
                      </span>
                      <button
                        type="button"
                        onClick={toggleBalanceBlurred}
                        aria-pressed={isBalanceBlurred}
                        aria-label={isBalanceBlurred ? (isFr ? 'Déflouter le solde' : 'Show balance') : (isFr ? 'Flouter le solde' : 'Blur balance')}
                        title={isBalanceBlurred ? (isFr ? 'Déflouter le solde' : 'Show balance') : (isFr ? 'Flouter le solde' : 'Blur balance')}
                        className="p-1 text-[#64748B] hover:text-[#2563EB] hover:bg-[#EFF6FF] border border-[#E2E8F0] transition-colors cursor-pointer"
                      >
                        {isBalanceBlurred ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>
                  <div className="bg-[#F8FAFC] p-2 border border-[#E2E8F0] space-y-1 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Points CTR :</span>
                      <strong className={`text-[#2563EB] transition-all duration-200 ${isBalanceBlurred ? 'blur-[5px] select-none' : ''}`}>{ctrBalance} CTR</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Réserve USD :</span>
                      <strong className={`text-[#0F172A] transition-all duration-200 ${isBalanceBlurred ? 'blur-[5px] select-none' : ''}`}>${usdBalance}</strong>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-[#E2E8F0]">
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      setPayTab('transfer');
                    }}
                    className="w-full py-1.5 px-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-center font-bold text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center space-x-1.5"
                  >
                    <Send className="w-3 h-3" />
                    <span>{isFr ? 'Effectuer un Virement P2P' : 'Make P2P Transfer'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      setPayTab('profile');
                    }}
                    className="w-full py-1.5 px-2 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] font-bold text-[11px] uppercase tracking-wider flex items-center justify-center space-x-1.5 border border-[#CBD5E1] cursor-pointer"
                  >
                    <Wallet className="w-3 h-3 text-[#2563EB]" />
                    <span>{isFr ? 'Voir Mon Coffre & Soldes' : 'View Vault & Balances'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      setPayTab('referral');
                    }}
                    className="w-full py-1.5 px-2 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white font-black text-[11px] uppercase tracking-wider flex items-center justify-center space-x-1.5 shadow-2xs border border-[#1E40AF] cursor-pointer"
                  >
                    <Gift className="w-3 h-3 text-white" />
                    <span>{isFr ? "Missions Parrainage (+425 CTR)" : "Referral Missions (+425 CTR)"}</span>
                  </button>

                  {currentUser ? (
                    <button
                      onClick={async () => {
                        setShowProfileMenu(false);
                        if (logout) await logout();
                      }}
                      className="w-full py-1.5 px-2 bg-[#F1F5F9] hover:bg-red-50 hover:text-red-600 text-[#64748B] border border-[#CBD5E1] text-center font-bold text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center space-x-1.5"
                    >
                      <LogOut className="w-3 h-3" />
                      <span>{t('logout', 'Déconnexion')}</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        setShowGoogleAuthModal(true);
                      }}
                      className="w-full py-1.5 px-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white border border-[#1D4ED8] text-center font-bold text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center space-x-1.5 shadow-2xs"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>{isFr ? "S'inscrire / Se connecter" : "Register / Sign-In"}</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* TIER 2: SINGLE CENTRALIZED DOWNWARD MENU WITH PROFILE & LOGIN ACCESS */}
      <div className="bg-[#F8FAFC] border-t border-[#E2E8F0] relative">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-1.5 sm:py-2 flex items-center justify-between gap-1.5 sm:gap-3 min-w-0">
          {/* THE SINGLE DOWNWARD-DROPDOWN MENU BUTTON */}
          <div className="flex items-center space-x-1.5 sm:space-x-2 min-w-0 flex-1">
            <button
              id="btn-toggle-steps-accordion"
              onClick={() => setIsStepsExpanded(!isStepsExpanded)}
              className={`flex items-center space-x-1.5 sm:space-x-2.5 px-2 sm:px-3 py-1 sm:py-1.5 text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer border min-w-0 max-w-full ${
                isStepsExpanded
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-xs ring-2 ring-[#2563EB]/20'
                  : 'bg-white hover:bg-[#F1F5F9] text-[#0F172A] border-[#CBD5E1] hover:border-[#2563EB]'
              }`}
              title={isStepsExpanded ? (isFr ? "Rétracter la liste vers le haut" : "Collapse menu upwards") : (isFr ? "Dérouler la liste des services vers le bas" : "Unroll services list downwards")}
            >
              <ListOrdered className={`w-3.5 h-3.5 shrink-0 ${isStepsExpanded ? 'text-white' : 'text-[#2563EB]'}`} />
              <span className="hidden sm:inline font-display font-black text-[11px] sm:text-xs">
                {isFr ? 'SERVICES P2P :' : 'SERVICES:'}
              </span>
              <span className={`px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-mono font-black border truncate max-w-[120px] sm:max-w-none ${
                isStepsExpanded ? 'bg-white text-[#2563EB] border-white' : 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
              }`}>
                {currentTabObj.code} • {currentTabObj.label}
              </span>
              {isStepsExpanded ? (
                <ChevronUp className="w-3.5 h-3.5 text-white shrink-0 ml-0.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-[#64748B] shrink-0 ml-0.5" />
              )}
            </button>
          </div>

          {/* DEDICATED BUTTON ON THE MENU FOR PROFILE & ACCOUNT LOGIN */}
          <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0">
            {/* AUTORISATION & AGRÉMENT OFFICIEL BUTTON */}
            <button
              id="btn-header-official-agrement"
              onClick={() => setShowOfficialAgrementModal(true)}
              className="flex items-center space-x-1 sm:space-x-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 bg-[#EFF6FF] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-[#BFDBFE] hover:border-[#2563EB] text-xs font-mono font-black uppercase tracking-wider transition-all cursor-pointer shadow-2xs group shrink-0"
              title={isFr ? "Consulter la Décision d'Agrément Officiel N° 2026/FINTECH/CP-0091-AG" : "View Official Licensing Decision N° 2026/FINTECH/CP-0091-AG"}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB] group-hover:text-white transition-colors" />
              <span className="font-mono text-[9px] sm:text-[10px] tracking-wider whitespace-nowrap">
                {isFr ? "Autorisation" : "Authorization"}
              </span>
              <span className="hidden sm:inline-block px-1 py-0.2 bg-[#2563EB] group-hover:bg-white text-white group-hover:text-[#2563EB] text-[8px] font-mono font-black tracking-widest uppercase transition-colors">
                AGRÉMENT
              </span>
            </button>

            <button
              id="btn-menu-profile-auth"
              onClick={() => setShowGoogleAuthModal(true)}
              className="flex items-center space-x-1.5 sm:space-x-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-white hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#2563EB] border border-[#CBD5E1] hover:border-[#2563EB] text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer shadow-2xs group shrink-0"
              title={currentUser ? (isFr ? "Accéder à mon Profil et mon Compte" : "Access Profile & Account") : (isFr ? "Connexion au Compte / S'inscrire" : "Sign In / Register")}
            >
              <div className={`w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-display font-black text-[9px] sm:text-[10px] text-white shrink-0 ${currentUser ? 'bg-[#2563EB]' : 'bg-slate-600'}`}>
                {currentUser ? (currentUser.display_name || currentUser.username || 'U').charAt(0).toUpperCase() : <UserCheck className="w-3 h-3 text-white" />}
              </div>
              <span className="font-mono font-bold text-[9px] sm:text-xs tracking-wider whitespace-nowrap">
                <span className="hidden sm:inline">
                  {currentUser
                    ? (isFr ? `Profil : ${currentUser.display_name?.split(' ')[0] || currentUser.username}` : `Profile: ${currentUser.display_name?.split(' ')[0] || currentUser.username}`)
                    : (isFr ? "Profil & Connexion" : "Profile & Login")}
                </span>
                <span className="sm:hidden">
                  {currentUser ? (currentUser.display_name?.split(' ')[0] || 'Profil') : 'Profil'}
                </span>
              </span>
              {currentUser ? (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 animate-pulse" title={isFr ? "Compte connecté" : "Connected account"} />
              ) : (
                <ArrowRight className="w-3 h-3 text-[#2563EB] group-hover:translate-x-0.5 transition-transform shrink-0" />
              )}
            </button>
          </div>
        </div>

        {/* UNROLLED VERTICAL ACCORDION PANEL OF ALL 9 P2P SUB-CATEGORIES + PROFILE ACCESS */}
        {isStepsExpanded && (
          <div
            id="retractable-steps-vertical-panel"
            className="bg-white border-t border-[#CBD5E1] shadow-2xl relative z-40 animate-in slide-in-from-top-2 duration-150 border-b-2 border-[#2563EB]"
          >
            <div className="max-w-4xl mx-auto px-3 sm:px-6 py-4 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-[#EFF6FF] border border-[#2563EB] flex items-center justify-center shrink-0">
                    <ListOrdered className="w-3.5 h-3.5 text-[#2563EB]" />
                  </div>
                  <div>
                    <h3 className="font-mono font-black text-xs sm:text-sm uppercase tracking-wider text-[#0F172A]">
                      {isFr ? "Menu des Services & Accès au Compte (0 → 11)" : "Services Menu & Account Access (0 → 11)"}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] font-mono text-[#64748B]">
                      {isFr ? "Sélectionnez un service monétique ou gérez votre profil et connexion." : "Select a monetic service or manage your profile and account login."}
                    </p>
                  </div>
                </div>

                <button
                  id="btn-close-vertical-steps"
                  onClick={() => setIsStepsExpanded(false)}
                  className="flex items-center space-x-1 px-2.5 py-1 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#475569] hover:text-[#0F172A] text-[10px] font-mono font-bold uppercase tracking-wider border border-[#CBD5E1] cursor-pointer"
                >
                  <span>{isFr ? 'Rétracter' : 'Collapse'}</span>
                  <ChevronUp className="w-3 h-3" />
                </button>
              </div>

              {/* DEDICATED PROMINENT BUTTON ON THE MENU FOR PROFILE & ACCOUNT LOGIN */}
              <div
                id="menu-panel-profile-account-btn"
                onClick={() => {
                  setIsStepsExpanded(false);
                  setShowGoogleAuthModal(true);
                }}
                className={`p-3 sm:p-3.5 border transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                  currentUser
                    ? 'bg-[#EFF6FF] border-[#2563EB] hover:shadow-xs'
                    : 'bg-[#0F172A] text-white border-[#0F172A] hover:bg-[#1E293B] hover:shadow-md'
                }`}
              >
                <div className="flex items-start sm:items-center space-x-3 min-w-0">
                  <div className={`w-9 h-9 shrink-0 flex items-center justify-center font-display font-black text-sm border ${
                    currentUser
                      ? 'bg-[#2563EB] text-white border-[#1D4ED8]'
                      : 'bg-[#2563EB] text-white border-blue-400'
                  }`}>
                    {currentUser ? (currentUser.display_name || currentUser.username || 'U').charAt(0).toUpperCase() : <UserCheck className="w-4 h-4 text-white" />}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                      <span className={`font-mono font-black text-xs sm:text-sm tracking-tight ${currentUser ? 'text-[#0F172A]' : 'text-white'}`}>
                        {currentUser
                          ? (isFr ? `Mon Profil : ${currentUser.display_name || currentUser.username}` : `My Profile: ${currentUser.display_name || currentUser.username}`)
                          : (isFr ? "Accès Profil & Connexion au Compte" : "Access Profile & Account Login")}
                      </span>
                      {currentUser ? (
                        <span className="px-1.5 py-0.2 bg-[#2563EB] text-white font-mono text-[8px] font-black uppercase tracking-wider">
                          COMPTE CONNECTÉ • {currentUser.code || 'CR-8842'}
                        </span>
                      ) : (
                        <span className="px-1.5 py-0.2 bg-emerald-500 text-white font-mono text-[8px] font-black uppercase tracking-wider">
                          CONNEXION RAPIDE
                        </span>
                      )}
                    </div>
                    <p className={`text-[10px] sm:text-[11px] font-mono mt-0.5 leading-tight ${currentUser ? 'text-[#64748B]' : 'text-slate-300'}`}>
                      {currentUser
                        ? (isFr ? `Connecté avec ${sanitizeEmailForDisplay(currentUser.email)} • Cliquez pour ouvrir les détails de compte et paramètres` : `Connected as ${sanitizeEmailForDisplay(currentUser.email)} • Click to manage account details & security`)
                        : (isFr ? "Cliquez ici pour vous inscrire ou vous connecter à votre compte certifié" : "Click here to register or sign in to your certified account")}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 flex items-center space-x-2 self-end sm:self-center">
                  <span className={`px-3 py-1.5 font-mono font-bold text-[10px] sm:text-xs uppercase tracking-wider flex items-center space-x-1.5 border ${
                    currentUser
                      ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-[#2563EB]'
                      : 'bg-white hover:bg-slate-100 text-[#0F172A] border-white'
                  }`}>
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>{currentUser ? (isFr ? 'Ouvrir Profil' : 'Open Profile') : (isFr ? "Se Connecter" : "Sign In")}</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* LIST OF P2P SERVICES */}
              <div className="flex flex-col space-y-2">
                {p2pTabs.map(tab => {
                  const isCurrent = payTab === tab.id;
                  const TabIcon = tab.icon;

                  return (
                    <div
                      key={tab.id}
                      id={`vertical-paytab-${tab.id}`}
                      onClick={() => {
                        setPayTab(tab.id as any);
                        setIsStepsExpanded(false);
                      }}
                      className={`flex items-start sm:items-center justify-between p-2.5 sm:p-3 border transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#EFF6FF] border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-xs'
                          : 'bg-white hover:bg-[#F8FAFC] border-[#CBD5E1] hover:border-[#2563EB]'
                      }`}
                    >
                      <div className="flex items-start space-x-2.5 sm:space-x-3 min-w-0">
                        <div
                          className={`w-7 h-7 sm:w-8 sm:h-8 shrink-0 flex items-center justify-center font-mono font-black text-xs border ${
                            isCurrent
                              ? 'bg-[#2563EB] text-white border-[#2563EB]'
                              : 'bg-[#F1F5F9] text-[#2563EB] border-[#CBD5E1]'
                          }`}
                        >
                          <TabIcon className="w-4 h-4" />
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                            <span
                              className={`font-mono font-black text-xs sm:text-sm tracking-tight ${
                                isCurrent ? 'text-[#2563EB]' : 'text-[#0F172A]'
                              }`}
                            >
                              {tab.fullLabel}
                            </span>
                            <span
                              className={`px-1.5 py-0.2 font-mono text-[8px] font-black uppercase tracking-wider border ${
                                isCurrent
                                  ? 'bg-[#2563EB] text-white border-[#1D4ED8]'
                                  : 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
                              }`}
                            >
                              {tab.badge}
                            </span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-mono text-[#64748B] mt-0.5 leading-tight">
                            {tab.desc}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 ml-2 sm:ml-3">
                        {isCurrent ? (
                          <span className="px-2 sm:px-2.5 py-1 bg-[#2563EB] text-white font-mono font-bold text-[10px] uppercase tracking-wider flex items-center space-x-1 shadow-2xs">
                            <CheckCircle2 className="w-3 h-3 text-white" />
                            <span>{isFr ? 'Actif' : 'Active'}</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            className="px-2 sm:px-2.5 py-1 bg-white hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-[#2563EB] font-mono font-bold text-[10px] uppercase tracking-wider transition-colors flex items-center space-x-1 cursor-pointer"
                          >
                            <span>{isFr ? 'Accéder' : 'Open'}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
