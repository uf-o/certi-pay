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
  const { language, sessionToken, currentUser } = useApp();
  const isFr = language === 'fr';
  const isEs = language === 'es';
  const welcome = isFr
    ? 'Bonjour ! Je suis l’assistant CERTIFIED PAY. Je peux répondre à vos questions et vous guider pas à pas dans l’application. Que souhaitez-vous faire ?'
    : isEs
      ? '¡Hola! Soy el asistente de CERTIFIED PAY. Puedo responder tus preguntas y guiarte paso a paso por la aplicación. ¿Qué necesitas?'
      : 'Hello! I’m the CERTIFIED PAY assistant. I can answer your questions and guide you through the app step by step. What would you like to do?';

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

  const suggestions = isFr
    ? ['Comment envoyer de l’argent ?', 'Comment convertir une devise ?', 'Où trouver mes reçus ?']
    : isEs
      ? ['¿Cómo envío dinero?', '¿Cómo cambio divisas?', '¿Dónde encuentro mis recibos?']
      : ['How do I send money?', 'How do I swap currencies?', 'Where can I find receipts?'];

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
                {isFr ? 'Assistant • Questions et mode d’emploi' : isEs ? 'Asistente • Preguntas y guía' : 'Assistant • Questions and how-to'}
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label={isFr ? 'Fermer le chat' : 'Close chat'} className="p-2 text-slate-300 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto bg-[#F8FAFC] px-3 py-4 space-y-3">
            <div className="text-center text-[10px] uppercase tracking-widest text-[#94A3B8]">
              {isFr ? 'Aide intelligente' : isEs ? 'Ayuda inteligente' : 'Smart help'}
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
                  <button key={suggestion} onClick={() => void sendMessage(suggestion)} className="text-left text-[11px] border border-[#BFDBFE] bg-white hover:bg-blue-50 text-[#1D4ED8] px-3 py-2 transition-colors">
                    {suggestion}
                  </button>
                ))}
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
            className="border-t border-[#E2E8F0] bg-white p-3"
            onSubmit={event => {
              event.preventDefault();
              void sendMessage();
            }}
          >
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
                placeholder={isFr ? 'Posez votre question…' : isEs ? 'Escribe tu pregunta…' : 'Ask a question…'}
                aria-label={isFr ? 'Votre message' : 'Your message'}
                className="flex-1 resize-none bg-transparent outline-none text-sm text-[#0F172A] placeholder:text-[#94A3B8] max-h-28"
              />
              <button type="submit" disabled={!draft.trim() || pending} aria-label={isFr ? 'Envoyer' : 'Send'} className="w-9 h-9 shrink-0 flex items-center justify-center bg-[#2563EB] text-white disabled:bg-[#CBD5E1] transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-2 text-[10px] text-[#94A3B8] flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              {isFr ? 'Ne partagez jamais votre code PIN ni votre mot de passe.' : isEs ? 'Nunca compartas tu PIN ni contraseña.' : 'Never share your PIN or password.'}
            </div>
          </form>
        </section>
      )}

      <button
        onClick={() => setOpen(value => !value)}
        aria-label={open ? (isFr ? 'Fermer l’assistant' : 'Close assistant') : (isFr ? 'Ouvrir l’assistant' : 'Open assistant')}
        className="h-14 pl-4 pr-5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-xl flex items-center gap-3 transition-colors"
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        <span className="font-display font-black uppercase tracking-wide text-xs !text-white">{isFr ? 'Besoin d’aide ?' : isEs ? '¿Necesitas ayuda?' : 'Need help?'}</span>
      </button>
    </div>
  );
};
