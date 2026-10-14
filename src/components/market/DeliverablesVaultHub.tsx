import React, { useState, useRef, useEffect } from 'react';
import {
  Upload,
  Download,
  ShieldAlert,
  FileCheck,
  CheckCircle2,
  Trash2,
  FileText,
  FileArchive,
  Film,
  Music,
  Image as ImageIcon,
  Box,
  Code2,
  Lock,
  Search,
  AlertTriangle,
  Clock,
  Sparkles,
  HardDrive,
  Copy,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  StoredDeliverableFile,
  DELIVERABLE_MAX_SIZE_BYTES,
  DELIVERABLE_MAX_SIZE_LABEL
} from '../../types/deliverables.js';
import {
  getStoredDeliverablesList,
  registerDeliverable,
  deleteDeliverable,
  downloadDeliverableFile,
  formatFileSize
} from '../../services/deliverablesVaultService.js';
import { markProjectCompletedWithDeliverable } from '../../services/projectTeamsService.js';

export const DeliverablesVaultHub: React.FC = () => {
  const {
    currentUser,
    projectBrief,
    selectedCompany,
    selectedOpportunity,
    addToast,
    language
  } = useApp();

  const isFr = language === 'fr';

  const [deliverables, setDeliverables] = useState<StoredDeliverableFile[]>(() => getStoredDeliverablesList());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [customJobTitle, setCustomJobTitle] = useState(projectBrief?.title || selectedOpportunity?.name || '');
  const [customCompanyName, setCustomCompanyName] = useState(selectedCompany?.name || projectBrief?.company?.name || '');
  const [deliverableNotes, setDeliverableNotes] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copiedSealId, setCopiedSealId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Auto-sync with loaded project
  useEffect(() => {
    if (projectBrief?.title && !customJobTitle) {
      setCustomJobTitle(projectBrief.title);
    }
    if (selectedCompany?.name && !customCompanyName) {
      setCustomCompanyName(selectedCompany.name);
    }
  }, [projectBrief, selectedCompany]);

  const refreshList = () => {
    setDeliverables(getStoredDeliverablesList());
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setValidationError(null);

    // Check size limit: 1 GB (1,073,741,824 bytes)
    if (file.size > DELIVERABLE_MAX_SIZE_BYTES) {
      const msg = isFr
        ? `Taille excessive : le fichier sélectionné fait ${formatFileSize(file.size)}. La limite maximale autorisée est de ${DELIVERABLE_MAX_SIZE_LABEL} par upload.`
        : `File too large: selected file is ${formatFileSize(file.size)}. Maximum upload limit is strictly ${DELIVERABLE_MAX_SIZE_LABEL}.`;
      setValidationError(msg);
      addToast('error', isFr ? 'Upload Refusé' : 'Upload Rejected', msg);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setIsUploading(true);
    setUploadProgress(15);

    try {
      // Simulate stepped progress for UX
      const timer1 = setTimeout(() => setUploadProgress(55), 300);
      const timer2 = setTimeout(() => setUploadProgress(85), 650);

      const created = await registerDeliverable({
        file,
        uploaderName: currentUser?.display_name || currentUser?.username || (isFr ? 'Travailleur Créatif' : 'Creative Worker'),
        uploaderId: currentUser?.code || currentUser?.id || 'CR-VAULT',
        jobTitle: customJobTitle || (isFr ? 'Mission Créative Terminée' : 'Completed Creative Job'),
        companyName: customCompanyName || (isFr ? 'Client Entreprise Partenaire' : 'Partner Enterprise Client'),
        notes: deliverableNotes
      });

      // Automatically transition associated project to 'completed' status
      const completedRes = markProjectCompletedWithDeliverable({
        projectIdOrTitle: customJobTitle || projectBrief?.title || selectedOpportunity?.name || file.name,
        deliverableFileId: created.id,
        deliverableFileName: file.name
      });

      clearTimeout(timer1);
      clearTimeout(timer2);
      setUploadProgress(100);

      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
        setDeliverableNotes('');
        refreshList();
        addToast(
          'success',
          isFr ? 'Livrable Scellé & Déposé' : 'Deliverable Sealed & Stored',
          isFr
            ? `« ${file.name} » (${formatFileSize(file.size)}) a été stocké avec succès dans le coffre-fort.`
            : `"${file.name}" (${formatFileSize(file.size)}) has been successfully deposited in the vault.`
        );

        if (completedRes.success && completedRes.team) {
          addToast(
            'info',
            isFr ? 'Projet Passé en Mode Terminé' : 'Project Marked as Completed',
            isFr
              ? `Le projet « ${completedRes.team.projectTitle} » et son équipe sont désormais archivés en mode terminé.`
              : `Project "${completedRes.team.projectTitle}" has been transitioned to completed mode.`
          );
        }
      }, 300);
    } catch (err: any) {
      console.error(err);
      setIsUploading(false);
      setUploadProgress(0);
      setValidationError(err.message || (isFr ? "Erreur lors du dépôt du livrable." : "Error while storing deliverable."));
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(isFr ? `Supprimer définitivement le livrable « ${name} » du coffre ?` : `Permanently delete deliverable "${name}" from vault?`)) {
      return;
    }
    await deleteDeliverable(id);
    refreshList();
    addToast('info', isFr ? 'Livrable Supprimé' : 'Deliverable Removed', isFr ? `Livrable ${name} retiré.` : `Deliverable ${name} removed.`);
  };

  const handleDownload = async (item: StoredDeliverableFile) => {
    try {
      await downloadDeliverableFile(item);
      addToast('success', isFr ? 'Téléchargement Lancé' : 'Download Started', isFr ? `Téléchargement de « ${item.name} »...` : `Downloading "${item.name}"...`);
    } catch (err) {
      console.error(err);
      addToast('error', isFr ? 'Erreur Téléchargement' : 'Download Error', isFr ? "Impossible de télécharger le fichier." : "Unable to download file.");
    }
  };

  const handleCopySeal = (seal: string, id: string) => {
    navigator.clipboard.writeText(seal);
    setCopiedSealId(id);
    setTimeout(() => setCopiedSealId(null), 2000);
  };

  // Filtered deliverables
  const filtered = deliverables.filter(item => {
    const matchesSearch =
      searchQuery === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.uploaderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.jobTitle && item.jobTitle.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.companyName && item.companyName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.sha256Seal.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;

    return matchesSearch && matchesCat;
  });

  const getCategoryIcon = (cat: StoredDeliverableFile['category']) => {
    switch (cat) {
      case 'archive': return FileArchive;
      case 'video': return Film;
      case 'audio': return Music;
      case 'image': return ImageIcon;
      case '3d': return Box;
      case 'code': return Code2;
      case 'document': return FileText;
      default: return HardDrive;
    }
  };

  return (
    <div className="space-y-6 font-mono">
      {/* ------------------------------------------------------------- */}
      {/* STRICT IP NOTICE / LEGAL WARNING BANNER */}
      {/* ------------------------------------------------------------- */}
      <div className="bg-[#0F172A] text-white border-2 border-[#2563EB] p-5 sm:p-6 shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-40 h-40 bg-[#2563EB]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 bg-[#2563EB] text-white flex items-center justify-center shrink-0 border border-[#1D4ED8]">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <OfficialCertificationBadge size="xs" />
                <span className="text-[10px] font-black uppercase tracking-widest text-[#38BDF8] bg-[#1E293B] px-2 py-0.5 border border-[#334155]">
                  {isFr ? 'AVIS LÉGAL DE PROPRIÉTÉ INTELLECTUELLE' : 'INTELLECTUAL PROPERTY & LEGAL NOTICE'}
                </span>
              </div>
              <h2 className="mt-1 font-display font-black text-lg sm:text-xl uppercase tracking-tight text-white">
                {isFr ? "Coffre-Fort des Livrables de Travail (Jusqu'à 1 Go)" : "Certified Deliverables Vault (Up to 1 GB)"}
              </h2>
            </div>
          </div>

          <div className="px-3 py-1.5 bg-[#1E293B] border border-[#334155] text-[10px] text-[#94A3B8] uppercase shrink-0">
            {isFr ? "Limite d'Upload :" : "Upload Limit:"}{' '}
            <span className="text-white font-black">{DELIVERABLE_MAX_SIZE_LABEL}</span>
          </div>
        </div>

        {/* The Mandatory Legal Notice required by USER */}
        <div className="mt-4 p-3.5 bg-blue-500/10 border-l-4 border-[#2563EB] text-blue-200 text-xs sm:text-sm leading-relaxed">
          <div className="flex items-start space-x-2">
            <AlertTriangle className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-black text-blue-300 uppercase tracking-wide block mb-0.5">
                {isFr ? "CLAUSE FORMELLE DE PROPRIÉTÉ INTELLECTUELLE :" : "MANDATORY INTELLECTUAL PROPERTY CLAUSE:"}
              </span>
              <p className="font-bold text-white">
                {isFr
                  ? "« Ce livrable est la propriété intellectuelle exclusive de l'application CERTIFIED. Toute utilisation en dehors du contexte officiel de la marque constituera une infraction formelle et une violation des droits d'auteur. »"
                  : '"This deliverable is the exclusive intellectual property of the CERTIFIED application. Any use outside the official context of the brand will constitute an infringement and copyright violation."'}
              </p>
              <p className="text-[11px] text-blue-200/80 mt-1">
                {isFr
                  ? "C'est dans ce coffre-fort que tous les travailleurs créatifs déposent leurs livrables finaux une fois leur mission terminée. Chaque fichier est automatiquement scellé et horodaté."
                  : "This is where all creative workers deposit their final deliverables upon completing their contracts. Each file is cryptographically sealed and timestamped."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* SECTION 1: UPLOAD DROPZONE & METADATA CONFIG */}
      {/* ------------------------------------------------------------- */}
      <section className="bg-white border-2 border-[#CBD5E1] p-6 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
          <div className="flex items-center space-x-2">
            <Upload className="w-4 h-4 text-[#2563EB]" />
            <h3 className="font-display font-black text-sm uppercase text-[#0F172A] tracking-wider">
              {isFr ? "Déposer un Nouveau Livrable de Travail" : "Upload a New Work Deliverable"}
            </h3>
          </div>
          <span className="text-[10px] text-[#64748B] uppercase">
            {isFr ? "Fichiers acceptés : Tous formats (Archive .zip, 3D, 4K, Audio, Code) • Max 1 Go" : "All formats (.zip, 3D, 4K, Audio, Code) • Max 1 GB"}
          </span>
        </div>

        {/* Validation Error Banner */}
        {validationError && (
          <div className="p-3 bg-red-50 border-2 border-red-300 text-red-700 text-xs font-bold flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Metadata Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
              {isFr ? "Titre du Job / Livrable" : "Job Title / Deliverable Name"}
            </label>
            <input
              type="text"
              value={customJobTitle}
              onChange={e => setCustomJobTitle(e.target.value)}
              placeholder={isFr ? "Ex: Master 4K Spot Cinématique / Modèle 3D" : "E.g.: 4K Cinematic Master / 3D Model"}
              className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
              {isFr ? "Entreprise / Marque Commanditaire" : "Partner Enterprise / Client"}
            </label>
            <input
              type="text"
              value={customCompanyName}
              onChange={e => setCustomCompanyName(e.target.value)}
              placeholder={isFr ? "Ex: Eagle Sound / WRLD Tech" : "E.g.: Eagle Sound / WRLD Tech"}
              className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <label className="block text-[11px] font-bold text-[#0F172A] uppercase mb-1">
              {isFr ? "Notes de Livraison & Spécifications" : "Delivery Notes & Technical Specs"}
            </label>
            <input
              type="text"
              value={deliverableNotes}
              onChange={e => setDeliverableNotes(e.target.value)}
              placeholder={isFr ? "Ex: Version définitive étalonnée, codecs Rec.709..." : "E.g.: Master color-graded, Rec.709 codec..."}
              className="w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs font-mono outline-none focus:border-[#2563EB] focus:bg-white"
            />
          </div>
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileSelected}
          className="hidden"
          disabled={isUploading}
        />

        {/* Dropzone Trigger */}
        <div
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed transition-all p-8 sm:p-10 text-center flex flex-col items-center justify-center cursor-pointer ${
            isUploading
              ? 'bg-[#EFF6FF] border-[#2563EB]'
              : 'border-[#CBD5E1] hover:border-[#2563EB] hover:bg-[#F8FAFC]'
          }`}
        >
          <div className="w-14 h-14 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center mb-3">
            <Upload className={`w-7 h-7 ${isUploading ? 'animate-bounce' : ''}`} />
          </div>

          {isUploading ? (
            <div className="space-y-3 max-w-xs w-full">
              <div className="text-xs font-black uppercase text-[#2563EB]">
                {isFr ? 'Stockage & Scellement Cryptographique en cours...' : 'Storing & Cryptographically Sealing...'}
              </div>
              <div className="w-full bg-[#E2E8F0] h-2 rounded-none overflow-hidden">
                <div
                  className="bg-[#2563EB] h-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <div className="text-[10px] text-[#64748B] font-mono">
                {uploadProgress}% • {isFr ? "Vérification de l'empreinte SHA-256..." : "Verifying SHA-256 hash..."}
              </div>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="font-display font-black text-base uppercase text-[#0F172A]">
                {isFr ? "Cliquez ou Glissez Votre Fichier Livrable Ici" : "Click or Drag Your Deliverable File Here"}
              </div>
              <p className="text-xs text-[#64748B] max-w-md mx-auto">
                {isFr
                  ? "Déposez votre master, package 3D, code ou archive de fin de mission. Limite stricte : 1 Go par upload."
                  : "Upload your master reel, 3D assets, source code or project archive. Strict limit: 1 GB per file."}
              </p>
              <div className="pt-2">
                <span className="inline-block px-3 py-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider shadow-xs">
                  {isFr ? "Sélectionner un Fichier (Max 1 Go)" : "Select File (Max 1 GB)"}
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* SECTION 2: STORED DELIVERABLES REPOSITORY & DOWNLOADS */}
      {/* ------------------------------------------------------------- */}
      <section className="bg-white border-2 border-[#CBD5E1] p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F1F5F9] pb-4">
          <div>
            <div className="flex items-center space-x-2">
              <FileCheck className="w-4 h-4 text-[#2563EB]" />
              <h3 className="font-display font-black text-sm uppercase text-[#0F172A] tracking-wider">
                {isFr ? "Répertoire des Livrables Stockés & Téléchargements" : "Stored Deliverables Repository & Downloads"}
              </h3>
            </div>
            <p className="text-xs text-[#64748B] mt-0.5">
              {isFr
                ? "Tous les livrables déposés par les travailleurs créatifs avec certificat de propriété intellectuelle."
                : "All files deposited by creative workers with certified intellectual property seal."}
            </p>
          </div>

          <div className="px-3 py-1 bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-black text-[#2563EB] uppercase self-start sm:self-auto">
            {deliverables.length} {isFr ? 'Livrables dans le Coffre' : 'Deliverables in Vault'}
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 bg-[#F8FAFC] p-3 border border-[#E2E8F0]">
          <div className="relative w-full md:w-80">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={isFr ? "Rechercher par fichier, créateur, entreprise..." : "Search by file, creator, company..."}
              className="w-full pl-9 pr-3 py-1.5 border border-[#CBD5E1] bg-white text-xs font-mono outline-none focus:border-[#2563EB]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto text-[10px] font-bold uppercase">
            {[
              { id: 'all', label: isFr ? 'Tous' : 'All' },
              { id: 'video', label: 'Vidéo / Master' },
              { id: 'archive', label: 'Archive .zip' },
              { id: '3d', label: '3D / CAD' },
              { id: 'document', label: 'Documents' },
              { id: 'audio', label: 'Audio' }
            ].map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2.5 py-1 border transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : 'bg-white text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Deliverables List Table / Cards */}
        {filtered.length === 0 ? (
          <div className="p-10 border border-[#E2E8F0] text-center space-y-2">
            <p className="text-xs text-[#64748B]">
              {isFr ? "Aucun livrable ne correspond à votre recherche." : "No deliverables match your search."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map(item => {
              const CategoryIcon = getCategoryIcon(item.category);
              const isCopied = copiedSealId === item.id;

              return (
                <article
                  key={item.id}
                  className="bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#2563EB] p-4 sm:p-5 transition-colors space-y-3"
                >
                  {/* Top line: file name, size, category and actions */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start space-x-3 min-w-0">
                      <div className="w-10 h-10 bg-white border border-[#CBD5E1] text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
                        <CategoryIcon className="w-5 h-5" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-display font-black text-sm sm:text-base text-[#0F172A] break-all">
                            {item.name}
                          </h4>
                          <span className="px-1.5 py-0.2 bg-[#EFF6FF] text-[#2563EB] text-[9px] font-black uppercase border border-[#BFDBFE] shrink-0">
                            {item.category}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#64748B] mt-1">
                          <span className="font-black text-[#0F172A]">
                            {item.formattedSize}
                          </span>
                          <span>•</span>
                          <span>{item.jobTitle || (isFr ? 'Mission Créative' : 'Job Deliverable')}</span>
                          <span>•</span>
                          <span>{item.companyName || 'CERTIFIED'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons: Download & Delete */}
                    <div className="flex items-center space-x-2 shrink-0 self-end sm:self-auto">
                      <button
                        type="button"
                        onClick={() => handleDownload(item)}
                        className="px-3 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 shadow-2xs transition-all cursor-pointer"
                        title={isFr ? "Télécharger le fichier livrable" : "Download deliverable file"}
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{isFr ? 'Télécharger' : 'Download'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(item.id, item.name)}
                        className="p-1.5 bg-white hover:bg-red-50 text-[#94A3B8] hover:text-red-600 border border-[#CBD5E1] hover:border-red-300 transition-colors cursor-pointer"
                        title={isFr ? "Supprimer définitivement" : "Delete"}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Notes if provided */}
                  {item.notes && (
                    <div className="p-2.5 bg-white border border-[#E2E8F0] text-xs text-[#475569]">
                      <span className="text-[10px] text-[#2563EB] font-black uppercase block mb-0.5">
                        {isFr ? "Notes du créatif :" : "Creator notes:"}
                      </span>
                      {item.notes}
                    </div>
                  )}

                  {/* Cryptographic Seal & Mandatory IP Statement Badge */}
                  <div className="pt-2 border-t border-[#E2E8F0] flex flex-col md:flex-row md:items-center justify-between gap-2 text-[10px] text-[#64748B]">
                    <div className="flex items-center space-x-2 min-w-0">
                      <Lock className="w-3 h-3 text-[#2563EB] shrink-0" />
                      <span className="font-bold text-[#0F172A] shrink-0">SHA-256 SEAL :</span>
                      <code className="bg-white px-2 py-0.5 border border-[#E2E8F0] truncate max-w-xs text-[#2563EB]">
                        {item.sha256Seal}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopySeal(item.sha256Seal, item.id)}
                        className="p-1 hover:text-[#2563EB] transition-colors cursor-pointer shrink-0"
                        title={isFr ? "Copier le sceau" : "Copy seal"}
                      >
                        {isCopied ? <CheckCircle2 className="w-3 h-3 text-[#2563EB]" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <span className="px-2 py-0.5 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] font-bold">
                        {isFr ? "PROPRIÉTÉ INTELLECTUELLE CERTIFIED" : "CERTIFIED INTELLECTUAL PROPERTY"}
                      </span>
                      <span>
                        {new Date(item.uploadedAt).toLocaleDateString(isFr ? 'fr-FR' : 'en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
