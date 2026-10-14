import React, { useState, useMemo, useEffect } from 'react';
import {
  Globe2,
  Compass,
  Sparkles,
  Layers,
  Copy,
  Check,
  Download,
  Search,
  ChevronRight,
  ChevronDown,
  Info,
  Sliders,
  Maximize2,
  RefreshCw,
  Eye,
  SlidersHorizontal,
  BookmarkPlus,
  Atom,
  Share2,
  ChevronLeft
} from 'lucide-react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { dailyKaizen } from '../../lib/dailyKaizenEngine.js';
import {
  CERTIFIED_WORLDS_TAXONOMY,
  WorldRoot,
  WorldSubCategory,
  WorldFamily,
  WorldSubFamily
} from '../../data/certifiedWorldsTaxonomy.js';
import {
  WorldParameters,
  DEFAULT_WORLD_PARAMS,
  WorldCombinationSelection,
  getDefaultWorldSelection,
  generateSynthesizedWorldMasterPrompt
} from '../../data/worldbuildingGrammar.js';

export const CertifiedMondothequePage: React.FC = () => {
  const { language, addToast } = useApp();
  const isFr = language === 'fr';

  // Active taxonomy root tab (Cosmologie, Ancrage, Paradigme, Échelle)
  const [activeRootId, setActiveRootId] = useState<WorldRoot['id']>('cosmologie');

  // Currently selected subfamilies for each of the 4 roots
  const [selection, setSelection] = useState<WorldCombinationSelection>(() => getDefaultWorldSelection());

  // Fine-tuning environmental parameters
  const [worldParams, setWorldParams] = useState<WorldParameters>(DEFAULT_WORLD_PARAMS);

  // Search filter inside the active root taxonomy
  const [searchQuery, setSearchQuery] = useState('');

  // UI state for copying
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [showParametersDrawer, setShowParametersDrawer] = useState(false);

  // Quick preset loader
  const applyPreset = (presetName: 'cyberEarth' | 'hollowMystic' | 'floatingSolar' | 'torusDyson') => {
    const cosmoRoot = CERTIFIED_WORLDS_TAXONOMY[0];
    const ancRoot = CERTIFIED_WORLDS_TAXONOMY[1];
    const paraRoot = CERTIFIED_WORLDS_TAXONOMY[2];
    const scaleRoot = CERTIFIED_WORLDS_TAXONOMY[3];

    if (presetName === 'cyberEarth') {
      const c = cosmoRoot.subCategories[1].families[0].children[0]; // ecumenopolis
      const a = ancRoot.subCategories[0].families[0].children[0]; // real earth
      const p = paraRoot.subCategories[1].families[0].children[0]; // cyberpunk
      const s = scaleRoot.subCategories[3].families[0].children[0]; // full planet
      setSelection({ cosmologieSubFamily: c, ancrageSubFamily: a, paradigmeSubFamily: p, echelleSubFamily: s });
      addToast('success', isFr ? 'Preset Appliqué' : 'Preset Applied', 'Terre-Cité Cybernétique 2126');
    } else if (presetName === 'floatingSolar') {
      const c = cosmoRoot.subCategories[2].families[0].children[0]; // sky archipelago
      const a = ancRoot.subCategories[1].families[0].children[0]; // solarpunk
      const p = paraRoot.subCategories[1].families[1].children[0]; // nanopunk
      const s = scaleRoot.subCategories[2].families[0].children[0]; // continent
      setSelection({ cosmologieSubFamily: c, ancrageSubFamily: a, paradigmeSubFamily: p, echelleSubFamily: s });
      addToast('success', isFr ? 'Preset Appliqué' : 'Preset Applied', 'Archipel Céleste Solarpunk');
    } else if (presetName === 'hollowMystic') {
      const c = cosmoRoot.subCategories[0].families[2].children[0]; // hollow earth
      const a = ancRoot.subCategories[2].families[0].children[0]; // secondary world
      const p = paraRoot.subCategories[2].families[0].children[0]; // high fantasy
      const s = scaleRoot.subCategories[3].families[0].children[0]; // full planet
      setSelection({ cosmologieSubFamily: c, ancrageSubFamily: a, paradigmeSubFamily: p, echelleSubFamily: s });
      addToast('success', isFr ? 'Preset Appliqué' : 'Preset Applied', 'Monde Creux Secondaire Magique');
    } else if (presetName === 'torusDyson') {
      const c = cosmoRoot.subCategories[4].families[0].children[0]; // toroidal
      const a = ancRoot.subCategories[3].families[0].children[0]; // gate network
      const p = paraRoot.subCategories[0].families[1].children[0]; // space opera
      const s = scaleRoot.subCategories[4].families[0].children[0]; // star system
      setSelection({ cosmologieSubFamily: c, ancrageSubFamily: a, paradigmeSubFamily: p, echelleSubFamily: s });
      addToast('success', isFr ? 'Preset Appliqué' : 'Preset Applied', 'Tore Stellaire & Réseau Interplanétaire');
    }
  };

  // Find active root object
  const activeRoot = useMemo(() => {
    return CERTIFIED_WORLDS_TAXONOMY.find(r => r.id === activeRootId) || CERTIFIED_WORLDS_TAXONOMY[0];
  }, [activeRootId]);

  // Filtered families based on search query
  const filteredSubCategories = useMemo(() => {
    if (!searchQuery.trim()) return activeRoot.subCategories;
    const q = searchQuery.toLowerCase();
    return activeRoot.subCategories
      .map(subCat => {
        const matchingFamilies = subCat.families
          .map(fam => {
            const matchingChildren = fam.children.filter(
              c =>
                c.title.toLowerCase().includes(q) ||
                c.titleEn.toLowerCase().includes(q) ||
                c.description.toLowerCase().includes(q) ||
                c.elements.some(el => el.toLowerCase().includes(q))
            );
            if (
              fam.title.toLowerCase().includes(q) ||
              fam.titleEn.toLowerCase().includes(q) ||
              fam.description.toLowerCase().includes(q) ||
              matchingChildren.length > 0
            ) {
              return {
                ...fam,
                children: matchingChildren.length > 0 ? matchingChildren : fam.children
              };
            }
            return null;
          })
          .filter(Boolean) as WorldFamily[];

        if (matchingFamilies.length > 0 || subCat.title.toLowerCase().includes(q)) {
          return {
            ...subCat,
            families: matchingFamilies
          };
        }
        return null;
      })
      .filter(Boolean) as WorldSubCategory[];
  }, [activeRoot, searchQuery]);

  // Handle selecting a sub-family for the active root
  const handleSelectSubFamily = (rootId: WorldRoot['id'], subFam: WorldSubFamily) => {
    setSelection(prev => {
      switch (rootId) {
        case 'cosmologie':
          return { ...prev, cosmologieSubFamily: subFam };
        case 'ancrage':
          return { ...prev, ancrageSubFamily: subFam };
        case 'paradigme':
          return { ...prev, paradigmeSubFamily: subFam };
        case 'echelle':
          return { ...prev, echelleSubFamily: subFam };
      }
    });

    addToast(
      'info',
      isFr ? `Sélection ${rootId.toUpperCase()} mise à jour` : `${rootId.toUpperCase()} Updated`,
      subFam.title
    );
  };

  // Synthesize master prompt from the 4 roots
  const synthesizedResult = useMemo(() => {
    const raw = generateSynthesizedWorldMasterPrompt(selection, worldParams);
    return {
      ...raw,
      fullMasterPrompt: dailyKaizen.refineWorldPrompt(raw.fullMasterPrompt)
    };
  }, [selection, worldParams]);

  // Pagination for subcategories list in active root
  const [worldPage, setWorldPage] = useState(1);
  const SUBCATS_PER_PAGE = 2;
  const totalWorldPages = Math.max(1, Math.ceil(filteredSubCategories.length / SUBCATS_PER_PAGE));
  const paginatedSubCategories = useMemo(() => {
    const start = (worldPage - 1) * SUBCATS_PER_PAGE;
    return filteredSubCategories.slice(start, start + SUBCATS_PER_PAGE);
  }, [filteredSubCategories, worldPage]);

  useEffect(() => {
    setWorldPage(1);
  }, [activeRootId, searchQuery]);

  // Total count of sub-families across all roots
  const totalWorldSubFamiliesCount = useMemo(() => {
    return CERTIFIED_WORLDS_TAXONOMY.reduce((acc, root) => {
      return acc + root.subCategories.reduce((subAcc, sub) => {
        return subAcc + sub.families.reduce((famAcc, fam) => famAcc + fam.children.length, 0);
      }, 0);
    }, 0);
  }, []);

  // Copy Master Prompt
  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(synthesizedResult.fullMasterPrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
      addToast(
        'success',
        isFr ? 'Master Prompt Copié !' : 'Master Prompt Copied!',
        synthesizedResult.worldSignature
      );
    } catch {
      addToast('error', 'Erreur de copie', 'Impossible de copier le prompt dans le presse-papier.');
    }
  };

  // Export Worldbuilding JSON
  const handleExportJson = () => {
    const payload = {
      signature: synthesizedResult.worldSignature,
      exportedAt: new Date().toISOString(),
      worldEngine: 'Certified Beyond 2126 Worldbuilding Generator',
      selection: {
        cosmologie: {
          code: selection.cosmologieSubFamily.code,
          title: selection.cosmologieSubFamily.title,
          description: selection.cosmologieSubFamily.description,
          rules: selection.cosmologieSubFamily.rules
        },
        ancrage: {
          code: selection.ancrageSubFamily.code,
          title: selection.ancrageSubFamily.title,
          description: selection.ancrageSubFamily.description,
          rules: selection.ancrageSubFamily.rules
        },
        paradigme: {
          code: selection.paradigmeSubFamily.code,
          title: selection.paradigmeSubFamily.title,
          description: selection.paradigmeSubFamily.description,
          rules: selection.paradigmeSubFamily.rules
        },
        echelle: {
          code: selection.echelleSubFamily.code,
          title: selection.echelleSubFamily.title,
          description: selection.echelleSubFamily.description,
          rules: selection.echelleSubFamily.rules
        }
      },
      worldParameters: worldParams,
      masterPrompt: synthesizedResult.fullMasterPrompt
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `certified-world-${synthesizedResult.worldSignature.toLowerCase()}.json`;
    link.click();
    URL.revokeObjectURL(url);

    addToast('success', isFr ? 'Fichier exporté' : 'Export Complete', `${synthesizedResult.worldSignature}.json`);
  };

  return (
    <section className="bg-white border border-[#CBD5E1] shadow-xs font-mono text-[#0F172A] space-y-0">
      {/* HEADER SECTION */}
      <header className="p-5 sm:p-6 border-b border-[#E2E8F0] bg-white flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] flex items-center justify-center shrink-0 shadow-2xs">
            <Globe2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-display font-black uppercase text-base sm:text-lg tracking-tight text-[#0F172A]">
                Mondothèque // Universal Worldbuilder
              </span>
              <OfficialCertificationBadge size="xs" />
              <span className="px-1.5 py-0.2 bg-[#2563EB] text-white text-[9px] font-black uppercase tracking-widest">
                4 AXES • {totalWorldSubFamiliesCount}+ VARIANTES 3D
              </span>
            </div>
            <p className="text-[11px] text-[#64748B] mt-0.5 max-w-2xl leading-relaxed">
              {isFr
                ? "Cosmologie + Ancrage + Paradigme + Échelle = Master Prompt de Worldbuilding 3D Beyond 2126."
                : "Cosmology + Grounding + Paradigm + Scale = Beyond 2126 3D Worldbuilding Master Prompt."}
            </p>
          </div>
        </div>

        {/* Top Action Buttons & Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowParametersDrawer(!showParametersDrawer)}
            className={`px-3 py-2 text-xs font-black uppercase tracking-wider border flex items-center space-x-1.5 cursor-pointer transition-all ${
              showParametersDrawer
                ? 'bg-[#2563EB] text-white border-[#2563EB]'
                : 'bg-white hover:bg-slate-100 text-[#0F172A] border-[#CBD5E1]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{isFr ? 'Paramètres Climat/Matière' : 'World Parameters'}</span>
          </button>

          <button
            onClick={handleExportJson}
            className="px-3 py-2 bg-[#F8FAFC] hover:bg-slate-100 text-[#0F172A] border border-[#CBD5E1] text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>{isFr ? 'Export JSON' : 'Export JSON'}</span>
          </button>

          <button
            onClick={handleCopyPrompt}
            className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow-sm"
          >
            {copiedPrompt ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5 text-white" />}
            <span>{copiedPrompt ? (isFr ? 'Copié !' : 'Copied!') : (isFr ? 'Copier Master Prompt' : 'Copy Master Prompt')}</span>
          </button>
        </div>
      </header>

      {/* QUICK PRESET BAR */}
      <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-[10px]">
        <div className="flex items-center space-x-1.5 text-[#64748B] font-bold uppercase">
          <Atom className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>{isFr ? 'Presets rapides :' : 'Quick Presets:'}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => applyPreset('cyberEarth')}
            className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-[#CBD5E1] text-[#0F172A] font-bold uppercase tracking-wider cursor-pointer"
          >
            🌐 {isFr ? 'Terre Cyber 2126' : 'Cyber Earth 2126'}
          </button>
          <button
            onClick={() => applyPreset('floatingSolar')}
            className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-[#CBD5E1] text-[#0F172A] font-bold uppercase tracking-wider cursor-pointer"
          >
            ☁️ {isFr ? 'Archipel Céleste Solarpunk' : 'Floating Solarpunk'}
          </button>
          <button
            onClick={() => applyPreset('hollowMystic')}
            className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-[#CBD5E1] text-[#0F172A] font-bold uppercase tracking-wider cursor-pointer"
          >
            🔮 {isFr ? 'Terre Creuse Féerique' : 'Hollow Earth Mystic'}
          </button>
          <button
            onClick={() => applyPreset('torusDyson')}
            className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-[#CBD5E1] text-[#0F172A] font-bold uppercase tracking-wider cursor-pointer"
          >
            🪐 {isFr ? 'Tore & Système Stellaire' : 'Toroid Star System'}
          </button>
        </div>
      </div>

      {/* 4 ACTIVE METACLASS CARDS STRIP */}
      <div className="bg-[#EFF6FF]/60 border-b border-[#BFDBFE] p-4">
        <div className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider mb-2 flex items-center justify-between">
          <span>{isFr ? 'Formule du Monde Actuel (4 Racines Couplées) :' : 'Active World Formula (4 Combined Roots):'}</span>
          <span className="font-mono text-[#0F172A] font-bold">{synthesizedResult.worldSignature}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          {CERTIFIED_WORLDS_TAXONOMY.map(root => {
            const isTabActive = activeRootId === root.id;
            let currentChoice: WorldSubFamily;
            switch (root.id) {
              case 'cosmologie':
                currentChoice = selection.cosmologieSubFamily;
                break;
              case 'ancrage':
                currentChoice = selection.ancrageSubFamily;
                break;
              case 'paradigme':
                currentChoice = selection.paradigmeSubFamily;
                break;
              case 'echelle':
                currentChoice = selection.echelleSubFamily;
                break;
            }

            return (
              <div
                key={root.id}
                onClick={() => setActiveRootId(root.id)}
                className={`p-3 border transition-all cursor-pointer bg-white relative ${
                  isTabActive
                    ? 'border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-xs'
                    : 'border-[#CBD5E1] hover:border-[#2563EB]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-bold uppercase mb-1">
                  <span className="text-[#2563EB]">
                    {root.number} // {root.title}
                  </span>
                  <span className="px-1.5 py-0.2 bg-[#F1F5F9] text-[#64748B] text-[8px] font-mono">
                    {currentChoice.code}
                  </span>
                </div>
                <div className="font-bold text-[#0F172A] line-clamp-1 text-xs">
                  {currentChoice.title}
                </div>
                <div className="text-[10px] text-[#64748B] line-clamp-1 mt-0.5">
                  {currentChoice.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* PARAMETERS FINE-TUNING DRAWER (IF TOGGLED) */}
      {showParametersDrawer && (
        <div className="p-4 sm:p-5 bg-[#F8FAFC] border-b border-[#CBD5E1] space-y-3 animate-in fade-in duration-150">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-[#2563EB] flex items-center space-x-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{isFr ? 'Paramètres Environnementaux & Atmosphère Beyond 2126' : 'Environmental & Atmospheric Parameters'}</span>
            </span>
            <button
              onClick={() => setWorldParams(DEFAULT_WORLD_PARAMS)}
              className="text-[10px] text-[#64748B] hover:text-[#0F172A] underline cursor-pointer"
            >
              {isFr ? 'Réinitialiser aux valeurs par défaut' : 'Reset to defaults'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block text-[10px] font-bold text-[#475569] uppercase mb-1">
                {isFr ? 'Morphologie du Relief' : 'Terrain Morphology'}
              </label>
              <input
                type="text"
                value={worldParams.terrainType}
                onChange={e => setWorldParams(prev => ({ ...prev, terrainType: e.target.value }))}
                className="w-full bg-white border border-[#CBD5E1] p-2 text-xs font-mono outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#475569] uppercase mb-1">
                {isFr ? 'Climat & Atmosphère' : 'Climate & Atmosphere'}
              </label>
              <input
                type="text"
                value={worldParams.climateAtmosphere}
                onChange={e => setWorldParams(prev => ({ ...prev, climateAtmosphere: e.target.value }))}
                className="w-full bg-white border border-[#CBD5E1] p-2 text-xs font-mono outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#475569] uppercase mb-1">
                {isFr ? 'Architecture & Monocoque' : 'Architecture & Hulls'}
              </label>
              <input
                type="text"
                value={worldParams.architectureLevel}
                onChange={e => setWorldParams(prev => ({ ...prev, architectureLevel: e.target.value }))}
                className="w-full bg-white border border-[#CBD5E1] p-2 text-xs font-mono outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#475569] uppercase mb-1">
                {isFr ? 'Réseau Énergétique' : 'Energy Grid'}
              </label>
              <input
                type="text"
                value={worldParams.energySystem}
                onChange={e => setWorldParams(prev => ({ ...prev, energySystem: e.target.value }))}
                className="w-full bg-white border border-[#CBD5E1] p-2 text-xs font-mono outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#475569] uppercase mb-1">
                {isFr ? 'Lumière & Ambiance' : 'Lighting & Mood'}
              </label>
              <input
                type="text"
                value={worldParams.lightingMood}
                onChange={e => setWorldParams(prev => ({ ...prev, lightingMood: e.target.value }))}
                className="w-full bg-white border border-[#CBD5E1] p-2 text-xs font-mono outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#475569] uppercase mb-1">
                {isFr ? 'Phénomènes Surnaturels / Dimensionnels' : 'Dimensional Phenomena'}
              </label>
              <input
                type="text"
                value={worldParams.specialPhenomenon}
                onChange={e => setWorldParams(prev => ({ ...prev, specialPhenomenon: e.target.value }))}
                className="w-full bg-white border border-[#CBD5E1] p-2 text-xs font-mono outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>
        </div>
      )}

      {/* MAIN TWO-COLUMN WORKSPACE: LEFT TAXONOMY EXPLORER / RIGHT MASTER PROMPT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        {/* LEFT COLUMN: TAXONOMY SELECTOR FOR ACTIVE ROOT (7 cols) */}
        <div className="lg:col-span-7 border-r border-[#E2E8F0] p-4 sm:p-6 space-y-4">
          {/* ROOT DESCRIPTION & QUESTION */}
          <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-4 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider">
                RACINE {activeRoot.number} — {activeRoot.title.toUpperCase()} // {activeRoot.titleEn.toUpperCase()}
              </span>
              <span className="text-[10px] text-[#64748B] font-mono">
                {activeRoot.code}
              </span>
            </div>
            <div className="font-display font-black text-sm text-[#0F172A]">
              « {activeRoot.coreQuestion} »
            </div>
            <p className="text-[11px] text-[#64748B]">
              {activeRoot.description}
            </p>
          </div>

          {/* SEARCH BAR WITHIN ACTIVE ROOT */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#64748B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={isFr ? `Rechercher dans ${activeRoot.title}...` : `Search in ${activeRoot.titleEn}...`}
              className="w-full pl-9 pr-3 py-2 border border-[#CBD5E1] bg-[#F8FAFC] text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white"
            />
          </div>

          {/* SUB-CATEGORIES AND FAMILIES ACCORDION / LIST */}
          <div className="space-y-4 max-h-[580px] overflow-y-auto pr-1">
            {filteredSubCategories.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#64748B] border border-dashed border-[#CBD5E1]">
                {isFr ? 'Aucun sous-type de monde ne correspond à votre recherche.' : 'No matching world type found.'}
              </div>
            ) : (
              paginatedSubCategories.map(subCat => (
                <div key={subCat.id} className="space-y-2">
                  <div className="flex items-center space-x-2 border-b border-[#CBD5E1] pb-1">
                    <span className="text-[10px] font-mono font-black text-[#2563EB]">
                      {subCat.code}
                    </span>
                    <h4 className="font-display font-black text-xs uppercase tracking-tight text-[#0F172A]">
                      {subCat.title}
                    </h4>
                  </div>

                  <div className="space-y-3 pl-1">
                    {subCat.families.map(family => (
                      <div key={family.id} className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold text-[#334155]">
                            {family.code} — {family.title}
                          </span>
                          <span className="text-[9px] text-[#64748B] font-mono">
                            {family.children.length} {isFr ? 'variantes' : 'variants'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {family.children.map(child => {
                            let isSelected = false;
                            switch (activeRootId) {
                              case 'cosmologie':
                                isSelected = selection.cosmologieSubFamily.id === child.id;
                                break;
                              case 'ancrage':
                                isSelected = selection.ancrageSubFamily.id === child.id;
                                break;
                              case 'paradigme':
                                isSelected = selection.paradigmeSubFamily.id === child.id;
                                break;
                              case 'echelle':
                                isSelected = selection.echelleSubFamily.id === child.id;
                                break;
                            }

                            return (
                              <div
                                key={child.id}
                                onClick={() => handleSelectSubFamily(activeRootId, child)}
                                className={`p-2.5 border transition-all cursor-pointer text-left ${
                                  isSelected
                                    ? 'bg-[#EFF6FF] border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-xs'
                                    : 'bg-white hover:bg-[#F8FAFC] border-[#CBD5E1]'
                                }`}
                              >
                                <div className="flex items-center justify-between mb-1">
                                  <span className="font-black text-xs text-[#0F172A]">
                                    {child.title}
                                  </span>
                                  {isSelected && (
                                    <span className="px-1.5 py-0.2 bg-[#2563EB] text-white text-[8px] font-black uppercase">
                                      {isFr ? 'ACTIF' : 'ACTIVE'}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[10px] text-[#64748B] line-clamp-2 leading-relaxed">
                                  {child.description}
                                </p>
                                <div className="mt-2 flex flex-wrap gap-1">
                                  {child.elements.slice(0, 3).map((el, i) => (
                                    <span
                                      key={i}
                                      className="px-1 py-0.2 bg-[#F1F5F9] text-[#475569] text-[8px] font-mono uppercase"
                                    >
                                      {el}
                                    </span>
                                  ))}
                                  {child.elements.length > 3 && (
                                    <span className="text-[8px] text-[#94A3B8] font-mono">
                                      +{child.elements.length - 3}
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* MONDOTHEQUE PAGINATION CONTROLS */}
          {totalWorldPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3 text-[10px] font-mono">
              <span className="text-[#64748B]">
                {isFr
                  ? `Catégories ${((worldPage - 1) * SUBCATS_PER_PAGE) + 1}–${Math.min(worldPage * SUBCATS_PER_PAGE, filteredSubCategories.length)} sur ${filteredSubCategories.length}`
                  : `Categories ${((worldPage - 1) * SUBCATS_PER_PAGE) + 1}–${Math.min(worldPage * SUBCATS_PER_PAGE, filteredSubCategories.length)} of ${filteredSubCategories.length}`}
              </span>
              <div className="flex items-center space-x-1">
                <button
                  type="button"
                  disabled={worldPage === 1}
                  onClick={() => setWorldPage(p => Math.max(1, p - 1))}
                  className="px-2 py-1 border border-[#CBD5E1] bg-white disabled:opacity-40 hover:bg-slate-50 cursor-pointer flex items-center"
                >
                  <ChevronLeft className="w-3 h-3 mr-1" />
                  {isFr ? 'Précédent' : 'Prev'}
                </button>
                <span className="px-2 font-bold text-[#0F172A]">{worldPage} / {totalWorldPages}</span>
                <button
                  type="button"
                  disabled={worldPage === totalWorldPages}
                  onClick={() => setWorldPage(p => Math.min(totalWorldPages, p + 1))}
                  className="px-2 py-1 border border-[#CBD5E1] bg-white disabled:opacity-40 hover:bg-slate-50 cursor-pointer flex items-center"
                >
                  {isFr ? 'Suivant' : 'Next'}
                  <ChevronRight className="w-3 h-3 ml-1" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: SYNTHESIZED MASTER PROMPT & LIVE OUTPUT (5 cols) */}
        <div className="lg:col-span-5 p-4 sm:p-6 bg-[#F8FAFC] space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            {/* SYNTHESIS BANNER */}
            <div className="border border-[#CBD5E1] bg-white p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                <span className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>{isFr ? 'Synthèse du Monde 3D' : '3D World Synthesis'}</span>
                </span>
                <span className="font-mono text-[10px] font-bold text-[#64748B]">
                  {synthesizedResult.worldSignature}
                </span>
              </div>

              <div className="text-xs font-bold text-[#0F172A] leading-relaxed">
                {isFr ? synthesizedResult.synthesizedSummaryFr : synthesizedResult.synthesizedSummaryEn}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 text-[10px] text-[#64748B]">
                <div className="border border-[#F1F5F9] p-1.5 bg-[#F8FAFC]">
                  <span className="block font-bold text-[#0F172A] uppercase text-[9px]">01. Cosmo</span>
                  <span className="truncate block">{selection.cosmologieSubFamily.title}</span>
                </div>
                <div className="border border-[#F1F5F9] p-1.5 bg-[#F8FAFC]">
                  <span className="block font-bold text-[#0F172A] uppercase text-[9px]">02. Ancrage</span>
                  <span className="truncate block">{selection.ancrageSubFamily.title}</span>
                </div>
                <div className="border border-[#F1F5F9] p-1.5 bg-[#F8FAFC]">
                  <span className="block font-bold text-[#0F172A] uppercase text-[9px]">03. Paradigme</span>
                  <span className="truncate block">{selection.paradigmeSubFamily.title}</span>
                </div>
                <div className="border border-[#F1F5F9] p-1.5 bg-[#F8FAFC]">
                  <span className="block font-bold text-[#0F172A] uppercase text-[9px]">04. Échelle</span>
                  <span className="truncate block">{selection.echelleSubFamily.title}</span>
                </div>
              </div>
            </div>

            {/* FULL MASTER PROMPT DISPLAY */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-[#475569] uppercase flex items-center space-x-1">
                  <span>{isFr ? 'Master Prompt de Worldbuilding (Prêt pour Moteur 3D & IA)' : 'Master Worldbuilding Prompt (Ready for 3D & AI)'}</span>
                </label>
                <span className="text-[9px] text-[#64748B]">
                  {synthesizedResult.fullMasterPrompt.length} {isFr ? 'caractères' : 'characters'}
                </span>
              </div>

              <div className="relative">
                <textarea
                  readOnly
                  value={synthesizedResult.fullMasterPrompt}
                  rows={14}
                  className="w-full border border-[#CBD5E1] bg-white p-3 font-mono text-[11px] leading-relaxed text-[#0F172A] outline-none resize-none selection:bg-[#2563EB] selection:text-white"
                />
              </div>
            </div>
          </div>

          {/* BOTTOM ACTIONS BAR */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-2">
            <button
              onClick={handleCopyPrompt}
              className="w-full sm:flex-1 py-2.5 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer shadow-sm transition-all"
            >
              {copiedPrompt ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedPrompt ? (isFr ? 'Copié !' : 'Copied!') : (isFr ? 'Copier le Master Prompt' : 'Copy Master Prompt')}</span>
            </button>

            <button
              onClick={handleExportJson}
              className="w-full sm:w-auto py-2.5 px-4 bg-white hover:bg-slate-100 text-[#0F172A] border border-[#CBD5E1] text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 cursor-pointer shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{isFr ? 'Exporter JSON' : 'Export JSON'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
