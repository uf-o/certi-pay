import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import { Search, UserPlus, MessageCircle, Send, Check, Users, Briefcase } from 'lucide-react';
import { CertifiedUser } from '../../types.js';

interface ProfessionalLink { id:string; user_id:string; professional_id:string; status:'pending'|'connected'; created_at:string; }
interface ChatMessage { id:string; sender_id:string; recipient_id:string; body:string; created_at:string; }

export const ProfessionalNetwork: React.FC = () => {
  const { currentUser, allUsers, addToast, authFetch, language } = useApp();
  const isFr = language === 'fr';
  const [users, setUsers] = useState<CertifiedUser[]>(allUsers || []);
  const [links, setLinks] = useState<ProfessionalLink[]>([]);
  const [selected, setSelected] = useState<CertifiedUser | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');

  const requester = authFetch || fetch;

  const load = async () => {
    if (!currentUser) return;
    try {
      const [u, l] = await Promise.all([
        requester('/api/pay/users').then(r=>r.json()),
        requester(`/api/network/links?user_id=${encodeURIComponent(currentUser.id)}`).then(r=>r.json())
      ]);
      if (Array.isArray(u.users)) setUsers(u.users);
      if (Array.isArray(l.links)) setLinks(l.links);
    } catch {}
  };

  React.useEffect(() => { load(); }, [currentUser?.id]);

  const connectedIds = useMemo(() => new Set(links.filter(l=>l.status==='connected').map(l=>l.user_id===currentUser?.id?l.professional_id:l.user_id)), [links,currentUser?.id]);
  const results = users.filter(u => u.id !== currentUser?.id && ((u.display_name||'').toLowerCase().includes(query.toLowerCase()) || (u.username||'').toLowerCase().includes(query.toLowerCase()) || (u.code||'').toLowerCase().includes(query.toLowerCase()))).slice(0,30);

  const connect = async (user: CertifiedUser) => {
    if (!currentUser) return;
    try {
      const r = await requester('/api/network/professionals', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({user_id:currentUser.id, professional_id:user.id})});
      const d = await r.json();
      if (d.success && d.link) {
        setLinks(p=>[...p.filter(x=>x.id!==d.link.id),d.link]);
        addToast('success', isFr?'Professionnel ajouté':'Professional added', user.display_name);
      } else {
        addToast('error', isFr?'Erreur réseau':'Network error', d.error || (isFr?'Impossible de lier ce membre.':'Unable to link member.'));
      }
    } catch (err: any) {
      addToast('error', isFr?'Erreur réseau':'Network error', err?.message || (isFr?'Connexion impossible.':'Connection failed.'));
    }
  };

  const openChat = async (user: CertifiedUser) => {
    if (!currentUser) return;
    setSelected(user);
    try {
      const d = await requester(`/api/network/messages?user_id=${encodeURIComponent(currentUser.id)}&professional_id=${encodeURIComponent(user.id)}`).then(r=>r.json());
      setMessages(d.messages||[]);
    } catch {
      addToast('error', isFr?'Erreur':'Error', isFr?'Impossible de charger la conversation.':'Unable to load conversation.');
    }
  };

  const send = async () => {
    if (!currentUser || !selected || !draft.trim()) return;
    try {
      const r = await requester('/api/network/messages',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sender_id:currentUser.id,recipient_id:selected.id,body:draft.trim()})});
      const d = await r.json();
      if (d.success && d.message) {
        setMessages(p=>[...p,d.message]);
        setDraft('');
      } else {
        addToast('error', isFr?'Envoi échoué':'Send failed', d.error || (isFr?'Message non envoyé.':'Message failed.'));
      }
    } catch (err: any) {
      addToast('error', isFr?'Erreur réseau':'Network error', err?.message || (isFr?'Impossible d’envoyer le message.':'Failed to send message.'));
    }
  };

  return <div className="space-y-6">
    <div className="bg-white border border-[#CBD5E1] p-5 sm:p-7">
      <div className="flex items-center gap-3 mb-5"><div className="w-10 h-10 bg-[#EFF6FF] border border-[#2563EB] flex items-center justify-center"><Users className="w-5 h-5 text-[#2563EB]"/></div><div><div className="text-[10px] font-mono font-black uppercase text-[#2563EB]">PAY HUB / PROFESSIONAL NETWORK</div><h2 className="text-xl font-display font-black uppercase">{isFr?'Réseau professionnel':'Professional network'}</h2></div></div>
      <div className="flex items-center gap-2 border border-[#CBD5E1] px-3 mb-4"><Search className="w-4 h-4 text-[#64748B]"/><input value={query} onChange={e=>setQuery(e.target.value)} className="w-full py-3 text-sm outline-none" placeholder={isFr?'Rechercher un professionnel, un code...':'Find a professional, code...'}/></div>
      <div className="space-y-2 max-h-72 overflow-auto">{results.map(user=><div key={user.id} className="flex items-center justify-between gap-3 border border-[#E2E8F0] p-3"><div className="min-w-0"><div className="font-mono font-black text-xs truncate">{user.display_name}</div><div className="text-[10px] text-[#64748B]">@{user.username} · {user.code}</div></div><div className="flex gap-2 shrink-0">{connectedIds.has(user.id)?<span className="px-3 py-2 bg-[#EFF6FF] text-[#2563EB] text-[10px] font-mono font-black uppercase flex items-center gap-1"><Check className="w-3 h-3"/> {isFr?'Lié':'Linked'}</span>:<button onClick={()=>connect(user)} className="px-3 py-2 bg-[#2563EB] text-white text-[10px] font-mono font-black uppercase flex items-center gap-1"><UserPlus className="w-3 h-3"/> {isFr?'Ajouter':'Add'}</button>}<button onClick={()=>openChat(user)} className="px-3 py-2 border border-[#2563EB] text-[#2563EB] text-[10px] font-mono font-black uppercase flex items-center gap-1"><MessageCircle className="w-3 h-3"/> Chat</button></div></div>)}</div>
    </div>

    {selected && <div className="bg-white border border-[#2563EB] p-5 sm:p-7">
      <div className="flex items-center justify-between mb-4"><div><div className="text-[10px] font-mono font-black uppercase text-[#2563EB]">CHAT</div><h3 className="font-display font-black uppercase">{selected.display_name}</h3></div><Briefcase className="w-5 h-5 text-[#2563EB]"/></div>
      <div className="h-64 overflow-auto bg-[#F8FAFC] border border-[#E2E8F0] p-3 space-y-2">{messages.map(m=><div key={m.id} className={`flex ${m.sender_id===currentUser?.id?'justify-end':'justify-start'}`}><div className={`max-w-[80%] px-3 py-2 text-xs ${m.sender_id===currentUser?.id?'bg-[#2563EB] text-white':'bg-white border border-[#CBD5E1] text-[#0F172A]'}`}>{m.body}</div></div>)}</div>
      <div className="flex gap-2 mt-3"><input value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} className="flex-1 border border-[#CBD5E1] px-3 py-3 text-sm outline-none focus:border-[#2563EB]" placeholder={isFr?'Écrire un message...':'Write a message...'}/><button onClick={send} className="px-4 bg-[#2563EB] text-white"><Send className="w-4 h-4"/></button></div>
    </div>}
  </div>;
};
