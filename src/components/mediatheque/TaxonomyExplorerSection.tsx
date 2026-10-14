import React, { useState, useMemo } from 'react';
import {
  UNIVERSAL_TAXONOMY_2126,
  TaxonomySubCategory,
  searchTaxonomyItems
} from '../../data/universalTaxonomy2126.js';
import {
  Search,
  BookOpen,
  Boxes,
  Sparkles,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Filter,
  CheckCircle2,
  Download
} from 'lucide-react';

interface TaxonomyExplorerSectionProps {
  onSelectConcept: (conceptName: string, subCategory: TaxonomySubCategory) => void;
}

export const TaxonomyExplorerSection: React.FC<TaxonomyExplorerSectionProps> = ({
  onSelectConcept
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [expandedSubCatId, setExpandedSubCatId] = useState<string | null>(null);
  const [isSectionOpen, setIsSectionOpen] = useState<boolean>(true);

  const filteredSubCategories = useMemo(() => {
    let list = UNIVERSAL_TAXONOMY_2126;

    if (activeCategoryFilter !== 'all') {
      list = list.filter((s) => s.categoryId === activeCategoryFilter);
    }

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      list = list.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.titleEn.toLowerCase().includes(q) ||
          s.code.includes(q) ||
          s.items.some((i) => i.toLowerCase().includes(q))
      );
    }

    return list;
  }, [searchTerm, activeCategoryFilter]);

  const totalItemCount = useMemo(() => {
    return UNIVERSAL_TAXONOMY_2126.reduce((acc, sub) => acc + sub.items.length, 0);
  }, []);

  const handleExportTaxonomyJson = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(UNIVERSAL_TAXONOMY_2126, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'beyond_2126_universal_taxonomy_71_subcategories.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div
      id="beyond-universal-taxonomy-section"
      className="bg-white border border-[#CBD5E1] p-5 shadow-xs space-y-4 font-mono text-[#0F172A]"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] flex items-center justify-center font-black text-xs">
            71
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-sm uppercase tracking-tight text-[#0F172A]">
                TAXONOMIE UNIVERSELLE BEYOND 2126
              </span>
              <span className="px-1.5 py-0.2 bg-[#2563EB] text-white text-[9px] font-bold uppercase tracking-wider">
                71 SOUS-CATÉGORIES
              </span>
            </div>
            <p className="text-[10px] text-[#64748B] mt-0.5">
              Recensement exhaustif de ~{totalItemCount} groupes d'assets (Monocoque, Humanité, Biomimicry, Architectural).
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExportTaxonomyJson}
            className="px-2.5 py-1.5 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#334155] hover:text-[#0F172A] text-[10px] font-bold uppercase flex items-center gap-1.5 cursor-pointer"
            title="Exporter l'arbre complet de la Taxonomie en JSON"
          >
            <Download className="w-3 h-3 text-[#2563EB]" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={() => setIsSectionOpen(!isSectionOpen)}
            className="px-2.5 py-1.5 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] text-[10px] font-black uppercase flex items-center gap-1 cursor-pointer"
          >
            <span>{isSectionOpen ? 'Réduire' : 'Déplier'}</span>
            {isSectionOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {isSectionOpen && (
        <>
          {/* Filter Bar & Search */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5">
            {/* 4 Overarching Category Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
              {[
                { id: 'all', label: 'Toutes (71)' },
                { id: 'objets', label: '1. Monocoque (20)' },
                { id: 'personnages', label: '2. Humanité (14)' },
                { id: 'animaux', label: '3. Biomimicry (17)' },
                { id: 'paysages', label: '4. Architectural (20)' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategoryFilter(tab.id)}
                  className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase whitespace-nowrap transition-colors cursor-pointer border ${
                    activeCategoryFilter === tab.id
                      ? 'bg-[#2563EB] text-white border-[#2563EB]'
                      : 'bg-white hover:bg-slate-100 text-[#475569] border-[#CBD5E1]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Live Search Input */}
            <div className="relative w-full md:w-64">
              <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Rechercher un asset (ex: hoverbike, drone, raie)..."
                className="w-full pl-8 pr-3 py-1.5 text-[11px] bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          {/* Subcategories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 max-h-[520px] overflow-y-auto pr-1">
            {filteredSubCategories.map((sub) => {
              const isExpanded = expandedSubCatId === sub.id;
              return (
                <div
                  key={sub.id}
                  className={`border transition-all flex flex-col justify-between ${
                    isExpanded
                      ? 'border-[#2563EB] bg-[#F8FAFC]'
                      : 'border-[#CBD5E1] bg-white hover:border-[#94A3B8]'
                  }`}
                >
                  {/* Card Header */}
                  <div className="p-3">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="px-1.5 py-0.2 bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/40 text-[9px] font-black">
                          {sub.code}
                        </span>
                        <span className="text-[9px] font-bold text-[#64748B] uppercase">
                          {sub.categoryTitle}
                        </span>
                      </div>
                      <span className="text-[9px] text-[#64748B]">
                        {sub.items.length} groupes
                      </span>
                    </div>

                    <h4 className="font-display font-black text-xs uppercase text-[#0F172A]">
                      {sub.title}
                    </h4>
                    <p className="text-[10px] text-[#475569] italic">
                      {sub.titleEn}
                    </p>

                    <p className="text-[9px] text-[#2563EB] mt-1 line-clamp-1">
                      Règle: {sub.rules}
                    </p>
                  </div>

                  {/* Asset List Preview / Expanded */}
                  <div className="px-3 pb-3 pt-1 border-t border-[#E2E8F0]/70 space-y-1.5">
                    <div className="text-[10px] text-[#334155] leading-relaxed">
                      {isExpanded ? (
                        <ul className="space-y-1 pl-2 border-l-2 border-[#2563EB]/40 my-1.5">
                          {sub.items.map((item, idx) => (
                            <li
                              key={idx}
                              onClick={() => onSelectConcept(item, sub)}
                              className="text-[10px] hover:text-[#2563EB] hover:underline cursor-pointer flex items-center justify-between group"
                              title="Cliquer pour charger ce concept dans le sculpteur 3D"
                            >
                              <span>• {item}</span>
                              <Sparkles className="w-2.5 h-2.5 text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity" />
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="line-clamp-2 text-[10px] text-[#64748B]">
                          {sub.items.join(' • ')}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1 text-[9px]">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSubCatId(isExpanded ? null : sub.id)
                        }
                        className="text-[#2563EB] hover:underline font-bold cursor-pointer"
                      >
                        {isExpanded ? 'Moins de détails' : `Voir les ${sub.items.length} groupes ↓`}
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectConcept(sub.title, sub)}
                        className="px-2 py-0.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold uppercase flex items-center gap-1 cursor-pointer"
                      >
                        <span>Sculpter</span>
                        <ArrowRight className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
