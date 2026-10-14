import { StoredDeliverableFile, DELIVERABLE_MAX_SIZE_BYTES } from '../types/deliverables.js';

const STORAGE_KEY = 'certified_vault_stored_deliverables_v1';
const DB_NAME = 'CertifiedDeliverablesVaultDB';
const DB_VERSION = 1;
const STORE_NAME = 'deliverable_blobs';

// Format bytes into human-readable size
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 o';
  const k = 1024;
  const sizes = ['o', 'Ko', 'Mo', 'Go', 'To'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Generate deterministic-looking SHA256 simulation seal
export const generateDeliverableSeal = (name: string, size: number, timestamp: string): string => {
  const input = `${name}-${size}-${timestamp}-certified-ip-protection-protocol`;
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  const hex = Math.abs(hash).toString(16).padStart(8, '0');
  const tail = Array.from({ length: 56 }, (_, i) => ((hash ^ (i * 33)) & 0xf).toString(16)).join('');
  return `0x${hex}${tail}`;
};

// Determine file category
export const detectDeliverableCategory = (fileName: string, mime: string): StoredDeliverableFile['category'] => {
  const ext = fileName.split('.').pop()?.toLowerCase() || '';
  if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext) || mime.includes('zip') || mime.includes('compressed')) return 'archive';
  if (['wav', 'mp3', 'flac', 'aac', 'ogg', 'aiff', 'm4a'].includes(ext) || mime.startsWith('audio/')) return 'audio';
  if (['mp4', 'mov', 'avi', 'mkv', 'webm', 'prores'].includes(ext) || mime.startsWith('video/')) return 'video';
  if (['png', 'jpg', 'jpeg', 'svg', 'webp', 'gif', 'tiff', 'psd', 'ai'].includes(ext) || mime.startsWith('image/')) return 'image';
  if (['obj', 'fbx', 'gltf', 'glb', 'blend', 'c4d', 'stl', 'usd', 'usdz', 'step'].includes(ext)) return '3d';
  if (['pdf', 'doc', 'docx', 'txt', 'rtf', 'key', 'pptx'].includes(ext) || mime.includes('pdf')) return 'document';
  if (['ts', 'tsx', 'js', 'jsx', 'json', 'py', 'rs', 'go', 'html', 'css'].includes(ext)) return 'code';
  return 'other';
};

// IndexedDB helper for true large file storage up to 1GB
const openDeliverablesDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      return reject(new Error('IndexedDB not supported'));
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const storeDeliverableBlob = async (id: string, blob: Blob): Promise<void> => {
  try {
    const db = await openDeliverablesDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(blob, id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('[DeliverablesVault] IndexedDB write failed, falling back to simulated storage:', err);
  }
};

export const getDeliverableBlob = async (id: string): Promise<Blob | null> => {
  try {
    const db = await openDeliverablesDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('[DeliverablesVault] IndexedDB read failed:', err);
    return null;
  }
};

export const removeDeliverableBlob = async (id: string): Promise<void> => {
  try {
    const db = await openDeliverablesDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('[DeliverablesVault] IndexedDB delete failed:', err);
  }
};

// Seed deliverables (mock production-grade deliverables already submitted by workers)
const SEED_DELIVERABLES: StoredDeliverableFile[] = [
  {
    id: 'deliv-seed-01-master-4k',
    name: 'CERTIFIED_HERO_REEL_4K_PRORES422_MASTER.mov',
    sizeBytes: 842500000, // ~803 Mo
    formattedSize: '803.47 Mo',
    mimeType: 'video/quicktime',
    category: 'video',
    uploadedAt: '2026-09-26T18:40:00Z',
    uploaderName: 'Elena Vance',
    uploaderId: 'CR-8842',
    jobTitle: 'Production Spot Cinématique 3D & Mix Spatial',
    companyName: 'Eagle Sound & Visual Arts',
    notes: 'Master final étalonné Rec.709 avec piste audio Dolby 5.1 et binaurale intégrée.',
    sha256Seal: '0x8f2a1b94e339d2c10b48f9024c089aef77123bcda98e4f1a23e981bc8819ef34',
    isSimulatedStorage: true
  },
  {
    id: 'deliv-seed-02-mesh-3d',
    name: 'VEHICLE_BEYOND_MONOCOQUE_HIGH_POLY_SUBD_PACK.zip',
    sizeBytes: 618200000, // ~589 Mo
    formattedSize: '589.56 Mo',
    mimeType: 'application/zip',
    category: 'archive',
    uploadedAt: '2026-09-25T14:15:00Z',
    uploaderName: 'Malik Ndiaye',
    uploaderId: 'CR-7104',
    jobTitle: 'Conception Modèle 3D Hard-Surface & Textures PBR 8K',
    companyName: 'WRLD Image School & Tech Lab',
    notes: 'Archives complètes contenant les formats .FBX, .BLEND, textures 8K EXR et passes de rendu.',
    sha256Seal: '0x1c44bb9082aa37cd4091fe2198032baee55018f4a13c9e6b7201bc9942e4aa12',
    isSimulatedStorage: true
  },
  {
    id: 'deliv-seed-03-brand-guidelines',
    name: 'CERTIFIED_COMPLETE_DESIGN_SYSTEM_FIGMA_EXPORT.pdf',
    sizeBytes: 148500000, // ~141 Mo
    formattedSize: '141.62 Mo',
    mimeType: 'application/pdf',
    category: 'document',
    uploadedAt: '2026-09-24T11:00:00Z',
    uploaderName: 'Vanessa Fontaine',
    uploaderId: 'CR-9021',
    jobTitle: 'Architecture de Marque & Grille Typographique Suisse',
    companyName: 'Certified Global Creative Ecosystem',
    notes: 'Charte complète 120 pages, spécifications CSS, polices d’écriture vectorielles et grille responsive.',
    sha256Seal: '0x99e14a2bc0018df92a54ce09423bdf6751239aa804ec9f11654a9082bce41144',
    isSimulatedStorage: true
  }
];

export const getStoredDeliverablesList = (): StoredDeliverableFile[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DELIVERABLES));
      return SEED_DELIVERABLES;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DELIVERABLES));
      return SEED_DELIVERABLES;
    }
    return parsed;
  } catch (err) {
    console.error('[DeliverablesService] Error parsing deliverables list:', err);
    return SEED_DELIVERABLES;
  }
};

export const saveStoredDeliverablesList = (list: StoredDeliverableFile[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (err) {
    console.error('[DeliverablesService] Error saving deliverables list:', err);
  }
};

export const registerDeliverable = async (params: {
  file: File;
  uploaderName: string;
  uploaderId?: string;
  jobTitle?: string;
  companyName?: string;
  notes?: string;
}): Promise<StoredDeliverableFile> => {
  const { file, uploaderName, uploaderId, jobTitle, companyName, notes } = params;

  if (file.size > DELIVERABLE_MAX_SIZE_BYTES) {
    throw new Error(`Taille de fichier dépassée : Le livrable fait ${formatFileSize(file.size)}, la limite stricte est de 1 Go.`);
  }

  const id = `deliv-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const nowIso = new Date().toISOString();
  const seal = generateDeliverableSeal(file.name, file.size, nowIso);
  const category = detectDeliverableCategory(file.name, file.type);

  // Store in IndexedDB for reliable local persistence
  await storeDeliverableBlob(id, file);

  const newDeliverable: StoredDeliverableFile = {
    id,
    name: file.name,
    sizeBytes: file.size,
    formattedSize: formatFileSize(file.size),
    mimeType: file.type || 'application/octet-stream',
    category,
    uploadedAt: nowIso,
    uploaderName: uploaderName.trim() || 'Créatif Certifié',
    uploaderId: uploaderId || 'CR-VAULT',
    jobTitle: jobTitle?.trim() || 'Livrable Créatif Final',
    companyName: companyName?.trim() || 'Commanditaire Partenaire',
    notes: notes?.trim() || '',
    sha256Seal: seal,
    isSimulatedStorage: false
  };

  const list = getStoredDeliverablesList();
  const updated = [newDeliverable, ...list];
  saveStoredDeliverablesList(updated);

  return newDeliverable;
};

export const deleteDeliverable = async (id: string): Promise<void> => {
  await removeDeliverableBlob(id);
  const list = getStoredDeliverablesList();
  const updated = list.filter(item => item.id !== id);
  saveStoredDeliverablesList(updated);
};

export const downloadDeliverableFile = async (deliverable: StoredDeliverableFile): Promise<void> => {
  // Check if we have the blob in IndexedDB
  const blob = await getDeliverableBlob(deliverable.id);
  if (blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = deliverable.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }

  // Fallback for seed mock deliverables: generate a cryptographic verification manifest file
  const manifest = [
    `========================================================================`,
    `CERTIFIED OFFICIAL WORKSPACE — INTELLECTUAL PROPERTY & DELIVERABLE CERTIFICATE`,
    `========================================================================`,
    `AVIS JURIDIQUE DE PROPRIÉTÉ INTELLECTUELLE :`,
    `Ce livrable est la propriété intellectuelle exclusive de l'application CERTIFIED.`,
    `Toute utilisation en dehors du contexte officiel de la marque constituera`,
    `une infraction formelle et une violation des droits d'auteur.`,
    `------------------------------------------------------------------------`,
    `ID DU LIVRABLE       : ${deliverable.id}`,
    `NOM DU FICHIER       : ${deliverable.name}`,
    `TAILLE CERTIFIÉE     : ${deliverable.formattedSize} (${deliverable.sizeBytes.toLocaleString()} octets)`,
    `DATE DE DÉPÔT        : ${deliverable.uploadedAt}`,
    `CRÉATEUR / SALARIÉ   : ${deliverable.uploaderName} (${deliverable.uploaderId || 'N/A'})`,
    `MISSION / JOB        : ${deliverable.jobTitle || 'N/A'}`,
    `ENTREPRISE / CLIENT  : ${deliverable.companyName || 'N/A'}`,
    `CATÉGORIE            : ${deliverable.category.toUpperCase()}`,
    `SCEAU CRYPTOGRAPHIQUE: ${deliverable.sha256Seal}`,
    `NOTES DU CRÉATEUR    : ${deliverable.notes || 'Aucune note spécifique renseignée.'}`,
    `------------------------------------------------------------------------`,
    `STATUT DE VÉRIFICATION : SCELLÉ ET ENREGISTRÉ DANS LE VAULT CERTIFIED`,
    `LIMITE PAR FICHIER     : 1 Go (1,073,741,824 octets)`,
    `========================================================================`
  ].join('\n');

  const manifestBlob = new Blob([manifest], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(manifestBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${deliverable.name}.CERTIFIED_MANIFEST.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
