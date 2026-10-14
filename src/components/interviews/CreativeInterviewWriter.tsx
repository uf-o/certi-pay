import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  CheckCircle2,
  Instagram,
  User,
  Briefcase,
  Globe,
  HelpCircle,
  FileText,
  Send,
  Eye,
  Edit3
} from 'lucide-react';
import {
  generateQuestionSet,
  cycleQuestionVariation,
  submitNewInterview
} from '../../services/creativeInterviewsService.js';
import { CreativeInterview } from '../../types/creativeInterview.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';

interface CreativeInterviewWriterProps {
  onBack: () => void;
  onInterviewSubmitted: (interview: CreativeInterview) => void;
  language?: 'fr' | 'en';
}

export const CreativeInterviewWriter: React.FC<CreativeInterviewWriterProps> = ({
  onBack,
  onInterviewSubmitted,
  language = 'fr'
}) => {
  const isFr = language === 'fr';

  // Creator identity state
  const [creatorName, setCreatorName] = useState('');
  const [creativeRole, setCreativeRole] = useState('');
  const [creativeField, setCreativeField] = useState<'audio' | 'visual_3d' | 'game_design' | 'direction_artistique' | 'fashion' | 'other'>('audio');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [instagram, setInstagram] = useState('');

  // Questions set with randomized phrasing
  const [questionsState, setQuestionsState] = useState(() => generateQuestionSet(language));

  // Answers record { questionId: answerText }
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // UI state
  const [step, setStep] = useState<'form' | 'preview'>('form');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Cycle question variation
  const handleReformulate = (questionIndex: number) => {
    const item = questionsState[questionIndex];
    const { nextIndex, label } = cycleQuestionVariation(item.def, item.variationIndex, language);
    setQuestionsState(prev => {
      const next = [...prev];
      next[questionIndex] = {
        ...next[questionIndex],
        variationIndex: nextIndex,
        currentLabel: label
      };
      return next;
    });
  };

  const handleAnswerChange = (questionId: string, val: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: val }));
    if (questionId === 'instagram_handle') {
      setInstagram(val);
    }
  };

  // Check answers completion
  const validateForm = () => {
    if (!creatorName.trim()) {
      return isFr ? "Veuillez renseigner votre nom ou pseudonyme créatif." : "Please enter your creative name or handle.";
    }
    if (!creativeRole.trim()) {
      return isFr ? "Veuillez renseigner votre spécialité ou métier créatif." : "Please enter your creative craft or specialty.";
    }
    const igAnswer = answers['instagram_handle'] || instagram;
    if (!igAnswer.trim()) {
      return isFr ? "Veuillez renseigner votre compte Instagram (@handle)." : "Please enter your Instagram handle (@handle).";
    }

    // Check that at least 5 main questions are filled
    const answeredCount = questionsState.filter(q => (answers[q.def.id] || '').trim().length > 10).length;
    if (answeredCount < 4) {
      return isFr
        ? "Veuillez répondre à au moins 4 ou 5 questions de manière développée pour une interview authentique."
        : "Please answer at least 4 to 5 questions with substantive details for an authentic interview.";
    }

    return null;
  };

  const handlePreview = () => {
    const err = validateForm();
    if (err) {
      setValidationError(err);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setValidationError(null);
    setStep('preview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePublish = () => {
    const err = validateForm();
    if (err) {
      setValidationError(err);
      setStep('form');
      return;
    }

    setIsSubmitting(true);

    const formattedAnswers = questionsState.map(q => ({
      questionId: q.def.id,
      questionLabel: q.currentLabel,
      answer: answers[q.def.id]?.trim() || (isFr ? "(Non renseigné)" : "(Not specified)")
    }));

    const finalIg = answers['instagram_handle'] || instagram;

    try {
      const created = submitNewInterview({
        creatorName,
        creativeRole,
        creativeField,
        country: country || (isFr ? 'International' : 'Global'),
        city,
        instagram: finalIg,
        answers: formattedAnswers
      });

      setIsSubmitting(false);
      onInterviewSubmitted(created);
    } catch (e) {
      console.error(e);
      setIsSubmitting(false);
      setValidationError(isFr ? "Une erreur est survenue lors de l'enregistrement." : "An error occurred while saving.");
    }
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation & Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
          <button
            type="button"
            onClick={step === 'preview' ? () => setStep('form') : onBack}
            className="inline-flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-[#475569] hover:text-[#2563EB] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{step === 'preview' ? (isFr ? 'Modifier mes réponses' : 'Edit my answers') : (isFr ? 'Retour aux interviews' : 'Back to interviews')}</span>
          </button>

          <div className="flex items-center space-x-3">
            <OfficialCertificationBadge size="xs" />
            <span className="font-mono text-[10px] font-black uppercase tracking-widest text-[#2563EB] bg-[#EFF6FF] px-2.5 py-1 border border-[#BFDBFE]">
              {isFr ? 'INTERVIEW CRÉATIVE AUTOMATISÉE // ÉDITION LIBRE' : 'AUTOMATED CREATIVE INTERVIEW // OPEN CALL'}
            </span>
          </div>
        </div>

        {/* Title Banner */}
        <div className="bg-white border-2 border-[#CBD5E1] p-6 sm:p-8 mb-8 shadow-xs">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#2563EB] text-white flex items-center justify-center shrink-0 border border-[#1D4ED8]">
              <Edit3 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] font-mono font-black uppercase tracking-widest text-[#2563EB]">
                {isFr ? 'PARTAGEZ VOTRE PARCOURS CRÉATIF' : 'SHARE YOUR CREATIVE JOURNEY'}
              </div>
              <h1 className="mt-1 font-display font-black text-2xl sm:text-3xl text-[#0F172A] uppercase tracking-tight">
                {isFr ? 'Faire Mon Interview de Créatif' : 'Take My Creator Interview'}
              </h1>
              <p className="mt-2 text-xs sm:text-sm font-mono text-[#64748B] leading-relaxed">
                {isFr
                  ? "Répondez aux questions sur votre genèse, vos blocages surmontés, votre journée type, vos 3 artistes cultes, votre ressenti sur CERTIFIED et droppez votre compte Instagram. Vos réponses seront instantanément publiées dans la galerie des interviews."
                  : "Answer curated questions about your origins, daily work rhythm, creative struggles, 3 favorite masters, perspective on CERTIFIED, and drop your Instagram handle. Your interview will be instantly published in the community showcase."}
              </p>
            </div>
          </div>
        </div>

        {/* Error Alert */}
        {validationError && (
          <div className="mb-6 p-4 bg-red-50 border-2 border-red-300 text-red-700 text-xs font-mono font-bold flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* FORM STEP */}
        {step === 'form' && (
          <div className="space-y-8 font-mono">
            {/* Block 1: Identity & Craft */}
            <section className="bg-white border border-[#CBD5E1] p-6 space-y-6">
              <div className="flex items-center space-x-2 border-b border-[#F1F5F9] pb-3">
                <User className="w-4 h-4 text-[#2563EB]" />
                <h2 className="font-display font-black text-sm uppercase text-[#0F172A] tracking-wider">
                  {isFr ? '1. Identité & Spécialité Créative' : '1. Identity & Creative Craft'}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1.5">
                    {isFr ? 'Votre Nom ou Pseudonyme Artistique *' : 'Your Name or Artistic Alias *'}
                  </label>
                  <input
                    type="text"
                    value={creatorName}
                    onChange={e => setCreatorName(e.target.value)}
                    placeholder={isFr ? "Ex: Sarah K. / Alexandre Laurent" : "E.g.: Alex Laurent / Maya Sound"}
                    className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 font-mono text-xs outline-none focus:border-[#2563EB] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1.5">
                    {isFr ? 'Métier / Spécialité Principale *' : 'Primary Craft / Specialty *'}
                  </label>
                  <input
                    type="text"
                    value={creativeRole}
                    onChange={e => setCreativeRole(e.target.value)}
                    placeholder={isFr ? "Ex: Sound Designer, Artiste 3D, Directrice Artistique..." : "E.g.: Sound Designer, 3D Concept Artist, Art Director..."}
                    className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 font-mono text-xs outline-none focus:border-[#2563EB] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1.5">
                    {isFr ? 'Domaine Principal' : 'Primary Domain'}
                  </label>
                  <select
                    value={creativeField}
                    onChange={e => setCreativeField(e.target.value as any)}
                    className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 font-mono text-xs outline-none focus:border-[#2563EB] focus:bg-white uppercase"
                  >
                    <option value="audio">{isFr ? 'Son, Musique & Acoustique' : 'Sound, Music & Audio'}</option>
                    <option value="visual_3d">{isFr ? '3D, CGI & Rendu Spatial' : '3D, CGI & Spatial Design'}</option>
                    <option value="direction_artistique">{isFr ? 'Direction Artistique & Branding' : 'Art Direction & Branding'}</option>
                    <option value="game_design">{isFr ? 'Jeu Vidéo & Moteurs Temps Réel' : 'Game Design & Real-Time'}</option>
                    <option value="fashion">{isFr ? 'Mode & Wearables Numériques' : 'Fashion & Digital Wearables'}</option>
                    <option value="other">{isFr ? 'Autre Discipline Créative' : 'Other Creative Craft'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1.5">
                    {isFr ? 'Pays & Ville de Résidence' : 'Country & City of Residence'}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={country}
                      onChange={e => setCountry(e.target.value)}
                      placeholder={isFr ? "Pays (ex: France, Sénégal...)" : "Country (e.g. Canada...)"}
                      className="border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 font-mono text-xs outline-none focus:border-[#2563EB] focus:bg-white"
                    />
                    <input
                      type="text"
                      value={city}
                      onChange={e => setCity(e.target.value)}
                      placeholder={isFr ? "Ville (ex: Paris, Dakar...)" : "City (e.g. Montreal...)"}
                      className="border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 font-mono text-xs outline-none focus:border-[#2563EB] focus:bg-white"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Block 2: The 9 Core Questions with dynamic phrasing */}
            <section className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#CBD5E1] pb-3">
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-[#2563EB]" />
                  <h2 className="font-display font-black text-sm uppercase text-[#0F172A] tracking-wider">
                    {isFr ? '2. Questions de l’Interview (Syntaxe Dynamique)' : '2. Interview Questions (Dynamic Phrasing)'}
                  </h2>
                </div>
                <div className="text-[10px] text-[#64748B] uppercase">
                  {isFr ? 'Cliquez sur "Reformuler" pour varier la tournure' : 'Click "Rephrase" to alter wording'}
                </div>
              </div>

              {questionsState.map((q, idx) => {
                const currentAnswer = answers[q.def.id] || '';
                const isInstagram = q.def.id === 'instagram_handle';

                return (
                  <article
                    key={q.def.id}
                    className="bg-white border border-[#CBD5E1] p-5 sm:p-6 shadow-xs hover:border-[#2563EB] transition-colors"
                  >
                    {/* Question Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F1F5F9] pb-3 mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="w-6 h-6 bg-[#2563EB] text-white flex items-center justify-center font-mono font-black text-xs">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[10px] font-mono font-black uppercase tracking-widest text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 border border-[#BFDBFE]">
                          {isFr ? q.def.categoryLabel : q.def.categoryLabelEn}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleReformulate(idx)}
                        className="inline-flex items-center space-x-1.5 text-[10px] font-mono font-bold text-[#64748B] hover:text-[#2563EB] bg-[#F8FAFC] hover:bg-[#EFF6FF] px-2.5 py-1 border border-[#CBD5E1] hover:border-[#2563EB] transition-colors cursor-pointer self-start sm:self-auto"
                        title={isFr ? "Générer une autre formulation pour cette question" : "Generate another phrasing for this question"}
                      >
                        <RefreshCw className="w-3 h-3 text-[#2563EB]" />
                        <span>{isFr ? 'Reformuler la question' : 'Rephrase question'}</span>
                      </button>
                    </div>

                    {/* Question Statement */}
                    <h3 className="font-display font-black text-sm sm:text-base text-[#0F172A] leading-snug mb-3">
                      {q.currentLabel}
                    </h3>

                    {/* Hint */}
                    {q.def.hintFr && (
                      <p className="text-[11px] font-mono text-[#64748B] mb-3 flex items-start space-x-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{isFr ? q.def.hintFr : q.def.hintEn}</span>
                      </p>
                    )}

                    {/* Input or Textarea */}
                    {isInstagram ? (
                      <div className="relative max-w-md">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#2563EB]">
                          <Instagram className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          value={currentAnswer}
                          onChange={e => handleAnswerChange(q.def.id, e.target.value)}
                          placeholder={isFr ? "@votre_compte" : "@your_handle"}
                          className="w-full border border-[#CBD5E1] bg-[#F8FAFC] pl-10 pr-4 py-2.5 font-mono text-sm font-bold text-[#0F172A] outline-none focus:border-[#2563EB] focus:bg-white"
                        />
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <textarea
                          rows={4}
                          value={currentAnswer}
                          onChange={e => handleAnswerChange(q.def.id, e.target.value)}
                          placeholder={isFr ? q.def.placeholderFr : q.def.placeholderEn}
                          className="w-full border border-[#CBD5E1] bg-[#F8FAFC] p-3 font-mono text-xs leading-relaxed text-[#0F172A] outline-none focus:border-[#2563EB] focus:bg-white resize-y"
                        />
                        <div className="flex justify-between text-[10px] font-mono text-[#94A3B8]">
                          <span>{isFr ? 'Longueur conseillée : 2 à 4 phrases' : 'Suggested length: 2 to 4 sentences'}</span>
                          <span>{currentAnswer.length} {isFr ? 'caractères' : 'chars'}</span>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </section>

            {/* Bottom Actions */}
            <div className="p-6 bg-white border border-[#CBD5E1] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#64748B]">
                {isFr ? (
                  <>Prêt à faire découvrir votre univers au réseau ?</>
                ) : (
                  <>Ready to introduce your creative craft to the network?</>
                )}
              </div>

              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handlePreview}
                  className="flex-1 sm:flex-none px-5 py-3 bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] hover:border-[#2563EB] font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-[#2563EB]" />
                  <span>{isFr ? 'Prévisualiser l’Interview' : 'Preview Interview'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePublish}
                  disabled={isSubmitting}
                  className="flex-1 sm:flex-none px-6 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition-all shadow-md active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? (isFr ? 'Publication...' : 'Publishing...') : (isFr ? 'Publier mon Interview' : 'Publish My Interview')}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PREVIEW STEP */}
        {step === 'preview' && (
          <div className="space-y-8 font-mono">
            <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-4 flex items-center justify-between gap-4">
              <div className="flex items-center space-x-2 text-xs text-[#2563EB] font-bold uppercase">
                <Eye className="w-4 h-4" />
                <span>{isFr ? 'MODE APERÇU ÉDITORIAL — VÉRIFIEZ VOTRE INTERVIEW AVANT PUBLICATION' : 'PREVIEW MODE — REVIEW YOUR INTERVIEW BEFORE PUBLISHING'}</span>
              </div>
              <button
                type="button"
                onClick={() => setStep('form')}
                className="text-xs font-bold text-[#0F172A] underline cursor-pointer"
              >
                {isFr ? 'Revenir aux champs' : 'Back to edit'}
              </button>
            </div>

            {/* Creator Header Card */}
            <div className="bg-white border-2 border-[#CBD5E1] p-6 sm:p-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-[#2563EB] text-white flex items-center justify-center font-display font-black text-xl border border-[#1D4ED8]">
                    {creatorName.slice(0, 2).toUpperCase() || 'CR'}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h2 className="font-display font-black text-xl sm:text-2xl text-[#0F172A] uppercase">
                        {creatorName || 'Nom du Créatif'}
                      </h2>
                      <span className="px-2 py-0.5 bg-[#EFF6FF] text-[#2563EB] text-[9px] font-black uppercase border border-[#BFDBFE]">
                        CERTIFIED TALENT
                      </span>
                    </div>
                    <div className="text-xs text-[#64748B] mt-0.5">
                      {creativeRole || 'Spécialité créative'} • {country || 'International'} {city ? `(${city})` : ''}
                    </div>
                  </div>
                </div>

                {(answers['instagram_handle'] || instagram) && (
                  <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-bold text-[#0F172A]">
                    <Instagram className="w-4 h-4 text-[#2563EB]" />
                    <span>{answers['instagram_handle'] || instagram}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Q&A List in Editorial Format */}
            <div className="space-y-6">
              {questionsState.map((q, i) => (
                <div key={q.def.id} className="bg-white border border-[#CBD5E1] p-6 space-y-3">
                  <div className="flex items-center space-x-2 text-[10px] font-black uppercase text-[#2563EB]">
                    <span className="px-1.5 py-0.5 bg-[#EFF6FF] border border-[#BFDBFE]">
                      QUESTION {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>• {isFr ? q.def.categoryLabel : q.def.categoryLabelEn}</span>
                  </div>

                  <h3 className="font-display font-black text-base text-[#0F172A] leading-snug">
                    « {q.currentLabel} »
                  </h3>

                  <div className="p-4 bg-[#F8FAFC] border-l-4 border-[#2563EB] text-xs sm:text-sm text-[#334155] leading-relaxed whitespace-pre-wrap font-sans">
                    {answers[q.def.id] || (
                      <span className="text-[#94A3B8] italic">
                        {isFr ? "(Aucune réponse rédigée pour le moment)" : "(No answer provided yet)"}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Confirmation CTA */}
            <div className="p-6 bg-[#0F172A] text-white border border-[#334155] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-display font-black text-sm uppercase text-white">
                  {isFr ? 'Tout est prêt pour la mise en ligne ?' : 'Ready to publish online?'}
                </h4>
                <p className="text-[11px] text-[#94A3B8]">
                  {isFr
                    ? 'Votre interview sera immédiatement accessible publiquement avec votre Instagram.'
                    : 'Your interview will be immediately visible publicly with your Instagram link.'}
                </p>
              </div>

              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="px-4 py-2.5 bg-[#1E293B] text-white hover:bg-[#334155] border border-[#475569] text-xs font-bold uppercase cursor-pointer"
                >
                  {isFr ? 'Modifier' : 'Edit'}
                </button>

                <button
                  type="button"
                  onClick={handlePublish}
                  disabled={isSubmitting}
                  className="px-6 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center space-x-2 cursor-pointer transition-all shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? (isFr ? 'Publication...' : 'Publishing...') : (isFr ? 'Confirmer la Publication' : 'Confirm Publication')}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
