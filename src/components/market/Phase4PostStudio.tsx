import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext.js';
import { GeneratedOpportunity } from '../../types.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Palette,
  Layers,
  Download,
  Copy,
  CheckCircle2,
  Sliders,
  Eye,
  FileCheck,
  Building2,
  Maximize2,
  Share2,
  MessageCircle,
  Repeat2,
  Heart,
  Bookmark,
  Briefcase,
  ExternalLink,
  Twitter,
  Coins,
  Cpu,
  Box,
  Check,
  Send,
  HelpCircle,
  FileText,
  HardDrive,
  Upload
} from 'lucide-react';

export const Phase4PostStudio: React.FC = () => {
  const {
    projectBrief,
    selectedOpportunity,
    selectedCompany,
    generatedOpportunities,
    postStudioAsset,
    savePostStudioAsset,
    setMarketPhase,
    setMarketView,
    addToast,
    t,
    language
  } = useApp();

  const isFr = language === 'fr';

  const [activeViewTab, setActiveViewTab] = useState<'job_x' | 'blueprint'>('job_x');
  const [selectedFormat, setSelectedFormat] = useState<'short' | 'detailed' | 'thread'>('short');
  const [artStyle, setArtStyle] = useState('Précision Architecturale & Grille Géométrique');
  const [primaryColor, setPrimaryColor] = useState('#2563EB');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '1:1' | '4:3'>('16:9');
  
  // Active concept selector (defaults to selectedOpportunity, with fallback to first of 7 concepts)
  const [activeConceptIndex, setActiveConceptIndex] = useState<number>(0);

  // List of 7 concepts (or available generated opportunities)
  const allConcepts = useMemo(() => {
    if (generatedOpportunities && generatedOpportunities.length > 0) {
      return generatedOpportunities;
    }
    if (selectedOpportunity) {
      return [selectedOpportunity];
    }
    return [];
  }, [generatedOpportunities, selectedOpportunity]);

  const currentConcept: GeneratedOpportunity | null = useMemo(() => {
    if (allConcepts.length > 0 && allConcepts[activeConceptIndex]) {
      return allConcepts[activeConceptIndex];
    }
    return selectedOpportunity || null;
  }, [allConcepts, activeConceptIndex, selectedOpportunity]);

  if (!projectBrief && !selectedOpportunity && !selectedCompany) {
    return (
      <div className="bg-white border border-[#E2E8F0] p-12 text-center shadow-sm font-mono">
        <Palette className="w-12 h-12 text-[#94A3B8] mx-auto mb-3" />
        <h3 className="font-display font-black text-xl text-[#0F172A] uppercase tracking-tight">
          {isFr ? "Aucun Brief Projet Actif" : "No Active Project Brief"}
        </h3>
        <p className="text-xs text-[#64748B] mt-1 uppercase">
          {isFr ? "Veuillez configurer votre brief dans l'Étape 03 avant d'accéder au Post Studio." : "Please configure your brief in Step 03 before accessing Post Studio."}
        </p>
        <button
          onClick={() => setMarketPhase(3)}
          className="mt-4 px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider shadow-sm cursor-pointer"
        >
          {isFr ? "Retour à l'Étape 03" : "Back to Step 03"}
        </button>
      </div>
    );
  }

  const companyName = projectBrief?.company?.name || selectedCompany?.name || (isFr ? 'Entreprise Partenaire' : 'Partner Enterprise');
  const countryCode = projectBrief?.company?.country_id || selectedCompany?.country_id || 'FR';
  const countryName = projectBrief?.company?.country_name || selectedCompany?.country_name || 'France';
  const sectorName = projectBrief?.company?.sector_name || selectedCompany?.sector_name || 'Tech & ICC';
  const problemStatement = projectBrief?.problem?.title || selectedCompany?.problem_key_title || (isFr ? 'Optimisation stratégique' : 'Strategic optimization');
  const missionStatement = projectBrief?.mission?.title || selectedCompany?.mission_key_title || (isFr ? 'Développement & Innovation' : 'Development & Innovation');
  const budgetUsd = projectBrief?.budget_fiat || 4500;
  const budgetCtr = projectBrief?.budget_ctr || budgetUsd * 10;
  const companyInitial = companyName.charAt(0).toUpperCase();

  // Helper to generate ultra-short concise texts that strictly fit into X posts (< 280 chars)
  const generateXJobPost = (concept: GeneratedOpportunity | null, format: 'short' | 'detailed' | 'thread') => {
    const oppName = concept?.name || (isFr ? 'Concept Stratégique' : 'Strategic Concept');
    const skillAngle = concept?.creative_skill_angle || (isFr ? 'Design & Stratégie' : 'Design & Strategy');
    const taskDeliverable = concept?.creative_tasks?.[0]?.deliverable || projectBrief?.deliverables?.[0]?.title || (isFr ? 'Prototype & Assets' : 'Prototype & Assets');

    // 1. FORMAT ULTRA-COURT (≤ 280 caractères)
    if (format === 'short') {
      const shortProb = problemStatement.length > 45 ? problemStatement.slice(0, 42) + '...' : problemStatement;
      const shortSkill = skillAngle.length > 30 ? skillAngle.slice(0, 27) + '...' : skillAngle;
      const shortDeliv = taskDeliverable.length > 35 ? taskDeliverable.slice(0, 32) + '...' : taskDeliverable;

      if (isFr) {
        return `💼 JOB OPPORTUNITY — ${companyName} (${countryCode})
🎯 Mission : ${missionStatement.slice(0, 40)}
🛠️ Défi : ${shortProb}
💡 Projet : ${oppName}
🎨 Métier : ${shortSkill}
📦 Livrable : ${shortDeliv}
💰 Rémunération : $${budgetUsd.toLocaleString()} net (0% frais)
🔗 Postuler : https://x.com/certified_ply
#Job #ICC #Freelance`;
      } else {
        return `💼 JOB OPPORTUNITY — ${companyName} (${countryCode})
🎯 Mission: ${missionStatement.slice(0, 40)}
🛠️ Challenge: ${shortProb}
💡 Project: ${oppName}
🎨 Craft: ${shortSkill}
📦 Deliverable: ${shortDeliv}
💰 Pay: $${budgetUsd.toLocaleString()} net (0% fee)
🔗 Apply: https://x.com/certified_ply
#Job #Creative #Freelance`;
      }
    }

    // 2. FORMAT DÉTAILLÉ (Annonce de Recrutement & Livrables)
    if (format === 'detailed') {
      if (isFr) {
        return `💼 OFFRE DE MISSION CRÉATIVE & STRATÉGIQUE (ICC)
🏢 Entreprise : ${companyName} • ${countryName} (${sectorName})
🎯 Objectif : ${missionStatement}

🛠️ Problématique : ${problemStatement}
💡 Concept Retenu : ${oppName}
🎨 Expertise requise : ${skillAngle}
📦 Livrables attendus : ${taskDeliverable}

💰 Budget Garanti : $${budgetUsd.toLocaleString()} USD (${budgetCtr.toLocaleString()} CTR)
⚡ Règlement instantané 0% frais via Certified-Pay
📄 Contrat & Facture avec Cession PI scellée

🔗 Postulez ou consultez le brief : https://x.com/certified_ply
#CreativeJobs #Design #Tech #Certified`;
      } else {
        return `💼 CREATIVE & STRATEGIC MISSION BRIEF (CCI)
🏢 Enterprise: ${companyName} • ${countryName} (${sectorName})
🎯 Goal: ${missionStatement}

🛠️ Challenge: ${problemStatement}
💡 Selected Concept: ${oppName}
🎨 Required Expertise: ${skillAngle}
📦 Deliverables: ${taskDeliverable}

💰 Guaranteed Budget: $${budgetUsd.toLocaleString()} USD (${budgetCtr.toLocaleString()} CTR)
⚡ Instant 0% fee settlement via Certified-Pay
📄 Contract & Invoice with sealed IP transfer

🔗 Apply or view brief: https://x.com/certified_ply
#CreativeJobs #Design #Tech #Certified`;
      }
    }

    // 3. FORMAT THREAD X (2 Tweets)
    if (isFr) {
      return `[TWEET 1/2] 🚀
💼 NOUVELLE OPPORTUNITÉ DE MISSION — ${companyName} (${countryCode})
🎯 Mission : ${missionStatement}
🛠️ Défi : ${problemStatement}
💡 Solution : ${oppName}

[TWEET 2/2] 📦
🎨 Profil recherché : ${skillAngle}
📦 Livrable : ${taskDeliverable}
💰 Rémunération : $${budgetUsd.toLocaleString()} net (0% frais garantis)
🔗 Détails & Candidature : https://x.com/certified_ply #Freelance #ICC`;
    } else {
      return `[TWEET 1/2] 🚀
💼 NEW MISSION OPPORTUNITY — ${companyName} (${countryCode})
🎯 Mission: ${missionStatement}
🛠️ Challenge: ${problemStatement}
💡 Solution: ${oppName}

[TWEET 2/2] 📦
🎨 Profile: ${skillAngle}
📦 Deliverable: ${taskDeliverable}
💰 Pay: $${budgetUsd.toLocaleString()} net (0% fee guaranteed)
🔗 Details & Apply: https://x.com/certified_ply #Freelance #Creative`;
    }
  };

  const activePostText = useMemo(() => {
    return generateXJobPost(currentConcept, selectedFormat);
  }, [currentConcept, selectedFormat, companyName, countryCode, missionStatement, problemStatement, budgetUsd, budgetCtr, isFr]);

  const charCount = activePostText.length;
  const isOverLimit = selectedFormat === 'short' && charCount > 280;

  const handleCopyPost = () => {
    navigator.clipboard.writeText(activePostText);
    addToast('success', isFr ? 'Offre Copiée' : 'Offer Copied', isFr ? 'La mini offre d\'emploi X a été copiée dans votre presse-papiers.' : 'Mini job offer copied to clipboard.');
  };

  const handlePostOnX = () => {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(activePostText)}`;
    window.open(tweetUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSaveAndApprove = async () => {
    if (currentConcept) {
      await savePostStudioAsset({
        asset_title: `${currentConcept.name} — Master Visual Blueprint & Job Offer`,
        visual_prompt: currentConcept.visual_concept_description,
        art_style: artStyle,
        color_palette: [primaryColor, '#0F172A', '#F8FAFC', '#94A3B8'],
        typography_vibe: 'Space Grotesk & JetBrains Mono',
        aspect_ratio: aspectRatio,
        creator_notes: `Mini job offer generated for ${companyName}. Certified and approved.`,
        status: 'approved'
      });
    }
    setMarketPhase(5);
  };

  return (
    <div className="space-y-8 font-mono">
      {/* Header Banner */}
      <div className="bg-white border border-[#E2E8F0] p-6 lg:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5 mb-5">
          <div>
            <div className="flex items-center space-x-2 text-xs text-[#2563EB] uppercase tracking-widest mb-1.5 font-black">
              <OfficialCertificationBadge size="xs" />
              <span>{t('p4_header_tag', "ÉTAPE 04 / 05 — POST STUDIO & MINI OFFRES D'EMPLOI X")}</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-display font-black text-[#0F172A] uppercase tracking-tighter leading-none">
              {isFr ? "POST STUDIO X & OFFRE D'EMPLOI" : "POST STUDIO X & JOB OPPORTUNITY"}
            </h1>
            <p className="text-xs text-[#64748B] mt-1 uppercase">
              {isFr ? "ENTREPRISE :" : "ENTERPRISE:"} <span className="text-[#0F172A] font-bold">{companyName}</span> ({countryCode}) • CONCEPT : <span className="text-[#2563EB] font-bold">{currentConcept?.name || (isFr ? 'Sélectionné' : 'Selected')}</span>
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setMarketPhase(3)}
              className="flex items-center space-x-1.5 text-xs uppercase font-bold text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] px-3.5 py-2.5 bg-[#F8FAFC] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isFr ? "Cahier des Charges (03)" : "Specifications (03)"}</span>
            </button>
          </div>
        </div>

        {/* Studio View Selector */}
        <div className="flex items-center space-x-2 border-b border-[#E2E8F0] pb-2 text-xs">
          <button
            onClick={() => setActiveViewTab('job_x')}
            className={`px-4 py-2 uppercase font-black transition-colors cursor-pointer flex items-center space-x-2 ${
              activeViewTab === 'job_x'
                ? 'bg-[#2563EB] text-white shadow-xs'
                : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>{isFr ? "Mini Offre d'Emploi X (Job Opportunity)" : "Mini X Job Offer (Opportunity)"}</span>
          </button>

          <button
            onClick={() => setActiveViewTab('blueprint')}
            className={`px-4 py-2 uppercase font-black transition-colors cursor-pointer flex items-center space-x-2 ${
              activeViewTab === 'blueprint'
                ? 'bg-[#2563EB] text-white shadow-xs'
                : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{isFr ? "Blueprint Vectoriel SVG" : "Vector SVG Blueprint"}</span>
          </button>
        </div>
      </div>

      {/* Summary of Steps 1 to 3 Parameters */}
      <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-5 shadow-2xs space-y-3 text-xs">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
          <span className="font-display font-black text-[#0F172A] uppercase flex items-center space-x-1.5">
            <FileText className="w-4 h-4 text-[#2563EB]" />
            <span>{isFr ? "RÉCAPITULATIF DES PARAMÈTRES COLLECTÉS (ÉTAPES 01 À 03)" : "RECAP OF COLLECTED PARAMETERS (STEPS 01 TO 03)"}</span>
          </span>
          <span className="text-[10px] bg-purple-100 text-purple-800 border border-purple-300 font-bold px-2 py-0.5 uppercase">
            {isFr ? "✓ CONSOLIDÉ POUR PUBLICATION X" : "✓ CONSOLIDATED FOR X PUBLICATION"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="bg-white p-3 border border-[#E2E8F0] space-y-1">
            <div className="text-[10px] text-[#64748B] font-bold uppercase">{isFr ? "Étape 01 • Entreprise & Défi" : "Step 01 • Enterprise & Challenge"}</div>
            <div className="font-black text-[#0F172A]">{companyName} ({countryCode})</div>
            <div className="text-[11px] text-[#475569] line-clamp-1">{isFr ? "Défi :" : "Challenge:"} {problemStatement}</div>
            <div className="text-[11px] text-[#2563EB] line-clamp-1">Mission: {missionStatement}</div>
          </div>

          <div className="bg-white p-3 border border-[#E2E8F0] space-y-1">
            <div className="text-[10px] text-[#64748B] font-bold uppercase">{isFr ? "Étape 02 • Métier & Concept Retenu" : "Step 02 • Craft & Concept"}</div>
            <div className="font-black text-[#2563EB] line-clamp-1">{currentConcept?.name || 'Concept'}</div>
            <div className="text-[11px] text-[#475569] line-clamp-1">Angle: {currentConcept?.creative_skill_angle || 'Design'}</div>
            <div className="text-[10px] text-purple-700 font-bold">Impact: {currentConcept?.impact_potential || 95}/100</div>
          </div>

          <div className="bg-white p-3 border border-[#E2E8F0] space-y-1">
            <div className="text-[10px] text-[#64748B] font-bold uppercase">{isFr ? "Étape 03 • Budget & Livrables" : "Step 03 • Budget & Deliverables"}</div>
            <div className="font-black text-purple-600">${budgetUsd.toLocaleString()} USD ({budgetCtr.toLocaleString()} CTR)</div>
            <div className="text-[11px] text-[#475569] line-clamp-1">{isFr ? "Livrable :" : "Deliverable:"} {projectBrief?.deliverables?.[0]?.title || currentConcept?.creative_tasks?.[0]?.deliverable || 'Specifications'}</div>
            <div className="text-[10px] text-[#2563EB] font-bold">{isFr ? "Garantie 0% Frais Débit Superadmin" : "0% Fee Guarantee via Superadmin"}</div>
          </div>
        </div>
      </div>

      {/* 7 CONCEPTS SELECTOR TAB */}
      {allConcepts.length > 0 && (
        <div className="bg-white border border-[#E2E8F0] p-5 shadow-sm space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#2563EB]" />
              <span className="font-display font-black text-sm text-[#0F172A] uppercase">
                {isFr ? "GÉNÉRATEUR DE POSTS X POUR LES 7 CONCEPTS DÉTAILLÉS" : "X POST GENERATOR FOR ALL 7 DETAILED CONCEPTS"}
              </span>
            </div>
            <span className="text-[10px] text-[#64748B] uppercase font-bold">
              {isFr ? "Cliquez sur un concept pour afficher et copier son offre X dédiée :" : "Click on a concept to view and copy its dedicated X post:"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {allConcepts.map((concept, idx) => {
              const isSelected = activeConceptIndex === idx;
              return (
                <button
                  key={concept.id || idx}
                  onClick={() => setActiveConceptIndex(idx)}
                  className={`p-2.5 text-left border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-xs'
                      : 'bg-[#F8FAFC] text-[#0F172A] border-[#CBD5E1] hover:bg-[#F1F5F9]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-[10px] font-black ${isSelected ? 'text-white' : 'text-[#2563EB]'}`}>
                      0{idx + 1}
                    </span>
                    {isSelected && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </div>
                  <div className="font-display font-black text-[11px] uppercase leading-tight line-clamp-2">
                    {concept.name}
                  </div>
                  <div className={`text-[9px] mt-1.5 font-bold uppercase truncate ${isSelected ? 'text-blue-100' : 'text-[#64748B]'}`}>
                    {concept.product_classification || 'Service'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Visual / Post Preview */}
        <div className="lg:col-span-7 space-y-4">
          {activeViewTab === 'job_x' ? (
            <div className="bg-white border border-[#E2E8F0] p-6 shadow-sm space-y-4">
              {/* Post Controls Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-[#64748B]">
                  <span>Format:</span>
                  <button
                    onClick={() => setSelectedFormat('short')}
                    className={`px-2.5 py-1 uppercase text-[10px] font-black border transition-colors cursor-pointer ${
                      selectedFormat === 'short'
                        ? 'bg-[#2563EB] text-white border-[#2563EB]'
                        : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:bg-[#E2E8F0]'
                    }`}
                  >
                    {isFr ? "Court (≤280 car)" : "Short (≤280 chars)"}
                  </button>
                  <button
                    onClick={() => setSelectedFormat('detailed')}
                    className={`px-2.5 py-1 uppercase text-[10px] font-black border transition-colors cursor-pointer ${
                      selectedFormat === 'detailed'
                        ? 'bg-[#2563EB] text-white border-[#2563EB]'
                        : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:bg-[#E2E8F0]'
                    }`}
                  >
                    {isFr ? "Détaillé" : "Detailed"}
                  </button>
                  <button
                    onClick={() => setSelectedFormat('thread')}
                    className={`px-2.5 py-1 uppercase text-[10px] font-black border transition-colors cursor-pointer ${
                      selectedFormat === 'thread'
                        ? 'bg-[#2563EB] text-white border-[#2563EB]'
                        : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:bg-[#E2E8F0]'
                    }`}
                  >
                    Thread (2x)
                  </button>
                </div>

                <div className="flex items-center space-x-2">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 border ${
                      isOverLimit
                        ? 'bg-red-50 text-red-700 border-red-300'
                        : 'bg-purple-50 text-purple-700 border-purple-300'
                    }`}
                  >
                    {charCount} / 280 {isFr ? "car." : "chars"}
                  </span>

                  <button
                    onClick={handleCopyPost}
                    className="flex items-center space-x-1 px-3 py-1.5 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] border border-[#CBD5E1] text-xs font-bold uppercase cursor-pointer transition-colors"
                    title={isFr ? "Copier le texte du post" : "Copy post text"}
                  >
                    <Copy className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{isFr ? "Copier" : "Copy"}</span>
                  </button>

                  <button
                    onClick={handlePostOnX}
                    className="flex items-center space-x-1 px-3 py-1.5 bg-[#0F172A] hover:bg-[#1E293B] text-white border border-[#0F172A] text-xs font-bold uppercase cursor-pointer transition-colors shadow-2xs"
                    title={isFr ? "Ouvrir X et préremplir le tweet" : "Open X and prefill tweet"}
                  >
                    <Twitter className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span>{isFr ? "Poster sur X" : "Post on X"}</span>
                  </button>
                </div>
              </div>

              {/* Simulated Authentic X Post Box */}
              <div className="border border-[#CBD5E1] bg-[#FFFFFF] p-5 space-y-3 font-sans">
                {/* Author Info with Official Certification Cockade */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[#2563EB] text-white flex items-center justify-center font-display font-black text-lg">
                      {companyInitial}
                    </div>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="font-bold text-[#0F172A] text-sm hover:underline cursor-pointer">
                          Certified Creative Official
                        </span>
                        <OfficialCertificationBadge size="sm" />
                      </div>
                      <span className="text-xs text-[#64748B] font-mono">
                        @certified_ply • {new Date().toLocaleDateString(isFr ? 'fr-FR' : 'en-US')}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#2563EB] bg-[#2563EB]/10 px-2 py-0.5 border border-[#2563EB]/30 uppercase">
                    Job Opportunity
                  </span>
                </div>

                {/* Post Body Text Area */}
                <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0]">
                  <p className="text-xs sm:text-sm text-[#0F172A] whitespace-pre-line leading-relaxed font-mono">
                    {activePostText}
                  </p>
                </div>

                {/* Embedded Visual Blueprint / Opportunity Banner */}
                <div className="border border-[#E2E8F0] bg-white p-3.5 flex items-center justify-between font-mono">
                  <div className="space-y-0.5">
                    <div className="flex items-center space-x-1.5 text-xs font-black text-[#2563EB]">
                      <OfficialCertificationBadge size="xs" />
                      <span>{currentConcept?.name || 'Concept'}</span>
                    </div>
                    <p className="text-[11px] text-[#64748B]">
                      {companyName} • {isFr ? "Rémunération :" : "Compensation:"} ${budgetUsd.toLocaleString()} net
                    </p>
                  </div>
                  <div className="text-right text-xs">
                    <div className="text-[9px] text-[#64748B] uppercase">Impact</div>
                    <div className="font-black text-[#2563EB]">{currentConcept?.impact_potential || 95}/100</div>
                  </div>
                </div>

                {/* X Engagement Metrics Bar */}
                <div className="flex items-center justify-between text-[#64748B] text-xs pt-2 border-t border-[#F1F5F9] font-mono">
                  <span className="flex items-center space-x-1 hover:text-[#2563EB] cursor-pointer">
                    <MessageCircle className="w-4 h-4" /> <span>38</span>
                  </span>
                  <span className="flex items-center space-x-1 hover:text-purple-600 cursor-pointer">
                    <Repeat2 className="w-4 h-4" /> <span>142</span>
                  </span>
                  <span className="flex items-center space-x-1 hover:text-red-600 cursor-pointer">
                    <Heart className="w-4 h-4" /> <span>512</span>
                  </span>
                  <span className="flex items-center space-x-1 hover:text-[#2563EB] cursor-pointer">
                    <Bookmark className="w-4 h-4" /> <span>89</span>
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-[#E2E8F0] p-5 shadow-sm space-y-3">
              <div className="w-full overflow-hidden border border-[#CBD5E1] flex items-center justify-center p-6 bg-[#F8FAFC] text-[#0F172A] aspect-video">
                <svg
                  id="post-studio-svg-canvas"
                  viewBox="0 0 800 450"
                  className="w-full h-full max-h-[400px] drop-shadow-sm"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="20" y="20" width="760" height="410" stroke={primaryColor} strokeWidth="1.5" fill="#FFFFFF" />
                  <path d="M15 20 H35 M20 15 V35" stroke={primaryColor} strokeWidth="2" />
                  <path d="M765 20 H785 M780 15 V35" stroke={primaryColor} strokeWidth="2" />
                  <circle cx="400" cy="210" r="100" stroke={primaryColor} strokeWidth="1.5" />
                  <polygon
                    points="400,130 465,170 465,250 400,290 335,250 335,170"
                    stroke={primaryColor}
                    strokeWidth="2.5"
                    fill="rgba(37, 99, 235, 0.05)"
                  />
                  <text
                    x="400"
                    y="225"
                    textAnchor="middle"
                    fill="#0F172A"
                    fontFamily="Space Grotesk, sans-serif"
                    fontWeight="900"
                    fontSize="48"
                  >
                    {companyInitial}
                  </text>
                  <text x="50" y="60" fill={primaryColor} fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="bold">
                    CERTIFIED JOB OPP // {companyName.toUpperCase()}
                  </text>
                  <text x="400" y="390" textAnchor="middle" fill="#0F172A" fontFamily="Space Grotesk, sans-serif" fontSize="15" fontWeight="bold">
                    {currentConcept?.name} — ${budgetUsd.toLocaleString()} USD
                  </text>
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Approval & Direct Proceed to Step 5 */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#E2E8F0] p-6 shadow-sm space-y-5 font-mono text-xs">
            <div className="flex items-center space-x-2 border-b border-[#E2E8F0] pb-3">
              <OfficialCertificationBadge size="sm" />
              <h3 className="font-display font-black text-lg text-[#0F172A] uppercase tracking-tight">
                {isFr ? "Validation & Publication" : "Validation & Publication"}
              </h3>
            </div>

            <div className="space-y-2 text-[#475569] bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
              <div className="flex items-center space-x-2 text-[#2563EB] font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                <span>{isFr ? "Mini Offre d'Emploi X Conforme aux Normes ICC" : "X Job Offer Compliant with CCI Standards"}</span>
              </div>
              <div className="flex items-center space-x-2 text-[#2563EB] font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                <span>{isFr ? "7 Concepts Prêts & Copiables en 1 Clic" : "7 Concepts Ready & 1-Click Copyable"}</span>
              </div>
              <div className="flex items-center space-x-2 text-[#2563EB] font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                <span>{isFr ? "Prêt pour le Règlement P2P (Étape 05)" : "Ready for P2P Settlement (Step 05)"}</span>
              </div>
            </div>

            <div className="p-3 bg-blue-50/70 border border-blue-200 text-[#1E3A8A] text-[11px] space-y-1">
              <span className="font-bold block uppercase">{isFr ? "Conseil de Publication :" : "Publication Advice:"}</span>
              <p className="leading-relaxed">
                {isFr
                  ? "Copiez le post ci-contre ou cliquez sur « Poster sur X » pour relayer directement l'opportunité auprès des créateurs et partenaires."
                  : "Copy the post on the left or click 'Post on X' to broadcast the opportunity directly to creators and partners."}
              </p>
            </div>

            {/* CTA Deliverables Deposit */}
            <div className="pt-2 border-t border-[#E2E8F0] space-y-2">
              <button
                type="button"
                id="btn-goto-deliverables-vault"
                onClick={() => {
                  setMarketView('deliverables');
                }}
                className="w-full py-3 bg-white hover:bg-[#F8FAFC] text-[#2563EB] border-2 border-[#2563EB] font-mono font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-xs"
              >
                <HardDrive className="w-4 h-4 text-[#2563EB]" />
                <span>{isFr ? "Déposer Livrable dans le Coffre (1 Go)" : "Deposit Deliverable in Vault (1 GB)"}</span>
              </button>
              <p className="text-[10px] text-[#64748B] text-center">
                {isFr ? "Propriété intellectuelle exclusive de l'appli • Max 1 Go par upload" : "Exclusive application IP • Max 1 GB per upload"}
              </p>
            </div>

            {/* CTA Proceed to Phase 5: Get Paid */}
            <button
              id="btn-approve-proceed-phase5"
              onClick={handleSaveAndApprove}
              className="w-full py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 shadow-sm transition-all cursor-pointer"
            >
              <span>{t('p4_approve_btn', 'VALIDER ET PASSER AU RÈGLEMENT (ÉTAPE 05)')}</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
