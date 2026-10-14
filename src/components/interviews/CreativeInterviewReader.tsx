import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  Heart,
  MessageSquare,
  Instagram,
  ArrowLeft,
  Share2,
  Calendar,
  Clock,
  Send,
  User,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  ChevronRight,
  BookOpen,
  Edit3
} from 'lucide-react';
import {
  getStoredInterviews,
  getInterviewById,
  toggleLikeInterview,
  hasUserLikedInterview,
  addCommentToInterview
} from '../../services/creativeInterviewsService.js';
import { CreativeInterview, InterviewComment } from '../../types/creativeInterview.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';

interface CreativeInterviewReaderProps {
  onBack: () => void;
  onOpenWriter: () => void;
  language?: 'fr' | 'en';
  selectedInterviewId?: string | null;
}

export const CreativeInterviewReader: React.FC<CreativeInterviewReaderProps> = ({
  onBack,
  onOpenWriter,
  language = 'fr',
  selectedInterviewId = null
}) => {
  const isFr = language === 'fr';

  const [interviews, setInterviews] = useState<CreativeInterview[]>(() => getStoredInterviews());
  const [activeInterviewId, setActiveInterviewId] = useState<string | null>(selectedInterviewId);

  // Search & filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedField, setSelectedField] = useState<string>('all');

  // Active interview detailed state
  const activeInterview = interviews.find(i => i.id === activeInterviewId);
  const [isLiked, setIsLiked] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Comment form state
  const [commentName, setCommentName] = useState('');
  const [commentRole, setCommentRole] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentSubmitting, setCommentSubmitting] = useState(false);

  // Refresh interview data
  const refreshInterviews = () => {
    setInterviews(getStoredInterviews());
  };

  useEffect(() => {
    if (activeInterviewId) {
      setIsLiked(hasUserLikedInterview(activeInterviewId));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeInterviewId]);

  const handleLike = (interviewId: string) => {
    const res = toggleLikeInterview(interviewId);
    setIsLiked(res.isLiked);
    refreshInterviews();
  };

  const handleCopyShare = () => {
    if (!activeInterview) return;
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeInterviewId || !commentText.trim()) return;

    setCommentSubmitting(true);
    try {
      addCommentToInterview(
        activeInterviewId,
        commentName.trim() || (isFr ? 'Créatif Visiteur' : 'Fellow Creator'),
        commentRole.trim() || (isFr ? 'Créateur' : 'Creator'),
        commentText.trim()
      );
      setCommentText('');
      refreshInterviews();
    } catch (err) {
      console.error(err);
    } finally {
      setCommentSubmitting(false);
    }
  };

  // Filtered interviews list
  const filteredInterviews = interviews.filter(item => {
    const matchesSearch =
      searchQuery === '' ||
      item.creatorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.creativeRole.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.instagram.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.featuredQuote.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answers.some(a => a.answer.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesField = selectedField === 'all' || item.creativeField === selectedField;

    return matchesSearch && matchesField;
  });

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
          <button
            type="button"
            onClick={activeInterviewId ? () => setActiveInterviewId(null) : onBack}
            className="inline-flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-[#475569] hover:text-[#2563EB] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {activeInterviewId
                ? (isFr ? 'Toutes les interviews' : 'All interviews')
                : (isFr ? 'Retour à l’accueil Hub' : 'Back to Hub home')}
            </span>
          </button>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={onOpenWriter}
              className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-xs uppercase tracking-wider flex items-center space-x-2 transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isFr ? 'Faire mon interview' : 'Take my interview'}</span>
            </button>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* VIEW 1: INTERVIEW DIRECTORY & CATALOG */}
        {/* ------------------------------------------------------------------ */}
        {!activeInterviewId && (
          <div className="space-y-8 font-mono">
            {/* Header Hero */}
            <div className="bg-white border-2 border-[#CBD5E1] p-6 sm:p-8 shadow-xs">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center space-x-2">
                    <OfficialCertificationBadge size="xs" />
                    <span className="text-[10px] font-mono font-black uppercase tracking-widest text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 border border-[#BFDBFE]">
                      {isFr ? 'PORTRAITS & EXPÉRIENCES // ARCHIVES PUBLIQUES' : 'CREATOR VOICES & PROFILES // ARCHIVES'}
                    </span>
                  </div>
                  <h1 className="mt-2 font-display font-black text-2xl sm:text-4xl text-[#0F172A] uppercase tracking-tight">
                    {isFr ? 'Interviews des Créatifs' : 'Creator Interviews'}
                  </h1>
                  <p className="mt-2 text-xs sm:text-sm text-[#64748B] max-w-2xl leading-relaxed">
                    {isFr
                      ? "Parcourez les récits sans filtre de créateurs indépendants : comment ils ont démarré, leurs rituels de travail, leurs obstacles majeurs, leurs artistes phares et leur avis sur le modèle de rémunération directe CERTIFIED."
                      : "Explore authentic, unfiltered stories from independent creators: how they got started, daily rituals, tough challenges, master influences, and their take on CERTIFIED direct remuneration."}
                  </p>
                </div>

                <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] text-center shrink-0">
                  <div className="font-display font-black text-3xl text-[#2563EB]">
                    {interviews.length}
                  </div>
                  <div className="text-[10px] font-black uppercase text-[#64748B] tracking-wider mt-0.5">
                    {isFr ? 'Interviews Publiées' : 'Interviews Published'}
                  </div>
                </div>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-white border border-[#CBD5E1] p-4 flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Search */}
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={isFr ? "Rechercher un créatif, pays, Instagram..." : "Search by name, country, Instagram..."}
                  className="w-full pl-9 pr-4 py-2 border border-[#CBD5E1] bg-[#F8FAFC] text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white"
                />
              </div>

              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto text-[10px] font-bold uppercase">
                {[
                  { id: 'all', label: isFr ? 'Toutes' : 'All' },
                  { id: 'audio', label: isFr ? 'Son & Musique' : 'Sound & Audio' },
                  { id: 'visual_3d', label: '3D & CGI' },
                  { id: 'direction_artistique', label: isFr ? 'Direction Artistique' : 'Art Direction' },
                  { id: 'game_design', label: isFr ? 'Jeu Vidéo' : 'Game Design' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedField(tab.id)}
                    className={`px-3 py-1.5 border transition-colors cursor-pointer ${
                      selectedField === tab.id
                        ? 'bg-[#2563EB] text-white border-[#2563EB]'
                        : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:bg-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Interviews Grid */}
            {filteredInterviews.length === 0 ? (
              <div className="bg-white border border-[#CBD5E1] p-12 text-center space-y-4">
                <p className="text-sm text-[#64748B]">
                  {isFr ? 'Aucune interview ne correspond à votre recherche.' : 'No interviews match your search.'}
                </p>
                <button
                  type="button"
                  onClick={() => { setSearchQuery(''); setSelectedField('all'); }}
                  className="text-xs text-[#2563EB] font-bold uppercase underline cursor-pointer"
                >
                  {isFr ? 'Réinitialiser les filtres' : 'Reset filters'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredInterviews.map(interview => {
                  const igClean = interview.instagram.replace('@', '');
                  return (
                    <article
                      key={interview.id}
                      className="bg-white border-2 border-[#CBD5E1] hover:border-[#2563EB] transition-all p-6 flex flex-col justify-between shadow-xs hover:shadow-md group relative"
                    >
                      {/* Top Header */}
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center space-x-3 min-w-0">
                            <div className="w-11 h-11 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center font-display font-black text-sm shrink-0">
                              {interview.avatarSeed}
                            </div>
                            <div className="min-w-0">
                              <h3 className="font-display font-black text-base text-[#0F172A] uppercase truncate group-hover:text-[#2563EB] transition-colors">
                                {interview.creatorName}
                              </h3>
                              <div className="text-[10px] text-[#64748B] font-mono truncate">
                                {interview.creativeRole}
                              </div>
                            </div>
                          </div>

                          <span className="px-1.5 py-0.5 bg-[#EFF6FF] text-[#2563EB] text-[8px] font-black uppercase border border-[#BFDBFE] shrink-0">
                            CERTIFIED
                          </span>
                        </div>

                        {/* Location & Instagram */}
                        <div className="flex flex-wrap items-center gap-2 text-[10px] text-[#64748B] pt-1">
                          <span className="bg-[#F8FAFC] px-2 py-0.5 border border-[#E2E8F0]">
                            {interview.country} {interview.city ? `• ${interview.city}` : ''}
                          </span>
                          <a
                            href={`https://instagram.com/${igClean}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={e => e.stopPropagation()}
                            className="inline-flex items-center space-x-1 text-[#2563EB] hover:underline"
                          >
                            <Instagram className="w-3 h-3" />
                            <span>{interview.instagram}</span>
                          </a>
                        </div>

                        {/* Featured Quote */}
                        <blockquote className="text-xs text-[#334155] leading-relaxed italic border-l-2 border-[#2563EB] pl-3 py-1 font-sans">
                          « {interview.featuredQuote} »
                        </blockquote>
                      </div>

                      {/* Card Footer: Metadata & CTA */}
                      <div className="pt-4 mt-4 border-t border-[#F1F5F9] space-y-3">
                        <div className="flex items-center justify-between text-[10px] text-[#64748B]">
                          <div className="flex items-center space-x-3">
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3 h-3 text-[#94A3B8]" />
                              <span>{interview.readTimeMinutes} min</span>
                            </span>
                            <span className="flex items-center space-x-1 text-[#2563EB]">
                              <Heart className="w-3 h-3 fill-[#2563EB]" />
                              <span>{interview.likesCount}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <MessageSquare className="w-3 h-3 text-[#94A3B8]" />
                              <span>{interview.comments?.length || 0}</span>
                            </span>
                          </div>

                          <span>
                            {new Date(interview.createdAt).toLocaleDateString(isFr ? 'fr-FR' : 'en-US', {
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveInterviewId(interview.id)}
                          className="w-full py-2.5 bg-[#F8FAFC] group-hover:bg-[#2563EB] text-[#0F172A] group-hover:text-white border border-[#CBD5E1] group-hover:border-[#2563EB] font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer"
                        >
                          <span>{isFr ? 'Lire l’Interview Complète' : 'Read Full Interview'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* VIEW 2: FULL INTERVIEW ARTICLE & COMMENTS */}
        {/* ------------------------------------------------------------------ */}
        {activeInterview && (
          <div className="space-y-8 font-mono">
            {/* Editorial Article Header */}
            <article className="bg-white border-2 border-[#CBD5E1] p-6 sm:p-10 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F1F5F9] pb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-[#2563EB] text-white flex items-center justify-center font-display font-black text-2xl border-2 border-[#1D4ED8] shadow-xs">
                    {activeInterview.avatarSeed}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="font-display font-black text-2xl sm:text-3xl text-[#0F172A] uppercase tracking-tight">
                        {activeInterview.creatorName}
                      </h1>
                      <span className="px-2 py-0.5 bg-[#EFF6FF] text-[#2563EB] text-[9px] font-black uppercase border border-[#BFDBFE]">
                        CERTIFIED CREATOR
                      </span>
                    </div>
                    <div className="text-xs text-[#64748B] mt-1">
                      {activeInterview.creativeRole} • {activeInterview.country} {activeInterview.city ? `(${activeInterview.city})` : ''}
                    </div>
                  </div>
                </div>

                {/* Social & Sharing Actions */}
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`https://instagram.com/${activeInterview.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#2563EB] border border-[#CBD5E1] hover:border-[#2563EB] text-xs font-bold transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{activeInterview.instagram}</span>
                    <ExternalLink className="w-3 h-3 text-[#94A3B8]" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleLike(activeInterview.id)}
                    className={`inline-flex items-center space-x-1.5 px-3.5 py-2 border text-xs font-bold transition-all cursor-pointer ${
                      isLiked
                        ? 'bg-[#EFF6FF] text-[#2563EB] border-[#2563EB]'
                        : 'bg-white text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#2563EB] text-[#2563EB]' : 'text-[#64748B]'}`} />
                    <span>{activeInterview.likesCount} {isFr ? 'Likes' : 'Likes'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyShare}
                    className="p-2 border border-[#CBD5E1] hover:border-[#2563EB] text-[#475569] hover:text-[#2563EB] bg-white transition-colors cursor-pointer"
                    title={isFr ? "Copier le lien de l'interview" : "Copy interview link"}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Standout Quote Banner */}
              <div className="p-5 sm:p-6 bg-[#EFF6FF] border border-[#BFDBFE] text-[#0F172A]">
                <div className="text-[10px] font-black uppercase tracking-wider text-[#2563EB] mb-1">
                  {isFr ? 'CITATION PHARE' : 'FEATURED INSIGHT'}
                </div>
                <p className="font-display font-bold text-base sm:text-lg italic leading-relaxed text-[#1E3A8A]">
                  « {activeInterview.featuredQuote} »
                </p>
              </div>

              {/* Full Q&A Transcript */}
              <div className="space-y-8 pt-4">
                {activeInterview.answers.map((qa, index) => {
                  const isInstagramQA = qa.questionId === 'instagram_handle';

                  return (
                    <section
                      key={index}
                      className="border-b border-[#F1F5F9] pb-8 last:border-b-0 space-y-3"
                    >
                      <div className="flex items-center space-x-2 text-[10px] font-black uppercase text-[#2563EB]">
                        <span className="w-5 h-5 bg-[#2563EB] text-white flex items-center justify-center font-mono text-[10px]">
                          {index + 1}
                        </span>
                        <span className="tracking-widest">
                          QUESTION {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="font-display font-black text-base sm:text-lg text-[#0F172A] leading-snug">
                        {qa.questionLabel}
                      </h3>

                      {isInstagramQA ? (
                        <div className="pt-2">
                          <a
                            href={`https://instagram.com/${qa.answer.replace('@', '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-2 px-4 py-2.5 bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#2563EB] text-sm font-bold text-[#2563EB] hover:bg-[#EFF6FF] transition-all"
                          >
                            <Instagram className="w-4 h-4 text-[#2563EB]" />
                            <span>{qa.answer}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#64748B]" />
                          </a>
                        </div>
                      ) : (
                        <div className="p-4 sm:p-5 bg-[#F8FAFC] border-l-4 border-[#2563EB] font-sans text-sm sm:text-base text-[#334155] leading-relaxed whitespace-pre-wrap">
                          {qa.answer}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>

              {/* Footer of the article */}
              <div className="pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-2 text-xs text-[#64748B]">
                  <OfficialCertificationBadge size="xs" />
                  <span>
                    {isFr ? 'Interview certifiée et archivée dans l’écosystème CERTIFIED' : 'Certified interview archived within the ecosystem'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleLike(activeInterview.id)}
                  className={`inline-flex items-center space-x-2 px-4 py-2 border text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    isLiked
                      ? 'bg-[#2563EB] text-white border-[#2563EB]'
                      : 'bg-white text-[#0F172A] border-[#CBD5E1] hover:border-[#2563EB]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-white text-white' : 'text-[#2563EB]'}`} />
                  <span>{isLiked ? (isFr ? 'Interview aimée' : 'Liked') : (isFr ? 'Liker l’interview' : 'Like interview')} ({activeInterview.likesCount})</span>
                </button>
              </div>
            </article>

            {/* -------------------------------------------------------------- */}
            {/* COMMENTS SECTION */}
            {/* -------------------------------------------------------------- */}
            <section className="bg-white border-2 border-[#CBD5E1] p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-4">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="w-4 h-4 text-[#2563EB]" />
                  <h3 className="font-display font-black text-sm uppercase text-[#0F172A] tracking-wider">
                    {isFr ? 'Commentaires & Réactions' : 'Comments & Reactions'} ({activeInterview.comments?.length || 0})
                  </h3>
                </div>
                <div className="text-[10px] text-[#64748B] uppercase">
                  {isFr ? 'Échanges entre créatifs' : 'Creator network discussions'}
                </div>
              </div>

              {/* Add Comment Form */}
              <form onSubmit={handleAddComment} className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] space-y-3">
                <div className="text-xs font-bold text-[#0F172A] uppercase">
                  {isFr ? 'Laisser un commentaire ou une question :' : 'Leave a comment or question:'}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <input
                    type="text"
                    value={commentName}
                    onChange={e => setCommentName(e.target.value)}
                    placeholder={isFr ? "Votre nom ou pseudo" : "Your name or alias"}
                    className="border border-[#CBD5E1] bg-white px-3 py-2 font-mono outline-none focus:border-[#2563EB]"
                  />
                  <input
                    type="text"
                    value={commentRole}
                    onChange={e => setCommentRole(e.target.value)}
                    placeholder={isFr ? "Votre profession (ex: Producer, Artiste 3D)" : "Your craft (e.g. Producer, 3D Artist)"}
                    className="border border-[#CBD5E1] bg-white px-3 py-2 font-mono outline-none focus:border-[#2563EB]"
                  />
                </div>

                <textarea
                  rows={3}
                  value={commentText}
                  onChange={e => setCommentText(e.target.value)}
                  placeholder={isFr ? "Votre message ou retour d'expérience sur cette interview..." : "Your reaction or feedback on this interview..."}
                  className="w-full border border-[#CBD5E1] bg-white p-3 font-mono text-xs outline-none focus:border-[#2563EB] resize-y"
                  required
                />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={commentSubmitting || !commentText.trim()}
                    className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isFr ? 'Publier le commentaire' : 'Post comment'}</span>
                  </button>
                </div>
              </form>

              {/* Comments List */}
              <div className="space-y-4">
                {(!activeInterview.comments || activeInterview.comments.length === 0) ? (
                  <p className="text-xs text-[#94A3B8] italic py-2">
                    {isFr
                      ? 'Aucun commentaire pour le moment. Soyez le premier créatif à réagir !'
                      : 'No comments yet. Be the first creator to share your thoughts!'}
                  </p>
                ) : (
                  activeInterview.comments.map(c => (
                    <div key={c.id} className="p-4 bg-white border border-[#E2E8F0] space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-[#0F172A]">{c.authorName}</span>
                          {c.authorRole && (
                            <span className="text-[10px] text-[#2563EB] bg-[#EFF6FF] px-1.5 py-0.2 border border-[#BFDBFE]">
                              {c.authorRole}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-[#94A3B8]">
                          {new Date(c.createdAt).toLocaleDateString(isFr ? 'fr-FR' : 'en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                      <p className="text-xs font-sans text-[#475569] leading-relaxed">
                        {c.text}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Bottom Call to Action */}
            <div className="p-6 bg-[#0F172A] text-white border border-[#334155] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-display font-black text-sm uppercase text-white">
                  {isFr ? 'Vous avez aussi une voix et un univers à partager ?' : 'Do you also have a story to tell?'}
                </h4>
                <p className="text-[11px] text-[#94A3B8]">
                  {isFr
                    ? 'Répondez à l’interview automatisée en 4 minutes et faites connaître votre travail.'
                    : 'Complete the automated interview in 4 minutes and showcase your portfolio.'}
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenWriter}
                className="px-6 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center space-x-2 cursor-pointer transition-all shadow-md shrink-0"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isFr ? 'Faire mon interview' : 'Take my interview'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
