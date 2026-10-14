import React, { useEffect, useMemo, useState } from 'react';
import { UNIVERSAL_TAXONOMY_2126, TaxonomySubCategory } from '../../data/universalTaxonomy2126.js';
import { useApp } from '../../context/AppContext.js';
import { db, getStorage } from '../../lib/firebase.js';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Copy, Search, ChevronDown, ChevronRight, ChevronLeft, Boxes, Check, Upload, ImageIcon, Trash2, Sparkles } from 'lucide-react';
import { buildKaizenGuidance, emptyKaizenProfile, kaizenBaseVersion, learnKaizen, type KaizenDimension, type KaizenProfile } from '../../lib/kaizen.js';
import { dailyKaizen } from '../../lib/dailyKaizenEngine.js';

type AssetEntry = {
  id: string;
  name: string;
  categoryId: TaxonomySubCategory['categoryId'];
  subCategoryId: string;
  subCategoryCode: string;
  subCategoryTitle: string;
  masterPrompt: string;
  technicalPrompt: string;
};

const CATEGORY_META = [
  { id: 'objets' as const, label: 'MONOCOQUE // 01', title: 'Objets futuristes' },
  { id: 'personnages' as const, label: 'BIOMORPHIC // 02', title: 'Personnages' },
  { id: 'animaux' as const, label: 'FAUNAL // 03', title: 'Animaux' },
  { id: 'paysages' as const, label: 'ARCHITECTURAL // 04', title: 'Paysages & environnements' }
];

const splitAssets = (raw: string): string[] =>
  raw
    .replace(/\([^)]*\)/g, '')
    .split(/[,;\/]/)
    .map(value => value.trim())
    .filter(Boolean);

const buildMasterPrompt = (asset: string, sub: TaxonomySubCategory, index: number): string => {
  const signature = `CERTIFIED-2126-${sub.code.replace('.', '-')}-${index + 1}`;
  return `MASTER PROMPT ${signature} — Create one unique ${asset} asset in the Beyond 2126 design language. Category: ${sub.categoryTitle}. Sub-category: ${sub.code} — ${sub.title} / ${sub.titleEn}. Apply this sub-category rule exactly: ${sub.rules} Design grammar: continuous sculptural construction, coherent futuristic engineering, seamless surfaces, restrained premium minimalism, functional details integrated into the form, precise proportions. Presentation: one complete asset, isolated and centered, full silhouette visible, neutral clean background, subtle three-quarter hero view, no text, no logo, no watermark. Materials and finish: refined ceramic/composite/titanium language selected according to the asset, controlled royal-blue #2563EB accents, restrained purple energy details where appropriate. Lighting: soft cinematic studio illumination with crisp controlled highlights. Output: highly detailed, production-ready concept reference, clean geometry, believable construction. Unique asset signature: ${signature}. Never merge this asset with another catalog entry.`;
};


const buildTechnicalPrompt = (asset: string, sub: TaxonomySubCategory, masterPrompt: string): string =>
  `TECHNICAL DRAWING PROMPT — Based strictly on the design, proportions, construction, materials and functional description defined in this master prompt: ${masterPrompt}

Create ONE single technical drawing sheet for the asset “${asset}”. Show the exact same asset consistently in SIX orthographic views on one single image/page: FRONT (face), RIGHT SIDE (côté droit), LEFT SIDE (côté gauche), REAR (arrière), TOP (haut), BOTTOM (bas). Arrange the six views in a clean professional technical-drawing grid with generous spacing and identical scale where applicable. Each view must show the complete silhouette, exact geometry, proportions, construction details and visible interfaces of the same asset; maintain perfect cross-view consistency. Use orthographic projection, no perspective distortion, no exploded view, no alternate design, no second asset. Include discreet view labels: FRONT, RIGHT, LEFT, REAR, TOP, BOTTOM. White or very light technical background, precise black/blue linework, thin construction lines, hidden-line convention where appropriate, center lines, controlled dimension/annotation space without inventing measurements, clean CAD/industrial-design presentation, high legibility, no decorative background, no watermark. Preserve the Beyond 2126 design grammar and the ${sub.code} — ${sub.title} rules. Output must be the complete six-view technical sheet only, all six angles on the same single image. The six-view technical sheet is a separate image from the hero/master-prompt image.`;

const buildEntries = (): AssetEntry[] => {
  const entries: AssetEntry[] = [];
  UNIVERSAL_TAXONOMY_2126.forEach(sub => {
    splitAssets(sub.items.join(', ')).forEach((asset, index) => {
      entries.push({
        id: `${sub.id}__${index}`,
        name: asset,
        categoryId: sub.categoryId,
        subCategoryId: sub.id,
        subCategoryCode: sub.code,
        subCategoryTitle: sub.title,
        masterPrompt: buildMasterPrompt(asset, sub, index),
        technicalPrompt: buildTechnicalPrompt(asset, sub, buildMasterPrompt(asset, sub, index))
      });
    });
  });
  return entries;
};

const ALL_ASSETS = buildEntries();

export const CertifiedMediathequePage: React.FC = () => {
  const { language, currentUser } = useApp() as any;
  const isFr = language !== 'en';
  const [category, setCategory] = useState<TaxonomySubCategory['categoryId']>('objets');
  const [subCategoryId, setSubCategoryId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [technicalCopiedId, setTechnicalCopiedId] = useState<string | null>(null);
  const [assetImages, setAssetImages] = useState<Record<string, string[]>>({});
  const [loadingImages, setLoadingImages] = useState<Record<string, boolean>>({});
  const [uploadingImages, setUploadingImages] = useState<Record<string, boolean>>({});
  const [kaizenProfiles, setKaizenProfiles] = useState<Record<string, KaizenProfile>>({});
  const [kaizenSaved, setKaizenSaved] = useState<Record<string, boolean>>({});

  const subCategories = useMemo(
    () => UNIVERSAL_TAXONOMY_2126.filter(sub => sub.categoryId === category),
    [category]
  );

  const assets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_ASSETS.filter(asset => {
      if (asset.categoryId !== category) return false;
      if (subCategoryId && asset.subCategoryId !== subCategoryId) return false;
      if (!q) return true;
      return [asset.name, asset.subCategoryTitle, asset.subCategoryCode, asset.masterPrompt]
        .some(value => value.toLowerCase().includes(q));
    });
  }, [category, subCategoryId, search]);

  const PAGE_SIZE = 8;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [category, subCategoryId, search]);

  const totalPages = Math.max(1, Math.ceil(assets.length / PAGE_SIZE));
  const paginatedAssets = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return assets.slice(start, start + PAGE_SIZE);
  }, [assets, currentPage]);

  const getKaizenScope = (asset: AssetEntry) => `visual__${asset.id}`;

  const loadKaizenProfile = async (asset: AssetEntry) => {
    const scope = getKaizenScope(asset);
    if (kaizenProfiles[scope]) return kaizenProfiles[scope];
    try {
      const snap = await getDoc(doc(db, 'certified_kaizen_brain', scope));
      const profile = snap.exists()
        ? snap.data() as KaizenProfile
        : emptyKaizenProfile(scope, kaizenBaseVersion('visual'));
      setKaizenProfiles(prev => ({ ...prev, [scope]: profile }));
      return profile;
    } catch (_) {
      const profile = emptyKaizenProfile(scope, kaizenBaseVersion('visual'));
      setKaizenProfiles(prev => ({ ...prev, [scope]: profile }));
      return profile;
    }
  };

  const rateKaizen = async (asset: AssetEntry, ratings: Partial<Record<KaizenDimension, number>>) => {
    const scope = getKaizenScope(asset);
    const base = kaizenProfiles[scope] || await loadKaizenProfile(asset);
    const next = learnKaizen(base, ratings, kaizenBaseVersion('visual'));
    setKaizenProfiles(prev => ({ ...prev, [scope]: next }));
    setKaizenSaved(prev => ({ ...prev, [asset.id]: true }));
    window.setTimeout(() => setKaizenSaved(prev => ({ ...prev, [asset.id]: false })), 1600);
    try {
      await setDoc(doc(db, 'certified_kaizen_brain', scope), next, { merge: true });
    } catch (e) {
      console.warn('Kaizen persistence failed', e);
    }
  };

  const getLearnedPrompt = (asset: AssetEntry) => {
    const profile = kaizenProfiles[getKaizenScope(asset)];
    const base = `${asset.masterPrompt}\n\nKAIZEN CONTINUOUS IMPROVEMENT — IMMUTABLE BASE GRAMMAR\nThe Certified Kaizen brain may improve only component-level details from accumulated feedback. It MUST NOT change the selected visual category, sub-category, Beyond 2126 design grammar, or asset identity.\n${buildKaizenGuidance(profile, 'visual')}`;
    return dailyKaizen.refineVisualPrompt(base);
  };

  const copyTechnicalPrompt = async (asset: AssetEntry) => {
    try {
      const refined = dailyKaizen.refineVisualPrompt(asset.technicalPrompt);
      await navigator.clipboard.writeText(refined);
      setTechnicalCopiedId(asset.id);
      window.setTimeout(() => setTechnicalCopiedId(null), 1600);
    } catch {
      setTechnicalCopiedId(null);
    }
  };

  const LOCAL_DB_NAME = 'certified-mediatheque-local';
  const LOCAL_STORE_NAME = 'asset-images';

  const openLocalImageDb = (): Promise<IDBDatabase> => new Promise((resolve, reject) => {
    const request = indexedDB.open(LOCAL_DB_NAME, 1);
    request.onupgradeneeded = () => {
      const dbInstance = request.result;
      if (!dbInstance.objectStoreNames.contains(LOCAL_STORE_NAME)) {
        dbInstance.createObjectStore(LOCAL_STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

  const readLocalImages = async (assetId: string): Promise<string[]> => {
    try {
      const localDb = await openLocalImageDb();
      return await new Promise<string[]>((resolve, reject) => {
        const request = localDb.transaction(LOCAL_STORE_NAME, 'readonly')
          .objectStore(LOCAL_STORE_NAME).get(assetId);
        request.onsuccess = () => resolve(Array.isArray(request.result) ? request.result : []);
        request.onerror = () => reject(request.error);
      });
    } catch (_) {
      try {
        const raw = localStorage.getItem(`certified_mediatheque_images_${assetId}`);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (_) {
        return [];
      }
    }
  };

  const writeLocalImages = async (assetId: string, imageUrls: string[]) => {
    try {
      const localDb = await openLocalImageDb();
      await new Promise<void>((resolve, reject) => {
        const request = localDb.transaction(LOCAL_STORE_NAME, 'readwrite')
          .objectStore(LOCAL_STORE_NAME).put(imageUrls, assetId);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    } catch (_) {
      try { localStorage.setItem(`certified_mediatheque_images_${assetId}`, JSON.stringify(imageUrls)); } catch (_) {}
    }
  };

  const withTimeout = async <T,>(promise: Promise<T>, ms: number): Promise<T> => {
    let timer: number | undefined;
    const timeout = new Promise<T>((_, reject) => {
      timer = window.setTimeout(() => reject(new Error('TIMEOUT')), ms);
    });
    try {
      return await Promise.race([promise, timeout]);
    } finally {
      if (timer) window.clearTimeout(timer);
    }
  };

  const loadAssetImages = async (asset: AssetEntry) => {
    setLoadingImages(prev => ({ ...prev, [asset.id]: true }));
    try {
      await loadKaizenProfile(asset);
      const localImages = await readLocalImages(asset.id);
      if (localImages.length) setAssetImages(prev => ({ ...prev, [asset.id]: localImages }));
    } catch (_) {}

    try {
      const snap = await withTimeout(
        getDoc(doc(db, 'certified_mediatheque_assets', asset.id)),
        5000
      );
      if (snap.exists()) {
        const data = snap.data() as { imageUrls?: string[] };
        if (Array.isArray(data.imageUrls)) {
          setAssetImages(prev => ({ ...prev, [asset.id]: data.imageUrls || [] }));
          await writeLocalImages(asset.id, data.imageUrls || []);
        }
      }
    } catch (_) {
      // Local IndexedDB remains the primary offline fallback.
    } finally {
      setLoadingImages(prev => ({ ...prev, [asset.id]: false }));
    }
  };

  useEffect(() => {
    if (expandedId) {
      const asset = ALL_ASSETS.find(item => item.id === expandedId);
      if (asset && assetImages[asset.id] === undefined) loadAssetImages(asset);
    }
  }, [expandedId]);

  const persistAssetImages = async (asset: AssetEntry, imageUrls: string[]) => {
    // The local archive is the source of truth for immediate persistence.
    setAssetImages(prev => ({ ...prev, [asset.id]: imageUrls }));
    await writeLocalImages(asset.id, imageUrls);

    // Firestore is asynchronous and must never block the UI or upload state.
    void withTimeout(
      setDoc(doc(db, 'certified_mediatheque_assets', asset.id), {
        id: asset.id,
        name: asset.name,
        categoryId: asset.categoryId,
        subCategoryId: asset.subCategoryId,
        subCategoryCode: asset.subCategoryCode,
        imageUrls,
        updatedAt: new Date().toISOString()
      }, { merge: true }),
      5000
    ).catch(() => {});
  };

  const fileToDataUrl = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

  const handleUpload = async (asset: AssetEntry, files: FileList | null) => {
    if (!files) return;
    const selected = Array.from(files).filter(file => file.type.startsWith('image/'));
    if (!selected.length) return;

    setUploadingImages(prev => ({ ...prev, [asset.id]: true }));
    try {
      const urls = [...(assetImages[asset.id] || await readLocalImages(asset.id))];

      for (const file of selected) {
        let savedUrl = '';
        try {
          const storage = getStorage();
          const safeUser = currentUser?.id || 'guest';
          const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
          const storageRef = ref(storage, `certified/mediatheque/${safeUser}/${asset.id}/${filename}`);
          const uploaded = await withTimeout(uploadBytes(storageRef, file), 8000);
          savedUrl = await withTimeout(getDownloadURL(uploaded.ref), 5000);
        } catch (_) {
          // Storage failure/timeout must not prevent local archival.
        }

        if (!savedUrl) {
          try { savedUrl = await fileToDataUrl(file); } catch (_) {}
        }

        if (savedUrl) urls.push(savedUrl);
      }

      await persistAssetImages(asset, urls);
    } finally {
      // Never leave the upload button stuck in "Sauvegarde...".
      setUploadingImages(prev => ({ ...prev, [asset.id]: false }));
    }
  };

  const removeAssetImage = async (asset: AssetEntry, index: number) => {
    const next = (assetImages[asset.id] || []).filter((_, i) => i !== index);
    await persistAssetImages(asset, next);
  };

  const copyPrompt = async (asset: AssetEntry) => {
    try {
      await navigator.clipboard.writeText(getLearnedPrompt(asset));
      setCopiedId(asset.id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <main id="certified-mediatheque-root" className="w-full space-y-5 pb-16">
      <section className="bg-white border border-[#CBD5E1] p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2 py-1 bg-[#2563EB] text-white text-[10px] font-mono font-black uppercase">MÉDIATHÈQUE</span>
          <span className="px-2 py-1 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] text-[10px] font-mono font-black uppercase">4 CATÉGORIES • 71 SOUS-CATÉGORIES</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-display font-black uppercase text-[#0F172A]">Catalogue universel Beyond 2126</h1>
        <p className="mt-2 text-sm text-[#475569]">
          {isFr
            ? 'Catalogue de la taxonomie Certified : les 4 catégories, les 71 sous-catégories et un prompt maître unique et personnalisé pour chaque asset.'
            : 'Certified taxonomy: all 4 categories, all 71 sub-categories and one unique personalized master prompt for every asset.'}
        </p>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {CATEGORY_META.map(item => {
          const count = UNIVERSAL_TAXONOMY_2126.filter(sub => sub.categoryId === item.id).length;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => { setCategory(item.id); setSubCategoryId(null); setExpandedId(null); }}
              className={`p-4 text-left border transition-all ${category === item.id ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-white text-[#0F172A] border-[#CBD5E1] hover:border-[#2563EB]'}`}
            >
              <div className="text-[9px] font-mono font-black tracking-widest">{item.label}</div>
              <div className="mt-2 text-sm font-display font-black uppercase">{item.title}</div>
              <div className={`mt-1 text-[10px] font-mono ${category === item.id ? 'text-white/80' : 'text-[#64748B]'}`}>{count} sous-catégories</div>
            </button>
          );
        })}
      </section>

      <section className="bg-white border border-[#CBD5E1] p-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs font-mono font-black uppercase">
            <Boxes className="w-4 h-4 text-[#2563EB]" /> 71 sous-catégories
          </div>
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un objet, asset ou sous-catégorie..." className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono" />
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button type="button" onClick={() => setSubCategoryId(null)} className={`px-2.5 py-1.5 border text-[10px] font-mono font-black uppercase ${!subCategoryId ? 'bg-[#0F172A] text-white border-[#0F172A]' : 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1]'}`}>Toutes</button>
          {subCategories.map(sub => (
            <button
              key={sub.id}
              type="button"
              onClick={() => setSubCategoryId(sub.id)}
              className={`px-2.5 py-1.5 border text-[10px] font-mono font-black ${subCategoryId === sub.id ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1]'}`}
            >
              {sub.code} — {sub.title}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white border border-[#CBD5E1] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-mono font-black uppercase">
            Assets : {assets.length} {totalPages > 1 && `(Page ${currentPage} / ${totalPages})`}
          </div>
          <div className="text-[10px] font-mono text-[#64748B]">Chaque asset possède son prompt maître unique.</div>
        </div>
        <div className="space-y-2">
          {paginatedAssets.map(asset => {
            const open = expandedId === asset.id;
            return (
              <article key={asset.id} className={`border transition-all ${open ? 'border-[#2563EB]' : 'border-[#E2E8F0]'}`}>
                <button type="button" onClick={() => setExpandedId(open ? null : asset.id)} className="w-full text-left p-3 sm:p-4 flex items-center gap-3 hover:bg-[#F8FAFC]">
                  {open ? <ChevronDown className="w-4 h-4 text-[#2563EB] shrink-0" /> : <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />}
                  <div className="min-w-0 flex-1">
                    <div className="text-[9px] font-mono font-black text-[#2563EB]">{asset.subCategoryCode} • {asset.id}</div>
                    <div className="text-sm font-display font-black uppercase text-[#0F172A]">{asset.name}</div>
                    <div className="text-[10px] font-mono text-[#64748B]">{asset.subCategoryTitle}</div>
                  </div>
                </button>
                {open && (
                  <div className="border-t border-[#E2E8F0] p-3 sm:p-4 bg-[#F8FAFC]">
                    <div className="text-[9px] font-mono font-black uppercase text-[#64748B] mb-1">MASTER PROMPT UNIQUE</div>
                    <pre className="whitespace-pre-wrap text-[11px] leading-relaxed font-mono text-[#334155]">{getLearnedPrompt(asset)}</pre>
                    <button type="button" onClick={() => copyPrompt(asset)} className="mt-3 px-3 py-2 bg-[#2563EB] text-white text-[10px] font-mono font-black uppercase inline-flex items-center gap-2">
                      {copiedId === asset.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedId === asset.id ? 'Copié' : 'Copier le prompt maître'}
                    </button>

                    <div className="mt-4 border border-[#2563EB] bg-[#EFF6FF] p-3">
                      <div className="flex items-center gap-2 text-[9px] font-mono font-black uppercase text-[#2563EB]">
                        <Sparkles className="w-3.5 h-3.5" /> KAIZEN BRAIN // AMÉLIORATION CONTINUE
                      </div>
                      <p className="mt-1 text-[9px] font-mono text-[#475569]">
                        La taxonomie et la grammaire Beyond 2126 restent immuables. Le cerveau apprend uniquement quels détails de géométrie, matière, composition et fidélité doivent être renforcés.
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
                        {([['geometry','Geometry'],['material','Material'],['composition','Composition'],['fidelity','Style Fidelity']] as [KaizenDimension,string][]).map(([dimension,label]) => (
                          <div key={dimension} className="border border-[#CBD5E1] bg-white p-2">
                            <div className="text-[8px] font-black uppercase mb-1">{label}</div>
                            <div className="flex gap-1">
                              {[1,2,3,4,5].map(score => (
                                <button key={score} type="button" onClick={() => rateKaizen(asset, {[dimension]: score})} className="w-5 h-5 border border-[#CBD5E1] text-[8px] hover:bg-[#2563EB] hover:text-white">{score}</button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                      {kaizenSaved[asset.id] && <div className="mt-2 text-[9px] font-mono font-black text-[#2563EB]">KAIZEN MEMORY UPDATED</div>}
                    </div>

                    <div className="mt-5 border-t border-[#CBD5E1] pt-4">
                      <div className="text-[9px] font-mono font-black uppercase text-[#64748B] mb-2">IMAGES À LIER À L’ASSET</div>
                      <label className={`cursor-pointer px-3 py-2 bg-white border border-[#2563EB] text-[#2563EB] text-[10px] font-mono font-black uppercase inline-flex items-center gap-2 hover:bg-[#EFF6FF] ${uploadingImages[asset.id] ? 'opacity-50 pointer-events-none' : ''}`}>
                        <Upload className="w-3.5 h-3.5" />
                        {uploadingImages[asset.id] ? 'Sauvegarde...' : 'Upload une ou plusieurs images'}
                        <input type="file" accept="image/*" multiple className="hidden" onChange={e => handleUpload(asset, e.target.files)} />
                      </label>
                      <p className="mt-2 text-[9px] font-mono text-[#94A3B8]">Toutes les images restent liées à ce produit et sont rechargées lorsque vous rouvrez l’asset.</p>
                    </div>

                    <div className="mt-5 border-t border-[#CBD5E1] pt-4">
                      <div className="flex items-center gap-2 text-[9px] font-mono font-black uppercase text-[#64748B] mb-2"><ImageIcon className="w-3.5 h-3.5" /> Prompt technique — fiche 2D 6 vues</div>
                      <pre className="whitespace-pre-wrap text-[11px] leading-relaxed font-mono text-[#334155]">{asset.technicalPrompt}</pre>
                      <button type="button" onClick={() => copyTechnicalPrompt(asset)} className="mt-3 px-3 py-2 bg-[#0F172A] text-white text-[10px] font-mono font-black uppercase inline-flex items-center gap-2">
                        {technicalCopiedId === asset.id ? 'Prompt technique copié' : 'Copier le prompt technique'}
                      </button>

                      <div className="mt-5 border-t border-[#CBD5E1] pt-4">
                        <div className="text-[9px] font-mono font-black uppercase text-[#64748B] mb-2">IMAGES DU PRODUIT — ARCHIVE PERMANENTE</div>
                        {loadingImages[asset.id] ? (
                          <div className="py-6 text-center text-[10px] font-mono text-[#64748B]">CHARGEMENT DES IMAGES...</div>
                        ) : assetImages[asset.id]?.length ? (
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {assetImages[asset.id].map((url, index) => (
                              <div key={`${asset.id}-image-${index}`} className="relative border border-[#CBD5E1] bg-white group overflow-hidden">
                                <img src={url} alt={`${asset.name} — image ${index + 1}`} className="w-full aspect-square object-contain bg-[#F8FAFC]" />
                                <button type="button" onClick={() => removeAssetImage(asset, index)} className="absolute top-1 right-1 p-1.5 bg-white/95 text-red-600 border border-red-200 opacity-0 group-hover:opacity-100 transition-opacity" title="Supprimer cette image">
                                  <Trash2 className="w-3 h-3" />
                                </button>
                                <div className="px-2 py-1 text-[8px] font-mono text-[#64748B] uppercase">IMAGE {String(index + 1).padStart(2, '0')}</div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="border border-dashed border-[#CBD5E1] p-5 flex items-center gap-2 text-[10px] font-mono text-[#94A3B8]">
                            <ImageIcon className="w-4 h-4" /> AUCUNE IMAGE ARCHIVÉE POUR CE PRODUIT
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
        {assets.length === 0 && <div className="p-8 text-center text-xs font-mono text-[#64748B]">Aucun asset ne correspond à la recherche.</div>}

        {/* PAGINATION CONTROLS */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4 mt-4">
            <div className="text-xs font-mono text-[#64748B]">
              {isFr
                ? `Affichage ${((currentPage - 1) * PAGE_SIZE) + 1}–${Math.min(currentPage * PAGE_SIZE, assets.length)} sur ${assets.length} assets`
                : `Showing ${((currentPage - 1) * PAGE_SIZE) + 1}–${Math.min(currentPage * PAGE_SIZE, assets.length)} of ${assets.length} assets`}
            </div>
            <div className="flex items-center space-x-1 font-mono text-xs">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                className="px-2.5 py-1.5 border border-[#CBD5E1] bg-white text-[#0F172A] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 flex items-center cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5 mr-1" />
                {isFr ? 'Précédent' : 'Prev'}
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(page => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1)
                .map((page, idx, arr) => {
                  const prev = arr[idx - 1];
                  return (
                    <React.Fragment key={page}>
                      {prev && page - prev > 1 && <span className="px-1 text-[#94A3B8]">...</span>}
                      <button
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        className={`min-w-[32px] py-1.5 border text-xs font-black cursor-pointer ${
                          currentPage === page
                            ? 'bg-[#2563EB] text-white border-[#2563EB]'
                            : 'bg-white text-[#334155] border-[#CBD5E1] hover:bg-slate-50'
                        }`}
                      >
                        {page}
                      </button>
                    </React.Fragment>
                  );
                })}

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                className="px-2.5 py-1.5 border border-[#CBD5E1] bg-white text-[#0F172A] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 flex items-center cursor-pointer"
              >
                {isFr ? 'Suivant' : 'Next'}
                <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
};

export { CertifiedMediathequePage as CertifiedMediatheque3DPage };
