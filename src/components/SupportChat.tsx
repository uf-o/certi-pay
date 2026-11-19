import React, { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext.js';

type ChatRole = 'user' | 'assistant';
type ChatMessage = { role: ChatRole; content: string; id: string };

const makeMessage = (role: ChatRole, content: string): ChatMessage => ({
  role,
  content,
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
});

export const SupportChat: React.FC = () => {
  const { language, sessionToken, currentUser, setShowGoogleAuthModal } = useApp();
  const isFr = language === 'fr';
  const isEs = language === 'es';
  const welcome = isFr
    ? 'Bonjour ! Je suis l’assistant CERTIFIED PAY. Je vous guide dans l’application et j’aide aussi les ambassadeurs avec des techniques très discrètes pour faire adopter l’app via leur lien de parrainage. Que souhaitez-vous faire ?'
    : isEs
      ? '¡Hola! Soy el asistente de CERTIFIED PAY. Te guío en la aplicación y también ayudo a los embajadores con tácticas discretas para conseguir usuarios activos con su enlace de referido. ¿Qué necesitas?'
      : 'Hello! I’m the CERTIFIED PAY assistant. I guide you through the app and also coach ambassadors on discreet ways to drive adoption and active users through their referral link. What would you like to do?';

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [makeMessage('assistant', welcome)]);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, pending, open]);

  useEffect(() => {
    setMessages(current => {
      if (current.length !== 1 || current[0].role !== 'assistant') return current;
      return [makeMessage('assistant', welcome)];
    });
  }, [welcome]);

  const sendMessage = async (text = draft) => {
    const question = text.trim();
    if (!question || pending) return;

    const nextMessages = [...messages, makeMessage('user', question)];
    setMessages(nextMessages);
    setDraft('');
    setPending(true);

    try {
      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(sessionToken ? { Authorization: `Bearer ${sessionToken}` } : {}),
          ...(currentUser?.id ? { 'x-certified-user-id': currentUser.id } : {})
        },
        body: JSON.stringify({
          language,
          messages: nextMessages.map(({ role, content }) => ({ role, content }))
        })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || (isFr ? 'Le service est indisponible pour le moment.' : 'The assistant is temporarily unavailable.'));
      if (typeof data.answer !== 'string' || !data.answer.trim()) {
        throw new Error(isFr ? 'Je n’ai pas reçu de réponse. Réessayez.' : 'No answer was received. Please try again.');
      }
      setMessages(current => [...current, makeMessage('assistant', data.answer.trim())]);
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : (isFr ? 'Une erreur est survenue. Réessayez.' : 'Something went wrong. Please try again.');
      setMessages(current => [...current, makeMessage('assistant', message)]);
    } finally {
      setPending(false);
      inputRef.current?.focus();
    }
  };

  const sendMessageRef = useRef(sendMessage);
  sendMessageRef.current = sendMessage;

  useEffect(() => {
    const onOpenAssistant = (event: Event) => {
      const custom = event as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        void sendMessageRef.current(custom.detail.prompt);
      }
    };
    window.addEventListener('certipay:open-assistant', onOpenAssistant);
    return () => window.removeEventListener('certipay:open-assistant', onOpenAssistant);
  }, []);

  const suggestions = isFr
    ? [
        'Techniques discrètes pour partager mon lien de parrainage',
        'Comment acquérir des utilisateurs actifs incognito ?',
        'Messages discrets prêts à envoyer sans faire de pub',
        'Comment envoyer de l’argent ?',
        'Comment convertir une devise ?'
      ]
    : isEs
      ? [
          'Tácticas discretas para compartir mi enlace de referido',
          '¿Cómo conseguir usuarios activos de forma anónima?',
          'Mensajes discretos listos para enviar sin parecer publicidad',
          '¿Cómo envío dinero?',
          '¿Cómo cambio divisas?'
        ]
      : [
          'Discreet ways to share my referral link',
          'How to get active users without revealing it is me?',
          'Subtle ready-to-send messages (no promo vibe)',
          'How do I send money?',
          'How do I swap currencies?'
        ];

  const ambassadorQuickPrompts = isFr
    ? [
        { label: 'Autre méthode discrète', prompt: 'Propose-moi une autre technique très discrète pour placer mon lien de parrainage et gagner avec de nouveaux utilisateurs actifs.' },
        { label: 'Avec clients / pro', prompt: 'Comment intégrer discrètement mon lien de parrainage auprès de mes clients ou prestataires sans qu’ils sachent que je les parraine ?' },
        { label: 'Groupes & en ligne', prompt: 'Quelles actions anonymes mener dans des groupes WhatsApp/Telegram ou forums pour faire adopter l’app avec mon lien de parrainage ?' }
      ]
    : isEs
      ? [
          { label: 'Otra táctica discreta', prompt: 'Dame otra técnica muy discreta para compartir mi enlace de referido y ganar con nuevos usuarios activos.' },
          { label: 'Con clientes / pro', prompt: '¿Cómo integrar discretamente mi enlace de referido con clientes o proveedores sin que se note que los estoy invitando?' },
          { label: 'Grupos / online', prompt: '¿Qué acciones discretas o anónimas puedo hacer en grupos o redes para conseguir usuarios activos con mi enlace?' }
        ]
      : [
          { label: 'Another discreet tactic', prompt: 'Suggest another very discreet method to get people active through my referral link without exposing that I am promoting the app.' },
          { label: 'Clients / work', prompt: 'How can I subtly embed my referral link in client or vendor workflows without looking like I am referring them?' },
          { label: 'Online / incognito', prompt: 'What discreet or anonymous actions work well in WhatsApp/Telegram groups or online communities to earn with my referral link?' }
        ];

  return (
    <div className="fixed bottom-24 right-3 sm:bottom-6 sm:right-6 z-[80] flex flex-col items-end gap-3">
      {open && (
        <section
          aria-label={isFr ? 'Assistant conversationnel' : 'Conversational assistant'}
          className="w-[calc(100vw-1.5rem)] sm:w-[390px] h-[min(620px,calc(100dvh-8rem))] sm:h-[min(650px,calc(100dvh-5rem))] bg-white border border-[#CBD5E1] shadow-2xl flex flex-col overflow-hidden"
        >
          <header className="bg-[#0F172A] text-white px-4 py-3 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#2563EB] flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-display font-black uppercase tracking-wide text-sm">CERTIFIED PAY AI</div>
              <div className="text-[11px] text-slate-300">
                {isFr ? 'Assistant • Guide & Coach Ambassadeur Discret' : isEs ? 'Asistente • Guía y Coach Discreto' : 'Assistant • Guide & Discreet Ambassador Coach'}
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label={isFr ? 'Fermer le chat' : 'Close chat'} className="p-2 text-slate-300 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto bg-[#F8FAFC] px-3 py-4 space-y-3">
            <div className="text-center text-[10px] uppercase tracking-widest text-[#94A3B8]">
              {isFr ? 'Aide & Stratégies Ambassadeur' : isEs ? 'Ayuda y Estrategias Embajador' : 'Help & Ambassador Tactics'}
            </div>
            {messages.map(message => (
              <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] px-3 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words ${message.role === 'user' ? 'bg-[#2563EB] text-white' : 'bg-white border border-[#E2E8F0] text-[#0F172A] shadow-sm'}`}>
                  {message.content}
                </div>
              </div>
            ))}
            {messages.length === 1 && !pending && (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestions.map(suggestion => (
                  <button key={suggestion} onClick={() => void sendMessage(suggestion)} className="text-left text-[11px] border border-[#BFDBFE] bg-white hover:bg-blue-50 text-[#1D4ED8] px-3 py-2 transition-colors cursor-pointer">
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
            {!currentUser && (
              <div className="bg-blue-50 border border-[#BFDBFE] p-2.5 text-[11px] text-[#1E3A8A] flex items-center justify-between gap-2">
                <span>
                  {isFr
                    ? 'Connectez-vous pour obtenir vos conseils personnalisés avec votre lien parrain.'
                    : isEs
                      ? 'Inicia sesión para recibir tácticas personalizadas con tu enlace.'
                      : 'Sign in to get personalized referral link tactics.'}
                </span>
                <button
                  type="button"
                  onClick={() => setShowGoogleAuthModal(true)}
                  className="px-2.5 py-1 bg-[#2563EB] text-white font-bold uppercase text-[10px] shrink-0 cursor-pointer"
                >
                  {isFr ? 'Connexion' : isEs ? 'Entrar' : 'Sign in'}
                </button>
              </div>
            )}
            {pending && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#E2E8F0] px-3 py-2 text-xs text-[#64748B] flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
                  {isFr ? 'Je prépare une réponse…' : isEs ? 'Preparando una respuesta…' : 'Preparing an answer…'}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="border-t border-[#E2E8F0] bg-white p-3 space-y-2"
            onSubmit={event => {
              event.preventDefault();
              void sendMessage();
            }}
          >
            {messages.length > 1 && !pending && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {ambassadorQuickPrompts.map(item => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => void sendMessage(item.prompt)}
                    className="shrink-0 text-[10px] font-bold border border-[#BFDBFE] bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] px-2 py-1 transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
            <div className="flex items-end gap-2 border border-[#CBD5E1] focus-within:border-[#2563EB] px-2 py-2">
              <textarea
                ref={inputRef}
                value={draft}
                onChange={event => setDraft(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    void sendMessage();
                  }
                }}
                rows={1}
                maxLength={2000}
                placeholder={isFr ? 'Posez votre question ou demandez une astuce discrète…' : isEs ? 'Escribe tu pregunta o pide una táctica discreta…' : 'Ask a question or request a discreet tactic…'}
                aria-label={isFr ? 'Votre message' : 'Your message'}
                className="flex-1 resize-none bg-transparent outline-none text-sm text-[#0F172A] placeholder:text-[#94A3B8] max-h-28"
              />
              <button type="submit" disabled={!draft.trim() || pending} aria-label={isFr ? 'Envoyer' : 'Send'} className="w-9 h-9 shrink-0 flex items-center justify-center bg-[#2563EB] text-white disabled:bg-[#CBD5E1] transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="text-[10px] text-[#94A3B8] flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              {isFr ? 'Ne partagez jamais votre code PIN ni votre mot de passe.' : isEs ? 'Nunca compartas tu PIN ni contraseña.' : 'Never share your PIN or password.'}
            </div>
          </form>
        </section>
      )}

      <button
        onClick={() => setOpen(value => !value)}
        aria-label={open ? (isFr ? 'Fermer l’assistant' : 'Close assistant') : (isFr ? 'Ouvrir l’assistant' : 'Open assistant')}
        className="h-14 pl-4 pr-5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-xl flex items-center gap-3 transition-colors cursor-pointer"
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        <span className="font-display font-black uppercase tracking-wide text-xs !text-white">{isFr ? 'Besoin d’aide ?' : isEs ? '¿Necesitas ayuda?' : 'Need help?'}</span>
      </button>
    </div>
  );
};
