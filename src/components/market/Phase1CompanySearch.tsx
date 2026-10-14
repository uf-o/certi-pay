import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext.js';
import { Company, GeneratedOpportunity } from '../../types.js';
import { CREATIVE_SKILLS_DATA, SKILL_CATEGORIES_DATA } from '../../data/creativeSkillsData.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  Search,
  Building2,
  Globe2,
  Briefcase,
  Plus,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Filter,
  X,
  FileSpreadsheet,
  Layers,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Palette,
  Eye,
  BookmarkCheck,
  FolderPlus,
  FolderCheck,
  FolderOpen,
  Trash2,
  FileText,
  FileDown,
  BookOpen,
  DollarSign,
  Database
} from 'lucide-react';

export const Phase1CompanySearch: React.FC = () => {
  const {
    companies,
    sectors,
    countries,
    selectedCompany,
    setSelectedCompany,
    setMarketPhase,
    createCustomCompany,
    generateOpportunityChain,
    exportChainExcel,
    isGeneratingChain,
    setShowDataModal,
    userDossiers,
    removeUserDossier,
    loadProjectBrief,
    setSelectedOpportunity,
    addToast,
    t,
    language
  } = useApp();

  const isFr = language === 'fr';

  const [activeCatalogTab, setActiveCatalogTab] = useState<'companies' | 'user_dossiers'>('companies');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState('ALL');
  const [selectedCountry, setSelectedCountry] = useState('ALL');
  const [selectedSkill, setSelectedSkill] = useState('ALL');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);

  // Custom company form state
  const [formData, setFormData] = useState({
    name: '',
    country_id: 'FR',
    sector_id: sectors[0]?.id || 'sec_tech',
    entity_type: 'Scaleup' as Company['entity_type'],
    description: '',
    problem_title: '',
    mission_title: '',
    tags: '',
    website: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [creativeBriefs, setCreativeBriefs] = useState<GeneratedOpportunity[]>([]);
  const [isGeneratingCreativeBriefs, setIsGeneratingCreativeBriefs] = useState(false);

  // Map skill id to skill object
  const activeSkillObj = useMemo(() => {
    if (selectedSkill === 'ALL') return null;
    return CREATIVE_SKILLS_DATA.find(s => s.id === selectedSkill) || null;
  }, [selectedSkill]);

  // Filter companies with the 3 search criteria + text search
  const filteredCompanies = useMemo(() => {
    return companies.filter(c => {
      const term = searchTerm.toLowerCase().trim();
      const matchesSearch =
        term === '' ||
        c.name.toLowerCase().includes(term) ||
        c.description.toLowerCase().includes(term) ||
        c.tags.some(t => t.toLowerCase().includes(term)) ||
        (c.problem_key_title && c.problem_key_title.toLowerCase().includes(term)) ||
        (c.mission_key_title && c.mission_key_title.toLowerCase().includes(term)) ||
        (c.country_name && c.country_name.toLowerCase().includes(term)) ||
        (c.sector_name && c.sector_name.toLowerCase().includes(term));

      const matchesSector = selectedSector === 'ALL' || c.sector_id === selectedSector;
      const matchesCountry = selectedCountry === 'ALL' || c.country_id === selectedCountry;

      // 3rd criterion: 91 Digital Skills
      let matchesSkill = true;
      if (selectedSkill !== 'ALL' && activeSkillObj) {
        const skillName = activeSkillObj.name.toLowerCase();
        const skillKeywords = [
          ...activeSkillObj.capabilities.map(cap => cap.toLowerCase()),
          ...activeSkillObj.industries.map(ind => ind.toLowerCase()),
          ...activeSkillObj.business_problems.map(p => p.toLowerCase())
        ];

        const companyText = `${c.name} ${c.description} ${c.tags.join(' ')} ${c.problem_key_title || ''} ${c.mission_key_title || ''} ${c.sector_name || ''}`.toLowerCase();
        
        matchesSkill = companyText.includes(skillName) || skillKeywords.some(kw => companyText.includes(kw));
      }

      return matchesSearch && matchesSector && matchesCountry && matchesSkill;
    });
  }, [companies, searchTerm, selectedSector, selectedCountry, selectedSkill, activeSkillObj]);

  // Group 91 Skills by category for dropdown optgroups
  const skillsByCategory = useMemo(() => {
    const map = new Map<string, typeof CREATIVE_SKILLS_DATA>();
    SKILL_CATEGORIES_DATA.forEach(cat => {
      const skillsInCat = CREATIVE_SKILLS_DATA.filter(s => s.category_id === cat.id);
      if (skillsInCat.length > 0) {
        map.set(cat.name, skillsInCat);
      }
    });
    return map;
  }, []);

  // Pagination Calculations
  const totalPages = Math.max(1, Math.ceil(filteredCompanies.length / itemsPerPage));
  const paginatedCompanies = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredCompanies.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredCompanies, currentPage, itemsPerPage]);

  const handleSelect = (company: Company) => {
    setSelectedCompany(company);
    // Briefs belong to the selected enterprise; never display another company's briefs.
    setCreativeBriefs([]);
  };

  const handleProceed = () => {
    if (selectedCompany) {
      setMarketPhase(2);
    }
  };

  const handleGenerateCreativeBriefs = async () => {
    if (!selectedCompany || isGeneratingCreativeBriefs) return;
    setIsGeneratingCreativeBriefs(true);
    try {
      const res = await fetch(`/api/market/companies/${selectedCompany.id}/creative-briefs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Impossible de générer les briefs créatifs.');
      }
      setCreativeBriefs(Array.isArray(data.briefs) ? data.briefs : []);
    } catch (err: any) {
      console.error('Automatic creative briefs error:', err);
    } finally {
      setIsGeneratingCreativeBriefs(false);
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    setIsSubmitting(true);
    try {
      const selectedCountryObj = countries.find(c => c.id === formData.country_id);
      const selectedSectorObj = sectors.find(s => s.id === formData.sector_id);

      const createdCompany = await createCustomCompany({
        name: formData.name.trim(),
        country_id: formData.country_id,
        country_name: selectedCountryObj?.name || formData.country_id,
        sector_id: formData.sector_id,
        sector_name: selectedSectorObj?.name || 'Secteur ICC',
        entity_type: formData.entity_type,
        description: formData.description.trim() || `${formData.name} - Entreprise basée en ${selectedCountryObj?.name || 'territoire certifié'}.`,
        problem_title: formData.problem_title.trim() || 'Optimisation de la valeur créative et conversion',
        mission_title: formData.mission_title.trim() || 'Conception et déploiement de solutions certifiées',
        tags: formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(Boolean) : ['Design', 'Innovation', 'ICC'],
        website: formData.website.trim() || 'https://certified.network'
      });

      if (createdCompany) {
        // Automatically analyze the enterprise bottleneck and prepare one actionable
        // brief for every active creative craft — no extra click required.
        setIsGeneratingCreativeBriefs(true);
        try {
          const briefRes = await fetch(`/api/market/companies/${createdCompany.id}/creative-briefs`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
          });
          const briefData = await briefRes.json();
          if (!briefRes.ok || !briefData.success) {
            throw new Error(briefData.error || 'Impossible de générer automatiquement les briefs créatifs.');
          }
          setCreativeBriefs(Array.isArray(briefData.briefs) ? briefData.briefs : []);
        } catch (briefErr: any) {
          console.error('Automatic creative briefs after company creation:', briefErr);
          addToast('error', isFr ? 'Briefs non générés' : 'Brief generation failed', briefErr.message || (isFr ? 'L’entreprise est enregistrée, mais les briefs devront être régénérés.' : 'The company was saved, but briefs must be regenerated.'));
        } finally {
          setIsGeneratingCreativeBriefs(false);
        }
      }

      setShowCreateModal(false);
      setFormData({
        name: '',
        country_id: 'FR',
        sector_id: sectors[0]?.id || 'sec_tech',
        entity_type: 'Scaleup',
        description: '',
        problem_title: '',
        mission_title: '',
        tags: '',
        website: ''
      });
    } catch (err) {
      console.error('Error creating custom company:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFilterChange = (setter: React.Dispatch<React.SetStateAction<any>>, value: any) => {
    setter(value);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-8">
      {/* Phase Banner */}
      <div className="bg-white border border-[#E2E8F0] p-6 lg:p-8 shadow-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6 mb-6">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-[#2563EB] uppercase tracking-widest mb-1.5 font-black">
              <OfficialCertificationBadge size="xs" />
              <span>{t('p1_header_tag', 'ÉTAPE 01 / 05 — CARTOGRAPHIE & RECHERCHE DES 195 PAYS')}</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-display font-black text-[#0F172A] uppercase tracking-tighter leading-none">
              {t('p1_title', 'DISCOVERY ENGINE')}
            </h1>
            <p className="text-xs font-mono text-[#64748B] mt-2 max-w-3xl leading-relaxed">
              {isFr ? (
                <>Consultez le catalogue mondial certifié. Filtrez parmi <strong className="text-[#0F172A]">{countries.length} pays</strong>, <strong className="text-[#0F172A]">{sectors.length} secteurs</strong> et les <strong className="text-[#2563EB]">91 métiers digitaux</strong> pour identifier les opportunités stratégiques.</>
              ) : (
                <>Explore the certified global catalog. Filter across <strong className="text-[#0F172A]">{countries.length} countries</strong>, <strong className="text-[#0F172A]">{sectors.length} sectors</strong>, and <strong className="text-[#2563EB]">91 digital crafts</strong> to identify strategic opportunities.</>
              )}
            </p>

            {/* Durable Persistence Status */}
            <div className="mt-3 flex items-center gap-2 flex-wrap">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-purple-50 text-purple-800 border border-purple-300 text-[11px] font-mono font-bold shadow-2xs">
                <Database className="w-3.5 h-3.5 text-purple-600" />
                <span>
                  {isFr
                    ? `Base Durable : ${companies.length} Entreprises Sauvegardées (Firestore & Disque)`
                    : `Durable Database: ${companies.length} Companies Saved (Firestore & Disk)`}
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#64748B]">
                {isFr ? "• Persistance garantie après mises à jour de l'appli" : "• Guaranteed persistence across app updates"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              id="btn-phase1-goto-how-to-use"
              onClick={() => setMarketPhase(0)}
              className="flex items-center space-x-2 bg-[#EFF6FF] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-[#2563EB] text-xs font-mono font-bold uppercase tracking-wider px-3.5 py-3 shadow-2xs transition-all cursor-pointer whitespace-nowrap group"
              title="Consulter le Guide d'Utilisation & Tutoriel 12 Étapes"
            >
              <BookOpen className="w-4 h-4 text-[#2563EB] group-hover:text-white transition-colors" />
              <span>{isFr ? '00. Guide & Tutoriel' : '00. How to Use'}</span>
            </button>

            <button
              id="btn-phase1-generate-chain"
              onClick={async () => {
                await generateOpportunityChain();
              }}
              disabled={isGeneratingChain}
              className="flex items-center space-x-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-mono font-black uppercase tracking-wider px-4 py-3 shadow-sm transition-all cursor-pointer whitespace-nowrap active:scale-98 disabled:opacity-50"
              title="Génère 1000 opportunités avec au moins 10 tâches modulaires par métier créatif"
            >
              <Sparkles className={`w-4 h-4 text-white ${isGeneratingChain ? 'animate-spin' : ''}`} />
              <span>{isGeneratingChain ? (isFr ? 'Génération...' : 'Generating...') : t('p1_generate_1000_btn', 'Générer 1000 Lignes (Base Globale)')}</span>
            </button>

            <button
              onClick={exportChainExcel}
              className="flex items-center space-x-2 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-xs font-mono font-bold uppercase tracking-wider px-3.5 py-3 border border-[#CBD5E1] transition-all cursor-pointer whitespace-nowrap"
              title="Télécharger le classeur multi-onglets Excel (.xlsx)"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#2563EB]" />
              <span className="hidden sm:inline">{t('p1_export_excel', 'Export Excel')}</span>
            </button>

            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center space-x-2 bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-mono font-bold uppercase tracking-wider px-3.5 py-3 border border-[#E2E8F0] transition-all cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4 text-[#2563EB]" />
              <span>{t('p1_new_file', 'Nouveau Dossier')}</span>
            </button>
          </div>
        </div>

        {/* Catalog Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-4 mb-6">
          <button
            id="tab-catalog-companies"
            onClick={() => setActiveCatalogTab('companies')}
            className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-mono font-black uppercase tracking-wider transition-all cursor-pointer border ${
              activeCatalogTab === 'companies'
                ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-xs'
                : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:bg-[#E2E8F0] hover:text-[#0F172A]'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>{isFr ? "01. Cartographie Mondiale des Entreprises" : "01. Global Companies Catalog"}</span>
            <span className={`px-1.5 py-0.2 text-[10px] font-bold ${activeCatalogTab === 'companies' ? 'bg-white/20 text-white' : 'bg-[#E2E8F0] text-[#334155]'}`}>
              {companies.length}
            </span>
          </button>

          <button
            id="tab-catalog-user-dossiers"
            onClick={() => setActiveCatalogTab('user_dossiers')}
            className={`flex items-center space-x-2 px-4 py-2.5 text-xs font-mono font-black uppercase tracking-wider transition-all cursor-pointer border ${
              activeCatalogTab === 'user_dossiers'
                ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:bg-[#E2E8F0] hover:text-[#0F172A]'
            }`}
          >
            <FolderCheck className="w-4 h-4" />
            <span>{isFr ? "Mon Catalogue : Mes Dossiers Utilisateur" : "My Catalog: User Dossiers"}</span>
            <span className={`px-1.5 py-0.2 text-[10px] font-bold ${activeCatalogTab === 'user_dossiers' ? 'bg-white/20 text-white' : 'bg-purple-100 text-purple-800'}`}>
              {userDossiers.length}
            </span>
          </button>
        </div>

        {activeCatalogTab === 'user_dossiers' ? (
          /* USER DOSSIERS CATALOG VIEW */
          <div className="space-y-6">
            <div className="bg-purple-50/70 border border-purple-200 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-xs font-mono text-purple-800 font-black uppercase tracking-wider">
                  <BookmarkCheck className="w-4 h-4 text-purple-600" />
                  <span>{isFr ? "DOSSIERS UTILISATEUR ENREGISTRÉS DANS VOTRE SESSION" : "USER DOSSIERS SAVED IN YOUR SESSION"}</span>
                </div>
                <p className="text-xs text-purple-950 font-sans leading-relaxed">
                  {isFr
                    ? "Chaque concept ou idée que vous sélectionnez dans l'étape 02 est archivé ici sous forme de dossier utilisateur indépendant, rattaché à votre compte."
                    : "Every concept or idea you select in Phase 02 is archived here as an independent user dossier attached to your account."}
                </p>
              </div>

              <button
                onClick={() => setMarketPhase(2)}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 shrink-0 cursor-pointer shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isFr ? "Générer de Nouveaux Concepts (02)" : "Generate Concepts (02)"}</span>
              </button>
            </div>

            {userDossiers.length === 0 ? (
              <div className="bg-white border border-[#CBD5E1] p-12 text-center space-y-3">
                <FolderOpen className="w-12 h-12 text-[#94A3B8] mx-auto" />
                <h4 className="font-display font-black text-lg text-[#0F172A] uppercase">
                  {isFr ? "Votre catalogue de dossiers est vide" : "Your dossiers catalog is empty"}
                </h4>
                <p className="text-xs text-[#64748B] max-w-md mx-auto">
                  {isFr
                    ? "Rendez-vous dans l'Étape 02 (Générateur d'Idées) et cliquez sur 'Enregistrer en Dossier' ou 'Choisir ce Concept' sur une opportunité."
                    : "Head over to Phase 02 (Ideas Generator) and click 'Save as Dossier' or 'Select Concept' on any opportunity."}
                </p>
                <button
                  onClick={() => {
                    setActiveCatalogTab('companies');
                    setMarketPhase(1);
                  }}
                  className="mt-2 px-5 py-2.5 bg-[#2563EB] text-white text-xs font-black uppercase tracking-wider hover:bg-[#1D4ED8] cursor-pointer"
                >
                  {isFr ? "Explorer les Entreprises" : "Explore Companies"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userDossiers.map((dossier, idx) => (
                  <div
                    key={dossier.id || idx}
                    className="bg-white border border-purple-200 hover:border-purple-500 p-5 space-y-3.5 transition-all shadow-xs relative group"
                  >
                    <div className="flex items-start justify-between gap-2 border-b border-[#F1F5F9] pb-3">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-[10px] font-mono font-black uppercase tracking-wider">
                            {dossier.dossier_code}
                          </span>
                          <span className="text-[10px] text-[#64748B] font-mono">
                            {new Date(dossier.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <h4 className="font-display font-black text-base text-[#0F172A] uppercase mt-1">
                          {dossier.opportunity_name}
                        </h4>
                        <p className="text-xs text-[#2563EB] font-bold">
                          {dossier.company_name} ({dossier.country_id}) • {dossier.sector_name}
                        </p>
                      </div>

                      <button
                        onClick={() => removeUserDossier(dossier.id)}
                        className="p-1.5 text-[#94A3B8] hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
                        title={isFr ? "Supprimer ce dossier du catalogue" : "Delete dossier from catalog"}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div>
                        <span className="text-[9px] text-[#64748B] uppercase font-bold tracking-wider block">
                          {isFr ? "Métier Créatif & Alignement :" : "Creative Skill & Alignment:"}
                        </span>
                        <p className="text-[#334155] font-semibold text-[11px]">
                          {dossier.skill_name} • {dossier.mission_alignment}
                        </p>
                      </div>

                      <div>
                        <span className="text-[9px] text-[#64748B] uppercase font-bold tracking-wider block">
                          {isFr ? "Défi Traité :" : "Addressed Challenge:"}
                        </span>
                        <p className="text-[#475569] text-[11px] line-clamp-2">
                          {dossier.problem_addressed}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase text-purple-700 font-bold">
                        {dossier.status === 'BRIEF_IN_PROGRESS' ? (isFr ? 'Brief Élaboré' : 'Brief Active') : (isFr ? 'Concept Enregistré' : 'Saved Concept')}
                      </span>

                      <button
                        onClick={() => {
                          const targetCompany = companies.find(c => c.id === dossier.company_id);
                          if (targetCompany) {
                            setSelectedCompany(targetCompany);
                          }
                          if (dossier.opportunity_payload) {
                            loadProjectBrief(dossier.opportunity_payload);
                          } else {
                            setMarketPhase(3);
                          }
                        }}
                        className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                      >
                        <span>{isFr ? "Ouvrir Dossier (03)" : "Open Dossier (03)"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* COMPANIES DISCOVERY SEARCH & FILTERS */
          <>
            {/* 3 Main Search Criteria + Text Search Filter Bar */}
            <div id="phase1-search-filters-bar" className="grid grid-cols-1 md:grid-cols-12 gap-3">
              {/* Text search */}
              <div className="md:col-span-4 relative">
                <Search className="w-4 h-4 absolute left-3.5 top-3 text-[#94A3B8]" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={e => handleFilterChange(setSearchTerm, e.target.value)}
                  placeholder={t('p1_search_placeholder', 'RECHERCHE PAR NOM, ENJEU, MOT-CLÉ...')}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] placeholder:text-[#94A3B8] text-xs font-mono uppercase focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                />
                {searchTerm && (
                  <button
                    onClick={() => handleFilterChange(setSearchTerm, '')}
                    className="absolute right-3 top-3 text-[#94A3B8] hover:text-[#0F172A] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* 1st Criterion: Sectors */}
              <div className="md:col-span-3">
                <select
                  value={selectedSector}
                  onChange={e => handleFilterChange(setSelectedSector, e.target.value)}
                  className="w-full py-2.5 px-3 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-xs font-mono uppercase focus:outline-none focus:border-[#2563EB] focus:bg-white cursor-pointer"
                >
                  <option value="ALL">{t('p1_all_sectors', 'TOUS LES SECTEURS')} ({sectors.length})</option>
                  {sectors.map(s => (
                    <option key={s.id} value={s.id}>{s.name.toUpperCase()}</option>
                  ))}
                </select>
              </div>

              {/* 2nd Criterion: 195 Countries Dropdown */}
              <div className="md:col-span-2">
                <select
                  value={selectedCountry}
                  onChange={e => handleFilterChange(setSelectedCountry, e.target.value)}
                  className="w-full py-2.5 px-3 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-xs font-mono uppercase focus:outline-none focus:border-[#2563EB] focus:bg-white cursor-pointer"
                >
                  <option value="ALL">{t('p1_all_countries', 'TOUS LES 195 PAYS')} ({countries.length})</option>
                  {countries.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name.toUpperCase()} ({c.iso2})
                    </option>
                  ))}
                </select>
              </div>

              {/* 3rd Criterion: 91 Digital Skills Dropdown */}
              <div className="md:col-span-3">
                <select
                  value={selectedSkill}
                  onChange={e => handleFilterChange(setSelectedSkill, e.target.value)}
                  className="w-full py-2.5 px-3 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-xs font-mono uppercase focus:outline-none focus:border-[#2563EB] focus:bg-white font-bold cursor-pointer"
                >
                  <option value="ALL">{t('p1_all_skills', 'TOUS LES 91 MÉTIERS DIGITAUX')} ({CREATIVE_SKILLS_DATA.length})</option>
                  {Array.from(skillsByCategory.entries()).map(([catName, skillsInCat]) => (
                    <optgroup key={catName} label={`--- ${catName.toUpperCase()} ---`}>
                      {skillsInCat.map(skill => (
                        <option key={skill.id} value={skill.id}>
                          {skill.name.toUpperCase()}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}

        {/* Active Filters & Pagination Summary */}
        <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#64748B] font-mono">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-[#0F172A]">{t('p1_results', 'RÉSULTATS :')}</span>
            <span>{filteredCompanies.length} {t('p1_files_found', 'dossier(s) trouvé(s)')}</span>
            {selectedSkill !== 'ALL' && activeSkillObj && (
              <span className="inline-flex items-center px-2 py-0.5 bg-[#2563EB]/10 text-[#2563EB] font-bold border border-[#2563EB]/30 break-words max-w-full">
                <Palette className="w-3 h-3 mr-1 shrink-0" />
                <span>{t('p1_icc_skill', 'Métier ICC :')} {activeSkillObj.name}</span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Items per page selector */}
            <div className="flex items-center space-x-1.5">
              <span>{t('p1_show_per_page', 'Afficher par page :')}</span>
              <select
                value={itemsPerPage}
                onChange={e => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="bg-[#F8FAFC] border border-[#CBD5E1] px-2 py-1 text-xs font-mono font-bold text-[#0F172A] focus:outline-none focus:border-[#2563EB] cursor-pointer"
              >
                <option value={6}>6 dossiers</option>
                <option value={12}>12 dossiers</option>
                <option value={24}>24 dossiers</option>
                <option value={48}>48 dossiers</option>
              </select>
            </div>

            {(searchTerm || selectedSector !== 'ALL' || selectedCountry !== 'ALL' || selectedSkill !== 'ALL') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedSector('ALL');
                  setSelectedCountry('ALL');
                  setSelectedSkill('ALL');
                  setCurrentPage(1);
                }}
                className="text-[#2563EB] hover:underline cursor-pointer uppercase font-bold tracking-wider"
              >
                {t('p1_reset_filters', 'Réinitialiser filtres')}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Grid: Companies List + Active Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Company Cards with Pagination */}
        <div id="phase1-company-grid" className="lg:col-span-7 space-y-4">
          {filteredCompanies.length === 0 ? (
            <div className="bg-white border border-[#E2E8F0] p-12 text-center shadow-sm">
              <Building2 className="w-10 h-10 text-[#94A3B8] mx-auto mb-3" />
              <p className="text-sm font-bold uppercase tracking-wider text-[#0F172A]">
                {t('p1_empty_title', 'Aucune entreprise trouvée')}
              </p>
              <p className="text-xs font-mono text-[#64748B] mt-1">
                {t('p1_empty_desc', 'Modifiez vos filtres ou générez de nouvelles données.')}
              </p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="mt-4 inline-flex items-center space-x-1.5 text-xs font-mono uppercase font-black text-white bg-[#2563EB] px-4 py-2 cursor-pointer hover:bg-[#1D4ED8] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t('p1_add_company_btn', '+ Ajouter une Entreprise')}</span>
              </button>
            </div>
          ) : (
            <>
              {paginatedCompanies.map((company, index) => {
                const isSelected = selectedCompany?.id === company.id;
                const absoluteIndex = (currentPage - 1) * itemsPerPage + index + 1;

                return (
                  <div
                    key={company.id}
                    onClick={() => handleSelect(company)}
                    className={`bg-white border transition-all p-5 cursor-pointer relative group shadow-xs ${
                      isSelected
                        ? 'border-[#2563EB] bg-[#2563EB]/[0.02] shadow-md ring-2 ring-[#2563EB]/40'
                        : 'border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-0 right-0 bg-[#2563EB] text-white text-[9px] font-mono font-black px-2.5 py-0.5 uppercase tracking-widest flex items-center space-x-1">
                        <OfficialCertificationBadge size="xs" variant="white" />
                        <span>{t('p1_selected_badge', 'SÉLECTIONNÉE')}</span>
                      </div>
                    )}

                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-mono font-black text-[#94A3B8] group-hover:text-[#2563EB] transition-colors shrink-0">
                            #{String(absoluteIndex).padStart(2, '0')}
                          </span>
                          <h3 className="font-display font-black text-base sm:text-lg text-[#0F172A] uppercase tracking-tight break-words">
                            {company.name}
                          </h3>
                          <span className="text-[10px] font-mono uppercase tracking-wider bg-[#F1F5F9] text-[#2563EB] px-2 py-0.5 border border-[#CBD5E1] font-bold shrink-0">
                            {company.entity_type}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#64748B] font-mono mt-1 uppercase">
                          <span className="font-bold text-[#0F172A]">{company.country_name || company.country_id}</span>
                          <span>•</span>
                          <span>{company.sector_name || 'Technologie & ICC'}</span>
                          {company.annual_revenue && (
                            <>
                              <span>•</span>
                              <span className="text-[#2563EB] font-bold">{company.annual_revenue}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <p className="text-xs font-mono text-[#475569] mt-3 leading-relaxed line-clamp-2">
                      {company.description}
                    </p>

                    {/* Identified Bottleneck & Strategic Mission */}
                    {company.problem_key_title && (
                      <div className="mt-3 bg-[#F8FAFC] border border-[#E2E8F0] p-2.5 text-xs font-mono">
                        <div className="flex items-center space-x-1.5 text-[10px] text-[#2563EB] font-black uppercase tracking-wider mb-0.5">
                          <ShieldCheck className="w-3 h-3 text-[#2563EB]" />
                          <span>{isFr ? "Goulot d'Étranglement Identifié :" : "Identified Bottleneck / Challenge:"}</span>
                        </div>
                        <div className="text-[#0F172A] font-bold truncate">
                          {company.problem_key_title}
                        </div>
                      </div>
                    )}

                    {/* Tags */}
                    <div className="flex flex-wrap items-center gap-1.5 mt-3">
                      {company.tags.slice(0, 4).map(tag => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono bg-[#F1F5F9] text-[#475569] px-2 py-0.5 border border-[#E2E8F0]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* Complete Pagination Controls */}
              <div className="bg-white border border-[#E2E8F0] p-4 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs shadow-xs">
                <div className="text-[#64748B] text-[11px] text-center sm:text-left">
                  {isFr ? (
                    <>Affichage de <strong className="text-[#0F172A]">{(currentPage - 1) * itemsPerPage + 1}</strong> à <strong className="text-[#0F172A]">{Math.min(currentPage * itemsPerPage, filteredCompanies.length)}</strong> sur <strong className="text-[#0F172A]">{filteredCompanies.length}</strong> dossiers</>
                  ) : (
                    <>Showing <strong className="text-[#0F172A]">{(currentPage - 1) * itemsPerPage + 1}</strong> to <strong className="text-[#0F172A]">{Math.min(currentPage * itemsPerPage, filteredCompanies.length)}</strong> of <strong className="text-[#0F172A]">{filteredCompanies.length}</strong> dossiers</>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-center sm:justify-end gap-1">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(1)}
                    className="p-1.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] hover:bg-[#E2E8F0] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    title={isFr ? "Première page" : "First page"}
                  >
                    <ChevronsLeft className="w-4 h-4" />
                  </button>

                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    className="px-2.5 py-1.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] hover:bg-[#E2E8F0] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer flex items-center space-x-1 font-bold text-xs uppercase"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{isFr ? "Préc." : "Prev"}</span>
                  </button>

                  <div className="flex items-center space-x-1 px-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .filter(page => {
                        return (
                          page === 1 ||
                          page === totalPages ||
                          (page >= currentPage - 1 && page <= currentPage + 1)
                        );
                      })
                      .map((page, idx, arr) => {
                        const showEllipsisBefore = idx > 0 && page - arr[idx - 1] > 1;
                        return (
                          <React.Fragment key={page}>
                            {showEllipsisBefore && (
                              <span className="px-1 text-[#94A3B8]">...</span>
                            )}
                            <button
                              onClick={() => setCurrentPage(page)}
                              className={`px-3 py-1.5 border text-xs font-mono font-black transition-colors cursor-pointer ${
                                currentPage === page
                                  ? 'bg-[#2563EB] border-[#2563EB] text-white shadow-xs'
                                  : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:bg-[#E2E8F0]'
                              }`}
                            >
                              {page}
                            </button>
                          </React.Fragment>
                        );
                      })}
                  </div>

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    className="px-2.5 py-1.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] hover:bg-[#E2E8F0] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer flex items-center space-x-1 font-bold text-xs uppercase"
                  >
                    <span className="hidden sm:inline">{isFr ? "Suiv." : "Next"}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(totalPages)}
                    className="p-1.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] hover:bg-[#E2E8F0] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    title={isFr ? "Dernière page" : "Last page"}
                  >
                    <ChevronsRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Column: Strategic Dossier Inspection View */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 bg-white border border-[#E2E8F0] p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 mb-4">
              <div className="flex items-center space-x-2">
                <OfficialCertificationBadge size="sm" />
                <h3 className="font-display font-black text-base text-[#0F172A] uppercase tracking-tight">
                  {isFr ? "DOSSIER D'INSPECTION STRATÉGIQUE" : "STRATEGIC DOSSIER INSPECTOR"}
                </h3>
              </div>
              {selectedCompany && (
                <span className="text-[10px] font-mono bg-[#2563EB] text-white px-2 py-0.5 font-bold uppercase tracking-wider">
                  VÉRIFIÉ ACID
                </span>
              )}
            </div>

            {selectedCompany ? (
              <div className="space-y-4">
                <div>
                  <div className="text-[10px] font-mono text-[#64748B] uppercase tracking-wider">{t('p2_selected_company', 'Entreprise ciblée')}</div>
                  <div className="text-xl font-display font-black text-[#0F172A] uppercase mt-0.5">
                    {selectedCompany.name}
                  </div>
                  <div className="flex items-center space-x-2 text-xs font-mono text-[#64748B] mt-1">
                    <span>{selectedCompany.country_name || selectedCompany.country_id}</span>
                    <span>•</span>
                    <span>{selectedCompany.sector_name || 'Technologie & ICC'}</span>
                  </div>
                </div>

                <div className="bg-[#F8FAFC] p-4 border border-[#E2E8F0] space-y-3 font-mono text-xs">
                  <div>
                    <span className="text-[10px] text-[#64748B] uppercase font-bold block mb-1">
                      {isFr ? "Aperçu de l'Entreprise" : "Enterprise Overview"}
                    </span>
                    <p className="text-[#334155] leading-relaxed">
                      {selectedCompany.description}
                    </p>
                  </div>

                  {selectedCompany.problem_key_title && (
                    <div className="border-t border-[#E2E8F0] pt-3">
                      <span className="text-[10px] text-[#2563EB] uppercase font-black block mb-1 flex items-center space-x-1">
                        <ShieldCheck className="w-3 h-3 text-[#2563EB]" />
                        <span>{isFr ? "Goulot d'Étranglement Critique" : "Critical Bottleneck"}</span>
                      </span>
                      <p className="text-[#0F172A] font-bold">
                        {selectedCompany.problem_key_title}
                      </p>
                    </div>
                  )}

                  {selectedCompany.mission_key_title && (
                    <div className="border-t border-[#E2E8F0] pt-3">
                      <span className="text-[10px] text-[#2563EB] uppercase font-black block mb-1">
                        {isFr ? "Mandat Stratégique d'Exécution" : "Strategic Execution Mandate"}
                      </span>
                      <p className="text-[#0F172A] font-bold">
                        {selectedCompany.mission_key_title}
                      </p>
                    </div>
                  )}
                </div>

                {/* Primary CTA Proceed to Phase 2 */}
                <button
                  id="btn-proceed-to-phase2"
                  onClick={handleProceed}
                  className="w-full py-3.5 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-xs uppercase tracking-wider shadow-sm flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <span>{t('p1_select_company', 'SÉLECTIONNER & GÉNÉRER IDÉES')} (02)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="border border-[#BFDBFE] bg-[#EFF6FF] p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-mono font-black uppercase tracking-wider text-[#2563EB]">
                        {isFr ? 'Briefs créatifs par métier' : 'Creative briefs by craft'}
                      </div>
                      <p className="text-[11px] text-[#334155] mt-1 leading-relaxed">
                        {isFr
                          ? 'Analyse le goulot d’étranglement de cette entreprise et prépare un brief exploitable pour chacun des 91 métiers digitaux actifs.'
                          : 'Analyze this company bottleneck and prepare a brief-ready mission for every active digital craft.'}
                      </p>
                    </div>
                    <span className="shrink-0 text-[10px] font-mono font-black bg-white border border-[#BFDBFE] text-[#2563EB] px-2 py-1">
                      {creativeBriefs.length || 91}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleGenerateCreativeBriefs}
                    disabled={isGeneratingCreativeBriefs}
                    className="w-full py-2.5 px-3 bg-white hover:bg-[#2563EB] hover:text-white border border-[#2563EB] text-[#2563EB] font-mono font-black text-[10px] uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {isGeneratingCreativeBriefs
                      ? (isFr ? 'Analyse & génération en cours…' : 'Analyzing & generating…')
                      : (isFr ? 'Générer automatiquement les briefs des 91 métiers' : 'Automatically generate briefs for all 91 crafts')}
                  </button>

                  {creativeBriefs.length > 0 && (
                    <div className="max-h-80 overflow-y-auto border-t border-[#BFDBFE] pt-2 space-y-1.5">
                      {creativeBriefs.map((brief) => (
                        <div key={brief.id} className="bg-white border border-[#E2E8F0] p-2.5 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[9px] font-black uppercase text-[#2563EB]">
                              {brief.generation_context?.craft_name || brief.creative_skill_id}
                            </div>
                            <div className="text-[11px] font-bold text-[#0F172A] truncate">{brief.name}</div>
                            {brief.client_utility && (
                              <div className="text-[10px] text-emerald-700 truncate font-medium">
                                <span className="font-bold">{isFr ? 'Utilité :' : 'Utility:'}</span> {brief.client_utility}
                              </div>
                            )}
                            <div className="text-[10px] text-[#64748B] truncate">{brief.how_it_solves_problem}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => loadProjectBrief(brief)}
                            className="shrink-0 px-2.5 py-1.5 bg-[#2563EB] text-white text-[9px] font-black uppercase cursor-pointer"
                          >
                            {isFr ? 'Ouvrir' : 'Open'}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-16 text-center text-xs font-mono text-[#64748B]">
                <Layers className="w-8 h-8 text-[#CBD5E1] mx-auto mb-2" />
                <p className="uppercase font-bold text-[#0F172A]">{isFr ? "Aucun dossier sélectionné" : "No dossier selected"}</p>
                <p className="text-[#94A3B8] mt-1">
                  {isFr ? "Cliquez sur une entreprise dans la liste de gauche pour inspecter son dossier et déclencher les 7 concepts." : "Click on any company from the list on the left to inspect its dossier and trigger the 7 concepts."}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal: Enregistrer un dossier personnalisé */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 font-mono">
          <div className="bg-white border border-[#CBD5E1] shadow-2xl max-w-xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center space-x-2">
                <OfficialCertificationBadge size="sm" />
                <h3 className="font-display font-black text-lg text-[#0F172A] uppercase">
                  {t('p1_create_modal_title', 'AJOUTER UN DOSSIER ENTREPRISE')}
                </h3>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-[#94A3B8] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] text-[#64748B] uppercase font-bold mb-1">{t('p1_form_name', "Nom de l'entreprise")}</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="ex: NEXUS DYNAMICS"
                  className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-[#64748B] uppercase font-bold mb-1">{t('p1_form_country', "Pays de domiciliation")}</label>
                  <select
                    value={formData.country_id}
                    onChange={e => setFormData({ ...formData, country_id: e.target.value })}
                    className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                  >
                    {countries.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.iso2})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-[#64748B] uppercase font-bold mb-1">{t('p1_form_sector', "Secteur d'activité")}</label>
                  <select
                    value={formData.sector_id}
                    onChange={e => setFormData({ ...formData, sector_id: e.target.value })}
                    className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                  >
                    {sectors.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-[#64748B] uppercase font-bold mb-1">{t('p1_form_desc', "Description & Contexte")}</label>
                <textarea
                  required
                  rows={2}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Décrivez l'activité principale de l'entreprise..."
                  className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-[10px] text-[#64748B] uppercase font-bold mb-1">{t('p1_form_problem', "Défi / Problématique clé à résoudre")}</label>
                <input
                  type="text"
                  value={formData.problem_title}
                  onChange={e => setFormData({ ...formData, problem_title: e.target.value })}
                  placeholder="ex: Déficit de notoriété de marque et conversion digitale"
                  className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-[10px] text-[#64748B] uppercase font-bold mb-1">{t('p1_form_mission', "Mission stratégique / objectif à atteindre")}</label>
                <input
                  type="text"
                  value={formData.mission_title}
                  onChange={e => setFormData({ ...formData, mission_title: e.target.value })}
                  placeholder="ex: Accélérer l'acquisition digitale et la conversion"
                  className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-[10px] text-[#64748B] uppercase font-bold mb-1">{t('p1_form_tags', "Tags & Métiers (séparés par des virgules)")}</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={e => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="Design, Branding, Architecture, FinTech..."
                  className="w-full p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#475569] font-bold cursor-pointer"
                >
                  {t('p1_form_cancel', 'Annuler')}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold cursor-pointer shadow-sm disabled:opacity-50"
                >
                  {isSubmitting ? (isFr ? 'Enregistrement...' : 'Saving...') : t('p1_form_submit', 'Créer et Sauvegarder')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
