import React, { useState } from 'react';
import {
  Edit3,
  BookOpen,
  ArrowRight,
  Instagram,
  Heart,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Clock,
  UserCheck,
  ChevronRight
} from 'lucide-react';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { getStoredInterviews } from '../../services/creativeInterviewsService.js';
import { CreativeInterview } from '../../types/creativeInterview.js';

interface CreativeInterviewsSectionProps {
  onOpenWriter: () => void;
  onOpenReader: (interviewId?: string) => void;
  language?: 'fr' | 'en';
}

export const CreativeInterviewsSection: React.FC<CreativeInterviewsSectionProps> = ({
  onOpenWriter,
  onOpenReader,
  language = 'fr'
}) => {
  const isFr = language === 'fr';
  const interviews = getStoredInterviews().slice(0, 3);

  return (
    <section id="section-interviews" className="py-16 sm:py-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] text-[10px] font-mono font-black uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isFr ? '08 // LA VOIX DES CRÉATEURS // PORTRAITS SANS FILTRE' : '08 // CREATOR VOICES // UNFILTERED STORIES'}</span>
          </div>

          <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-[#0F172A] uppercase tracking-tight leading-tight">
            {isFr ? (
              <>
                Interviews de Créatifs :
                <br />
                <span className="text-[#2563EB] underline decoration-4 underline-offset-8">
                  Partagez
                </span>{' '}
                ou{' '}
                <span className="text-[#2563EB] underline decoration-4 underline-offset-8">
                  Découvrez
                </span>
              </>
            ) : (
              <>
                Creator Interviews:
                <br />
                <span className="text-[#2563EB] underline decoration-4 underline-offset-8">
                  Share Your Story
                </span>{' '}
                or{' '}
                <span className="text-[#2563EB] underline decoration-4 underline-offset-8">
                  Get Inspired
                </span>
              </>
            )}
          </h2>

          <p className="mt-4 text-xs sm:text-sm text-[#475569] font-mono leading-relaxed">
            {isFr
              ? "Plongez dans les coulisses de la création contemporaine. Racontez votre parcours à travers notre interview automatisée à syntaxe dynamique ou explorez les réponses, difficultés, rituels et inspirations d'artistes du monde entier."
              : "Step behind the scenes of modern creative work. Share your journey through our dynamic automated interview or discover the raw stories, routines, hurdles, and master inspirations of creators worldwide."}
          </p>
        </div>

        {/* The Two Main Sections: Section 1 (Faire mon interview) & Section 2 (Lire les interviews) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 font-mono">
          {/* ------------------------------------------------------------ */}
          {/* SECTION 1: FAIRE MON INTERVIEW */}
          {/* ------------------------------------------------------------ */}
          <div className="bg-white border-2 border-[#CBD5E1] hover:border-[#2563EB] transition-all p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-md relative group">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-[#2563EB] text-white flex items-center justify-center font-display font-black text-lg border border-[#1D4ED8]">
                  <Edit3 className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 bg-[#EFF6FF] text-[#2563EB] text-[10px] font-black uppercase tracking-wider border border-[#BFDBFE]">
                  {isFr ? 'SECTION 01' : 'SECTION 01'}
                </span>
              </div>

              <div>
                <h3 className="font-display font-black text-xl sm:text-2xl text-[#0F172A] uppercase tracking-tight">
                  {isFr ? 'Faire Mon Interview' : 'Take My Interview'}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {isFr
                    ? "Prenez la parole ! En 4 minutes, répondez aux questions clés générées spécialement pour vous avec une formulation unique : votre genèse créative, votre routine, vos difficultés surmontées, vos 3 artistes cultes, votre avis sur la rémunération CERTIFIED et votre nom d'utilisateur Instagram."
                    : "Speak up! In just 4 minutes, answer curated questions generated with dynamic syntax: your creative genesis, daily rhythm, toughest roadblocks, 3 master influences, your take on zero-fee pay, and drop your Instagram handle."}
                </p>
              </div>

              {/* Highlights checklist */}
              <div className="space-y-2.5 pt-2 border-t border-[#F1F5F9] text-xs text-[#334155]">
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    {isFr
                      ? "Questions automatisées à syntaxe variable (reformulation interactive)"
                      : "Automated questions with dynamic phrasing (interactive rephrase button)"}
                  </span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    {isFr
                      ? "Drop de votre compte Instagram (@) cliquable pour développer votre audience"
                      : "Drop your clickable Instagram (@handle) to grow your creative audience"}
                  </span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    {isFr
                      ? "Publication publique immédiate dans la galerie officielle CERTIFIED"
                      : "Instant public release in the official CERTIFIED directory"}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <button
                type="button"
                id="btn-section-open-interview-writer"
                onClick={onOpenWriter}
                className="w-full py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-xs sm:text-sm uppercase tracking-widest transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-3 cursor-pointer active:scale-95"
              >
                <span>{isFr ? 'Faire Mon Interview Maintenant' : 'Take My Interview Now'}</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* SECTION 2: LIRE LES INTERVIEWS DES CRÉATIFS */}
          {/* ------------------------------------------------------------ */}
          <div className="bg-white border-2 border-[#CBD5E1] hover:border-[#2563EB] transition-all p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-md relative group">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-[#0F172A] text-white flex items-center justify-center font-display font-black text-lg border border-[#334155]">
                  <BookOpen className="w-6 h-6 text-[#38BDF8]" />
                </div>
                <span className="px-2.5 py-1 bg-[#EFF6FF] text-[#2563EB] text-[10px] font-black uppercase tracking-wider border border-[#BFDBFE]">
                  {isFr ? 'SECTION 02' : 'SECTION 02'}
                </span>
              </div>

              <div>
                <h3 className="font-display font-black text-xl sm:text-2xl text-[#0F172A] uppercase tracking-tight">
                  {isFr ? 'Lire les Interviews des Créatifs' : 'Read Creator Interviews'}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {isFr
                    ? "Consultez les réponses complètes de sound designers, artistes 3D, directeurs artistiques et concepteurs de jeux. Lisez chaque entretien en détail, laissez un commentaire constructif et likez les passages qui résonnent avec vous."
                    : "Browse full interviews from sound designers, 3D artists, art directors, and game devs. Read complete answers, leave constructive comments, and like the insights that resonate most."}
                </p>
              </div>

              {/* Highlights checklist */}
              <div className="space-y-2.5 pt-2 border-t border-[#F1F5F9] text-xs text-[#334155]">
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    {isFr
                      ? "Parcours authentiques et conseils sans langue de bois sur les difficultés réelles"
                      : "Authentic journeys and candid insights on overcoming real creative hurdles"}
                  </span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    {isFr
                      ? "Possibilité de liker et de commenter chaque interview en temps réel"
                      : "Interactive feature to like and comment on each interview in real time"}
                  </span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    {isFr
                      ? "Découverte directe des comptes Instagram et portfolios des créateurs"
                      : "Direct connection with creators' official Instagram portfolios"}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <button
                type="button"
                id="btn-section-open-interview-reader"
                onClick={() => onOpenReader()}
                className="w-full py-4 bg-white hover:bg-[#F8FAFC] text-[#0F172A] border-2 border-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] font-mono font-black text-xs sm:text-sm uppercase tracking-widest transition-all shadow-sm flex items-center justify-center space-x-3 cursor-pointer active:scale-95"
              >
                <span>{isFr ? 'Lire Toutes les Interviews' : 'Read All Interviews'}</span>
                <ChevronRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        </div>

        {/* Live Preview of Featured Interviews in the Community */}
        <div className="space-y-6 font-mono">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#CBD5E1] pb-3">
            <div>
              <div className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider">
                {isFr ? 'APERÇU DES DERNIÈRES PUBLICATIONS' : 'LATEST CREATOR VOICES PREVIEW'}
              </div>
              <h3 className="font-display font-black text-base sm:text-lg uppercase text-[#0F172A] tracking-tight">
                {isFr ? 'À la Une de la Communauté' : 'Featured in the Community'}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onOpenReader()}
              className="text-xs font-bold text-[#2563EB] hover:underline inline-flex items-center space-x-1 cursor-pointer self-start sm:self-auto uppercase"
            >
              <span>{isFr ? 'Voir toutes les interviews' : 'View all interviews'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {interviews.map(interview => (
              <div
                key={interview.id}
                onClick={() => onOpenReader(interview.id)}
                className="bg-white border border-[#CBD5E1] hover:border-[#2563EB] p-5 flex flex-col justify-between transition-all cursor-pointer shadow-2xs hover:shadow-sm group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center font-display font-black text-xs">
                        {interview.avatarSeed}
                      </div>
                      <div>
                        <div className="font-display font-black text-sm text-[#0F172A] uppercase truncate group-hover:text-[#2563EB] transition-colors">
                          {interview.creatorName}
                        </div>
                        <div className="text-[9px] text-[#64748B] truncate">
                          {interview.creativeRole}
                        </div>
                      </div>
                    </div>
                    <span className="text-[8px] font-black uppercase px-1.5 py-0.2 bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]">
                      {interview.country}
                    </span>
                  </div>

                  <p className="text-xs font-sans text-[#475569] italic line-clamp-3 leading-relaxed border-l-2 border-[#2563EB] pl-2.5">
                    « {interview.featuredQuote} »
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-[#F1F5F9] flex items-center justify-between text-[10px] text-[#64748B]">
                  <span className="inline-flex items-center space-x-1 text-[#2563EB]">
                    <Instagram className="w-3 h-3" />
                    <span>{interview.instagram}</span>
                  </span>

                  <span className="inline-flex items-center space-x-1">
                    <Heart className="w-3 h-3 text-[#2563EB] fill-[#2563EB]" />
                    <span>{interview.likesCount}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
