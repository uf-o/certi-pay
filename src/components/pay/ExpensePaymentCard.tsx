import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import { Copy, Link2, CheckCircle2, Utensils, Car, Package, MoreHorizontal, Clock3 } from 'lucide-react';

type ExpenseCategory = 'FOOD' | 'TRANSPORT' | 'SERVICES' | 'OTHER';

export const ExpensePaymentCard: React.FC = () => {
  const { currentUser, currencies, formatCurrencyAmount, addToast, language } = useApp();
  const isFr = language === 'fr';
  const [projects, setProjects] = useState<any[]>([]);
  const [projectId, setProjectId] = useState('');
  const [claimAmount, setClaimAmount] = useState('');
  const [budgetLoading, setBudgetLoading] = useState(false);
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('FCFA');
  const [purpose, setPurpose] = useState('');
  const [provider, setProvider] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('SERVICES');
  const [paymentUrl, setPaymentUrl] = useState('');
  const [expenseId, setExpenseId] = useState('');
  const [status, setStatus] = useState<'idle'|'active'|'claimed'>('idle');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    fetch(`/api/pay/projects?user_id=${currentUser.id}`).then(r => r.json()).then(d => {
      if (Array.isArray(d.projects)) {
        setProjects(d.projects);
        if (!projectId && d.projects[0]) { setProjectId(d.projects[0].id); setCurrency(d.projects[0].currency || 'USD'); }
      }
    }).catch(() => {});
  }, [currentUser?.id]);

  const selectedProject = projects.find(p => p.id === projectId);

  const claimBudget = async () => {
    if (!currentUser || !projectId) return;
    const value = Number(claimAmount);
    if (!value || value <= 0) return addToast('error', isFr ? 'Montant invalide' : 'Invalid amount', isFr ? 'Entrez le montant à allouer au projet.' : 'Enter the amount to allocate to the project.');
    setBudgetLoading(true);
    try {
      const res = await fetch(`/api/pay/projects/${projectId}/claim-budget`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ user_id: currentUser.id, amount: value, currency: selectedProject?.currency || currency }) });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Unable to allocate budget.');
      setProjects(prev => prev.map(p => p.id === projectId ? {...p, budget:data.budget} : p));
      setClaimAmount('');
      addToast('success', isFr ? 'Budget réclamé' : 'Budget claimed', `${value.toLocaleString()} ${data.budget.currency} ${isFr ? 'alloués au projet.' : 'allocated to the project.'}`);
    } catch (e:any) { addToast('error', isFr ? 'Échec' : 'Failed', e.message); } finally { setBudgetLoading(false); }
  };

  const categories = [
    { id: 'FOOD', label: isFr ? 'Alimentation' : 'Food', icon: Utensils },
    { id: 'TRANSPORT', label: isFr ? 'Déplacement' : 'Transport', icon: Car },
    { id: 'SERVICES', label: isFr ? 'Services' : 'Services', icon: Package },
    { id: 'OTHER', label: isFr ? 'Autre' : 'Other', icon: MoreHorizontal }
  ] as const;

  const generate = async () => {
    if (!currentUser) return addToast('error', isFr ? 'Connexion requise' : 'Login required', isFr ? 'Connectez-vous pour gérer le budget.' : 'Log in to manage the budget.');
    if (!projectId) return addToast('error', isFr ? 'Projet requis' : 'Project required', isFr ? 'Sélectionnez un projet en cours.' : 'Select an active project.');
    const value = Number(amount);
    if (!value || value <= 0 || !purpose.trim() || !provider.trim()) return addToast('error', isFr ? 'Informations manquantes' : 'Missing information', isFr ? 'Renseignez le montant, le motif et le prestataire.' : 'Enter amount, purpose and provider.');
    setLoading(true);
    try {
      const res = await fetch('/api/pay/create-expense', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ user_id: currentUser.id, project_id: projectId, amount: value, currency: selectedProject?.currency || currency, purpose: purpose.trim(), provider: provider.trim(), category }) });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Unable to create expense.');
      setPaymentUrl(data.payment_url);
      setExpenseId(data.expense.id);
      if (data.budget) setProjects(prev => prev.map(p => p.id === projectId ? {...p, budget:data.budget} : p));
      setStatus('active');
      addToast('success', isFr ? 'Lien de dépense généré' : 'Expense payment link generated', isFr ? 'Copiez le lien et envoyez-le au prestataire. Il devra le valider.' : 'Copy the link and send it to the provider. They must validate it.');
    } catch (e: any) { addToast('error', isFr ? 'Échec de génération' : 'Generation failed', e.message); } finally { setLoading(false); }
  };

  const copy = async () => {
    if (!paymentUrl) return;
    await navigator.clipboard?.writeText(paymentUrl);
    addToast('success', isFr ? 'Lien copié' : 'Link copied', paymentUrl);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#CBD5E1] p-5 sm:p-7">
        <div className="flex items-center gap-3 mb-5"><div className="w-10 h-10 bg-[#EFF6FF] border border-[#2563EB] flex items-center justify-center"><Link2 className="w-5 h-5 text-[#2563EB]" /></div><div><div className="text-[10px] font-mono font-black uppercase text-[#2563EB]">PAY HUB / PROJECT BUDGET</div><h2 className="text-xl font-display font-black uppercase">{isFr ? 'Budget du projet' : 'Project budget'}</h2></div></div>
        <p className="text-xs text-[#64748B] mb-6">{isFr ? 'Chaque projet en cours possède son propre budget, distinct du salaire. Réclamez des fonds pour le projet puis utilisez-les pour régler les dépenses nécessaires au travail.' : 'Create the expense, generate its link and send it to the provider. The budget remains reserved until validation.'}</p>

        <label className="block text-[10px] font-mono font-black uppercase text-[#475569] mb-4">Projet en cours / Active project
          <select value={projectId} onChange={e => { setProjectId(e.target.value); const p=projects.find(x=>x.id===e.target.value); if(p) setCurrency(p.currency || 'USD'); }} className="w-full mt-1 border border-[#CBD5E1] px-3 py-3 text-sm bg-white">
            {projects.length ? projects.map(p => <option key={p.id} value={p.id}>{p.title}{p.company_name ? ' — ' + p.company_name : ''}</option>) : <option value="">Aucun projet disponible</option>}
          </select>
        </label>
        {selectedProject && <div className="grid grid-cols-3 gap-2 mb-5">
          <div className="border border-[#CBD5E1] p-3"><div className="text-[9px] font-mono uppercase text-[#64748B]">Alloué</div><div className="font-mono font-black text-sm">{(selectedProject.budget?.allocated_amount || 0).toLocaleString()} {selectedProject.budget?.currency || selectedProject.currency}</div></div>
          <div className="border border-[#CBD5E1] p-3"><div className="text-[9px] font-mono uppercase text-[#64748B]">Dépensé</div><div className="font-mono font-black text-sm">{(selectedProject.budget?.spent_amount || 0).toLocaleString()} {selectedProject.budget?.currency || selectedProject.currency}</div></div>
          <div className="border border-[#2563EB] bg-[#EFF6FF] p-3"><div className="text-[9px] font-mono uppercase text-[#2563EB]">Disponible</div><div className="font-mono font-black text-sm text-[#2563EB]">{(selectedProject.budget?.available_amount || 0).toLocaleString()} {selectedProject.budget?.currency || selectedProject.currency}</div></div>
        </div>}
        <div className="p-4 mb-5 bg-[#F8FAFC] border border-[#CBD5E1]">
          <div className="flex items-center gap-2 mb-3"><span className="text-xs font-mono font-black uppercase">Réclamer budget</span></div>
          <div className="flex gap-2"><input type="number" min="0" value={claimAmount} onChange={e=>setClaimAmount(e.target.value)} placeholder="Montant à allouer au projet" className="flex-1 border border-[#CBD5E1] px-3 py-3 text-sm"/><button onClick={claimBudget} disabled={budgetLoading || !selectedProject} className="px-4 bg-[#2563EB] text-white text-[10px] font-mono font-black uppercase disabled:opacity-50">{budgetLoading ? 'Allocation...' : 'Réclamer budget'}</button></div>
          <p className="text-[10px] text-[#64748B] mt-2">Aucune limite : chaque réclamation augmente le budget du projet. Le budget est distinct du salaire.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">{categories.map(c => { const Icon = c.icon; return <button key={c.id} type="button" onClick={() => setCategory(c.id)} className={`p-3 border text-left ${category===c.id ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1]'}`}><Icon className="w-4 h-4 mb-2" /><span className="text-[10px] font-mono font-black uppercase">{c.label}</span></button>; })}</div>

        <div className="grid sm:grid-cols-2 gap-4">
          <label className="text-[10px] font-mono font-black uppercase text-[#475569]">{isFr ? 'Montant' : 'Amount'}<div className="flex mt-1"><input type="number" min="0" value={amount} onChange={e=>setAmount(e.target.value)} className="w-full border border-[#CBD5E1] px-3 py-3 text-sm outline-none focus:border-[#2563EB]" placeholder="0" /><select value={currency} onChange={e=>setCurrency(e.target.value)} className="border-y border-r border-[#CBD5E1] px-2 text-xs bg-white">{(currencies.length ? currencies.map(c=>c.code) : ['FCFA','USD','EUR','GBP','CTR']).map(c=><option key={c}>{c}</option>)}</select></div></label>
          <label className="text-[10px] font-mono font-black uppercase text-[#475569]">{isFr ? 'Prestataire / bénéficiaire' : 'Provider / recipient'}<input value={provider} onChange={e=>setProvider(e.target.value)} className="w-full mt-1 border border-[#CBD5E1] px-3 py-3 text-sm outline-none focus:border-[#2563EB]" placeholder={isFr ? 'Nom du prestataire' : 'Provider name'} /></label>
          <label className="sm:col-span-2 text-[10px] font-mono font-black uppercase text-[#475569]">{isFr ? 'Objet de la dépense' : 'Expense purpose'}<textarea value={purpose} onChange={e=>setPurpose(e.target.value)} rows={3} className="w-full mt-1 border border-[#CBD5E1] px-3 py-3 text-sm outline-none focus:border-[#2563EB] resize-none" placeholder={isFr ? 'Ex. déjeuner équipe, taxi, matériel...' : 'e.g. team lunch, taxi, equipment...'} /></label>
        </div>

        <button onClick={generate} disabled={loading} className="mt-5 w-full sm:w-auto px-5 py-3 bg-[#2563EB] text-white text-xs font-mono font-black uppercase disabled:opacity-50">{loading ? (isFr ? 'Génération...' : 'Generating...') : (isFr ? 'Générer le lien de dépense' : 'Generate expense link')}</button>
      </div>

      {status !== 'idle' && (
        <div className="bg-[#EFF6FF] border border-[#2563EB] p-5 space-y-4">
          <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-[#2563EB]" /><span className="font-mono font-black text-xs uppercase">{isFr ? 'Lien prêt à envoyer' : 'Link ready to send'}</span></div>
          <div className="bg-white border border-[#CBD5E1] p-3 break-all font-mono text-xs">{paymentUrl}</div>
          <div className="flex flex-wrap gap-2"><button onClick={copy} className="px-4 py-2 bg-[#2563EB] text-white text-[10px] font-mono font-black uppercase flex items-center gap-2"><Copy className="w-3.5 h-3.5" />{isFr ? 'Copier le lien' : 'Copy link'}</button><a href={paymentUrl} target="_blank" rel="noreferrer" className="px-4 py-2 bg-white border border-[#2563EB] text-[#2563EB] text-[10px] font-mono font-black uppercase">{isFr ? 'Ouvrir pour tester' : 'Open to test'}</a></div>
          <div className="flex items-center gap-2 text-[10px] font-mono text-[#64748B]"><Clock3 className="w-3.5 h-3.5" />{isFr ? 'En attente de validation du prestataire' : 'Waiting for provider validation'} · {expenseId}</div>
        </div>
      )}
    </div>
  );
};