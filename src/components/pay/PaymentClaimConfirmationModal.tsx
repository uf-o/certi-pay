import React from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  CheckCircle2,
  DollarSign,
  Send,
  Sparkles,
  ShieldCheck,
  Database,
  ArrowRight,
  X,
  Wallet,
  Users
} from 'lucide-react';

export const PaymentClaimConfirmationModal: React.FC = () => {
  const {
    showClaimRewardModal,
    setShowClaimRewardModal,
    claimedReward,
    setModule,
    setMarketPhase,
    setPayTab,
    setShowDataModal,
    currentUser,
    balances,
    language,
    formatCurrencyAmount
  } = useApp() as any;

  const isFr = language === 'fr';

  if (!showClaimRewardModal || !claimedReward) return null;

  const formattedClaimedAmount = formatCurrencyAmount
    ? formatCurrencyAmount(claimedReward.amount, claimedReward.currency)
    : `${claimedReward.amount.toLocaleString(isFr ? 'fr-FR' : 'en-US')} ${claimedReward.currency}`;

  const claimedCurr = (claimedReward.currency || 'USD').toUpperCase();
  const matchedBalance = balances.find((b: any) => b.currency_code === claimedCurr);
  const currentBalanceFormatted = matchedBalance?.balance_formatted
    ? `${matchedBalance.balance_formatted} ${claimedCurr}`
    : formattedClaimedAmount;

  const handleGoToPayHub = () => {
    setShowClaimRewardModal(false);
    setModule('pay');
    setPayTab('history');
  };

  const handleGoToCatalog = () => {
    setShowClaimRewardModal(false);
    setModule('market');
    setMarketPhase(1);
    setShowDataModal(false);
  };

  return (
    <div
      id="modal-payment-claim-confirmation"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 font-mono animate-in fade-in duration-200"
    >
      <div className="bg-white border-2 border-[#2563EB] shadow-2xl max-w-xl w-full flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header with Certified Cockade */}
        <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] p-5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <OfficialCertificationBadge size="md" />
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-display font-black text-lg text-[#0F172A] uppercase tracking-tight">
                  CERTIFIED PAY
                </span>
                <span className="px-2 py-0.5 bg-[#7C3AED] text-white text-[10px] font-black uppercase tracking-wider">
                  {isFr ? 'CRÉDITÉ' : 'CREDITED'}
                </span>
              </div>
              <p className="text-[11px] text-[#64748B] font-bold uppercase mt-0.5 tracking-wider">
                {isFr ? 'Confirmation Officielle de Virement' : 'Official Settlement Confirmation'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowClaimRewardModal(false)}
            className="text-[#64748B] hover:text-[#0F172A] p-1.5 hover:bg-[#E2E8F0] transition-colors cursor-pointer"
            title={isFr ? 'Fermer' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Main Success Announcement Card */}
          <div className="bg-gradient-to-br from-[#F5F3FF] via-white to-[#FAF5FF] border border-[#DDD6FE] p-5 text-center space-y-2 relative overflow-hidden">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-purple-100 text-purple-700 border border-purple-300 rounded-none mb-1 shadow-2xs">
              <Sparkles className="w-8 h-8 text-purple-600" />
            </div>

            <div className="text-xs text-purple-700 font-bold uppercase tracking-wider">
              {isFr ? 'FÉLICITATIONS !' : 'CONGRATULATIONS!'}
            </div>

            <h3 className="text-3xl sm:text-4xl font-display font-black text-[#0F172A] tracking-tight">
              +{formattedClaimedAmount}
            </h3>

            <p className="text-xs text-[#334155] font-sans">
              {isFr ? (
                <>
                  Cette somme de <strong>{formattedClaimedAmount}</strong> a été créditée avec succès sur votre compte{' '}
                  <strong className="text-[#0F172A]">{currentUser?.display_name || 'Utilisateur'}</strong> (
                  <span className="font-mono text-purple-700 font-bold">{currentUser?.code || 'CR-XXXX'}</span>).
                </>
              ) : (
                <>
                  The amount of <strong>{formattedClaimedAmount}</strong> has been successfully credited to your account{' '}
                  <strong className="text-[#0F172A]">{currentUser?.display_name || 'User'}</strong> (
                  <span className="font-mono text-purple-700 font-bold">{currentUser?.code || 'CR-XXXX'}</span>).
                </>
              )}
            </p>

            {claimedReward.senderName && (
              <div className="inline-flex items-center space-x-1.5 text-[11px] bg-white border border-[#CBD5E1] px-3 py-1 text-[#475569] font-mono mt-1">
                <span>{isFr ? 'Transféré par :' : 'Transferred by:'}</span>
                <span className="font-black text-[#0F172A]">{claimedReward.senderName}</span>
                {claimedReward.senderCode && (
                  <span className="text-[#2563EB] font-bold">({claimedReward.senderCode})</span>
                )}
              </div>
            )}
          </div>

          {/* Educational Block 1: Direct Payment between users */}
          <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-4 space-y-2.5">
            <div className="flex items-center space-x-2 text-xs font-black text-[#2563EB] uppercase tracking-wider">
              <Users className="w-4 h-4" />
              <span>{isFr ? 'Moyen de Paiement Direct Entre Utilisateurs' : 'Direct P2P Settlement Between Members'}</span>
            </div>
            <p className="text-xs text-[#334155] font-sans leading-relaxed">
              {isFr ? (
                <>
                  <strong>Certified Pay</strong> est un moyen de paiement direct, sécurisé et garanti à <strong>0% de frais</strong> entre tous les utilisateurs de l'application. Vous pouvez à tout moment envoyer de l'argent instantanément à un autre créateur ou entreprise directement depuis l'application via son <strong>@identifiant</strong> ou son <strong>Code Certified</strong> (ex: <em>CR-8842</em>).
                </>
              ) : (
                <>
                  <strong>Certified Pay</strong> is a direct, secure payment network with <strong>0.00% member fees</strong> between all app users. You can instantly transfer money to any other creator or enterprise directly via their <strong>@username</strong> or <strong>Certified Code</strong> (e.g. <em>CR-8842</em>).
                </>
              )}
            </p>
          </div>

          {/* Educational Block 2: How to send to someone without an account via Catalog */}
          <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-4 space-y-2.5">
            <div className="flex items-center space-x-2 text-xs font-black text-[#1D4ED8] uppercase tracking-wider">
              <Database className="w-4 h-4 text-[#2563EB]" />
              <span>{isFr ? 'Envoyer à une Personne Non Encore Inscrite ?' : 'Send to Someone Not Yet Registered?'}</span>
            </div>
            <p className="text-xs text-[#1E3A8A] font-sans leading-relaxed">
              {isFr ? (
                <>
                  Si la personne à qui vous souhaitez envoyer de l'argent n'est <strong>pas encore inscrite</strong> sur l'application, vous pouvez vous rendre dans la section <strong>« Catalogue »</strong> ou l'onglet <strong>« Lien de Paiement »</strong> pour générer un <strong>lien d'envoi personnalisé (montant au choix)</strong>.
                  <br className="mt-1" />
                  Ce lien stocke l'argent de manière permanente. Dès que le destinataire ouvre le lien et crée son compte, les fonds sont <strong>automatiquement crédités</strong> sur son solde !
                </>
              ) : (
                <>
                  If the recipient you wish to pay has <strong>not registered yet</strong>, simply open the <strong>"Catalog"</strong> section or the <strong>"Payment Link"</strong> tab to generate a <strong>custom Send Link (amount of your choice)</strong>.
                  <br className="mt-1" />
                  This link preserves the funds permanently. As soon as the receiver opens the link and creates their account, the funds are <strong>automatically credited</strong> to their balance!
                </>
              )}
            </p>
          </div>

          {/* Current balance display */}
          <div className="bg-white border border-[#E2E8F0] p-3 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2 text-[#64748B]">
              <Wallet className="w-4 h-4 text-[#2563EB]" />
              <span className="font-bold uppercase tracking-wider">
                {isFr ? `Solde ${claimedCurr} Disponible :` : `Available ${claimedCurr} Balance:`}
              </span>
            </div>
            <div className="font-display font-black text-[#0F172A] text-base">
              {currentBalanceFormatted}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-[#F8FAFC] border-t border-[#E2E8F0] p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={handleGoToCatalog}
            className="w-full sm:w-auto px-4 py-2.5 bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center space-x-1.5"
          >
            <Database className="w-4 h-4 text-[#2563EB]" />
            <span>{isFr ? 'Section Catalogue' : 'Catalog Section'}</span>
          </button>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <button
              onClick={handleGoToPayHub}
              className="w-full sm:w-auto px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-mono font-black uppercase tracking-wider transition-all cursor-pointer shadow-xs flex items-center justify-center space-x-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isFr ? 'Voir Mon Solde (Pay)' : 'Open Pay Hub'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setShowClaimRewardModal(false)}
              className="px-4 py-2.5 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              {isFr ? 'Compris' : 'Got it'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
