import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext.js';
import { GeneratedOpportunity, CreativeSkill } from '../../types.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { exportIdeasToPdf } from '../../utils/generateIdeasPdf.js';
import {
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Layers,
  CheckCircle2,
  Cpu,
  Box,
  Briefcase,
  Sliders,
  TrendingUp,
  Target,
  Palette,
  Lightbulb,
  Building2,
  RefreshCw,
  ShieldCheck,
  FileDown,
  Download,
  FileText,
  Bookmark,
  BookmarkCheck,
  FolderPlus,
  FolderCheck,
  FolderOpen,
  BookOpen,
  ExternalLink,
  X
} from 'lucide-react';

export const Phase2IdeasGenerator: React.FC = () => {
  const {
    selectedCompany,
    selectedSkill,
    setSelectedSkill,
    customDiscipline,
    setCustomDiscipline,
    skillCategories,
    skills,
    tasks,
    generatedOpportunities,
    isGeneratingOpps,
    generateOpportunities,
    generateAllSkillsTasks,
    loadProjectBrief,
    userDossiers,
    saveOpportunityAsDossier,
    removeUserDossier,
    setMarketPhase,
    addToast,
    t,
    language
  } = useApp();

  const isFr = language === 'fr';

  // These values come from the selected company's dossier and inform the utility copy.
  // Use the exact bottleneck field shown in the company dossier. problem_solved is a separate target/objective field.
  const companyBottleneck =
    selectedCompany?.problem_key_title ||
    selectedCompany?.problem_title ||
    (isFr ? 'goulot d’étranglement non précisé dans le dossier' : 'bottleneck not specified in the dossier');
  const companyStrategicMission =
    selectedCompany?.mission_title ||
    selectedCompany?.mission_key_title ||
    (isFr ? 'objectif stratégique non précisé dans le dossier' : 'strategic objective not specified in the dossier');

  const getClientUtility = (utility?: string, productName?: string) => {
    const conciseUtility = utility?.trim();
    if (conciseUtility) return conciseUtility;

    return isFr
      ? `${productName || "Ce concept"} aide ${selectedCompany?.name || "l’entreprise"} à répondre à ${companyBottleneck} et à faire progresser ${companyStrategicMission}.`
      : `${productName || "This concept"} helps ${selectedCompany?.name || "the company"} address ${companyBottleneck} and advance ${companyStrategicMission}.`;
  };

  const [selectedCatId, setSelectedCatId] = useState<string>(skillCategories[0]?.id || 'cat_vis');
  const [useCustomDiscipline, setUseCustomDiscipline] = useState(false);
  const [isGeneratingAllSkills, setIsGeneratingAllSkills] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [readerBlobUrl, setReaderBlobUrl] = useState<string | null>(null);
  const [showReaderModal, setShowReaderModal] = useState(false);

  const handleDownloadPdf = (openReaderModal = false) => {
    if (!selectedCompany || generatedOpportunities.length === 0) {
      addToast(
        'error',
        isFr ? 'Aucun concept disponible' : 'No concepts available',
        isFr ? 'Veuillez générer des concepts avant de télécharger le document PDF.' : 'Please generate concepts before downloading the PDF document.'
      );
      return;
    }

    try {
      setIsExportingPdf(true);
      const result = exportIdeasToPdf({
        company: selectedCompany,
        skill: selectedSkill,
        customDiscipline,
        opportunities: generatedOpportunities,
        language: isFr ? 'fr' : 'en'
      });

      if (result?.blobUrl) {
        setReaderBlobUrl(result.blobUrl);
        if (openReaderModal) {
          setShowReaderModal(true);
        }
      }

      addToast(
        'success',
        isFr ? 'PDF & Mode Liseuse Prêts' : 'PDF & E-Reader Ready',
        isFr ? 'Le document a été généré en mode liseuse (ajusté à l’écran) et téléchargé avec succès.' : 'The e-reader document (fit-to-screen) has been generated and downloaded successfully.'
      );
    } catch (err: any) {
      console.error('Error generating PDF:', err);
      addToast(
        'error',
        isFr ? 'Erreur de génération PDF' : 'PDF Generation Error',
        err.message || (isFr ? 'Échec lors de la création du fichier PDF.' : 'Failed to create PDF file.')
      );
    } finally {
      setIsExportingPdf(false);
    }
  };

  // Filter skills by active category
  const filteredSkills = skills.filter(s => s.category_id === selectedCatId);

  // If no opportunities generated yet and company is selected, auto-trigger generation on first mount
  useEffect(() => {
    if (selectedCompany && generatedOpportunities.length === 0 && !isGeneratingOpps) {
      generateOpportunities();
    }
  }, [selectedCompany]);

  if (!selectedCompany) {
    return (
      <div className="bg-white border border-[#E2E8F0] p-12 text-center shadow-sm font-mono">
        <Building2 className="w-12 h-12 text-[#94A3B8] mx-auto mb-3" />
        <h3 className="font-display font-black text-xl text-[#0F172A] uppercase tracking-tight">
          {isFr ? "Aucun Dossier Entreprise Sélectionné" : "No Enterprise Dossier Selected"}
        </h3>
        <p className="text-xs text-[#64748B] mt-1 uppercase">
          {isFr ? "Veuillez revenir à l'Étape 01 pour sélectionner un dossier entreprise." : "Please return to Step 01 to select an enterprise dossier."}
        </p>
        <button
          onClick={() => setMarketPhase(1)}
          className="mt-4 px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider shadow-sm cursor-pointer"
        >
          {t('p2_back_to_p1', "Retour à l'Étape 01")}
        </button>
      </div>
    );
  }

  const getClassificationBadge = (classification: string) => {
    switch (classification) {
      case 'TECH PRODUCT':
        return (
          <span className="flex items-center space-x-1 px-2.5 py-0.5 bg-blue-50 text-[#2563EB] border border-blue-200 text-[9px] font-mono font-black uppercase tracking-wider">
            <Cpu className="w-3 h-3" />
            <span>{t('p2_tech_product', 'Produit Tech')}</span>
          </span>
        );
      case 'PHYSICAL PRODUCT':
        return (
          <span className="flex items-center space-x-1 px-2.5 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 text-[9px] font-mono font-black uppercase tracking-wider">
            <Box className="w-3 h-3" />
            <span>{t('p2_physical_product', 'Produit Physique')}</span>
          </span>
        );
      case 'SPECIALIZED SERVICE':
      default:
        return (
          <span className="flex items-center space-x-1 px-2.5 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-200 text-[9px] font-mono font-black uppercase tracking-wider">
            <Briefcase className="w-3 h-3" />
            <span>{t('p2_specialized_service', 'Service Spécialisé')}</span>
          </span>
        );
    }
  };

  if (!selectedCompany) {
    return (
      <div className="bg-white border border-[#CBD5E1] p-10 text-center space-y-4 font-mono shadow-sm">
        <Building2 className="w-12 h-12 text-[#94A3B8] mx-auto" />
        <h3 className="font-display font-black text-xl uppercase text-[#0F172A]">
          {isFr ? 'Aucune Entreprise Sélectionnée' : 'No Enterprise Selected'}
        </h3>
        <p className="text-xs text-[#64748B] max-w-md mx-auto">
          {isFr
            ? 'Pour générer des opportunités créatives, veuillez d’abord sélectionner ou ajouter un dossier d’entreprise dans l’Étape 01.'
            : 'To generate creative opportunities, please first select or add an enterprise file in Phase 01.'}
        </p>
        <button
          onClick={() => setMarketPhase(1)}
          className="px-5 py-2.5 bg-[#2563EB] text-white text-xs font-black uppercase tracking-wider hover:bg-[#1D4ED8] cursor-pointer"
        >
          {isFr ? 'Retourner à l’Étape 01 (Découverte)' : 'Return to Phase 01 (Discovery)'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Enterprise Dossier Banner Header */}
      <div className="bg-white border border-[#E2E8F0] p-6 lg:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5 mb-5">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-[#2563EB] uppercase tracking-widest mb-1.5 font-black">
              <OfficialCertificationBadge size="xs" />
              <span>{t('p2_header_tag', 'ÉTAPE 02 / 05 — GÉNÉRATION DE 7 CONCEPTS CRÉATIFS & STRATÉGIQUES')}</span>
            </div>
            <div className="flex items-center space-x-3">
              <h1 className="text-3xl lg:text-4xl font-display font-black text-[#0F172A] uppercase tracking-tighter leading-none">
                {selectedCompany.name}
              </h1>
              <span className="px-2.5 py-0.5 bg-[#F1F5F9] text-[#2563EB] border border-[#CBD5E1] text-[10px] font-mono font-bold uppercase tracking-wider">
                {selectedCompany.entity_type}
              </span>
            </div>
            <p className="text-xs text-[#64748B] font-mono mt-1 uppercase">
              {t('p2_target_country', 'PAYS :')} {selectedCompany.country_name} ({selectedCompany.country_id}) • {t('p2_sector', 'SECTEUR :')} {selectedCompany.sector_name}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start">
            <button
              id="btn-download-ideas-pdf-top"
              onClick={() => handleDownloadPdf()}
              disabled={isExportingPdf || generatedOpportunities.length === 0 || isGeneratingOpps}
              className="flex items-center space-x-1.5 text-xs font-mono uppercase font-black text-white bg-[#2563EB] hover:bg-[#1D4ED8] border border-[#2563EB] px-3.5 py-2.5 transition-all shadow-xs cursor-pointer disabled:opacity-50 active:scale-98"
              title={isFr ? "Télécharger le dossier complet des 7 concepts en PDF" : "Download complete 7 concepts dossier as PDF"}
            >
              <FileDown className={`w-3.5 h-3.5 ${isExportingPdf ? 'animate-bounce' : ''}`} />
              <span>
                {isExportingPdf
                  ? (isFr ? 'Génération...' : 'Generating...')
                  : (isFr ? 'Télécharger PDF (7 Idées)' : 'Download PDF (7 Ideas)')}
              </span>
            </button>

            <button
              onClick={() => setMarketPhase(1)}
              className="flex items-center space-x-1.5 text-xs font-mono uppercase font-bold text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] px-3.5 py-2.5 bg-[#F8FAFC] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isFr ? "Changer d'Entreprise" : "Change Enterprise"}</span>
            </button>
          </div>
        </div>

        {/* Company Core Dossier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="bg-red-50/50 p-4 border border-red-200">
            <span className="text-[9px] text-red-700 uppercase font-black tracking-wider block mb-1">
              {isFr ? "Goulot d'Étranglement Identifié" : "Identified Bottleneck / Challenge"}
            </span>
            <p className="font-bold text-[#0F172A] leading-snug">
              {selectedCompany.problem_key_title || selectedCompany.problem_title}
            </p>
            {selectedCompany.problem_solved && (
              <p className="text-[11px] text-[#475569] mt-1.5 pt-1 border-t border-red-100">
                <span className="font-bold text-red-700 uppercase text-[10px]">{isFr ? "Objectif Cible :" : "Target Objective:"}</span> {selectedCompany.problem_solved}
              </p>
            )}
          </div>

          <div className="bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
            <span className="text-[9px] text-[#2563EB] uppercase font-black tracking-wider block mb-1">
              {isFr ? "Mandat de Mission Stratégique" : "Strategic Execution Mandate"}
            </span>
            <p className="font-bold text-[#0F172A] leading-snug">
              {selectedCompany.mission_title}
            </p>
            <p className="text-[11px] text-[#64748B] mt-1.5 pt-1 border-t border-[#E2E8F0]">
              <span className="font-bold text-[#2563EB] uppercase text-[10px]">{isFr ? "Horizon :" : "Horizon:"}</span> {isFr ? "Leadership de marché & expansion sectorielle." : "Market leadership & sector expansion."}
            </p>
          </div>
        </div>
      </div>

      {/* SELECT YOUR CREATIVE SKILL / CRAFT */}
      <div className="bg-white border border-[#E2E8F0] p-6 lg:p-8 shadow-sm font-mono">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#E2E8F0] pb-4 mb-6 gap-3">
          <div>
            <span className="text-[10px] text-[#2563EB] uppercase tracking-widest font-black block mb-0.5">
              {isFr ? "MATRICE DE SÉLECTION ICC" : "CCI SELECTION MATRIX"}
            </span>
            <h2 className="text-2xl font-display font-black text-[#0F172A] uppercase tracking-tight">
              {isFr ? "Sélectionnez votre Métier ou Savoir-Faire Créatif" : "Select your Creative Craft or Skill"}
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              {isFr ? "Le moteur d'opportunités synthétise 7 concepts sur-mesure cartographiés directement sur votre discipline." : "The opportunity engine synthesizes 7 tailored concepts mapped directly to your discipline."}
            </p>
          </div>

          <button
            onClick={() => setUseCustomDiscipline(!useCustomDiscipline)}
            className={`text-xs uppercase font-bold px-3.5 py-2 border transition-colors cursor-pointer ${
              useCustomDiscipline
                ? 'bg-[#2563EB] text-white border-[#2563EB]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:bg-[#F1F5F9]'
            }`}
          >
            {useCustomDiscipline ? (isFr ? '← Utiliser le Catalogue ICC' : '← Use CCI Catalog') : (isFr ? 'Discipline Personnalisée...' : 'Custom Discipline...')}
          </button>
        </div>

        {useCustomDiscipline ? (
          <div className="bg-[#F8FAFC] p-4 border border-[#E2E8F0] space-y-3 text-xs">
            <label className="block text-[#0F172A] uppercase font-bold">
              {isFr ? "Entrez une Discipline Créative ou Technique :" : "Enter a Creative or Technical Discipline:"}
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={customDiscipline}
                onChange={e => setCustomDiscipline(e.target.value)}
                placeholder={isFr ? "ex: Scénographie Architecturale & Éclairage Interactif pour Pavillon XR" : "e.g.: Architectural Scenography & Interactive Lighting for XR"}
                className="flex-1 px-3.5 py-2.5 bg-white border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
              />
              <button
                onClick={generateOpportunities}
                disabled={isGeneratingOpps || !customDiscipline.trim()}
                className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black uppercase tracking-wider flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isFr ? "Re-Synthétiser" : "Re-Synthesize"}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Category Tabs */}
            <div id="phase2-skill-selection-grid" className="flex flex-wrap gap-1.5 border-b border-[#E2E8F0] pb-3">
              {skillCategories.map(cat => {
                const isActive = selectedCatId === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCatId(cat.id);
                      const firstInCat = skills.find(s => s.category_id === cat.id);
                      if (firstInCat) setSelectedSkill(firstInCat);
                    }}
                    className={`px-3 py-1.5 text-xs uppercase font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0F172A]'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>

            {/* Skills in Category */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSkills.map(skill => {
                const isSelected = selectedSkill?.id === skill.id;
                return (
                  <div
                    key={skill.id}
                    onClick={() => setSelectedSkill(skill)}
                    className={`p-4 border transition-all cursor-pointer relative ${
                      isSelected
                        ? 'border-[#2563EB] bg-[#2563EB]/[0.03] ring-2 ring-[#2563EB]/40'
                        : 'border-[#E2E8F0] hover:border-[#2563EB] bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <h4 className="font-display font-black text-base text-[#0F172A] uppercase tracking-tight">
                        {skill.name}
                      </h4>
                      {isSelected && (
                        <span className="w-2.5 h-2.5 bg-[#2563EB]" />
                      )}
                    </div>
                    <p className="text-xs text-[#475569] mt-1 line-clamp-2 leading-relaxed">
                      {skill.description}
                    </p>

                    <div className="mt-3 pt-3 border-t border-[#F1F5F9]">
                      <span className="text-[9px] text-[#64748B] uppercase font-bold tracking-wider block mb-1">
                        {isFr ? "Capacités Clés" : "Key Capabilities"}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {skill.capabilities.slice(0, 3).map((cap, i) => (
                          <span key={i} className="text-[9px] uppercase tracking-wider bg-[#F1F5F9] text-[#334155] px-1.5 py-0.5 border border-[#E2E8F0]">
                            {cap}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Re-Synthesize & All Skills Generator Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between pt-2 gap-3">
              <div className="text-xs text-[#64748B] uppercase">
                {isFr ? "MÉTIER ACTIF :" : "ACTIVE SKILL:"} <span className="font-black text-[#2563EB]">{selectedSkill?.name || 'Standard'}</span>
                <span className="ml-2 text-[10px] text-[#94A3B8]">({skills.length} {isFr ? "Métiers Disponibles" : "Available Skills"})</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  id="btn-generate-all-skills-phase2"
                  onClick={async () => {
                    setIsGeneratingAllSkills(true);
                    await generateAllSkillsTasks();
                    setIsGeneratingAllSkills(false);
                  }}
                  disabled={isGeneratingAllSkills}
                  className="flex items-center space-x-2 bg-white hover:bg-[#F8FAFC] text-[#2563EB] border border-[#2563EB] text-xs font-bold uppercase tracking-wider px-4 py-3 shadow-xs transition-all cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isGeneratingAllSkills ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingAllSkills ? (isFr ? 'Génération...' : 'Generating...') : t('p2_all_skills_btn', 'Tâche pour les 91 Métiers Digitaux')}</span>
                </button>

                <button
                  id="btn-resynthesize-opps"
                  onClick={generateOpportunities}
                  disabled={isGeneratingOpps}
                  className="flex items-center space-x-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider px-5 py-3 shadow-sm transition-all cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingOpps ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingOpps ? (isFr ? 'Génération...' : 'Generating...') : t('p2_regenerate_btn', 'Régénérer les 7 Concepts')}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 7 SPECIALIZED AI GENERATED OPPORTUNITIES */}
      <div className="space-y-4 font-mono">
        {/* User Catalog Dossiers Banner if any exist */}
        {userDossiers.length > 0 && (
          <div className="bg-purple-50 border border-purple-200 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-500 text-white">
                <FolderCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase text-purple-950 font-display">
                  {isFr ? "Catalogue Personnel :" : "Personal Catalog:"} {userDossiers.length} {isFr ? "Dossier(s) Utilisateur Enregistré(s)" : "User Dossier(s) Saved"}
                </h4>
                <p className="text-[11px] text-purple-800 font-sans">
                  {isFr
                    ? "Vos concepts sélectionnés sont conservés dans votre catalogue sous forme de dossiers de travail complets."
                    : "Your selected concepts are preserved in your personal catalog as full working dossiers."}
                </p>
              </div>
            </div>
            <button
              onClick={() => setMarketPhase(1)}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 shrink-0 cursor-pointer shadow-xs transition-all"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>{isFr ? "Consulter mes Dossiers (01)" : "View my Dossiers (01)"}</span>
            </button>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-display font-black text-[#0F172A] uppercase tracking-tight">
              {isFr ? "7 Opportunités Spécialisées Produits & Services" : "7 Specialized Product & Service Opportunities"}
            </h2>
            <p className="text-xs text-[#64748B]">
              {isFr
                ? `Formulées spécifiquement pour ${selectedCompany.name} avec le savoir-faire ${selectedSkill?.name || 'Sélectionné'}.`
                : `Formulated specifically for ${selectedCompany.name} with ${selectedSkill?.name || 'Selected'} expertise.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              id="btn-open-ereader-modal"
              onClick={() => handleDownloadPdf(true)}
              disabled={isExportingPdf || generatedOpportunities.length === 0 || isGeneratingOpps}
              className="flex items-center space-x-2 px-3.5 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white font-mono text-xs font-black uppercase tracking-wider shadow-sm transition-all cursor-pointer disabled:opacity-50 active:scale-98"
              title={isFr ? "Ouvrir les 7 concepts en mode liseuse plein écran adapté à votre appareil" : "Open the 7 concepts in full-screen e-reader mode adapted to your screen"}
            >
              <BookOpen className="w-4 h-4 text-[#38BDF8]" />
              <span>{isFr ? "Mode Liseuse (Écran)" : "E-Reader Mode"}</span>
            </button>

            <button
              id="btn-download-ideas-pdf-main"
              onClick={() => handleDownloadPdf(false)}
              disabled={isExportingPdf || generatedOpportunities.length === 0 || isGeneratingOpps}
              className="flex items-center space-x-2 px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono text-xs font-black uppercase tracking-wider shadow-sm transition-all cursor-pointer disabled:opacity-50 active:scale-98"
              title={isFr ? "Télécharger le PDF optimisé pour téléphone et ordinateur" : "Download PDF optimized for phones and desktops"}
            >
              <FileDown className={`w-4 h-4 ${isExportingPdf ? 'animate-bounce' : ''}`} />
              <span>
                {isExportingPdf
                  ? (isFr ? 'Création...' : 'Creating...')
                  : (isFr ? 'Télécharger PDF' : 'Download PDF')}
              </span>
            </button>

            <span className="text-xs bg-[#2563EB]/10 text-[#2563EB] px-3 py-2 border border-[#2563EB]/30 font-black uppercase tracking-wider">
              {isFr ? "7 sur 7 Concepts" : "7 of 7 Concepts"}
            </span>
          </div>
        </div>

        {isGeneratingOpps ? (
          <div className="bg-white border border-[#E2E8F0] p-16 text-center space-y-4 shadow-sm">
            <div className="w-10 h-10 border-2 border-[#2563EB] border-t-transparent animate-spin mx-auto" />
            <div>
              <h3 className="font-display font-black text-lg text-[#0F172A] uppercase tracking-tight">
                {isFr ? "SYNTHÈSE STRATÉGIQUE EN COURS..." : "STRATEGIC SYNTHESIS IN PROGRESS..."}
              </h3>
              <p className="text-xs text-[#64748B] mt-1 max-w-md mx-auto">
                {isFr
                  ? "Croisement des goulots d'étranglement, des mandats de mission et des compétences ICC en 7 offres viables."
                  : "Crossing bottlenecks, mission mandates, and CCI skills into 7 actionable offers."}
              </p>
            </div>
          </div>
        ) : (
          <div id="phase2-opportunities-list" className="grid grid-cols-1 gap-5">
            {generatedOpportunities.map((opp, index) => {
              const savedDossier = userDossiers.find(
                d => d.opportunity_id === opp.id || (d.opportunity_name === opp.name && d.company_id === opp.company_id)
              );
              const isSaved = !!savedDossier;

              return (
                <div
                  key={opp.id || index}
                  className={`bg-white border p-6 transition-all shadow-sm space-y-4 group relative ${
                    isSaved ? 'border-purple-500 ring-1 ring-purple-500/20' : 'border-[#E2E8F0] hover:border-[#2563EB]'
                  }`}
                >
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#E2E8F0] pb-3.5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-black text-[#2563EB]">
                          #{String(index + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-display font-black text-xl text-[#0F172A] uppercase tracking-tight">
                          {opp.name}
                        </h3>
                        {getClassificationBadge(opp.product_classification)}
                        {isSaved && (
                          <span className="inline-flex items-center space-x-1 px-2 py-0.5 bg-purple-100 text-purple-800 border border-purple-300 text-[10px] font-bold uppercase tracking-wider">
                            <BookmarkCheck className="w-3 h-3 text-purple-600" />
                            <span>{isFr ? "Dossier Catalogue" : "Catalog Dossier"}</span>
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#475569] mt-1">
                        {opp.tagline}
                      </p>
                    </div>

                    <div className="flex items-center space-x-4 text-xs">
                      <div className="text-right">
                        <div className="text-[9px] text-[#64748B] uppercase font-bold tracking-wider">{t('p2_concept_card_impact', "Potentiel d'Impact")}</div>
                        <div className="font-black text-[#2563EB] text-sm">{opp.impact_potential}/100</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[9px] text-[#64748B] uppercase font-bold tracking-wider">{isFr ? "Innovation" : "Innovation"}</div>
                        <div className="font-black text-[#0F172A] text-sm">{opp.innovation_score}/100</div>
                      </div>
                    </div>
                  </div>

                {/* Utilité Directe pour le Client (ROI & Valeur Opérationnelle) */}
                <div className="bg-[#1E3A8A] border-2 border-[#3B82F6] p-4 space-y-1.5 shadow-sm text-white">
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-white shrink-0" />
                    <span className="text-[11px] text-white uppercase font-black tracking-wider">
                      {t('p2_client_utility', isFr ? "Utilité Directe pour le Client (Valeur Ajoutée & ROI)" : "Direct Client Utility (Added Value & ROI)")}
                    </span>
                  </div>
                  <p className="text-xs text-white leading-relaxed font-sans font-medium pl-6">
                    {getClientUtility(opp.client_utility, opp.name)}
                  </p>
                </div>

                {/* Narrative Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
                    <span className="text-[9px] text-[#2563EB] uppercase font-black tracking-wider block mb-1">
                      {isFr ? "Angle d'Exécution Métier" : "Trade Execution Angle"}
                    </span>
                    <p className="text-[#334155] leading-relaxed">
                      {opp.creative_skill_angle}
                    </p>
                  </div>

                  <div className="bg-red-50/40 p-3.5 border border-red-200">
                    <span className="text-[9px] text-red-700 uppercase font-black tracking-wider block mb-1">
                      {isFr ? "Utilité Concrète — Goulot d'Étranglement" : "Case-Specific Utility — Bottleneck"}
                    </span>
                    <p className="text-[#334155] leading-relaxed">
                      {opp.how_it_solves_problem}
                    </p>
                  </div>

                  <div className="bg-blue-50/40 p-3.5 border border-blue-200">
                    <span className="text-[9px] text-[#2563EB] uppercase font-black tracking-wider block mb-1">
                      {isFr ? "Contribution à la Strategic Mission" : "Contribution to the Strategic Mission"}
                    </span>
                    <p className="text-[#334155] leading-relaxed">
                      {opp.how_it_supports_mission}
                    </p>
                  </div>
                </div>

                {/* Tradecraft Specific Creative Tasks */}
                {opp.creative_tasks && opp.creative_tasks.length > 0 && (
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-[#0F172A] uppercase font-black tracking-wider flex items-center space-x-1.5">
                        <Sliders className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>{isFr ? `Tâches Créatives Spécifiques (${selectedSkill?.name || 'Métier'})` : `Specific Creative Tasks (${selectedSkill?.name || 'Craft'})`}</span>
                      </span>
                      <div className="flex items-center space-x-2">
                        <span className="text-[9px] bg-purple-50 text-purple-700 border border-purple-200 px-2 py-0.5 font-bold uppercase">
                          {isFr ? "Modulaires & Commandables" : "Modular & Actionable"}
                        </span>
                        <span className="text-[9px] bg-blue-100/70 text-[#2563EB] px-2 py-0.5 font-bold uppercase">
                          {opp.creative_tasks.length} {isFr ? "Tâches" : "Tasks"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
                      {opp.creative_tasks.map((task, tIdx) => (
                        <div key={tIdx} className="bg-white border border-[#CBD5E1] p-3 space-y-1.5 shadow-2xs">
                          <div className="flex items-start justify-between gap-1">
                            <h5 className="font-display font-black text-xs text-[#0F172A] uppercase leading-tight">
                              {task.task_name}
                            </h5>
                            <span className="text-[9px] text-[#64748B] shrink-0 font-bold">
                              {task.estimated_hours}h
                            </span>
                          </div>

                          <p className="text-[10px] text-[#475569] leading-snug">
                            {task.trade_rationale}
                          </p>

                          <div className="pt-1.5 border-t border-[#F1F5F9] flex flex-col space-y-0.5">
                            <span className="text-[9px] text-[#2563EB] font-bold">
                              {isFr ? "Livrable :" : "Deliverable:"} <span className="text-[#0F172A] font-normal">{task.deliverable}</span>
                            </span>
                            <span className="text-[9px] text-[#64748B]">
                              Format : <span className="text-[#334155]">{task.format}</span>
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Features & Visual Direction */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs pt-1">
                  <div className="md:col-span-8">
                    <span className="text-[9px] text-[#64748B] uppercase font-black tracking-wider block mb-2">
                      {isFr ? "Livrables Fonctionnels & Spécifications" : "Functional Deliverables & Specifications"}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {opp.key_features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start space-x-2 text-[#334155]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                          <span className="text-[11px] leading-tight">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-4 bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
                    <span className="text-[9px] text-[#475569] uppercase font-black tracking-wider flex items-center space-x-1 mb-1">
                      <Palette className="w-3 h-3 text-[#2563EB]" />
                      <span>{isFr ? "Orientation Visuelle & Esthétique" : "Visual Direction & Aesthetics"}</span>
                    </span>
                    <p className="text-[11px] text-[#334155]">
                      {opp.recommended_visual_vibe}
                    </p>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between pt-3.5 border-t border-[#E2E8F0] gap-3">
                  <div className="text-[10px] text-[#64748B] uppercase">
                    CATÉGORIE : {opp.category} • AUDIENCE : {opp.target_audience}
                  </div>

                  <div className="flex items-center space-x-2">
                    {/* Save to Catalog as User Dossier button */}
                    <button
                      id={`btn-save-dossier-${index}`}
                      onClick={() => {
                        if (isSaved && savedDossier) {
                          removeUserDossier(savedDossier.id);
                        } else {
                          saveOpportunityAsDossier(opp);
                        }
                      }}
                      className={`flex items-center space-x-1.5 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                        isSaved
                          ? 'bg-purple-50 text-purple-800 border-purple-400 hover:bg-purple-100'
                          : 'bg-white text-[#334155] border-[#CBD5E1] hover:border-[#2563EB] hover:text-[#2563EB]'
                      }`}
                      title={
                        isSaved
                          ? (isFr ? "Retirer de vos dossiers utilisateur dans le catalogue" : "Remove from your user dossiers in catalog")
                          : (isFr ? "Enregistrer cette idée comme Dossier Utilisateur dans votre catalogue" : "Save this idea as a User Dossier in your catalog")
                      }
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck className="w-3.5 h-3.5 text-purple-600" />
                          <span>{isFr ? "Dans mon Catalogue" : "In my Catalog"}</span>
                        </>
                      ) : (
                        <>
                          <FolderPlus className="w-3.5 h-3.5 text-[#64748B]" />
                          <span>{isFr ? "Enregistrer en Dossier" : "Save as Dossier"}</span>
                        </>
                      )}
                    </button>

                    {/* Select & Create Brief button */}
                    <button
                      onClick={() => loadProjectBrief(opp)}
                      className="flex items-center space-x-2 px-5 py-2.5 bg-[#2563EB] text-white hover:bg-[#1D4ED8] text-xs font-black uppercase tracking-wider shadow-sm transition-all cursor-pointer active:scale-98"
                    >
                      <span>{t('p2_select_concept_btn', 'Choisir ce Concept & Créer le Brief')} (03)</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        )}
      </div>
    </div>
  );
};
