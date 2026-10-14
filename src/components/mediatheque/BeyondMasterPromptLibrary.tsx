import React, { useEffect, useMemo, useState } from 'react';
import { UNIVERSAL_TAXONOMY_2126, TaxonomySubCategory } from '../../data/universalTaxonomy2126.js';
import { useApp } from '../../context/AppContext.js';
import { db, getStorage } from '../../lib/firebase.js';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Copy, Check, Upload, Trash2, FileText, Image as ImageIcon, Search } from 'lucide-react';

type AssetRecord = {
  id: string;
  categoryId: string;
  subCategoryId: string;
  name: string;
  prompt: string;
  imageUrls: string[];
  updatedAt: string;
};

const CATEGORY_META: Record<string, { name: string; nameEn: string; template: string }> = {
  objets: {
    name: 'MONOCOQUE // 01',
    nameEn: 'MONOCOQUE // 01',
    template: 'A futuristic [OBJECT] concept from NEURALRAGA BEYOND 2126 - MONOCOQUE series, single-shell biomorphic organic sculpture, seamless monocoque construction with zero bolts or joints, material: matte off-white nano-silk ceramic #F5F5F3 with dark graphite inner core #2B2E33, large functional negative-space voids, hubless levitating topology, ultra-thin integrated cyan LED #7BEFFF strip embedded inside the shell, soft-touch ceramic surface with clearcoat, studio white background, soft diffused product lighting, Apple 2126 industrial design sheet, ultra-detailed, 8k, photorealistic. Apply the sub-category design rules: [RULES].'
  },
  personnages: {
    name: 'HUMANITÉ 2126 // 02',
    nameEn: 'HUMANITY 2126 // 02',
    template: 'A futuristic [OBJECT] concept from NEURALRAGA BEYOND 2126 - HUMANITY 2126 series, human-centric ergonomic biomorphic design, seamless second-skin construction that conforms to the human body, material: soft matte bone-white bio-polymer with translucent flesh-tone inner membrane, brain-sync direct link interface with no visible buttons, adaptive morpho-structure that reshapes to the user, integrated warm white biolight glow, zero seams, self-healing nano-skin, studio light-grey background, soft diffused lighting, product design sheet, ultra-detailed, 8k, photorealistic, Apple 2126. Apply the sub-category design rules: [RULES].'
  },
  animaux: {
    name: 'BIOMIMICRY // 03',
    nameEn: 'BIOMIMICRY // 03',
    template: 'A futuristic [OBJECT] concept from NEURALRAGA BEYOND 2126 - BIOMIMICRY series, bio-inspired articulated nano-organism sculpture, segmented white ceramic exoskeleton with polished chrome quantum joints where appropriate, variable propulsion filaments like living flagella, organic living mechanism, material: pearl-white bio-ceramic with liquid chrome details, quantum sensory array with violet iris glow, self-repairing surface, microscopic detail, floating on a white void, scientific product sheet with macro detail insets, ultra-detailed, 8k, photorealistic, Apple meets nature 2126. Apply the sub-category design rules: [RULES].'
  },
  paysages: {
    name: 'ARCHITECTURAL // 04',
    nameEn: 'ARCHITECTURAL // 04',
    template: 'A futuristic [OBJECT] concept from NEURALRAGA BEYOND 2126 - ARCHITECTURAL series, monumental monocoque architecture, seamless white nano-silk shell or terrain architecture as appropriate, adaptive structure that breathes, large panoramic dark-tinted canopy where appropriate, material: massive off-white ceramic composite with glowing lavender-purple underside #9D7CFF, anti-gravity field propulsion where appropriate with no visible engines, isolated on a light-grey void with soft atmospheric haze, architectural product sheet with front/side/rear/top orthographic views, ultra-detailed, 8k, photorealistic, Apple 2126 megastructure. Apply the sub-category design rules: [RULES].'
  }
};

const splitExhaustiveItems = (items: string[]) => {
  const result: string[] = [];
  for (const raw of items) {
    let current = '';
    let depth = 0;
    for (const char of raw) {
      if (char === '(') depth++;
      if (char === ')') depth = Math.max(0, depth - 1);
      if (char === ',' && depth === 0) {
        if (current.trim()) result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    if (current.trim()) result.push(current.trim());
  }
  return result;
};

const slugify = (value: string) =>
  value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const makePrompt = (sub: TaxonomySubCategory, objectName: string) =>
  CATEGORY_META[sub.categoryId].template.replace('[OBJECT]', objectName).replace('[RULES]', sub.rules);

const recordKey = (subId: string, objectName: string) => `beyond2126_${subId}_${slugify(objectName)}`;

interface BeyondMasterPromptLibraryProps { onSelectObject?: (objectName: string, subCategory: TaxonomySubCategory) => void; }

export const BeyondMasterPromptLibrary: React.FC<BeyondMasterPromptLibraryProps> = ({ onSelectObject }) => {
  const { currentUser, language } = useApp() as any;
  const isFr = language !== 'en';
  const [categoryId, setCategoryId] = useState('objets');
  const [subId, setSubId] = useState('tax_1_1');
  const [objectName, setObjectName] = useState('');
  const [queryText, setQueryText] = useState('');
  const [copied, setCopied] = useState(false);
  const [record, setRecord] = useState<AssetRecord | null>(null);
  const [uploading, setUploading] = useState(false);
  const [loadingRecord, setLoadingRecord] = useState(false);

  const categories = useMemo(() => Array.from(new Map(UNIVERSAL_TAXONOMY_2126.map(s => [s.categoryId, s])).values()), []);
  const subCategories = useMemo(() => UNIVERSAL_TAXONOMY_2126.filter(s => s.categoryId === categoryId), [categoryId]);
  const selectedSub = useMemo(() => UNIVERSAL_TAXONOMY_2126.find(s => s.id === subId) || subCategories[0], [subId, subCategories]);
  const objects = useMemo(() => selectedSub ? splitExhaustiveItems(selectedSub.items) : [], [selectedSub]);
  const filteredObjects = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return q ? objects.filter(o => o.toLowerCase().includes(q)) : objects;
  }, [objects, queryText]);

  const selectObject = (object: string) => {
    setObjectName(object);
    if (selectedSub) onSelectObject?.(object, selectedSub);
  };

  const selectSub = (nextSubId: string) => {
    setSubId(nextSubId);
    const nextSub = UNIVERSAL_TAXONOMY_2126.find(s => s.id === nextSubId);
    const nextObjects = nextSub ? splitExhaustiveItems(nextSub.items) : [];
    setObjectName(nextObjects[0] || '');
    setQueryText('');
  };

  const selectCategory = (nextCategory: string) => {
    setCategoryId(nextCategory);
    const nextSub = UNIVERSAL_TAXONOMY_2126.find(s => s.categoryId === nextCategory);
    setSubId(nextSub?.id || '');
    setObjectName(nextSub ? splitExhaustiveItems(nextSub.items)[0] || '' : '');
    setQueryText('');
  };

  useEffect(() => {
    if (!objectName && objects[0]) setObjectName(objects[0]);
  }, [objects, objectName]);

  const prompt = selectedSub && objectName ? makePrompt(selectedSub, objectName) : '';
  const assetId = selectedSub && objectName ? recordKey(selectedSub.id, objectName) : '';

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      if (!assetId) return;
      setLoadingRecord(true);
      setRecord(null);
      try {
        const snap = await getDoc(doc(db, 'certified_beyond2126_assets', assetId));
        if (!cancelled && snap.exists()) setRecord(snap.data() as AssetRecord);
      } catch (_) {
        // Firestore can be unavailable on free quota; local IndexedDB remains the fallback.
      }
      try {
        const raw = localStorage.getItem(assetId);
        if (!cancelled && raw) {
          const local = JSON.parse(raw) as AssetRecord;
          setRecord(prev => prev || local);
        }
      } catch (_) {}
      if (!cancelled) setLoadingRecord(false);
    };
    load();
    return () => { cancelled = true; };
  }, [assetId]);

  const copyPrompt = async () => {
    if (!prompt) return;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  const persistRecord = async (next: AssetRecord) => {
    setRecord(next);
    try { localStorage.setItem(next.id, JSON.stringify(next)); } catch (_) {}
    try {
      await setDoc(doc(db, 'certified_beyond2126_assets', next.id), next, { merge: true });
    } catch (_) {}
  };

  const handleUpload = async (files: FileList | null) => {
    if (!files || !assetId || !selectedSub || !objectName) return;
    setUploading(true);
    const urls = [...(record?.imageUrls || [])];
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue;
      try {
        const storage = getStorage();
        const safeUser = currentUser?.id || 'guest';
        const storageRef = ref(storage, `certified/beyond2126/${safeUser}/${assetId}/${Date.now()}-${slugify(file.name)}`);
        const snap = await uploadBytes(storageRef, file);
        urls.push(await getDownloadURL(snap.ref));
      } catch (_) {
        // Local data URL fallback keeps the documentation available even when Storage is unavailable.
        try {
          const dataUrl = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
          urls.push(dataUrl);
        } catch (_) {}
      }
    }
    await persistRecord({
      id: assetId,
      categoryId,
      subCategoryId: subId,
      name: objectName,
      prompt,
      imageUrls: urls,
      updatedAt: new Date().toISOString()
    });
    setUploading(false);
  };

  const removeImage = async (index: number) => {
    if (!record) return;
    const next = { ...record, imageUrls: record.imageUrls.filter((_, i) => i !== index), updatedAt: new Date().toISOString() };
    await persistRecord(next);
  };

  const totalAssets = useMemo(
    () => UNIVERSAL_TAXONOMY_2126.reduce((sum, s) => sum + splitExhaustiveItems(s.items).length, 0),
    []
  );

  return (
    <section id="beyond-master-prompt-library" className="bg-white border border-[#CBD5E1] shadow-sm space-y-5 p-5 sm:p-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <div className="text-[10px] font-mono font-black uppercase tracking-widest text-[#2563EB]">FORMULAIRE // MASTER PROMPT LIBRARY</div>
          <h2 className="text-2xl font-display font-black uppercase tracking-tight text-[#0F172A]">MÉDIATHÈQUE // 4 CATÉGORIES // 71 SOUS-CATÉGORIES</h2>
          <p className="text-xs font-mono text-[#64748B] mt-1">
            {totalAssets.toLocaleString()} entrées générables à partir de la taxonomie fournie. Sélectionnez une sous-catégorie puis l'objet exact.
          </p>
        </div>
        <div className="px-3 py-2 bg-[#EFF6FF] border border-[#2563EB] text-[10px] font-mono font-black text-[#2563EB] uppercase">
          {categories.length} CAT. // {UNIVERSAL_TAXONOMY_2126.length} SUB-CAT.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
        {categories.map(c => (
          <button key={c.categoryId} onClick={() => selectCategory(c.categoryId)}
            className={`text-left p-3 border font-mono ${categoryId === c.categoryId ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1]'}`}>
            <div className="text-[9px] uppercase tracking-widest">{CATEGORY_META[c.categoryId].name}</div>
            <div className="font-black text-sm mt-1">{c.categoryTitle}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4">
        <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-3 max-h-[520px] overflow-auto">
          <div className="text-[10px] font-mono font-black uppercase tracking-widest text-[#64748B] mb-2">71 SOUS-CATÉGORIES</div>
          <div className="space-y-1">
            {subCategories.map(s => (
              <button key={s.id} onClick={() => selectSub(s.id)}
                className={`w-full text-left px-2.5 py-2 border text-[10px] font-mono ${s.id === subId ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-white text-[#334155] border-[#E2E8F0] hover:border-[#2563EB]'}`}>
                <span className="font-black">{s.code}.</span> {isFr ? s.title : s.titleEn}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="border border-[#E2E8F0] p-3">
            <div className="flex flex-col sm:flex-row gap-2 justify-between">
              <div>
                <div className="text-[9px] font-mono font-black uppercase tracking-widest text-[#2563EB]">{selectedSub?.code} // {selectedSub?.categoryTitle}</div>
                <h3 className="text-lg font-display font-black uppercase text-[#0F172A]">{selectedSub ? (isFr ? selectedSub.title : selectedSub.titleEn) : ''}</h3>
                <p className="text-[10px] font-mono text-[#64748B] mt-1">RÈGLE : {selectedSub?.rules}</p>
              </div>
              <div className="relative shrink-0">
                <Search className="absolute left-2 top-2.5 w-3.5 h-3.5 text-[#94A3B8]" />
                <input value={queryText} onChange={e => setQueryText(e.target.value)} placeholder="Rechercher un objet..." className="pl-7 pr-2 py-2 border border-[#CBD5E1] bg-[#F8FAFC] text-[10px] font-mono w-52 focus:outline-none focus:border-[#2563EB]" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2 max-h-[430px] overflow-auto pr-1">
            {filteredObjects.map((object, index) => (
              <button key={`${object}-${index}`} onClick={() => selectObject(object)}
                className={`text-left p-3 border text-[10px] font-mono transition-all ${objectName === object ? 'bg-[#EFF6FF] border-[#2563EB] ring-1 ring-[#2563EB]/20' : 'bg-white border-[#E2E8F0] hover:border-[#2563EB]'}`}>
                <span className="text-[#2563EB] font-black mr-1">{String(index + 1).padStart(2, '0')}</span>{object}
              </button>
            ))}
          </div>

          <div className="border border-[#2563EB] bg-[#F8FAFC] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[9px] font-mono font-black uppercase tracking-widest text-[#2563EB]">OBJET SÉLECTIONNÉ</div>
                <h3 className="font-display font-black uppercase text-[#0F172A] mt-1">{objectName}</h3>
              </div>
              <button onClick={copyPrompt} className="px-3 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-[10px] uppercase tracking-wider flex items-center gap-1.5">
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'COPIÉ' : 'COPIER LE PROMPT MAÎTRE'}
              </button>
            </div>
            <textarea readOnly value={prompt} rows={8} className="w-full bg-white border border-[#CBD5E1] p-3 text-[11px] font-mono leading-relaxed text-[#0F172A]" />

            <div className="border-t border-[#E2E8F0] pt-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-[9px] font-mono font-black uppercase tracking-widest text-[#64748B]">DOCUMENTATION VISUELLE PERMANENTE</div>
                  <p className="text-[10px] font-mono text-[#64748B]">Uploadez une ou plusieurs images liées uniquement à cet objet. Elles seront rechargées à chaque sélection.</p>
                </div>
                <label className={`px-3 py-2 bg-[#0F172A] text-white font-mono font-black text-[10px] uppercase tracking-wider cursor-pointer flex items-center gap-1.5 ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
                  <Upload className="w-3.5 h-3.5" />
                  {uploading ? 'UPLOAD...' : 'AJOUTER DES IMAGES'}
                  <input type="file" accept="image/*" multiple className="hidden" onChange={e => handleUpload(e.target.files)} />
                </label>
              </div>

              {loadingRecord ? (
                <div className="py-6 text-center text-[10px] font-mono text-[#64748B]">CHARGEMENT DE LA DOCUMENTATION...</div>
              ) : record?.imageUrls?.length ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3">
                  {record.imageUrls.map((url, index) => (
                    <div key={`${url}-${index}`} className="relative border border-[#CBD5E1] bg-white group">
                      <img src={url} alt={objectName} className="w-full aspect-square object-cover" />
                      <button onClick={() => removeImage(index)} className="absolute top-1 right-1 p-1 bg-white/90 text-red-600 border border-red-200 opacity-0 group-hover:opacity-100 transition-opacity" title="Supprimer">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-3 border border-dashed border-[#CBD5E1] p-5 flex items-center gap-2 text-[10px] font-mono text-[#94A3B8]">
                  <ImageIcon className="w-4 h-4" /> AUCUNE IMAGE DOCUMENTAIRE POUR CET OBJET
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 text-[10px] font-mono text-[#64748B] border-t border-[#E2E8F0] pt-3">
        <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
        <span>Le générateur produit uniquement le prompt maître textuel : aucun rendu image ou 3D n'est lancé par cette bibliothèque.</span>
      </div>
    </section>
  );
};
