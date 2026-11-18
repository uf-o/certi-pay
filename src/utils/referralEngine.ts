import { ReferralMission, UserReferralState, ReferredFriend, AppNotification } from '../types.js';

export const DAILY_MISSION_DURATION_HOURS = 24;

/**
 * Calculates time remaining until next 24h midnight UTC/local reset
 */
export function getNextDailyReset(): {
  resetDate: Date;
  secondsRemaining: number;
  formattedRemaining: string;
} {
  const now = new Date();
  const nextReset = new Date(now);
  nextReset.setHours(24, 0, 0, 0); // Next local midnight

  const diffMs = Math.max(0, nextReset.getTime() - now.getTime());
  const secondsRemaining = Math.floor(diffMs / 1000);
  const hours = Math.floor(secondsRemaining / 3600);
  const minutes = Math.floor((secondsRemaining % 3600) / 60);
  const seconds = secondsRemaining % 60;

  const formattedRemaining = `${hours.toString().padStart(2, '0')}h ${minutes
    .toString()
    .padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`;

  return {
    resetDate: nextReset,
    secondsRemaining,
    formattedRemaining
  };
}

/**
 * Returns 3 attractive daily referral missions refreshed every 24 hours
 */
export function generateDailyMissions(cycleDateStr: string = new Date().toISOString().slice(0, 10)): ReferralMission[] {
  const { resetDate } = getNextDailyReset();
  const expiresAt = resetDate.toISOString();

  return [
    {
      id: `m_share_${cycleDateStr}`,
      code: 'M-01',
      title: 'Partage Éclair du Lien de Parrainage',
      titleEn: 'Instant Referral Link Sharing',
      description: 'Partagez votre lien ou QR code Certified à au moins 1 contact (WhatsApp, X, Telegram ou SMS).',
      descriptionEn: 'Share your personal Certified link or QR code with at least 1 contact (WhatsApp, X, Telegram or SMS).',
      targetCount: 1,
      currentCount: 0,
      rewardCtr: 25,
      rewardFiat: {
        amount: 2500,
        currency: 'FCFA'
      },
      bonusBadge: 'BONUS IMMÉDIAT',
      type: 'share',
      isCompleted: false,
      isClaimed: false,
      expiresAt
    },
    {
      id: `m_invite1_${cycleDateStr}`,
      code: 'M-02',
      title: 'Recrutement Actif : 1 Nouvel Ami Inscrit',
      titleEn: 'Active Referral: 1 New Friend Onboarded',
      description: 'Parrainez 1 utilisateur qui rejoint Certified avec votre code ou réclame un paiement.',
      descriptionEn: 'Onboard 1 user who signs up or claims funds using your personal referral code.',
      targetCount: 1,
      currentCount: 0,
      rewardCtr: 100,
      rewardFiat: {
        amount: 10000,
        currency: 'FCFA'
      },
      bonusBadge: '+10 000 FCFA CASH',
      type: 'invite_one',
      isCompleted: false,
      isClaimed: false,
      expiresAt
    },
    {
      id: `m_invite3_${cycleDateStr}`,
      code: 'M-03',
      title: 'Le Trio Gagnant : 3 Inscriptions en 24H',
      titleEn: 'Winning Trio: 3 Onboarded Friends in 24H',
      description: 'Débloquez le jackpot communautaire en parrainant 3 créateurs ou entreprises aujourd\'hui.',
      descriptionEn: 'Unlock the community jackpot by referring 3 creators or enterprises within 24 hours.',
      targetCount: 3,
      currentCount: 0,
      rewardCtr: 300,
      rewardFiat: {
        amount: 25000,
        currency: 'FCFA'
      },
      bonusBadge: 'JACKPOT 25 000 FCFA',
      type: 'invite_three',
      isCompleted: false,
      isClaimed: false,
      expiresAt
    }
  ];
}

/**
 * Referral VIP Tiers configuration
 */
export const REFERRAL_TIERS = [
  {
    tier: 'bronze' as const,
    labelFr: 'Ambassadeur Bronze',
    labelEn: 'Bronze Ambassador',
    minFriends: 0,
    maxFriends: 2,
    badgeColor: '#1E40AF',
    bgBadge: 'bg-blue-50 text-blue-900 border-blue-200',
    cashbackPct: 2,
    baseBonusCtr: 50,
    perkFr: '+50 CTR / ami • Reçus sécurisés 0% frais',
    perkEn: '+50 CTR / friend • 0% fee certified receipts'
  },
  {
    tier: 'silver' as const,
    labelFr: 'Ambassadeur Argent',
    labelEn: 'Silver Ambassador',
    minFriends: 3,
    maxFriends: 9,
    badgeColor: '#475569',
    bgBadge: 'bg-slate-100 text-slate-900 border-slate-300',
    cashbackPct: 5,
    baseBonusCtr: 100,
    perkFr: '+100 CTR / ami • 5% cashback transactions filleuls',
    perkEn: '+100 CTR / friend • 5% cashback on referrals tx'
  },
  {
    tier: 'gold' as const,
    labelFr: 'Ambassadeur Or VIP',
    labelEn: 'Gold VIP Ambassador',
    minFriends: 10,
    maxFriends: 24,
    badgeColor: '#2563EB',
    bgBadge: 'bg-[#EFF6FF] text-[#1E40AF] border-[#93C5FD]',
    cashbackPct: 7.5,
    baseBonusCtr: 250,
    perkFr: '+250 CTR / ami • Accès prioritaire briefs entreprises VIP',
    perkEn: '+250 CTR / friend • Priority access to VIP briefs'
  },
  {
    tier: 'diamond' as const,
    labelFr: 'Partenaire Élite Diamant',
    labelEn: 'Diamond Elite Partner',
    minFriends: 25,
    maxFriends: 99999,
    badgeColor: '#2563EB',
    bgBadge: 'bg-blue-100 text-blue-900 border-blue-400',
    cashbackPct: 10,
    baseBonusCtr: 500,
    perkFr: '+500 CTR / ami • Carte Virtuelle Black + 10% dividendes à vie',
    perkEn: '+500 CTR / friend • Black Virtual Card + 10% lifetime dividends'
  }
];

export function getTierForFriends(count: number) {
  if (count >= 25) return REFERRAL_TIERS[3];
  if (count >= 10) return REFERRAL_TIERS[2];
  if (count >= 3) return REFERRAL_TIERS[1];
  return REFERRAL_TIERS[0];
}

export function computeTierProgress(count: number): {
  tier: 'bronze' | 'silver' | 'gold' | 'diamond';
  tierProgress: number;
  nextTierTarget: number;
} {
  if (count >= 25) {
    return { tier: 'diamond', tierProgress: 100, nextTierTarget: 25 };
  }
  if (count >= 10) {
    return {
      tier: 'gold',
      tierProgress: Math.min(100, Math.round(((count - 10) / 15) * 100)),
      nextTierTarget: 25
    };
  }
  if (count >= 3) {
    return {
      tier: 'silver',
      tierProgress: Math.min(100, Math.round(((count - 3) / 7) * 100)),
      nextTierTarget: 10
    };
  }
  return {
    tier: 'bronze',
    tierProgress: Math.min(100, Math.round((count / 3) * 100)),
    nextTierTarget: 3
  };
}

/**
 * Creates initial default referral state for a user
 */
export function createInitialReferralState(userId: string, userCode: string = ''): UserReferralState {
  const todayStr = new Date().toISOString().slice(0, 10);

  return {
    userId,
    referralCode: userCode || '',
    totalFriendsInvited: 0,
    totalEarningsCtr: 0,
    tier: 'bronze',
    tierProgress: 0,
    nextTierTarget: 3,
    lastDailyReset: todayStr,
    dailyMissions: generateDailyMissions(todayStr),
    recentReferrals: []
  };
}

/**
 * Sends a native browser push notification if granted
 */
export async function sendNativePushNotification(title: string, options?: NotificationOptions): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }

  try {
    if (Notification.permission === 'granted') {
      new Notification(title, {
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        ...options
      });
      return true;
    } else if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        new Notification(title, {
          icon: '/favicon.ico',
          badge: '/favicon.ico',
          ...options
        });
        return true;
      }
    }
  } catch (err) {
    console.warn('Native push notification skipped or not allowed:', err);
  }
  return false;
}
