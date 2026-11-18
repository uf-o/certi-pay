import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import { CheckCircle2, Clock3, ShieldCheck, Utensils, Car, Package, MoreHorizontal } from 'lucide-react';

interface ExpenseRecord {
  id:string; token:string; payer_id:string; provider:string; purpose:string; category:string;
  amount:number; currency:string; status:'pending'|'validated'; created_at:string; validated_at?:string;
}

export const ExpenseValidationPage: React.FC = () => {
  const { currentUser, setShowGoogleAuthModal, addToast, formatCurrencyAmount, authFetch, language } = useApp();
  const isFr = language === 'fr';
  const [expense, setExpense] = useState<ExpenseRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [validating, setValidating] = useState(false);
  const token = new URLSearchParams(window.location.search).get('expense') || '';

  useEffect(() => {
    if (!token) return;
    fetch(`/api/pay/expense/${encodeURIComponent(token)}`)
      .then(r=>r.json())
      .then(d=>{ if(d.success) setExpense(d.expense); else addToast('error', isFr?'Dépense introuvable':'Expense not found', d.error||''); })
      .catch(()=>addToast('error', isFr?'Erreur réseau':'Network error', ''))
      .finally(()=>setLoading(false));
  }, [token]);

  const validate = async () => {
    if (!currentUser) { setShowGoogleAuthModal(true); return; }
    if (!expense || expense.status !== 'pending') return;
    setValidating(true);
    try {
      const r=await authFetch('/api/pay/claim-payment-link',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,user_id:currentUser.id})});
      const d=await r.json();
      if(!r.ok || !d.success) throw new Error(d.error||'Validation impossible.');
      setExpense(d.expense || {...expense,status:'validated',validated_by:currentUser.id,validated_at:new Date().toISOString()});
      addToast('success',isFr?'Dépense validée':'Expense validated',isFr?'Le règlement a été enregistré dans le grand livre.':'The settlement has been recorded in the ledger.');
    } catch(e:any) { addToast('error',isFr?'Échec de validation':'Validation failed',e.message); }
    finally { setValidating(false); }
  };

  const Icon = expense?.category === 'FOOD' ? Utensils : expense?.category === 'TRANSPORT' ? Car : expense?.category === 'SERVICES' ? Package : MoreHorizontal;

  if (loading) return <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center font-mono text-xs text-[#64748B]">CHARGEMENT...</div>;
  if (!expense) return <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6"><div className="bg-white border border-red-200 p-6 max-w-lg w-full"><h1 className="font-display font-black uppercase">Dépense introuvable</h1></div></div>;

  return <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-8 flex items-center justify-center">
    <div className="w-full max-w-xl bg-white border border-[#CBD5E1] shadow-sm">
      <div className="p-5 sm:p-7 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-3"><ShieldCheck className="w-6 h-6 text-[#2563EB]"/><div><div className="text-[10px] font-mono font-black uppercase text-[#2563EB]">CERTIFIED / EXPENSE VALIDATION</div><h1 className="text-2xl font-display font-black uppercase">{isFr?'Validation de dépense':'Expense validation'}</h1></div></div>
      </div>
      <div className="p-5 sm:p-7 space-y-5">
        <div className="flex items-center gap-3"><div className="w-11 h-11 bg-[#EFF6FF] border border-[#2563EB] flex items-center justify-center"><Icon className="w-5 h-5 text-[#2563EB]"/></div><div><div className="text-[10px] font-mono text-[#64748B] uppercase">{expense.category}</div><div className="font-mono font-black text-sm">{expense.provider}</div></div></div>
        <div className="grid grid-cols-2 gap-3"><div className="border border-[#E2E8F0] p-3"><div className="text-[9px] font-mono uppercase text-[#64748B]">{isFr?'Montant':'Amount'}</div><div className="mt-1 text-lg font-display font-black">{formatCurrencyAmount(expense.amount,expense.currency)}</div></div><div className="border border-[#E2E8F0] p-3"><div className="text-[9px] font-mono uppercase text-[#64748B]">{isFr?'Statut':'Status'}</div><div className="mt-1 text-sm font-mono font-black text-[#2563EB] uppercase">{expense.status === 'validated' ? (isFr?'Validée':'Validated') : (isFr?'En attente':'Pending')}</div></div></div>
        <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-4"><div className="text-[9px] font-mono font-black uppercase text-[#64748B] mb-1">{isFr?'Objet':'Purpose'}</div><p className="text-sm text-[#0F172A]">{expense.purpose}</p></div>
        {expense.status === 'validated' ? <div className="p-4 bg-[#EFF6FF] border border-[#2563EB] flex gap-3"><CheckCircle2 className="w-5 h-5 text-[#2563EB] shrink-0"/><div className="text-xs font-mono">{isFr?'Cette dépense a été validée et enregistrée.':'This expense was validated and recorded.'}</div></div> :
          <><div className="flex gap-2 text-[10px] font-mono text-[#64748B]"><Clock3 className="w-3.5 h-3.5"/>{isFr?'Vérifiez les détails avant de valider.':'Review the details before validating.'}</div><button onClick={validate} disabled={validating} className="w-full py-3 bg-[#2563EB] text-white text-xs font-mono font-black uppercase disabled:opacity-50">{validating?(isFr?'Validation...':'Validating...'):(currentUser?(isFr?'Valider la dépense':'Validate expense'):(isFr?'S’inscrire / Se connecter pour valider':'Register / Sign-in to validate'))}</button></>}
      </div>
    </div>
  </div>;
};
