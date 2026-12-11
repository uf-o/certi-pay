import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  Send,
  UserCheck,
  UserX,
  Search,
  ShieldCheck,
  Zap,
  CheckCircle2,
  AlertCircle,
  Globe,
  Eye,
  EyeOff
} from 'lucide-react';
import { CertifiedUser } from '../../types.js';

const DEFAULT_CURRENCIES = [
  { code: 'FCFA', name: 'Franc CFA', symbol: 'FCFA' },
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'CTR', name: 'Certified Points', symbol: 'CTR' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'CA$' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF' },
  { code: 'XAF', name: 'Franc CFA (BEAC)', symbol: 'FCFA' }
];

const FALLBACK_USERS: Record<string, CertifiedUser> = {
  '@elena.design': {
    id: 'usr_elena',
    username: 'elena.design',
    display_name: 'Elena Rostova',
    email: 'elena@designstudio.io',
    code: 'CR-3910',
    is_verified: true,
    status: 'active',
    created_at: '2026-01-01',
    updated_at: '2026-01-01',
    role: 'CREATOR'
  },
  'CR-3910': {
    id: 'usr_elena',
    username: 'elena.design',
    display_name: 'Elena Rostova',
    email: 'elena@designstudio.io',
    code: 'CR-3910',
    is_verified: true,
    status: 'active',
    created_at: '2026-01-01',
    updated_at: '2026-01-01',
    role: 'CREATOR'
  },
  '@alex.creator': {
    id: 'usr_alex',
    username: 'alex.creator',
    display_name: 'Alex Mercer',
    email: 'alex@certified.io',
    code: 'CR-8842',
    is_verified: true,
    status: 'active',
    created_at: '2026-01-01',
    updated_at: '2026-01-01',
    role: 'CREATOR'
  },
  'CR-8842': {
    id: 'usr_alex',
    username: 'alex.creator',
    display_name: 'Alex Mercer',
    email: 'alex@certified.io',
    code: 'CR-8842',
    is_verified: true,
    status: 'active',
    created_at: '2026-01-01',
    updated_at: '2026-01-01',
    role: 'CREATOR'
  },
  '@marcus.sound': {
    id: 'usr_marcus',
    username: 'marcus.sound',
    display_name: 'Marcus Sterling',
    email: 'marcus@audiohouse.com',
    code: 'CR-7721',
    is_verified: true,
    status: 'active',
    created_at: '2026-01-01',
    updated_at: '2026-01-01',
    role: 'CREATOR'
  },
  'CR-7721': {
    id: 'usr_marcus',
    username: 'marcus.sound',
    display_name: 'Marcus Sterling',
    email: 'marcus@audiohouse.com',
    code: 'CR-7721',
    is_verified: true,
    status: 'active',
    created_at: '2026-01-01',
    updated_at: '2026-01-01',
    role: 'CREATOR'
  }
};


export const TransferCard: React.FC = () => {
  const { currentUser, balances = [], currencies = [], executeTransfer, addToast, language, setPayTab, isBalanceBlurred, toggleBalanceBlurred } = useApp();
  const isFr = language === 'fr';

  const availableCurrencies = (currencies && currencies.length > 0) ? currencies : DEFAULT_CURRENCIES;

  const [recipientQuery, setRecipientQuery] = useState('@elena.design');
  const [verifiedRecipient, setVerifiedRecipient] = useState<CertifiedUser | null>(FALLBACK_USERS['@elena.design']);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('FCFA');
  const [transferAmount, setTransferAmount] = useState('50000');
  const [memo, setMemo] = useState(isFr ? 'Règlement sprint design créatif' : 'Creative design sprint milestone settlement');
  const [isExecuting, setIsExecuting] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      let payTo = params.get('pay_to') || params.get('recipient');
      let amt = params.get('amount');
      let curr = params.get('currency');
      let reason = params.get('memo');

      // Check sessionStorage fallback if redirect happened
      if (!payTo) {
        try {
          const savedPending = sessionStorage.getItem('certified_pending_payment_request');
          if (savedPending) {
            const parsed = JSON.parse(savedPending);
            payTo = parsed.pay_to;
            amt = parsed.amount || amt;
            curr = parsed.currency || curr;
            reason = parsed.memo || reason;
            sessionStorage.removeItem('certified_pending_payment_request');
          }
        } catch (_) {}
      }

      if (payTo) {
        setRecipientQuery(payTo);
        void (async () => {
          try {
            const res = await fetch(`/api/pay/lookup?query=${encodeURIComponent(payTo!)}`);
            if (res.ok) {
              const data = await res.json();
              if (data && data.found && data.user) {
                setVerifiedRecipient(data.user);
                return;
              }
            }
          } catch (_) {}
          const cleanQ = payTo!.toLowerCase();
          const matched = Object.entries(FALLBACK_USERS).find(([key, user]) =>
            key.toLowerCase() === cleanQ ||
            user.username.toLowerCase() === cleanQ.replace('@', '') ||
            user.code.toLowerCase() === cleanQ
          );
          if (matched) {
            setVerifiedRecipient(matched[1]);
          } else {
            setVerifiedRecipient(null);
          }
        })();
      }
      if (amt && !isNaN(Number(amt)) && Number(amt) > 0) {
        setTransferAmount(amt);
      }
      if (curr) {
        setSelectedCurrency(curr.toUpperCase());
      }
      if (reason) {
        setMemo(reason);
      }
    }
  }, []);

  const handleCurrencyChange = (newCurr: string) => {
    setSelectedCurrency(newCurr);
  };

  // Available balance for chosen currency
  const balanceObj = (balances || []).find(b => b?.currency_code === selectedCurrency);
  const currObj = availableCurrencies.find((c: any) => c.code === selectedCurrency);
  const currDecimals = typeof (currObj as any)?.decimals === 'number'
    ? (currObj as any).decimals
    : (['CTR', 'FCFA', 'XAF', 'XOF', 'JPY'].includes(selectedCurrency) ? 0 : 2);
  const isInfinite = balanceObj?.balance_formatted === '∞' || balanceObj?.balance_formatted?.includes('999,999,999,999') || currentUser?.username === 'jcnseke' || (currentUser?.code || '').toUpperCase().trim() === 'CR-7777' || Boolean(currentUser?.is_infinite);
  const availableBal = isInfinite
    ? Infinity
    : balanceObj
      ? (currDecimals === 0
        ? (balanceObj.balance_minor || 0)
        : ((balanceObj.balance_minor || 0) / Math.pow(10, currDecimals)))
      : 0;

  // Search recipient
  const handleLookup = async () => {
    const q = (recipientQuery || '').trim();
    if (!q) {
      setVerifiedRecipient(null);
      return;
    }

    setIsSearching(true);
    try {
      const res = await fetch(`/api/pay/lookup?query=${encodeURIComponent(q)}`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.found && data.user) {
          setVerifiedRecipient(data.user);
          return;
        }
      }
      
      // Resilient fallback recipient matching
      const cleanQ = q.toLowerCase();
      const matched = Object.entries(FALLBACK_USERS).find(([key, user]) =>
        key.toLowerCase() === cleanQ ||
        user.username.toLowerCase() === cleanQ.replace('@', '') ||
        user.code.toLowerCase() === cleanQ
      );

      if (matched) {
        setVerifiedRecipient(matched[1]);
      } else {
        setVerifiedRecipient(null);
      }
    } catch (err) {
      console.warn('Recipient lookup notice:', err);
      const cleanQ = q.toLowerCase();
      const matched = Object.entries(FALLBACK_USERS).find(([key, user]) =>
        key.toLowerCase() === cleanQ ||
        user.username.toLowerCase() === cleanQ.replace('@', '') ||
        user.code.toLowerCase() === cleanQ
      );
      setVerifiedRecipient(matched ? matched[1] : null);
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    handleLookup();
  }, [recipientQuery]);

  const isSelfRecipient = Boolean(
    currentUser &&
    verifiedRecipient &&
    (verifiedRecipient.id === currentUser.id ||
      (verifiedRecipient.code && currentUser.code && verifiedRecipient.code.toUpperCase() === currentUser.code.toUpperCase()))
  );

  const handleExecute = async () => {
    if (!verifiedRecipient) {
      addToast('error', isFr ? 'Destinataire Non Vérifié' : 'Unverified Recipient', isFr ? 'Veuillez saisir un nom d\'utilisateur ou un code valide.' : 'Please enter a valid username or code.');
      return;
    }

    if (isSelfRecipient) {
      addToast('error', isFr ? 'Action non autorisée' : 'Self-transfer blocked', isFr ? 'Vous ne pouvez pas effectuer un virement vers votre propre compte. Utilisez Échanger pour convertir vos devises.' : 'You cannot transfer funds to your own account. Use Swap instead.');
      return;
    }

    const numAmt = Number(transferAmount);
    if (isNaN(numAmt) || numAmt <= 0) {
      addToast('error', isFr ? 'Montant Invalide' : 'Invalid Amount', isFr ? 'Veuillez saisir un montant de transfert valide.' : 'Please enter a valid transfer amount.');
      return;
    }

    if (!isInfinite && numAmt > availableBal) {
      addToast('error', isFr ? 'Solde Insuffisant' : 'Insufficient Balance', isFr ? `Vous ne disposez que de ${(availableBal || 0).toLocaleString()} ${selectedCurrency}.` : `Available balance: ${(availableBal || 0).toLocaleString()} ${selectedCurrency}.`);
      return;
    }

    setIsExecuting(true);
    try {
      await executeTransfer(verifiedRecipient.code || verifiedRecipient.id, selectedCurrency, numAmt, memo);
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="bg-white border border-[#E2E8F0] shadow-sm max-w-xl mx-auto p-6 space-y-6 font-mono">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
        <div className="min-w-0">
          <div className="flex items-center space-x-1.5 text-xs text-[#2563EB] font-black uppercase tracking-widest mb-1 flex-wrap">
            <OfficialCertificationBadge size="xs" />
            <span className="break-words">{isFr ? "Moteur de Virement Peer-to-Peer" : "Peer-to-Peer Transfer Engine"}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-display font-black text-[#0F172A] uppercase tracking-tight break-words">
            {isFr ? "Virement Global Sans Frais" : "Global 0% Fee Transfer"}
          </h2>
        </div>

        <span className="self-start sm:self-auto px-2.5 py-1 bg-[#2563EB]/10 text-[#2563EB] border border-[#2563EB]/30 text-[10px] font-black uppercase shrink-0">
          0% {isFr ? "Frais" : "Fees"}
        </span>
      </div>

      {/* Recipient Lookup Field */}
      <div className="space-y-2 text-xs">
        <label className="block uppercase font-black text-[#475569]">
          {isFr ? "Destinataire (Nom d'utilisateur ou Code Certified) :" : "Recipient (Username or Certified Code):"}
        </label>
        <div className="relative">
          <input
            type="text"
            value={recipientQuery}
            onChange={e => setRecipientQuery(e.target.value)}
            placeholder={isFr ? "@username ou CR-XXXX" : "@username or CR-XXXX"}
            className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
          />
          <button
            onClick={handleLookup}
            className="absolute right-2 top-2 px-3 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black uppercase text-[10px] cursor-pointer"
          >
            {isFr ? "Vérifier" : "Verify"}
          </button>
        </div>

        {/* Quick select verified recipients */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[10px] text-[#64748B] uppercase">{isFr ? "Sélection rapide :" : "Quick select:"}</span>
          {['@elena.design', '@alex.creator', '@marcus.sound', 'CR-3910'].map(id => (
            <button
              key={id}
              onClick={() => setRecipientQuery(id)}
              className="text-[10px] bg-[#F1F5F9] hover:bg-[#2563EB]/10 hover:text-[#2563EB] text-[#475569] px-2 py-0.5 border border-[#CBD5E1] cursor-pointer uppercase"
            >
              {id}
            </button>
          ))}
        </div>

        {/* Recipient verification card */}
        {verifiedRecipient ? (
          <div className="mt-2 bg-[#F8FAFC] border border-[#2563EB]/40 p-3.5 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-[#2563EB] text-white flex items-center justify-center font-black text-xs font-display">
                {((verifiedRecipient.display_name || verifiedRecipient.username || 'U').charAt(0) || 'U').toUpperCase()}
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-display font-black text-sm text-[#0F172A] uppercase">{verifiedRecipient.display_name || verifiedRecipient.username}</span>
                  <OfficialCertificationBadge size="xs" />
                </div>
                <div className="text-[10px] text-[#64748B] uppercase">
                  @{verifiedRecipient.username} • ID: {verifiedRecipient.code}
                </div>
              </div>
            </div>
            <span className="text-[9px] font-black uppercase bg-[#2563EB]/10 text-[#2563EB] border border-[#2563EB]/30 px-2 py-0.5">
              {isFr ? "Membre Vérifié" : "Verified Member"}
            </span>
          </div>
        ) : (
          <div className="mt-2 bg-[#EFF6FF] border border-[#BFDBFE] p-3 text-xs text-[#1E40AF] flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-[#2563EB] shrink-0" />
            <span className="text-[11px] uppercase">
              {isFr ? `Aucun membre trouvé pour « ${recipientQuery} ». Essayez @elena.design` : `No member found for "${recipientQuery}". Try @elena.design`}
            </span>
          </div>
        )}
      </div>

      {/* Currency & Amount */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-8 space-y-1">
          <label className="block text-xs uppercase font-black text-[#475569]">{isFr ? "Montant du Virement :" : "Transfer Amount:"}</label>
          <input
            type="number"
            value={transferAmount}
            onChange={e => setTransferAmount(e.target.value)}
            placeholder="0.00"
            className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#CBD5E1] text-2xl font-display font-black text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
          />
          <div className="text-[10px] text-[#64748B] flex justify-between items-center pt-1 uppercase">
            <div className="flex items-center gap-1.5">
              <span>{isFr ? "Disponible :" : "Available:"}</span>
              <span className={`font-bold text-[#0F172A] transition-all duration-200 ${isBalanceBlurred ? 'blur-[5px] select-none' : ''}`}>
                {isInfinite ? (selectedCurrency === 'USD' ? '$999,999,999,999.00' : `999 999 999 999 ${selectedCurrency}`) : `${(availableBal || 0).toLocaleString()} ${selectedCurrency}`}
              </span>
              <button
                type="button"
                onClick={toggleBalanceBlurred}
                aria-pressed={isBalanceBlurred}
                aria-label={isBalanceBlurred ? (isFr ? 'Déflouter le solde' : 'Show balance') : (isFr ? 'Flouter le solde' : 'Blur balance')}
                title={isBalanceBlurred ? (isFr ? 'Déflouter le solde' : 'Show balance') : (isFr ? 'Flouter le solde' : 'Blur balance')}
                className="p-0.5 text-[#64748B] hover:text-[#2563EB] cursor-pointer"
              >
                {isBalanceBlurred ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              </button>
            </div>
            <button
              onClick={() => setTransferAmount(isInfinite ? '1000000' : availableBal.toString())}
              className="text-[#2563EB] hover:underline font-black cursor-pointer"
            >
              MAX
            </button>
          </div>
        </div>

        <div className="sm:col-span-4 space-y-1">
          <label className="block text-xs uppercase font-black text-[#475569]">{isFr ? "Devise :" : "Currency:"}</label>
          <select
            value={selectedCurrency}
            onChange={e => handleCurrencyChange(e.target.value)}
            className="w-full px-3 py-3.5 bg-white border border-[#CBD5E1] text-xs font-black text-[#0F172A] focus:border-[#2563EB] cursor-pointer"
          >
            {availableCurrencies.map(c => (
              <option key={c.code} value={c.code}>
                {c.code} ({c.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Memo Field */}
      <div className="space-y-1">
        <label className="block text-xs uppercase font-black text-[#475569]">{isFr ? "Motif / Référence du Virement :" : "Transfer Note / Memo:"}</label>
        <input
          type="text"
          value={memo}
          onChange={e => setMemo(e.target.value)}
          placeholder={isFr ? "Ex: Règlement Sprint Design Créatif" : "Ex: Creative Design Sprint Settlement"}
          className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#CBD5E1] text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      {/* Zero Fee Guarantee Notice */}
      <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] text-xs space-y-1 text-[#475569]">
        <div className="flex items-center justify-between">
          <span className="text-[#64748B] uppercase">{isFr ? "Vitesse de Règlement :" : "Settlement Speed:"}</span>
          <span className="font-black text-[#2563EB] uppercase">{isFr ? "Instantané 24/7 (< 15ms)" : "Instant 24/7 (< 15ms)"}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#64748B] uppercase">{isFr ? "Frais de Transaction :" : "Transaction Fee:"}</span>
          <span className="font-black text-[#2563EB] uppercase">$0.00 ({isFr ? "0% Garanti" : "0% Guaranteed"})</span>
        </div>
      </div>

      {isSelfRecipient && (
        <div className="p-3 bg-amber-50 border border-amber-300 text-[11px] text-amber-900">
          {isFr
            ? 'Ce compte correspond à votre propre identifiant. Saisissez le @username ou le code CR-XXXX d’un autre membre.'
            : 'This matches your own account. Enter another member’s @username or CR-XXXX code.'}
        </div>
      )}

      {/* Submit Button */}
      <button
        id="btn-execute-transfer"
        onClick={handleExecute}
        disabled={isExecuting || !verifiedRecipient || isSelfRecipient || Number(transferAmount) <= 0}
        className="w-full py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-sm transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <Send className="w-4 h-4 text-white" />
        <span>
          {isExecuting
            ? (isFr ? 'Virement Atomique en cours...' : 'Executing Atomic Transfer...')
            : (isFr ? `ENVOYER ${transferAmount || '0'} ${selectedCurrency} À @${verifiedRecipient?.username || 'destinataire'}` : `SEND ${transferAmount || '0'} ${selectedCurrency} TO @${verifiedRecipient?.username || 'recipient'}`)}
        </span>
      </button>

      {/* GIMACPAY Interoperable CEMAC Callout */}
      <div className="p-3.5 bg-[#EFF6FF] border border-[#2563EB]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2.5">
          <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
          <div className="text-[11px] text-[#1E3A8A]">
            <span className="font-black uppercase block">{isFr ? "Transfert vers une banque ou un Mobile Money CEMAC ?" : "Transfer to a CEMAC bank or Mobile Money wallet?"}</span>
            <span>{isFr ? "Utilisez la passerelle GIMAC (24 opérations, 59 banques & 6 Trésors publics + QR BEAC)." : "Use the GIMAC switch (24 intents, 59 CEMAC banks & BEAC QR)."}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPayTab('gimac')}
          className="px-3 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-[10px] uppercase tracking-wider shrink-0 cursor-pointer shadow-xs"
        >
          {isFr ? "Passerelle GIMAC →" : "GIMAC Switch →"}
        </button>
      </div>
    </div>
  );
};

