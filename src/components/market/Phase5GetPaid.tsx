import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { sanitizeEmailForDisplay } from '../../utils/sanitizeEmail.js';
import {
  CreditCard,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Building2,
  Lock,
  ExternalLink,
  Receipt as ReceiptIcon,
  RefreshCw,
  Coins,
  FileText,
  UserCheck
} from 'lucide-react';

export const Phase5GetPaid: React.FC = () => {
  const {
    projectBrief,
    selectedOpportunity,
    selectedCompany,
    currentUser,
    setShowGoogleAuthModal,
    setModule,
    setPayTab,
    depositMarketPayout,
    setMarketPhase,
    setMarketView,
    selectedReceipt,
    setSelectedReceipt,
    t,
    language
  } = useApp();

  const isFr = language === 'fr';

  const [isProcessing, setIsProcessing] = useState(false);
  const [payoutClaimed, setPayoutClaimed] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState<'FCFA' | 'USD' | 'EUR' | 'CTR' | 'GBP' | 'CHF'>('FCFA');
  const [latestReceipt, setLatestReceipt] = useState<any | null>(null);

  const isUserAuthenticated = Boolean(currentUser && currentUser.id && currentUser.email);

  if (!projectBrief || !selectedOpportunity) {
    return (
      <div className="bg-white border border-[#E2E8F0] p-12 text-center shadow-sm font-mono">
        <CreditCard className="w-12 h-12 text-[#94A3B8] mx-auto mb-3" />
        <h3 className="font-display font-black text-xl text-[#0F172A] uppercase tracking-tight">
          {isFr ? "Aucun Projet Vérifié pour le Règlement" : "No Verified Project for Settlement"}
        </h3>
        <p className="text-xs text-[#64748B] mt-1 uppercase">
          {isFr ? "Veuillez finaliser le cahier des charges et la validation du Post Studio au préalable." : "Please finalize specifications and Post Studio validation beforehand."}
        </p>
        <button
          onClick={() => setMarketPhase(1)}
          className="mt-4 px-5 py-2.5 bg-[#2563EB] text-white text-xs font-black uppercase tracking-wider shadow-sm cursor-pointer hover:bg-[#1D4ED8]"
        >
          {t('p5_back_to_p1', "Commencer à l'Étape 01")}
        </button>
      </div>
    );
  }

  // Calculate currency conversions based on base USD budget
  const getPayoutAmount = (curr: string) => {
    const baseUsd = projectBrief.budget_fiat || 4500;
    switch (curr) {
      case 'CTR':
        return projectBrief.budget_ctr || baseUsd * 10;
      case 'EUR':
        return Math.round(baseUsd * 0.92 * 100) / 100;
      case 'FCFA':
      case 'XAF':
        return Math.round(baseUsd * 605);
      case 'GBP':
        return Math.round(baseUsd * 0.79 * 100) / 100;
      case 'CHF':
        return Math.round(baseUsd * 0.88 * 100) / 100;
      case 'USD':
      default:
        return baseUsd;
    }
  };

  const payoutAmount = getPayoutAmount(selectedCurrency);

  const handleClaimPayout = async () => {
    if (isProcessing || payoutClaimed) return;
    if (!isUserAuthenticated) {
      setShowGoogleAuthModal(true);
      return;
    }
    setIsProcessing(true);
    try {
      const result = await depositMarketPayout(payoutAmount, selectedCurrency);
      if (result.success) {
        setPayoutClaimed(true);
        if (result.receipt) {
          setLatestReceipt(result.receipt);
        }
      }
    } catch (e) {
      console.error('Error claiming payout:', e);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-8 font-mono">
      {/* Header Banner */}
      <div className="bg-white border border-[#E2E8F0] p-6 lg:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5 mb-5">
          <div>
            <div className="flex items-center space-x-2 text-xs text-[#2563EB] uppercase tracking-widest mb-1.5 font-black">
              <OfficialCertificationBadge size="xs" />
              <span>{t('p5_header_tag', 'ÉTAPE 05 / 05 — RÈGLEMENT & VERSEMENT 0% FRAIS')}</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-display font-black text-[#0F172A] uppercase tracking-tighter leading-none">
              {isFr ? "RÈGLEMENT P2P DU PROJET & VERSEMENT CRÉATEUR" : "PROJECT P2P SETTLEMENT & CREATOR TRANSFER"}
            </h1>
            <p className="text-xs text-[#64748B] mt-1 uppercase">
              {isFr ? "ENTREPRISE :" : "ENTERPRISE:"} {projectBrief.company.name} • {isFr ? "PROJET :" : "PROJECT:"} {projectBrief.project_title}
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="px-3.5 py-1.5 bg-[#2563EB]/10 text-[#2563EB] border border-[#2563EB]/30 text-xs font-black uppercase tracking-wider flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
              <span>{isFr ? "0.00% Frais • Règlement P2P Garanti" : "0.00% Fees • Guaranteed P2P Settlement"}</span>
            </span>
          </div>
        </div>

        <p className="text-xs text-[#475569] leading-relaxed max-w-3xl">
          {isFr
            ? "Vos livrables ont été scellés. Cliquez sur « RÉCLAMER LE RÈGLEMENT P2P » pour recevoir immédiatement votre versement de pair à pair dans la section Pay Hub. Les fonds sont directement crédités sur votre compte, avec transfert légal de la propriété intellectuelle et émission d'une facture certifiée."
            : "Your deliverables have been sealed. Click 'CLAIM 0% FEE P2P SETTLEMENT' to immediately receive your peer-to-peer transfer in Pay Hub. Funds are directly credited to your account with legal IP transfer and certified invoice."}
        </p>
      </div>

      {/* Main Payout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Settlement Calculation Card */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-[#E2E8F0] p-6 shadow-sm space-y-6">
            <h3 className="font-display font-black text-xl text-[#0F172A] uppercase tracking-tight border-b border-[#E2E8F0] pb-4 flex items-center justify-between">
              <span>{isFr ? "Décompte Financier du Contrat" : "Financial Contract Breakdown"}</span>
              <span className="text-xs text-[#2563EB] bg-[#2563EB]/10 px-2.5 py-1 font-bold border border-[#2563EB]/30">
                {isFr ? "SÉQUESTRE VÉRIFIÉ ACID" : "ACID VERIFIED ESCROW"}
              </span>
            </h3>

            {/* Currency Choice */}
            <div className="text-xs space-y-2">
              <label className="block text-[#64748B] uppercase font-bold text-[10px]">
                {isFr ? "Sélectionner la Devise de Règlement P2P (0% frais) :" : "Select P2P Settlement Currency (0% fee):"}
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {(['FCFA', 'USD', 'EUR', 'CTR', 'GBP', 'CHF'] as const).map(curr => (
                  <button
                    key={curr}
                    onClick={() => setSelectedCurrency(curr)}
                    className={`py-2.5 px-3 border text-center transition-all cursor-pointer ${
                      selectedCurrency === curr
                        ? 'bg-[#2563EB] text-white border-[#2563EB] font-black shadow-xs'
                        : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    <div className="font-bold text-xs">{curr}</div>
                    <div className="text-[9px] opacity-80 mt-0.5">
                      {curr === 'CTR' ? (isFr ? 'Natif' : 'Native') : curr === 'FCFA' ? 'Franc CFA' : curr}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Source Debtor Info (Certified) */}
            <div className="p-3.5 bg-blue-50/60 border border-blue-200 text-xs space-y-1.5">
              <div className="flex items-center justify-between text-[#1E3A8A] font-bold">
                <span className="flex items-center space-x-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>{isFr ? "Compte Émetteur & Débiteur Central :" : "Issuer & Central Debtor Account:"}</span>
                </span>
                <span className="px-2 py-0.5 bg-blue-100 text-[#1E3A8A] text-[10px] font-black border border-blue-300">
                  SUPERADMIN
                </span>
              </div>
              <div className="text-[11px] text-[#334155] grid grid-cols-1 sm:grid-cols-2 gap-1 pt-1">
                <div>{isFr ? "Nom :" : "Name:"} <span className="font-bold text-[#0F172A]">Certified</span></div>
                <div>{isFr ? "Code :" : "Code:"} <span className="font-bold text-[#0F172A]">CR-9901</span></div>
                <div className="sm:col-span-2">Email: <span className="font-bold text-[#2563EB]">admin@certified.app</span></div>
              </div>
            </div>

            {/* Destination Beneficiary Account Verification (Google SSO) */}
            {isUserAuthenticated ? (
              <div className="p-4 bg-purple-50/70 border border-purple-300 text-xs space-y-2">
                <div className="flex items-center justify-between text-purple-950 font-bold">
                  <span className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-600" />
                    <span>{isFr ? "Compte Bénéficiaire Vérifié (Votre Compte) :" : "Verified Beneficiary Account (Your Account):"}</span>
                  </span>
                  <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-[10px] font-black border border-purple-300 uppercase">
                    {isFr ? "Vérifié Google" : "Google Verified"}
                  </span>
                </div>
                <div className="text-[11px] text-purple-900 grid grid-cols-1 sm:grid-cols-2 gap-1 pt-1">
                  <div>{isFr ? "Bénéficiaire :" : "Beneficiary:"} <span className="font-bold text-[#0F172A]">{currentUser.display_name}</span></div>
                  <div>{isFr ? "Identifiant :" : "Identifier:"} <span className="font-bold text-[#0F172A]">{currentUser.code}</span></div>
                  <div className="sm:col-span-2">Email de réception: <span className="font-bold text-purple-700">{sanitizeEmailForDisplay(currentUser.email)}</span></div>
                </div>
                <div className="text-[10px] text-purple-700 font-semibold pt-1 border-t border-purple-200">
                  {isFr
                    ? "✓ Le montant sera crédité en P2P instantanément et sans aucun frais sur votre portefeuille Pay Hub."
                    : "✓ P2P settlement will be credited instantly with 0% fee directly to your Pay Hub wallet."}
                </div>
              </div>
            ) : (
              <div className="p-4 bg-[#EFF6FF] border border-[#BFDBFE] text-xs space-y-3">
                <div className="flex items-center space-x-2 text-[#1E40AF] font-black uppercase tracking-wide">
                  <Lock className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>{isFr ? "Vérification Requise Avant Règlement P2P" : "Verification Required Before P2P Settlement"}</span>
                </div>
                <p className="text-[11px] text-[#1E40AF] leading-relaxed">
                  {isFr
                    ? "Pour assurer la traçabilité des fonds et garantir que le montant est versé sur votre compte personnel dans le Pay Hub, veuillez vous enregistrer ou vous connecter avant de réclamer votre paiement."
                    : "To guarantee fund security and verify that money is credited to your personal Pay Hub wallet, please register or sign in before claiming settlement."}
                </p>
                <button
                  type="button"
                  onClick={() => setShowGoogleAuthModal(true)}
                  className="w-full py-2.5 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-xs"
                >
                  <UserCheck className="w-4 h-4 shrink-0" />
                  <span>{isFr ? "S'inscrire / Se Connecter pour Valider le Règlement P2P" : "Register / Sign-In to Validate P2P Settlement"}</span>
                </button>
              </div>
            )}

            {/* Net Payout Computation */}
            <div className="bg-[#F8FAFC] p-5 border border-[#E2E8F0] space-y-3 text-xs">
              <div className="flex justify-between text-[#64748B]">
                <span>{isFr ? "Montant Brut des Honoraires :" : "Gross Compensation Amount:"}</span>
                <span className="text-[#0F172A] font-bold">
                  {payoutAmount.toLocaleString()} {selectedCurrency}
                </span>
              </div>
              <div className="flex justify-between text-[#64748B]">
                <span>{isFr ? "Frais de Transaction Protocolaires (0%) :" : "Protocol Transaction Fees (0%):"}</span>
                <span className="text-[#2563EB] font-bold">0.00 {selectedCurrency} ({isFr ? "0% Frais Garantis" : "0% Guaranteed Fees"})</span>
              </div>
              <div className="flex justify-between text-[#64748B]">
                <span>{isFr ? "Frais d'Émission Facture & Reçu Légal :" : "Invoice & Legal Receipt Fee:"}</span>
                <span className="text-[#2563EB] font-bold">0.00 {selectedCurrency} ({isFr ? "Inclus" : "Included"})</span>
              </div>
              <div className="border-t border-[#E2E8F0] pt-3 flex justify-between items-baseline">
                <span className="font-bold text-[#0F172A] uppercase text-sm">{isFr ? "Montant Net du Règlement P2P Versé :" : "Net Creator P2P Settlement Amount:"}</span>
                <span className="font-display font-black text-2xl text-[#2563EB]">
                  {payoutAmount.toLocaleString()} {selectedCurrency}
                </span>
              </div>
            </div>

            {/* Claim Action Button */}
            {!payoutClaimed ? (
              <button
                id="btn-claim-market-payout"
                onClick={handleClaimPayout}
                disabled={isProcessing}
                className="w-full py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-sm flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-50"
              >
                <Zap className={`w-4 h-4 text-white ${isProcessing ? 'animate-spin' : ''}`} />
                <span>
                  {isProcessing
                    ? (isFr ? 'Exécution du Virement P2P ACID...' : 'Executing ACID P2P Settlement...')
                    : isUserAuthenticated
                    ? t('p5_claim_btn', isFr ? 'RÉCLAMER LE RÈGLEMENT P2P SANS FRAIS' : 'CLAIM 0% FEE P2P SETTLEMENT')
                    : (isFr ? 'S’INSCRIRE / SE CONNECTER ET VALIDER LE RÈGLEMENT' : 'REGISTER / SIGN-IN & CLAIM P2P SETTLEMENT')}
                </span>
              </button>
            ) : (
              <div className="bg-purple-50 border border-purple-300 p-5 text-purple-900 text-xs space-y-3">
                <div className="flex items-center space-x-2 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-purple-700" />
                  <span>{isFr ? "Règlement P2P Validé & Crédité dans le Pay Hub !" : "P2P Settlement Validated & Credited in Pay Hub!"}</span>
                </div>
                <p className="text-purple-800 text-[11px] leading-relaxed">
                  {isFr
                    ? `Le montant de ${payoutAmount.toLocaleString()} ${selectedCurrency} a été transféré en P2P sans frais vers votre portefeuille Pay Hub. La propriété intellectuelle a été légalement transférée à Certified et la facture a été scellée.`
                    : `The amount of ${payoutAmount.toLocaleString()} ${selectedCurrency} was transferred via P2P with 0% fee to your Pay Hub wallet. IP is transferred to Certified and invoice sealed.`}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    onClick={() => {
                      if (latestReceipt) {
                        setSelectedReceipt(latestReceipt);
                      }
                    }}
                    className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#0F172A] text-white font-bold uppercase text-[11px] cursor-pointer hover:bg-[#1E293B]"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{isFr ? "Voir la Facture & Reçu Certifié" : "View Invoice & Certified Receipt"}</span>
                  </button>
                  <button
                    onClick={() => {
                      setModule('pay');
                      setPayTab('history');
                    }}
                    className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#2563EB] text-white font-bold uppercase text-[11px] cursor-pointer hover:bg-[#1D4ED8]"
                  >
                    <span>{isFr ? "Consulter le Grand Livre Pay Hub" : "View Pay Hub Ledger"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Instant Guarantee, IP Transfer & Certified Protocol */}
        <div className="lg:col-span-5 space-y-6">
          {/* IP Transfer Legal Notice Card */}
          <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-6 shadow-sm space-y-3 text-xs">
            <div className="flex items-center space-x-2 text-[#1E40AF] font-bold uppercase tracking-wide border-b border-[#BFDBFE] pb-2">
              <Lock className="w-4 h-4 text-[#2563EB]" />
              <span>{isFr ? "Cession de Propriété Intellectuelle" : "Intellectual Property Transfer"}</span>
            </div>
            <p className="text-[11px] text-[#0F172A] leading-relaxed">
              {isFr
                ? "Toutes les entreprises générées et l'application appartiennent à Certified."
                : "All generated enterprises and the application belong to certified."}
            </p>
            <p className="text-[11px] text-[#334155] leading-relaxed">
              {isFr
                ? "Dès lors que le virement P2P est validé et effectué, l'intégralité des droits d'auteur, de propriété intellectuelle, de reproduction et d'exploitation commerciale de l'œuvre est transférée à Certified, et la facture officielle FAC-PI-... est scellée dans l'audit immutable."
                : "Upon validating and executing the P2P settlement, all copyright, IP rights, reproduction and commercial exploitation rights are transferred to Certified, and the official FAC-PI-... invoice is sealed in the immutable audit log."}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setMarketView('deliverables')}
                className="w-full py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all cursor-pointer shadow-2xs"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{isFr ? "Accéder au Coffre des Livrables" : "Open Deliverables Vault"}</span>
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] p-6 shadow-sm space-y-4 text-xs">
            <div className="flex items-center space-x-2 border-b border-[#E2E8F0] pb-3">
              <OfficialCertificationBadge size="sm" />
              <h4 className="font-display font-black text-base text-[#0F172A] uppercase">
                {isFr ? "Garanties du Protocole" : "Protocol Guarantees"}
              </h4>
            </div>

            <div className="space-y-3 text-[#475569]">
              <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
                <span className="font-bold text-[#0F172A] block uppercase text-[11px]">
                  {isFr ? "Règlement ACID Instantané" : "Instant ACID Settlement"}
                </span>
                <p className="text-[11px] leading-relaxed">
                  {isFr ? "Atomicité, cohérence et durabilité garanties. Virement instantané 24/7 sur le compte multi-devises." : "Atomicity, consistency and durability guaranteed. Instant 24/7 settlement."}
                </p>
              </div>

              <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
                <span className="font-bold text-[#0F172A] block uppercase text-[11px]">
                  {isFr ? "Facture & Preuve Juridique" : "Invoice & Legal Audit Proof"}
                </span>
                <p className="text-[11px] leading-relaxed">
                  {isFr ? "Facture conforme aux normes comptables et fiscales avec empreinte SHA-256 inaltérable." : "Compliant tax & accounting invoice with SHA-256 tamper-proof fingerprint."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
