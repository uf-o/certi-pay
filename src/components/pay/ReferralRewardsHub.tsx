import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import {
  Gift,
  Copy,
  Check,
  Share2,
  Users,
  Sparkles,
  Trophy,
  Flame,
  ArrowRight,
  Clock,
  Bell,
  CheckCircle2,
  ExternalLink,
  Coins,
  ShieldCheck,
  Send,
  QrCode,
  Smartphone,
  ChevronRight,
  TrendingUp,
  UserPlus,
  RefreshCw,
  Award
} from 'lucide-react';
import { REFERRAL_TIERS, getTierForFriends } from '../../utils/referralEngine.js';

export const ReferralRewardsHub: React.FC = () => {
  const {
    currentUser,
    balances,
    displayCurrency,
    formatCurrencyAmount,
    language,
    setShowGoogleAuthModal,
    addToast,
    referralState,
    dailyMissionsCountdown,
    claimReferralDailyMission,
    simulateFriendReferral,
    recordShareAction,
    resetDailyMissions,
    dispatchReferralPushNotification,
    setPayTab,
    refreshPayData
  } = useApp() as any;

  const isFr = language === 'fr';

  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [isSimulatingInvite, setIsSimulatingInvite] = useState(false);
  const [simulatedFriendName, setSimulatedFriendName] = useState('');
  const [showSimulateModal, setShowSimulateModal] = useState(false);
  const [claimingMissionId, setClaimingMissionId] = useState<string | null>(null);
  const [referralSearch, setReferralSearch] = useState('');
  const [isRefreshingReferrals, setIsRefreshingReferrals] = useState(false);
  const [copiedFriendId, setCopiedFriendId] = useState<string | null>(null);

  React.useEffect(() => {
    if (currentUser?.id && refreshPayData) {
      void refreshPayData();
    }
  }, [currentUser?.id]);

  const handleRefreshReferrals = async () => {
    if (!refreshPayData || isRefreshingReferrals) return;
    setIsRefreshingReferrals(true);
    try {
      await refreshPayData();
    } finally {
      setIsRefreshingReferrals(false);
    }
  };

  const handleCopyFriendCode = async (value: string) => {
    if (!value) return;
    try {
      await navigator.clipboard?.writeText(value);
      setCopiedFriendId(value);
      setTimeout(() => setCopiedFriendId(null), 2000);
      addToast('success', isFr ? 'ID Filleul Copié' : 'Referral ID Copied', value);
    } catch (_) {}
  };

  const referralCode = currentUser?.code || referralState?.referralCode || '';
  const referralUrl = typeof window !== 'undefined'
    ? `${window.location.origin}${window.location.pathname}${referralCode ? `?ref=${encodeURIComponent(referralCode)}` : ''}`
    : `https://certified.app/${referralCode ? `?ref=${encodeURIComponent(referralCode)}` : ''}`;

  const currentTier = getTierForFriends(referralState?.totalFriendsInvited || 0);

  const copyReferralLink = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(referralUrl);
      } else {
        const ta = document.createElement('textarea');
        ta.value = referralUrl;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
      addToast(
        'success',
        isFr ? 'Lien de Parrainage Copié !' : 'Referral Link Copied!',
        isFr ? 'Partagez-le avec vos amis pour débloquer vos 3 missions du jour.' : 'Share it with your friends to complete today\'s 3 missions.'
      );
      if (recordShareAction) recordShareAction();
    } catch (_) {
      addToast('error', isFr ? 'Copie impossible' : 'Copy failed', referralUrl);
    }
  };

  const copyReferralCode = async () => {
    if (!referralCode) {
      setShowGoogleAuthModal(true);
      return;
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(referralCode);
      } else {
        const ta = document.createElement('textarea');
        ta.value = referralCode;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
      addToast('success', isFr ? 'Code Copié !' : 'Code Copied!', `${referralCode}`);
    } catch (_) {
      addToast('error', isFr ? 'Copie impossible' : 'Copy failed', referralCode);
    }
  };

  const handleShareNative = async () => {
    const text = isFr
      ? `Rejoins-moi sur Certified ! Utilise mon lien pour accéder à des missions rémunérées et des virements instantanés sans frais (0%) : ${referralUrl}`
      : `Join me on Certified! Use my invite link for zero-fee instant settlements and paid creative opportunities: ${referralUrl}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Certified Pay — Invitation & Bonus',
          text,
          url: referralUrl
        });
        if (recordShareAction) recordShareAction();
      } catch (_) {}
    } else {
      copyReferralLink();
    }
  };

  const shareViaWhatsApp = () => {
    const text = encodeURIComponent(
      isFr
        ? `Bonjour ! Rejoins-moi sur Certified pour tes missions créatives et règlements 0% de frais. Utilise mon code ${referralCode} ou clique directement ici pour recevoir tes bonus : ${referralUrl}`
        : `Hello! Join me on Certified for zero-fee transfers and creative briefs. Use my referral code ${referralCode} or sign up here: ${referralUrl}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
    if (recordShareAction) recordShareAction();
  };

  const shareViaTelegram = () => {
    const text = encodeURIComponent(
      isFr
        ? `Rejoins Certified avec mon invitation officielle : ${referralUrl}`
        : `Join Certified with my verified referral invite: ${referralUrl}`
    );
    window.open(`https://t.me/share/url?url=${encodeURIComponent(referralUrl)}&text=${text}`, '_blank');
    if (recordShareAction) recordShareAction();
  };

  const shareViaTwitter = () => {
    const text = encodeURIComponent(
      isFr
        ? `Rejoignez l'écosystème @CertifiedPay avec mon lien de parrainage certifié 0% frais :`
        : `Join the @CertifiedPay creative cashless ecosystem with my referral link:`
    );
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(referralUrl)}`, '_blank');
    if (recordShareAction) recordShareAction();
  };

  const handleSimulateInviteConfirm = async () => {
    setIsSimulatingInvite(true);
    await simulateFriendReferral(simulatedFriendName.trim() || undefined);
    setIsSimulatingInvite(false);
    setShowSimulateModal(false);
    setSimulatedFriendName('');
  };

  const handleTriggerPushAlert = async () => {
    await dispatchReferralPushNotification(
      isFr ? '🎁 3 Nouvelles Missions de Parrainage Disponibles !' : '🎁 3 New Daily Referral Missions Available!',
      isFr
        ? 'Invitez vos proches aujourd\'hui et débloquez jusqu\'à 425 CTR & 30 000 FCFA de primes directes.'
        : 'Invite friends today to unlock up to 425 CTR & $60 in instant rewards.'
    );
  };

  const ctrBalance = Number(
    balances?.find((b: any) => b.currency_code === 'CTR')?.available_balance ?? 0
  ).toLocaleString('fr-FR');

  return (
    <div id="referral-rewards-hub-container" className="space-y-6 font-mono">
      {/* 1. HERO REWARD BANNER */}
      <div className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#2563EB] text-white p-5 sm:p-7 border-2 border-[#2563EB] shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700 pb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white flex items-center justify-center font-black shadow-md shrink-0">
                <Gift className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center space-x-2 flex-wrap">
                  <h2 className="font-display font-black text-xl sm:text-2xl tracking-tight uppercase text-white">
                    {isFr ? 'Parrainage & Missions Quotidiennes' : 'Referral Hub & Daily Missions'}
                  </h2>
                  <span className="px-2 py-0.5 bg-[#2563EB] text-white font-mono font-black text-[10px] uppercase tracking-wider">
                    {isFr ? '0% FRAIS • GAINS IMMÉDIATS' : '0% FEE • INSTANT REWARDS'}
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-sans mt-0.5">
                  {isFr
                    ? 'Invitez vos amis et collègues à utiliser Certified. Recevez chaque 24h 3 missions récompensées et des primes cash sans limite.'
                    : 'Invite friends and colleagues to use Certified. Receive 3 daily rewarded missions every 24 hours plus lifetime cash bonuses.'}
                </p>
              </div>
            </div>

            {/* Quick 24h Countdown Badge */}
            <div className="bg-slate-900/90 border border-[#2563EB] px-3.5 py-2 flex items-center space-x-2.5 shrink-0">
              <Clock className="w-4 h-4 text-blue-400 animate-pulse" />
              <div>
                <div className="text-[9px] uppercase tracking-widest text-blue-300 font-bold">
                  {isFr ? 'Renouvellement des 3 missions dans :' : 'Next 24h Reset In:'}
                </div>
                <div className="text-sm font-black text-white font-mono">
                  {dailyMissionsCountdown || '24h 00m 00s'}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="bg-white/10 backdrop-blur-xs p-3 border border-white/10 space-y-1">
              <div className="text-[10px] text-slate-300 uppercase font-bold flex items-center space-x-1">
                <Users className="w-3 h-3 text-blue-400" />
                <span>{isFr ? 'Filleuls Validés' : 'Invited Friends'}</span>
              </div>
              <div className="text-xl font-black text-white">
                {referralState?.totalFriendsInvited || 0}
              </div>
              <div className="text-[9px] text-blue-300 font-bold">
                {isFr ? '+1 nouveau palier proche' : 'Active referrals'}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xs p-3 border border-white/10 space-y-1">
              <div className="text-[10px] text-slate-300 uppercase font-bold flex items-center space-x-1">
                <Coins className="w-3 h-3 text-blue-300" />
                <span>{isFr ? 'Gains Parrainage' : 'Total Referral Earnings'}</span>
              </div>
              <div className="text-xl font-black text-blue-200">
                +{referralState?.totalEarningsCtr || 0} CTR
              </div>
              <div className="text-[9px] text-slate-300 font-bold">
                ≈ {((referralState?.totalEarningsCtr || 0) * 1000).toLocaleString('fr-FR')} FCFA
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xs p-3 border border-white/10 space-y-1">
              <div className="text-[10px] text-slate-300 uppercase font-bold flex items-center space-x-1">
                <Trophy className="w-3 h-3 text-blue-300" />
                <span>{isFr ? 'Palier Actuel' : 'VIP Tier'}</span>
              </div>
              <div className="text-sm font-black text-blue-200 uppercase">
                {isFr ? currentTier.labelFr : currentTier.labelEn}
              </div>
              <div className="text-[9px] text-slate-300">
                {currentTier.cashbackPct}% {isFr ? 'dividendes transactions' : 'tx cashback'}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xs p-3 border border-white/10 space-y-1">
              <div className="text-[10px] text-slate-300 uppercase font-bold flex items-center space-x-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                <span>{isFr ? 'Solde CTR Disponible' : 'CTR Balance'}</span>
              </div>
              <div className="text-xl font-black text-emerald-400 font-mono">
                {ctrBalance} CTR
              </div>
              <div className="text-[9px] text-slate-300 font-bold">
                {isFr ? 'Utilisable instantanément' : 'Instantly spendable'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. REFERRAL LINK & MULTI-CHANNEL SHARE BOX */}
      <div className="bg-white border-2 border-[#CBD5E1] p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center space-x-2">
            <Share2 className="w-5 h-5 text-[#2563EB]" />
            <h3 className="font-display font-black text-base text-[#0F172A] uppercase tracking-tight">
              {isFr ? 'Votre Lien Unique & Code d\'Invitation' : 'Your Unique Referral Link & Code'}
            </h3>
          </div>
          <span className="text-[10px] bg-[#EFF6FF] text-[#2563EB] font-bold px-2 py-0.5 border border-[#BFDBFE] uppercase">
            {isFr ? 'Valable pour les 195 pays' : 'Valid across 195 nations'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
          {/* Main share link bar */}
          <div className="lg:col-span-2 space-y-2">
            <label className="block text-[11px] font-bold text-[#64748B] uppercase">
              {isFr ? 'Lien d\'invitation à partager avec vos amis :' : 'Shareable referral URL:'}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={referralUrl}
                className="w-full bg-[#F8FAFC] border-2 border-[#CBD5E1] focus:border-[#2563EB] px-3 py-2 text-xs font-mono text-[#0F172A] select-all focus:outline-hidden"
              />
              <button
                onClick={copyReferralLink}
                className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center space-x-1.5 shadow-xs"
              >
                {copiedLink ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4 text-white" />}
                <span>{copiedLink ? (isFr ? 'Copié !' : 'Copied!') : (isFr ? 'Copier le Lien' : 'Copy Link')}</span>
              </button>
            </div>

            {/* Quick Channel Sharing Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold text-[#64748B] uppercase mr-1">
                {isFr ? 'Partager en 1 clic :' : 'Share in 1 click:'}
              </span>

              <button
                onClick={shareViaWhatsApp}
                className="px-2.5 py-1.5 bg-[#25D366] hover:bg-[#20BA5C] text-white text-[10px] font-bold uppercase transition-colors cursor-pointer flex items-center space-x-1"
                title="Partager sur WhatsApp"
              >
                <Smartphone className="w-3 h-3" />
                <span>WhatsApp</span>
              </button>

              <button
                onClick={shareViaTelegram}
                className="px-2.5 py-1.5 bg-[#229ED9] hover:bg-[#1D8BC0] text-white text-[10px] font-bold uppercase transition-colors cursor-pointer flex items-center space-x-1"
                title="Partager sur Telegram"
              >
                <Send className="w-3 h-3" />
                <span>Telegram</span>
              </button>

              <button
                onClick={shareViaTwitter}
                className="px-2.5 py-1.5 bg-[#0F172A] hover:bg-black text-white text-[10px] font-bold uppercase transition-colors cursor-pointer flex items-center space-x-1"
                title="Partager sur X"
              >
                <span>Post sur X</span>
              </button>

              <button
                onClick={handleShareNative}
                className="px-2.5 py-1.5 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] border border-[#CBD5E1] text-[10px] font-bold uppercase transition-colors cursor-pointer flex items-center space-x-1"
                title="Partage natif"
              >
                <Share2 className="w-3 h-3 text-[#2563EB]" />
                <span>{isFr ? 'Plus d\'options...' : 'More options...'}</span>
              </button>
            </div>
          </div>

          {/* User Referral Code Badge */}
          <div className="bg-[#F8FAFC] border-2 border-dashed border-[#CBD5E1] p-3 text-center space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-[#64748B] block">
              {isFr ? 'Votre Code Parrain Officiel' : 'Your Official Referral Code'}
            </span>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-lg font-black text-[#2563EB] tracking-wider font-mono">
                {referralCode}
              </span>
              <button
                onClick={copyReferralCode}
                className="p-1 bg-white border border-[#CBD5E1] hover:bg-[#F1F5F9] text-[#64748B] transition-colors cursor-pointer"
                title={isFr ? "Copier le code" : "Copy code"}
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <p className="text-[9px] text-[#64748B] font-sans">
              {isFr ? 'Vos amis peuvent saisir ce code à l\'inscription.' : 'Friends can enter this code at sign-up.'}
            </p>
          </div>
        </div>
      </div>

      {/* 3. THE 3 DAILY MISSIONS (EVERY 24H) WITH PUSH NOTIFICATION TRIGGER */}
      <div className="bg-white border-2 border-[#2563EB] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div className="space-y-0.5">
            <div className="flex items-center space-x-2">
              <Flame className="w-5 h-5 text-[#2563EB]" />
              <h3 className="font-display font-black text-lg text-[#0F172A] uppercase tracking-tight">
                {isFr ? 'Les 3 Missions du Jour (Renouvellement 24H)' : 'The 3 Daily Missions (24H Reset)'}
              </h3>
            </div>
            <p className="text-xs text-[#64748B] font-sans">
              {isFr
                ? 'Complétez vos 3 missions aujourd\'hui pour réclamer vos primes en CTR et Cash FCFA. Une notification push est envoyée à votre compte chaque 24h.'
                : 'Complete your 3 missions today to claim CTR and cash rewards. A push notification is sent to your account every 24 hours.'}
            </p>
          </div>

          {/* Action triggers: Simulate Push Notification & 24h Cycle reset */}
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            <button
              onClick={handleTriggerPushAlert}
              className="px-3 py-1.5 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1E40AF] border border-[#BFDBFE] text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer flex items-center space-x-1.5 shadow-2xs"
              title={isFr ? "Envoyer une notification push dans les comptes utilisateurs" : "Broadcast push alert to user accounts"}
            >
              <Bell className="w-3.5 h-3.5 text-[#2563EB] animate-wiggle" />
              <span>{isFr ? 'Tester Notification Push' : 'Test Push Notification'}</span>
            </button>

            <button
              onClick={() => setShowSimulateModal(true)}
              className="px-3 py-1.5 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] border border-[#BFDBFE] text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer flex items-center space-x-1.5"
              title={isFr ? "Simuler une inscription d'ami pour valider les missions" : "Simulate an invited friend sign-up"}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>{isFr ? 'Simuler Ami Inscrit' : 'Simulate Friend'}</span>
            </button>

            <button
              onClick={resetDailyMissions}
              className="p-1.5 bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#64748B] transition-colors cursor-pointer"
              title={isFr ? "Renouveler immédiatement les 3 missions (Cycle 24h)" : "Reset 24h missions"}
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* The 3 Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(referralState?.dailyMissions || []).map((mission: any, idx: number) => {
            const isCompleted = mission.isCompleted;
            const isClaimed = mission.isClaimed;
            const canClaim = isCompleted && !isClaimed;

            return (
              <div
                key={mission.id}
                className={`p-4 border-2 transition-all relative flex flex-col justify-between ${
                  isClaimed
                    ? 'bg-emerald-50/50 border-emerald-400'
                    : canClaim
                    ? 'bg-[#EFF6FF] border-[#2563EB] shadow-md ring-2 ring-[#BFDBFE]'
                    : 'bg-[#F8FAFC] border-[#CBD5E1]'
                }`}
              >
                <div className="space-y-3">
                  {/* Top Badge & Number */}
                  <div className="flex items-center justify-between">
                    <span className="w-6 h-6 rounded-full bg-[#0F172A] text-white flex items-center justify-center font-bold text-xs">
                      {idx + 1}
                    </span>
                    <span className="text-[9px] font-black uppercase px-2 py-0.5 bg-white border border-[#CBD5E1] text-[#2563EB]">
                      {mission.bonusBadge || 'MISSION 24H'}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h4 className="font-display font-black text-sm text-[#0F172A] uppercase tracking-tight">
                      {isFr ? mission.title : mission.titleEn || mission.title}
                    </h4>
                    <p className="text-[11px] text-[#475569] font-sans mt-1 leading-relaxed">
                      {isFr ? mission.description : mission.descriptionEn || mission.description}
                    </p>
                  </div>

                  {/* Rewards preview */}
                  <div className="p-2.5 bg-white border border-[#CBD5E1] flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-1.5">
                      <Sparkles className="w-4 h-4 text-[#2563EB]" />
                      <span className="font-black text-[#0F172A] font-mono">
                        +{mission.rewardCtr} CTR
                      </span>
                    </div>
                    {mission.rewardFiat && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 border border-emerald-200">
                        +{mission.rewardFiat.amount.toLocaleString('fr-FR')} {mission.rewardFiat.currency}
                      </span>
                    )}
                  </div>

                  {/* Progress indicator */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-[#64748B]">
                      <span>{isFr ? 'Progression :' : 'Progress:'}</span>
                      <span>{mission.currentCount} / {mission.targetCount}</span>
                    </div>
                    <div className="w-full bg-[#E2E8F0] h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isCompleted ? 'bg-emerald-500' : 'bg-[#2563EB]'
                        }`}
                        style={{ width: `${Math.min(100, (mission.currentCount / mission.targetCount) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom Action Button */}
                <div className="pt-4 mt-3 border-t border-[#E2E8F0]">
                  {isClaimed ? (
                    <div className="w-full py-2 bg-emerald-600 text-white text-xs font-black uppercase text-center flex items-center justify-center space-x-1.5 shadow-2xs">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{isFr ? 'Récompense Réclamée' : 'Reward Claimed'}</span>
                    </div>
                  ) : canClaim ? (
                    <button
                      disabled={claimingMissionId === mission.id}
                      onClick={async () => {
                        setClaimingMissionId(mission.id);
                        try {
                          await claimReferralDailyMission(mission.id);
                        } finally {
                          setClaimingMissionId(null);
                        }
                      }}
                      className="w-full py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-md flex items-center justify-center space-x-1.5"
                    >
                      <Gift className="w-4 h-4" />
                      <span>
                        {claimingMissionId === mission.id
                          ? (isFr ? 'Crédit en cours...' : 'Claiming...')
                          : isFr
                          ? `Réclamer (+${mission.rewardCtr} CTR${mission.rewardFiat ? ` + ${mission.rewardFiat.amount.toLocaleString('fr-FR')} ${mission.rewardFiat.currency}` : ''})`
                          : `Claim (+${mission.rewardCtr} CTR${mission.rewardFiat ? ` + ${mission.rewardFiat.amount.toLocaleString('en-US')} ${mission.rewardFiat.currency}` : ''})`}
                      </span>
                    </button>
                  ) : mission.type === 'share' ? (
                    <button
                      onClick={copyReferralLink}
                      className="w-full py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{isFr ? 'Partager Maintenant' : 'Share Now'}</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowSimulateModal(true)}
                      className="w-full py-2 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] border border-[#CBD5E1] text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                    >
                      <UserPlus className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>{isFr ? 'Inviter un Ami' : 'Invite Friend'}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. VIP TIERS & PASSIVE CASHBACK DIVIDENDS */}
      <div className="bg-white border-2 border-[#CBD5E1] p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-[#2563EB]" />
            <h3 className="font-display font-black text-base text-[#0F172A] uppercase tracking-tight">
              {isFr ? 'Paliers Ambassadeurs & Dividendes à Vie' : 'Ambassador Tiers & Lifetime Dividends'}
            </h3>
          </div>
          <span className="text-[10px] text-[#64748B] font-mono uppercase">
            {isFr ? 'Progression automatique' : 'Automatic progression'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {REFERRAL_TIERS.map((tier) => {
            const isUserCurrent = currentTier.tier === tier.tier;

            return (
              <div
                key={tier.tier}
                className={`p-4 border-2 transition-all ${
                  isUserCurrent
                    ? 'border-[#2563EB] bg-[#EFF6FF] shadow-sm ring-2 ring-[#BFDBFE]'
                    : 'border-[#CBD5E1] bg-[#F8FAFC]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 border ${tier.bgBadge}`}>
                    {isFr ? tier.labelFr : tier.labelEn}
                  </span>
                  {isUserCurrent && (
                    <span className="text-[9px] font-bold text-white bg-[#2563EB] px-1.5 py-0.2 uppercase">
                      {isFr ? 'Votre Palier' : 'Current'}
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-black text-[#0F172A]">
                    {tier.minFriends} {tier.maxFriends > 1000 ? '+' : `à ${tier.maxFriends}`} {isFr ? 'amis' : 'friends'}
                  </div>
                  <div className="text-sm font-black text-emerald-700">
                    +{tier.baseBonusCtr} CTR <span className="text-[11px] font-bold text-[#475569]">/ filleul</span>
                  </div>
                  <div className="text-[11px] font-bold text-[#2563EB]">
                    {tier.cashbackPct}% {isFr ? 'de dividende P2P' : 'P2P dividends'}
                  </div>
                  <p className="text-[10px] text-[#64748B] pt-1 border-t border-[#E2E8F0] font-sans">
                    {isFr ? tier.perkFr : tier.perkEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. LISTE DES FILLEULS (ID & NOM) */}
      <div className="bg-white border-2 border-[#CBD5E1] p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2">
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-[#2563EB]" />
            <h4 className="font-display font-black text-sm text-[#0F172A] uppercase">
              {isFr ? 'Mes Filleuls (ID & Nom)' : 'My Referrals (ID & Name)'}
            </h4>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-[#2563EB] bg-[#EFF6FF] border border-[#BFDBFE] px-2 py-0.5 font-mono font-bold uppercase">
              {referralState?.recentReferrals?.length || 0} {isFr ? 'filleul(s)' : 'referral(s)'}
            </span>
            <button
              type="button"
              onClick={() => void handleRefreshReferrals()}
              disabled={isRefreshingReferrals}
              className="inline-flex items-center gap-1 px-2 py-1 bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#2563EB] border border-[#CBD5E1] text-[10px] font-mono font-bold uppercase cursor-pointer transition-colors"
            >
              <RefreshCw className={`w-3 h-3 ${isRefreshingReferrals ? 'animate-spin' : ''}`} />
              <span>{isFr ? 'Actualiser' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {(referralState?.recentReferrals?.length || 0) > 3 && (
          <input
            type="text"
            value={referralSearch}
            onChange={(e) => setReferralSearch(e.target.value)}
            placeholder={isFr ? 'Rechercher un filleul par nom ou ID (CR-XXXX)...' : 'Search referral by name or ID (CR-XXXX)...'}
            className="w-full px-3 py-1.5 bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#2563EB] focus:outline-none text-xs font-mono text-[#0F172A]"
          />
        )}

        <div className="divide-y divide-[#E2E8F0] max-h-80 overflow-y-auto">
          {(() => {
            const list = Array.isArray(referralState?.recentReferrals) ? referralState.recentReferrals : [];
            const q = referralSearch.trim().toLowerCase();
            const filtered = q
              ? list.filter((f: any) =>
                  `${f?.name || ''} ${f?.code || ''} ${f?.referred_user_id || ''} ${f?.username || ''}`
                    .toLowerCase()
                    .includes(q)
                )
              : list;

            if (filtered.length === 0) {
              return (
                <div className="py-6 text-center text-[#64748B] text-xs">
                  {list.length === 0
                    ? (isFr
                        ? 'Aucun filleul inscrit via votre lien pour le moment. Partagez votre lien de parrainage pour voir la liste ici !'
                        : 'No referrals yet. Share your referral link to see your referred users here!')
                    : (isFr ? 'Aucun filleul ne correspond à cette recherche.' : 'No referral matches your search.')}
                </div>
              );
            }

            return filtered.map((friend: any) => {
              const displayCode = friend.code || 'CR-MEMBRE';
              const accountId = friend.referred_user_id || friend.id || '';
              return (
                <div key={friend.id || displayCode} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-black text-[#0F172A] text-sm">
                        {friend.name || (isFr ? 'Membre Certifié' : 'Certified Member')}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleCopyFriendCode(displayCode)}
                        title={isFr ? 'Copier l’ID du filleul' : 'Copy referral ID'}
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#EFF6FF] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-[#BFDBFE] text-[11px] font-mono font-black cursor-pointer transition-colors"
                      >
                        <span>ID : {displayCode}</span>
                        {copiedFriendId === displayCode ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                      {friend.status === 'active_transactor' && (
                        <span className="px-1.5 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] font-bold uppercase">
                          {isFr ? 'Actif' : 'Active'}
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-[#64748B] flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono">
                      <span>{friend.date || '—'}</span>
                      <span>•</span>
                      <span>{isFr ? 'Inscrit via lien de parrainage' : 'Joined via referral link'}</span>
                      {accountId && accountId !== `ref_${displayCode}` && (
                        <>
                          <span>•</span>
                          <span className="text-[#475569]">
                            {isFr ? 'Réf. compte :' : 'Account ID:'} {accountId}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="text-left sm:text-right shrink-0">
                    <div className="font-black text-emerald-700 font-mono">
                      +{friend.rewardEarnedCtr || 50} CTR
                    </div>
                    {friend.rewardEarnedFiat && (
                      <div className="text-[10px] text-[#64748B]">
                        {friend.rewardEarnedFiat}
                      </div>
                    )}
                  </div>
                </div>
              );
            });
          })()}
        </div>
      </div>

      {/* SIMULATE INVITE MODAL */}
      {showSimulateModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-[#2563EB] shadow-2xl max-w-md w-full p-5 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center space-x-2">
                <UserPlus className="w-5 h-5 text-[#2563EB]" />
                <h4 className="font-display font-black text-sm uppercase text-[#0F172A]">
                  {isFr ? 'Simuler l\'Inscription d\'un Ami' : 'Simulate Friend Onboarding'}
                </h4>
              </div>
              <button
                onClick={() => setShowSimulateModal(false)}
                className="text-[#64748B] hover:text-[#0F172A] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-[#475569] font-sans">
              {isFr
                ? 'Cet outil de test vous permet de valider le bon fonctionnement des 3 missions de parrainage et de tester le crédit immédiat des récompenses sur votre compte.'
                : 'This interactive simulation lets you test the 3 daily referral missions and immediate reward crediting on your account.'}
            </p>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-[#64748B] uppercase">
                {isFr ? 'Nom du contact invité (optionnel) :' : 'Friend name (optional):'}
              </label>
              <input
                type="text"
                value={simulatedFriendName}
                onChange={(e) => setSimulatedFriendName(e.target.value)}
                placeholder="Ex : Marc Dupont, Studio Horizon..."
                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] p-2 text-xs font-mono text-[#0F172A] focus:outline-hidden focus:border-[#2563EB]"
              />
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                onClick={() => setShowSimulateModal(false)}
                className="px-3 py-1.5 bg-[#F1F5F9] text-[#64748B] hover:text-[#0F172A] text-xs font-bold uppercase cursor-pointer"
              >
                {isFr ? 'Annuler' : 'Cancel'}
              </button>
              <button
                onClick={handleSimulateInviteConfirm}
                disabled={isSimulatingInvite}
                className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase cursor-pointer flex items-center space-x-1.5 shadow-xs"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{isFr ? 'Valider l\'Inscription' : 'Confirm Invite'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
