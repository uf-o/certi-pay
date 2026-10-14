import React, { useState, useMemo, useEffect } from 'react';
import {
  Users,
  Sparkles,
  Copy,
  Check,
  Download,
  Search,
  SlidersHorizontal,
  Atom,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  Info,
  UserCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import { dailyKaizen } from '../../lib/dailyKaizenEngine.js';
import {
  CERTIFIED_CHARACTERS_TAXONOMY,
  CharacterRoot,
  CharacterArchetypeItem,
  CharacterCustomParameters,
  DEFAULT_CHARACTER_PARAMS,
  generateSynthesizedCharacterMasterPrompt
} from '../../data/certifiedCharactersTaxonomy.js';

export const CertifiedCharathequePage: React.FC = () => {
  const { language, addToast } = useApp();
  const isFr = language === 'fr';

  // Active root tab among the 4 character roots (Humanite, Biomimicry, Monocoque, Architectural)
  const [activeRootId, setActiveRootId] = useState<CharacterRoot['id']>('humanite');

  // Currently selected character archetype
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterArchetypeItem>(
    () => CERTIFIED_CHARACTERS_TAXONOMY[0].subCategories[0].families[0].characters[0]
  );

  // Custom fine-tuning parameters
  const [characterParams, setCharacterParams] = useState<CharacterCustomParameters>(DEFAULT_CHARACTER_PARAMS);

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');

  // UI state for copy
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [showParametersDrawer, setShowParametersDrawer] = useState(false);

  // Active root object
  const activeRoot = useMemo(() => {
    return CERTIFIED_CHARACTERS_TAXONOMY.find(r => r.id === activeRootId) || CERTIFIED_CHARACTERS_TAXONOMY[0];
  }, [activeRootId]);

  // Filtered sub-categories based on search
  const filteredSubCategories = useMemo(() => {
    if (!searchQuery.trim()) return activeRoot.subCategories;
    const q = searchQuery.toLowerCase();
    return activeRoot.subCategories
      .map(subCat => {
        const matchingFamilies = subCat.families
          .map(fam => {
            const matchingChars = fam.characters.filter(
              c =>
                c.title.toLowerCase().includes(q) ||
                c.titleEn.toLowerCase().includes(q) ||
                c.description.toLowerCase().includes(q) ||
                c.behaviorAndRole.toLowerCase().includes(q) ||
                c.morphology.toLowerCase().includes(q)
            );
            if (
              fam.title.toLowerCase().includes(q) ||
              fam.titleEn.toLowerCase().includes(q) ||
              matchingChars.length > 0
            ) {
              return {
                ...fam,
                characters: matchingChars.length > 0 ? matchingChars : fam.characters
              };
            }
            return null;
          })
          .filter(Boolean) as typeof subCat.families;

        if (matchingFamilies.length > 0 || subCat.title.toLowerCase().includes(q)) {
          return {
            ...subCat,
            families: matchingFamilies
          };
        }
        return null;
      })
      .filter(Boolean) as typeof activeRoot.subCategories;
  }, [activeRoot, searchQuery]);

  // Master Prompt computation with daily Kaizen ML refinement
  const promptSynthesis = useMemo(() => {
    const raw = generateSynthesizedCharacterMasterPrompt(selectedCharacter, activeRoot, characterParams);
    return {
      ...raw,
      fullMasterPrompt: dailyKaizen.refineCharacterPrompt(raw.fullMasterPrompt)
    };
  }, [selectedCharacter, activeRoot, characterParams]);

  // Pagination for subcategories & archetypes list
  const [characterPage, setCharacterPage] = useState(1);
  const CHAR_SUBCATS_PER_PAGE = 2;
  const totalCharacterPages = Math.max(1, Math.ceil(filteredSubCategories.length / CHAR_SUBCATS_PER_PAGE));
  const paginatedCharacterSubCategories = useMemo(() => {
    const start = (characterPage - 1) * CHAR_SUBCATS_PER_PAGE;
    return filteredSubCategories.slice(start, start + CHAR_SUBCATS_PER_PAGE);
  }, [filteredSubCategories, characterPage]);

  useEffect(() => {
    setCharacterPage(1);
  }, [activeRootId, searchQuery]);

  // Total count of archetypes across all 4 roots
  const totalArchetypesCount = useMemo(() => {
    return CERTIFIED_CHARACTERS_TAXONOMY.reduce((acc, root) => {
      return acc + root.subCategories.reduce((subAcc, sub) => {
        return subAcc + sub.families.reduce((famAcc, fam) => famAcc + fam.characters.length, 0);
      }, 0);
    }, 0);
  }, []);

  // Quick Archetype Selector
  const selectArchetypeById = (rootId: CharacterRoot['id'], charId: string) => {
    const root = CERTIFIED_CHARACTERS_TAXONOMY.find(r => r.id === rootId);
    if (!root) return;
    for (const sub of root.subCategories) {
      for (const fam of sub.families) {
        const found = fam.characters.find(c => c.id === charId);
        if (found) {
          setActiveRootId(rootId);
          setSelectedCharacter(found);
          addToast('success', isFr ? 'Personnage Sélectionné' : 'Character Selected', found.title);
          return;
        }
      }
    }
  };

  // Copy Master Prompt
  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptSynthesis.fullMasterPrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
      addToast(
        'success',
        isFr ? 'Master Prompt Personnage Copié !' : 'Character Master Prompt Copied!',
        promptSynthesis.characterSignature
      );
    } catch {
      addToast('error', 'Erreur de copie', 'Impossible de copier le prompt dans le presse-papier.');
    }
  };

  // Export JSON
  const handleExportJson = () => {
    const payload = {
      signature: promptSynthesis.characterSignature,
      exportedAt: new Date().toISOString(),
      characterRoot: {
        id: activeRoot.id,
        code: activeRoot.code,
        title: activeRoot.title
      },
      characterArchetype: selectedCharacter,
      customParameters: characterParams,
      masterPrompt: promptSynthesis.fullMasterPrompt
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${promptSynthesis.characterSignature.toLowerCase()}.json`;
    link.click();
    URL.revokeObjectURL(url);

    addToast('success', isFr ? 'Personnage exporté' : 'Character Exported', `${promptSynthesis.characterSignature}.json`);
  };

  return (
    <section className="bg-white border border-[#CBD5E1] shadow-xs font-mono text-[#0F172A] space-y-0">
      {/* HEADER SECTION */}
      <header className="p-5 sm:p-6 border-b border-[#E2E8F0] bg-white flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] flex items-center justify-center shrink-0 shadow-2xs">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-display font-black uppercase text-base sm:text-lg tracking-tight text-[#0F172A]">
                Charathèque // 3D Characters Engine
              </span>
              <OfficialCertificationBadge size="xs" />
              <span className="px-1.5 py-0.2 bg-[#2563EB] text-white text-[9px] font-black uppercase tracking-widest">
                4 ROOTS • {totalArchetypesCount}+ ARCHÉTYPES 3D
              </span>
            </div>
            <p className="text-[11px] text-[#64748B] mt-0.5 max-w-2xl leading-relaxed">
              {isFr
                ? "Humanité 2126 + Biomimicry + Monocoque + Architectural = Master Prompt 3D de Personnage Beyond 2126."
                : "Humanity 2126 + Biomimicry + Monocoque + Architectural = Beyond 2126 3D Character Master Prompt."}
            </p>
          </div>
        </div>

        {/* TOP ACTIONS */}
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
            <span>{isFr ? 'Paramètres Morphologiques' : 'Morphology Tuning'}</span>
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
            {copiedPrompt ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedPrompt ? (isFr ? 'Copié !' : 'Copied!') : (isFr ? 'Copier Master Prompt' : 'Copy Master Prompt')}</span>
          </button>
        </div>
      </header>

      {/* QUICK ARCHETYPES BAR */}
      <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-[10px]">
        <div className="flex items-center space-x-1.5 text-[#64748B] font-bold uppercase">
          <Atom className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>{isFr ? 'Archétypes en vue :' : 'Featured Archetypes:'}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => selectArchetypeById('humanite', 'cyborg-explorateur-spatial')}
            className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-[#CBD5E1] text-[#0F172A] font-bold uppercase tracking-wider cursor-pointer"
          >
            🧑‍🚀 {isFr ? 'Scout Spatial 2126' : 'Space Scout 2126'}
          </button>
          <button
            onClick={() => selectArchetypeById('humanite', 'androide-diplomate-sovereign')}
            className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-[#CBD5E1] text-[#0F172A] font-bold uppercase tracking-wider cursor-pointer"
          >
            👑 {isFr ? 'Androïde Diplomate' : 'Synthetic Envoy'}
          </button>
          <button
            onClick={() => selectArchetypeById('biomimicry', 'panthere-spectrale-bio')}
            className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-[#CBD5E1] text-[#0F172A] font-bold uppercase tracking-wider cursor-pointer"
          >
            🐆 {isFr ? 'Panthère Furtive' : 'Stealth Biopanther'}
          </button>
          <button
            onClick={() => selectArchetypeById('biomimicry', 'dragon-stellaire-monocoque')}
            className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-[#CBD5E1] text-[#0F172A] font-bold uppercase tracking-wider cursor-pointer"
          >
            🐉 {isFr ? 'Dragon Nano-Céramique' : 'Stellar Dragon'}
          </button>
          <button
            onClick={() => selectArchetypeById('monocoque', 'monolithe-calcul-mobile')}
            className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-[#CBD5E1] text-[#0F172A] font-bold uppercase tracking-wider cursor-pointer"
          >
            🔮 {isFr ? 'Monolithe IA Aethel' : 'Sentient Monolith'}
          </button>
          <button
            onClick={() => selectArchetypeById('architectural', 'titan-constructeur-orion')}
            className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-[#CBD5E1] text-[#0F172A] font-bold uppercase tracking-wider cursor-pointer"
          >
            🦾 {isFr ? 'Titan Orion (85m)' : 'Orion Titan (85m)'}
          </button>
        </div>
      </div>

      {/* 4 ROOTS SELECTION STRIP */}
      <div className="bg-[#EFF6FF]/60 border-b border-[#BFDBFE] p-4">
        <div className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider mb-2 flex items-center justify-between">
          <span>{isFr ? 'Source Anatomique Fondamentale :' : 'Fundamental Anatomical Root:'}</span>
          <span className="font-mono text-[#0F172A] font-bold">{promptSynthesis.characterSignature}</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {CERTIFIED_CHARACTERS_TAXONOMY.map(root => {
            const isActive = activeRootId === root.id;
            return (
              <button
                key={root.id}
                onClick={() => {
                  setActiveRootId(root.id);
                  const firstChar = root.subCategories[0]?.families[0]?.characters[0];
                  if (firstChar) setSelectedCharacter(firstChar);
                }}
                className={`p-3 text-left border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-xs'
                    : 'bg-white hover:bg-slate-50 border-[#CBD5E1]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono font-black uppercase mb-1">
                  <span className="text-[#2563EB]">{root.number} // {root.code}</span>
                  {isActive && <span className="px-1 py-0.2 bg-[#2563EB] text-white text-[7px] font-black uppercase">ACTIF</span>}
                </div>
                <div className="font-display font-black text-xs uppercase text-[#0F172A] line-clamp-1">
                  {root.title}
                </div>
                <div className="text-[9px] text-[#64748B] line-clamp-1 mt-0.5">
                  {root.coreQuestion}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* PARAMETERS FINE-TUNING DRAWER */}
      {showParametersDrawer && (
        <div className="p-4 sm:p-5 bg-[#F8FAFC] border-b border-[#CBD5E1] space-y-3 animate-in fade-in duration-150">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
            <span className="text-xs font-black uppercase text-[#2563EB] flex items-center space-x-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{isFr ? 'Paramètres Morphologiques Personnalisés' : 'Custom Morphology & Dermal Parameters'}</span>
            </span>
            <button
              onClick={() => setCharacterParams(DEFAULT_CHARACTER_PARAMS)}
              className="text-[10px] text-[#64748B] hover:text-[#0F172A] underline cursor-pointer"
            >
              {isFr ? 'Réinitialiser aux valeurs par défaut' : 'Reset defaults'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="block text-[9px] font-bold text-[#475569] uppercase mb-1">
                {isFr ? 'Morphologie & Stature' : 'Morphology & Build'}
              </label>
              <input
                type="text"
                value={characterParams.bodyMorphology}
                onChange={e => setCharacterParams(prev => ({ ...prev, bodyMorphology: e.target.value }))}
                className="w-full bg-white border border-[#CBD5E1] p-2 text-xs font-mono outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-[9px] font-bold text-[#475569] uppercase mb-1">
                {isFr ? 'Peau / Carapace / Matériau' : 'Skin / Carapace / Finish'}
              </label>
              <input
                type="text"
                value={characterParams.skinOrCarapaceFinish}
                onChange={e => setCharacterParams(prev => ({ ...prev, skinOrCarapaceFinish: e.target.value }))}
                className="w-full bg-white border border-[#CBD5E1] p-2 text-xs font-mono outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-[9px] font-bold text-[#475569] uppercase mb-1">
                {isFr ? 'Visage / Capteurs / Regard' : 'Facial & Sensor Matrix'}
              </label>
              <input
                type="text"
                value={characterParams.facialOrSensorFeatures}
                onChange={e => setCharacterParams(prev => ({ ...prev, facialOrSensorFeatures: e.target.value }))}
                className="w-full bg-white border border-[#CBD5E1] p-2 text-xs font-mono outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-[9px] font-bold text-[#475569] uppercase mb-1">
                {isFr ? 'Posture & Action' : 'Pose & Action'}
              </label>
              <input
                type="text"
                value={characterParams.poseAndAction}
                onChange={e => setCharacterParams(prev => ({ ...prev, poseAndAction: e.target.value }))}
                className="w-full bg-white border border-[#CBD5E1] p-2 text-xs font-mono outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>
        </div>
      )}

      {/* MAIN TWO-COLUMN SPLIT: LEFT CHARACTERS LIST / RIGHT MASTER PROMPT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
        {/* LEFT COLUMN: ARCHETYPES CATALOG (7 cols) */}
        <div className="lg:col-span-7 border-r border-[#E2E8F0] p-4 sm:p-6 space-y-4">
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

          <div className="space-y-4 max-h-[580px] overflow-y-auto pr-1">
            {filteredSubCategories.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#64748B] border border-dashed border-[#CBD5E1]">
                {isFr ? 'Aucun personnage ne correspond à votre recherche.' : 'No matching character found.'}
              </div>
            ) : (
              paginatedCharacterSubCategories.map(subCat => (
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
                            {family.characters.length} {isFr ? 'archétypes' : 'archetypes'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {family.characters.map(char => {
                            const isSelected = selectedCharacter.id === char.id;
                            return (
                              <div
                                key={char.id}
                                onClick={() => setSelectedCharacter(char)}
                                className={`p-3 border transition-all cursor-pointer text-left ${
                                  isSelected
                                    ? 'bg-[#EFF6FF] border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-xs'
                                    : 'bg-white hover:bg-[#F8FAFC] border-[#CBD5E1]'
                                }`}
                              >
                                <div className="flex items-center justify-between mb-1">
                                  <span className="font-black text-xs text-[#0F172A] line-clamp-1">
                                    {char.title}
                                  </span>
                                  {isSelected && (
                                    <span className="px-1.5 py-0.2 bg-[#2563EB] text-white text-[8px] font-black uppercase shrink-0 ml-1">
                                      {isFr ? 'SÉLECTIONNÉ' : 'SELECTED'}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[10px] text-[#64748B] line-clamp-2 leading-relaxed">
                                  {char.description}
                                </p>
                                <div className="mt-2 text-[9px] font-mono text-[#2563EB]">
                                  {char.scaleHeight}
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

          {/* CHARATHEQUE PAGINATION CONTROLS */}
          {totalCharacterPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3 text-[10px] font-mono">
              <span className="text-[#64748B]">
                {isFr
                  ? `Catégories ${((characterPage - 1) * CHAR_SUBCATS_PER_PAGE) + 1}–${Math.min(characterPage * CHAR_SUBCATS_PER_PAGE, filteredSubCategories.length)} sur ${filteredSubCategories.length}`
                  : `Categories ${((characterPage - 1) * CHAR_SUBCATS_PER_PAGE) + 1}–${Math.min(characterPage * CHAR_SUBCATS_PER_PAGE, filteredSubCategories.length)} of ${filteredSubCategories.length}`}
              </span>
              <div className="flex items-center space-x-1">
                <button
                  type="button"
                  disabled={characterPage === 1}
                  onClick={() => setCharacterPage(p => Math.max(1, p - 1))}
                  className="px-2 py-1 border border-[#CBD5E1] bg-white disabled:opacity-40 hover:bg-slate-50 cursor-pointer flex items-center"
                >
                  <ChevronLeft className="w-3 h-3 mr-1" />
                  {isFr ? 'Précédent' : 'Prev'}
                </button>
                <span className="px-2 font-bold text-[#0F172A]">{characterPage} / {totalCharacterPages}</span>
                <button
                  type="button"
                  disabled={characterPage === totalCharacterPages}
                  onClick={() => setCharacterPage(p => Math.min(totalCharacterPages, p + 1))}
                  className="px-2 py-1 border border-[#CBD5E1] bg-white disabled:opacity-40 hover:bg-slate-50 cursor-pointer flex items-center"
                >
                  {isFr ? 'Suivant' : 'Next'}
                  <ChevronRight className="w-3 h-3 ml-1" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: SYNTHESIZED CHARACTER MASTER PROMPT (5 cols) */}
        <div className="lg:col-span-5 p-4 sm:p-6 bg-[#F8FAFC] space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            {/* CHARACTER IDENTITY CARD */}
            <div className="border border-[#CBD5E1] bg-white p-4 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                <span className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>{isFr ? 'Fiche Personnage 3D' : '3D Character Blueprint'}</span>
                </span>
                <span className="font-mono text-[10px] font-bold text-[#64748B]">
                  {promptSynthesis.characterSignature}
                </span>
              </div>

              <div>
                <h3 className="font-display font-black text-sm uppercase text-[#0F172A]">
                  {selectedCharacter.title}
                </h3>
                <div className="text-[10px] font-bold text-[#64748B]">
                  {selectedCharacter.titleEn}
                </div>
              </div>

              <p className="text-[11px] text-[#334155] leading-relaxed">
                {selectedCharacter.description}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1 text-[10px]">
                <div className="border border-[#F1F5F9] p-2 bg-[#F8FAFC]">
                  <span className="block font-bold text-[#0F172A] uppercase text-[9px]">Stature & Échelle</span>
                  <span className="text-[#64748B] line-clamp-1">{selectedCharacter.scaleHeight}</span>
                </div>
                <div className="border border-[#F1F5F9] p-2 bg-[#F8FAFC]">
                  <span className="block font-bold text-[#0F172A] uppercase text-[9px]">Rôle & Fonction</span>
                  <span className="text-[#64748B] line-clamp-1">{selectedCharacter.behaviorAndRole}</span>
                </div>
              </div>
            </div>

            {/* FULL MASTER PROMPT DISPLAY */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-[#475569] uppercase">
                  {isFr ? 'Master Prompt de Personnage 3D' : '3D Character Master Prompt'}
                </label>
                <span className="text-[9px] text-[#64748B]">
                  {promptSynthesis.fullMasterPrompt.length} {isFr ? 'caractères' : 'chars'}
                </span>
              </div>

              <textarea
                readOnly
                value={promptSynthesis.fullMasterPrompt}
                rows={14}
                className="w-full border border-[#CBD5E1] bg-white p-3 font-mono text-[11px] leading-relaxed text-[#0F172A] outline-none resize-none selection:bg-[#2563EB] selection:text-white"
              />
            </div>
          </div>

          {/* BOTTOM ACTIONS BAR */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-2">
            <button
              onClick={handleCopyPrompt}
              className="w-full sm:flex-1 py-2.5 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer shadow-sm transition-all"
            >
              {copiedPrompt ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedPrompt ? (isFr ? 'Copié !' : 'Copied!') : (isFr ? 'Copier Master Prompt Personnage' : 'Copy Character Master Prompt')}</span>
            </button>

            <button
              onClick={handleExportJson}
              className="w-full sm:w-auto py-2.5 px-4 bg-white hover:bg-slate-100 text-[#0F172A] border border-[#CBD5E1] text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 cursor-pointer shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>JSON</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
