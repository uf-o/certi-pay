import React, { useCallback, useEffect, useState } from 'react';
import { CreditCard, ShieldCheck, Copy, RefreshCw, AlertTriangle, Sparkles, Lock, Unlock, Ban } from 'lucide-react';

type CardType = 'reloadable' | 'gift' | 'single_use';
type CardSummary = {
  id: string; card_type: CardType; last4: string; expiry_month: number; expiry_year: number;
  currency_code: string; gift_amount: string | number | null; status: string; created_at: string; expires_at: string;
};
type IssuedCard = {
  id: string; cardType: CardType; cardNumber: string; expiryMonth: string; expiryYear: string;
  cvv: string; pin: string; currencyCode: string; giftAmount: number | null; status: string;
  expiresAt: string; network: string; notice: string;
};

const copy = (value: string) => {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) void navigator.clipboard.writeText(value);
};
const labelFor = (type: CardType, fr: boolean) => ({
  reloadable: fr ? 'Prépayée rechargeable' : 'Reloadable prepaid',
  gift: fr ? 'Carte cadeau à montant fixe' : 'Fixed-value gift card',
  single_use: fr ? 'Carte éphémère (24 h)' : 'Single-use card (24 h)'
}[type]);

export const VirtualCardsHub: React.FC<{ language?: string }> = ({ language = 'fr' }) => {
  const fr = language === 'fr';
  const [cardType, setCardType] = useState<CardType>('reloadable');
  const [currencyCode, setCurrencyCode] = useState('XAF');
  const [giftAmount, setGiftAmount] = useState('10000');
  const [cards, setCards] = useState<CardSummary[]>([]);
  const [issued, setIssued] = useState<IssuedCard | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [updatingCardId, setUpdatingCardId] = useState<string | null>(null);

  const loadCards = useCallback(async () => {
    try {
      const response = await fetch('/api/virtual-cards');
      const data = await response.json();
      if (response.ok) setCards(Array.isArray(data.cards) ? data.cards : []);
      else setError(data.error || (fr ? 'Impossible de charger les cartes.' : 'Could not load cards.'));
    } catch {
      setError(fr ? 'Serveur indisponible.' : 'Server unavailable.');
    }
  }, [fr]);

  useEffect(() => { void loadCards(); }, [loadCards]);

  const updateCardStatus = async (card: CardSummary, status: 'active' | 'frozen' | 'cancelled') => {
    setUpdatingCardId(card.id);
    setError('');
    try {
      const response = await fetch('/api/virtual-cards/' + encodeURIComponent(card.id) + '/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not update card');
      await loadCards();
    } catch (err) {
      setError(err instanceof Error ? err.message : (fr ? 'Impossible de modifier la carte.' : 'Could not update card.'));
    } finally {
      setUpdatingCardId(null);
    }
  };

  const generate = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setIssued(null);
    try {
      const response = await fetch('/api/virtual-cards/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cardType, currencyCode, giftAmount: cardType === 'gift' ? Number(giftAmount) : null })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Generation failed');
      setIssued(data.card as IssuedCard);
      await loadCards();
    } catch (err) {
      setError(err instanceof Error ? err.message : (fr ? 'La génération a échoué.' : 'Generation failed.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5 py-2 font-mono text-[#0F172A]">
      <section className="border border-[#CBD5E1] bg-white p-5 sm:p-7 shadow-sm">
        <div className="flex items-start gap-3 border-b border-[#E2E8F0] pb-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#2563EB]/30 bg-[#EFF6FF]"><CreditCard className="h-5 w-5 text-[#2563EB]" /></div>
          <div>
            <div className="text-[10px] font-black uppercase tracking-[.18em] text-[#2563EB]">CERTI-PAY / PRIVATE LOOP</div>
            <h2 className="mt-1 text-xl font-black uppercase tracking-tight">{fr ? 'Génération instantanée de cartes virtuelles' : 'Instant virtual card generation'}</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#64748B]">{fr ? 'Choisissez un type de carte. Un identifiant privé est créé immédiatement et associé à votre compte.' : 'Choose a card type. A private-loop identifier is generated immediately and linked to your account.'}</p>
          </div>
        </div>

        <form onSubmit={generate} className="mt-5 space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {(['reloadable', 'gift', 'single_use'] as CardType[]).map(type => (
              <button type="button" key={type} onClick={() => setCardType(type)}
                className={'border p-3 text-left transition-colors ' + (cardType === type ? 'border-[#2563EB] bg-[#EFF6FF] ring-1 ring-[#2563EB]' : 'border-[#CBD5E1] bg-white hover:border-[#2563EB]')}>
                <div className="flex items-center justify-between gap-2"><CreditCard className="h-4 w-4 text-[#2563EB]" /><span className={'text-[9px] font-black uppercase ' + (cardType === type ? 'text-[#2563EB]' : 'text-[#64748B]')}>{cardType === type ? (fr ? 'Sélectionnée' : 'Selected') : 'CERTI-PAY'}</span></div>
                <div className="mt-3 text-xs font-black uppercase leading-snug">{labelFor(type, fr)}</div>
                <div className="mt-1 text-[10px] text-[#64748B]">{type === 'reloadable' ? (fr ? 'Validité : 2 ans' : 'Validity: 2 years') : type === 'gift' ? (fr ? 'Validité : 3 mois' : 'Validity: 3 months') : (fr ? 'Validité : 24 heures' : 'Validity: 24 hours')}</div>
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-[10px] font-black uppercase tracking-wider text-[#475569]">
              {fr ? 'Devise de référence' : 'Reference currency'}
              <select value={currencyCode} onChange={e => setCurrencyCode(e.target.value)} className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3 py-3 text-xs text-[#0F172A] outline-none focus:border-[#2563EB]">
                <option value="XAF">XAF — Franc CFA BEAC</option><option value="XOF">XOF — Franc CFA BCEAO</option><option value="EUR">EUR — Euro</option><option value="USD">USD — US Dollar</option><option value="GBP">GBP — Pound sterling</option>
              </select>
            </label>
            {cardType === 'gift' && (
            <label className="block text-[10px] font-black uppercase tracking-wider text-[#475569]">
              {fr ? 'Montant de la carte cadeau' : 'Gift card amount'}
              <input type="number" min="1" max="100000000" step="1" value={giftAmount} onChange={e => setGiftAmount(e.target.value)} disabled={cardType !== 'gift'} className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3 py-3 text-xs text-[#0F172A] disabled:bg-[#F8FAFC] disabled:text-[#94A3B8] outline-none focus:border-[#2563EB]" />
            </label>
            )}
          </div>
          <button type="submit" disabled={busy} className="flex w-full items-center justify-center gap-2 border border-[#2563EB] bg-[#2563EB] px-4 py-3 text-xs font-black uppercase tracking-wider text-white hover:bg-[#1D4ED8] disabled:cursor-wait disabled:opacity-60">
            {busy ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}{busy ? (fr ? 'Génération…' : 'Generating…') : (fr ? 'Générer ma carte' : 'Generate my card')}
          </button>
        </form>

        {error && <div role="alert" className="mt-4 flex gap-2 border border-red-200 bg-red-50 p-3 text-xs text-red-800"><AlertTriangle className="h-4 w-4 shrink-0" />{error}</div>}

        {issued && (
          <div className="mt-5 space-y-3">
            <div className="relative overflow-hidden border border-[#1E293B] bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1D4ED8] p-5 text-white shadow-lg">
              <div className="flex items-start justify-between gap-3"><div><div className="text-[9px] font-black uppercase tracking-[.2em] text-blue-200">CERTI-PAY</div><div className="mt-1 text-sm font-black uppercase">{labelFor(issued.cardType, fr)}</div></div><ShieldCheck className="h-6 w-6 text-blue-200" /></div>
              <div className="mt-8 break-all text-lg font-black tracking-[.12em] sm:text-2xl">{issued.cardNumber.match(/.{1,4}/g)?.join(' ')}</div>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-4 text-[10px] uppercase"><div><div className="text-blue-200">{fr ? 'Expire' : 'Expires'}</div><div className="mt-1 text-sm font-bold">{issued.expiryMonth}/{issued.expiryYear}</div></div><div><div className="text-blue-200">Currency</div><div className="mt-1 text-sm font-bold">{issued.currencyCode}</div></div><div className="text-right"><div className="text-blue-200">PRIVATE LOOP</div><div className="mt-1 text-xs font-bold">•••• {issued.cardNumber.slice(-4)}</div></div></div>
            </div>
            <div className="border border-amber-300 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-950"><strong>{fr ? 'Important : ' : 'Important: '}</strong>{issued.notice}</div>
            <div className="grid gap-2 sm:grid-cols-3">
              {[{ label: fr ? 'Identifiant interne' : 'Internal identifier', value: issued.cardNumber }, { label: 'CVV interne', value: issued.cvv }, { label: fr ? 'PIN interne' : 'Internal PIN', value: issued.pin }].map(item => <div key={item.label} className="border border-[#CBD5E1] bg-[#F8FAFC] p-3"><div className="text-[9px] font-black uppercase text-[#64748B]">{item.label}</div><div className="mt-2 flex items-center justify-between gap-2"><code className="break-all text-sm font-black">{item.value}</code><button type="button" onClick={() => copy(item.value)} aria-label={fr ? 'Copier' : 'Copy'} className="shrink-0 border border-[#CBD5E1] bg-white p-2 text-[#2563EB]"><Copy className="h-3.5 w-3.5" /></button></div></div>)}
            </div>
            <p className="text-[10px] leading-relaxed text-[#64748B]">{fr ? 'Ces secrets ne sont affichés qu’à cette étape. Conservez-les en lieu sûr. Cette génération ne débite ni ne crédite votre portefeuille.' : 'These secrets are shown only at issuance. Store them safely. Generating a card does not debit or credit your wallet.'}</p>
          </div>
        )}
      </section>

      <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3"><h3 className="text-sm font-black uppercase">{fr ? 'Mes cartes enregistrées' : 'My saved cards'}</h3><button type="button" onClick={() => void loadCards()} className="flex items-center gap-1.5 border border-[#CBD5E1] px-2.5 py-2 text-[10px] font-bold uppercase"><RefreshCw className="h-3 w-3" />{fr ? 'Actualiser' : 'Refresh'}</button></div>
        {cards.length === 0 ? <p className="py-6 text-center text-xs text-[#64748B]">{fr ? 'Aucune carte créée pour le moment.' : 'No cards created yet.'}</p> : <div className="mt-2 divide-y divide-[#E2E8F0]">{cards.map(card => <div key={card.id} className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"><div className="min-w-0"><div className="text-xs font-black uppercase">{labelFor(card.card_type, fr)} ···· {card.last4}</div><div className="mt-1 text-[10px] text-[#64748B]">{card.currency_code}{card.gift_amount ? ' · ' + card.gift_amount : ''} · {fr ? 'Expire' : 'Expires'} {String(card.expiry_month).padStart(2, '0')}/{card.expiry_year}</div><div className="mt-2 flex flex-wrap items-center gap-2"><span className={'w-fit border px-2 py-1 text-[9px] font-black uppercase ' + (card.status === 'active' ? 'border-blue-200 bg-blue-50 text-blue-700' : card.status === 'frozen' ? 'border-amber-200 bg-amber-50 text-amber-800' : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#64748B]')}>{card.status}</span>{card.status !== 'cancelled' && card.status !== 'consumed' && card.status !== 'expired' && <><button type="button" disabled={updatingCardId === card.id} onClick={() => void updateCardStatus(card, card.status === 'active' ? 'frozen' : 'active')} className="flex items-center gap-1 border border-[#CBD5E1] px-2 py-1.5 text-[9px] font-bold uppercase disabled:opacity-50">{card.status === 'active' ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}{card.status === 'active' ? (fr ? 'Geler' : 'Freeze') : (fr ? 'Réactiver' : 'Reactivate')}</button><button type="button" disabled={updatingCardId === card.id} onClick={() => { if (window.confirm(fr ? 'Annuler définitivement cette carte ?' : 'Permanently cancel this card?')) void updateCardStatus(card, 'cancelled'); }} className="flex items-center gap-1 border border-red-200 px-2 py-1.5 text-[9px] font-bold uppercase text-red-700 disabled:opacity-50"><Ban className="h-3 w-3" />{fr ? 'Annuler' : 'Cancel'}</button></>}</div></div></div>)}</div>}
      </section>
    </div>
  );
};
