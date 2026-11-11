import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  Coins,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  Zap,
  Lock,
  Wallet,
  Clock,
  RefreshCw,
  Gift,
  Scale
} from 'lucide-react';

export const RefillWalletCard: React.FC = () => {
  const {
    refillWallet,
    currentUser,
    setShowGoogleAuthModal,
    displayCurrency,
    getTotalPortfolioInCurrency,
    balances = [],
    language
  } = useApp();

  const [isLoading, setIsLoading] = useState(false);
  const [lastRefillTime, setLastRefillTime] = useState<string | null>(null);
  const [totalRefills, setTotalRefills] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('certi_pay_refill_count') || 0);
    } catch {
      return 0;
    }
  });

  const isFr = language === 'fr';

  const usdBalance = balances.find((b: any) => b.currency_code === 'USD');
  const ctrBalance = balances.find((b: any) => b.currency_code === 'CTR');
  const portfolio = getTotalPortfolioInCurrency ? getTotalPortfolioInCurrency(displayCurrency) : { formatted: '$999,999,999,999.00' };

  const handleRefill = async () => {
    if (!currentUser) {
      setShowGoogleAuthModal(true);
      return;
    }

    setIsLoading(true);
    try {
      const success = await refillWallet();
      if (success) {
        const nextCount = totalRefills + 1;
        setTotalRefills(nextCount);
        setLastRefillTime(new Date().toLocaleTimeString(isFr ? 'fr-FR' : 'en-US'));
        try {
          localStorage.setItem('certi_pay_refill_count', String(nextCount));
        } catch (_) {}
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 font-mono animate-in fade-in duration-200">
      {/* Main Refill Action Card */}
      <div className="bg-white border-2 border-[#2563EB] shadow-xl overflow-hidden">
        {/* Card Header */}
        <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-5 sm:p-6 border-b-2 border-[#2563EB]">
          <div className="flex items-center space-x-2 text-[10px] sm:text-xs text-[#38BDF8] uppercase tracking-widest mb-1.5 font-black">
            <OfficialCertificationBadge size="xs" />
            <span>{isFr ? "Recharge Autonome & Dotation Instantanée" : "Autonomous Refill & Instant Liquidity"}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-[#2563EB] flex items-center justify-center text-white shrink-0 border border-blue-400 shadow-md">
                <Coins className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-display font-black text-white uppercase tracking-tight">
                  {isFr ? "Recharger mon Portefeuille" : "Refill My Wallet"}
                </h2>
                <p className="text-xs text-slate-300 mt-0.5">
                  {isFr
                    ? "Crédit immédiat de 1 000 $ USD et 100 CTR sur votre compte en un seul clic"
                    : "Instantly deposit $1,000 USD and 100 CTR into your wallet with 1 click"}
                </p>
              </div>
            </div>

            <div className="px-3 py-1.5 bg-[#2563EB]/25 border border-[#38BDF8]/40 rounded-sm text-right shrink-0">
              <span className="text-[9px] uppercase text-[#38BDF8] block font-bold">Protocole 0.00% Frais</span>
              <span className="text-xs font-black text-white">100% GRATUIT</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-7 space-y-6 text-xs text-[#0F172A]">
          {/* Liquidity Pack Visual Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* USD Pack */}
            <div className="p-4 bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-400 shadow-2xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider flex items-center space-x-1">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Dollar Américain</span>
                </span>
                <span className="px-2 py-0.5 bg-emerald-600 text-white font-mono font-black text-[9px] uppercase">
                  +1 000 USD
                </span>
              </div>
              <div className="text-2xl font-mono font-black text-emerald-950">
                +$1,000.00
              </div>
              <p className="text-[11px] text-emerald-800">
                {isFr ? "Disponible pour tous vos virements et conversions P2P." : "Available for all your P2P transfers and swaps."}
              </p>
            </div>

            {/* CTR Pack */}
            <div className="p-4 bg-gradient-to-br from-purple-50 to-white border-2 border-purple-400 shadow-2xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-purple-800 uppercase tracking-wider flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                  <span>Jetons Certified</span>
                </span>
                <span className="px-2 py-0.5 bg-purple-600 text-white font-mono font-black text-[9px] uppercase">
                  +100 CTR
                </span>
              </div>
              <div className="text-2xl font-mono font-black text-purple-950">
                +100 CTR
              </div>
              <p className="text-[11px] text-purple-800">
                {isFr ? "Parité stable 1 CTR = 1 000 FCFA / XAF pour le réseau." : "Stable parity 1 CTR = 1,000 FCFA / XAF across rails."}
              </p>
            </div>
          </div>

          {/* Current Live Balances Status */}
          <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] space-y-2.5">
            <div className="flex items-center justify-between text-[11px] border-b border-[#E2E8F0] pb-2">
              <span className="text-[#64748B] font-bold uppercase flex items-center space-x-1.5">
                <Wallet className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>{isFr ? "Solde USD actuel" : "Current USD Balance"}</span>
              </span>
              <span className="font-mono font-black text-[#0F172A] text-sm">
                ${usdBalance ? usdBalance.balance_formatted : '0.00'} USD
              </span>
            </div>

            <div className="flex items-center justify-between text-[11px] border-b border-[#E2E8F0] pb-2">
              <span className="text-[#64748B] font-bold uppercase flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                <span>{isFr ? "Solde CTR actuel" : "Current CTR Balance"}</span>
              </span>
              <span className="font-mono font-black text-purple-700 text-sm">
                {ctrBalance ? ctrBalance.balance_formatted : '0'} CTR
              </span>
            </div>

            <div className="flex items-center justify-between text-[11px] pt-0.5">
              <span className="text-[#64748B] font-bold uppercase">
                {isFr ? "Valeur Totale du Portefeuille" : "Total Portfolio Value"}
              </span>
              <span className="font-mono font-black text-[#2563EB] text-base">
                {portfolio.formatted}
              </span>
            </div>
          </div>

          {/* MAIN PROMINENT REFILL BUTTON */}
          <button
            type="button"
            id="btn-execute-refill-wallet"
            onClick={handleRefill}
            disabled={isLoading}
            className="w-full py-4 px-6 bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#2563EB] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white font-mono font-black uppercase text-sm sm:text-base tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl active:scale-[0.99] disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>{isFr ? "Crédit en cours..." : "Refilling Wallet..."}</span>
              </>
            ) : (
              <>
                <Coins className="w-5 h-5 text-amber-300" />
                <span>{isFr ? "Recharger mon portefeuille (+$1,000 & +100 CTR)" : "Refill my wallet (+$1,000 & +100 CTR)"}</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>

          {/* Refill Stats & Feedback */}
          {lastRefillTime && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-center justify-between text-[11px] animate-in fade-in">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {isFr
                    ? `Dernière recharge effectuée à ${lastRefillTime} avec succès !`
                    : `Last refill completed at ${lastRefillTime} successfully!`}
                </span>
              </div>
              <span className="font-bold uppercase text-[10px]">
                {totalRefills} {isFr ? "recharge(s)" : "refill(s)"}
              </span>
            </div>
          )}

          {/* Security & Legal Notice */}
          <div className="p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] space-y-2 text-[10.5px] text-[#475569] leading-relaxed">
            <div className="flex items-center space-x-1.5 font-bold text-[#0F172A] uppercase">
              <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
              <span>{isFr ? "Garantie Patrimoniale & Finalité Immédiate" : "Patrimonial Guarantee & Instant Finality"}</span>
            </div>
            <p>
              {isFr
                ? "Chaque recharge émise est scellée par écriture scripturale atomique ACID. Les fonds crédités intègrent immédiatement votre patrimoine numérique souverain et peuvent être échangés, transférés ou convertis sans délai."
                : "Each issued refill is recorded by ACID scriptural settlement. Credited funds instantly join your sovereign digital assets and can be transferred or swapped without delay."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
