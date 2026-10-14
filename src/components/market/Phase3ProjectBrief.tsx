import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  FileText,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  DollarSign,
  Zap,
  Plus,
  Trash2,
  Calendar,
  Building2,
  Sparkles,
  Download,
  Share2,
  ShieldCheck,
  Users,
  Target
} from 'lucide-react';

export const Phase3ProjectBrief: React.FC = () => {
  const {
    projectBrief,
    setProjectBrief,
    selectedCompany,
    selectedOpportunity,
    setMarketPhase,
    setMarketView,
    addToast,
    t,
    language
  } = useApp();

  const isFr = language === 'fr';

  const [newDeliverableTitle, setNewDeliverableTitle] = useState('');
  const [newDeliverableFormat, setNewDeliverableFormat] = useState('');
  const [newDeliverableHours, setNewDeliverableHours] = useState(12);

  if (!projectBrief || !selectedOpportunity) {
    return (
      <div className="bg-white border border-[#E2E8F0] p-12 text-center shadow-sm font-mono">
        <FileText className="w-12 h-12 text-[#94A3B8] mx-auto mb-3" />
        <h3 className="font-display font-black text-xl text-[#0F172A] uppercase tracking-tight">
          {isFr ? "Aucun Brief Projet Actif" : "No Active Project Brief"}
        </h3>
        <p className="text-xs text-[#64748B] mt-1 uppercase">
          {isFr ? "Veuillez sélectionner une opportunité dans l'Étape 02 pour construire un brief." : "Please select an opportunity in Step 02 to build a project brief."}
        </p>
        <button
          onClick={() => setMarketPhase(2)}
          className="mt-4 px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider shadow-sm cursor-pointer"
        >
          {t('p3_back_to_p2', 'Retour aux Concepts (Étape 02)')}
        </button>
      </div>
    );
  }

  const handleAddDeliverable = () => {
    if (!newDeliverableTitle.trim()) return;
    const newDeliv = {
      id: `deliv_${Date.now()}`,
      title: newDeliverableTitle,
      description: isFr ? 'Package de livrable vérifié certifié' : 'Verified certified deliverable package',
      format: newDeliverableFormat || (isFr ? 'Asset Numérique / Spécification JSON' : 'Digital Asset / JSON Specification'),
      estimated_hours: Number(newDeliverableHours) || 10,
      status: 'pending' as const
    };

    setProjectBrief({
      ...projectBrief,
      deliverables: [...projectBrief.deliverables, newDeliv]
    });
    setNewDeliverableTitle('');
    setNewDeliverableFormat('');
    addToast('success', isFr ? 'Livrable Ajouté' : 'Deliverable Added', isFr ? 'Nouveau lot de travail ajouté au cahier des charges.' : 'New work package added to specifications.');
  };

  const handleRemoveDeliverable = (id: string) => {
    setProjectBrief({
      ...projectBrief,
      deliverables: projectBrief.deliverables.filter(d => d.id !== id)
    });
  };

  const handleExportBriefJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(projectBrief, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `brief_${selectedCompany?.name || 'enterprise'}_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addToast('info', isFr ? 'Brief Exporté' : 'Brief Exported', isFr ? 'Téléchargement du fichier JSON du brief projet.' : 'Downloading project brief JSON file.');
  };

  return (
    <div className="space-y-8 font-mono">
      {/* Header Banner */}
      <div className="bg-white border border-[#E2E8F0] p-6 lg:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5 mb-5">
          <div>
            <div className="flex items-center space-x-2 text-xs text-[#2563EB] uppercase tracking-widest mb-1.5 font-black">
              <OfficialCertificationBadge size="xs" />
              <span>{t('p3_header_tag', "ÉTAPE 03 / 05 — CAHIER DES CHARGES & LIVRABLES DÉTAILLÉS")}</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-display font-black text-[#0F172A] uppercase tracking-tighter leading-none">
              {projectBrief.title}
            </h1>
            <p className="text-xs text-[#64748B] mt-1 uppercase">
              {isFr ? "ENTREPRISE :" : "ENTERPRISE:"} {selectedCompany?.name} • {isFr ? "OPPORTUNITÉ CIBLE :" : "TARGET OPPORTUNITY:"} {selectedOpportunity.name}
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setMarketPhase(2)}
              className="flex items-center space-x-1.5 text-xs uppercase font-bold text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] px-3 py-2 bg-[#F8FAFC] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isFr ? "Concepts (02)" : "Concepts (02)"}</span>
            </button>

            <button
              onClick={() => setMarketView('teams')}
              className="flex items-center space-x-1.5 text-xs uppercase font-bold text-[#2563EB] hover:bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-2 bg-white transition-colors cursor-pointer"
              title={isFr ? "Gérer l'équipe du projet, inviter des membres ou consulter les rémunérations" : "Manage project team and invites"}
            >
              <Users className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{isFr ? "Équipe Projet" : "Project Team"}</span>
            </button>

            <button
              onClick={handleExportBriefJson}
              className="flex items-center space-x-1.5 text-xs uppercase font-bold text-[#1E293B] hover:bg-[#E2E8F0] border border-[#CBD5E1] px-3 py-2 bg-[#F1F5F9] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Export JSON</span>
            </button>
          </div>
        </div>

        {/* Narrative Strategy Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
            <span className="text-[9px] text-[#2563EB] uppercase font-black block mb-1">
              {isFr ? "Goulot d'Étranglement Entreprise" : "Enterprise Bottleneck / Challenge"}
            </span>
            <p className="text-[#0F172A] font-bold">
              {projectBrief.problem_statement}
            </p>
          </div>

          <div className="bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
            <span className="text-[9px] text-[#2563EB] uppercase font-black block mb-1">
              {isFr ? "Mandat de Mission Stratégique" : "Strategic Execution Mandate"}
            </span>
            <p className="text-[#0F172A] font-bold">
              {projectBrief.mission_statement}
            </p>
          </div>

          <div className="bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
            <span className="text-[9px] text-[#2563EB] uppercase font-black block mb-1">
              {isFr ? "Impact & Taux Horaire Estimé" : "Impact & Estimated Hourly Rate"}
            </span>
            <p className="text-[#0F172A] font-bold">
              ${projectBrief.estimated_rate_per_hour}/{isFr ? "heure" : "hour"} • {projectBrief.total_estimated_hours} {isFr ? "Heures Prévues" : "Estimated Hours"}
            </p>
          </div>
        </div>

        {/* Utilité Directe pour le Client (ROI & Bénéfices Entreprise) */}
        <div className="mt-4 bg-[#1E3A8A] border-2 border-[#3B82F6] p-4 text-xs space-y-1.5 shadow-sm text-white">
          <div className="flex items-center space-x-2">
            <Target className="w-4 h-4 text-white shrink-0" />
            <span className="text-[11px] text-white uppercase font-black tracking-wider">
              {isFr ? "Utilité Directe pour le Client (ROI & Valeur Opérationnelle)" : "Direct Client Utility (ROI & Operational Value)"}
            </span>
          </div>
          <p className="text-white font-medium pl-6 leading-relaxed font-sans text-xs">
            {projectBrief.client_utility || selectedOpportunity?.client_utility || (isFr
              ? `Ce brief fournit à ${selectedCompany?.name || "l'entreprise"} une solution opérationnelle clé en main qui élimine le goulot "${projectBrief.problem_statement}", génère des gains de productivité mesurables et garantit un retour sur investissement rapide.`
              : `This brief provides ${selectedCompany?.name || "the enterprise"} with a turnkey operational solution that resolves "${projectBrief.problem_statement}", unlocks measurable productivity gains, and ensures rapid return on investment.`)}
          </p>
        </div>
      </div>

      {/* Deliverables Breakdown List */}
      <div className="bg-white border border-[#E2E8F0] p-6 lg:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
          <div>
            <h2 className="text-2xl font-display font-black text-[#0F172A] uppercase tracking-tight">
              {isFr ? "Lots de Travail & Livrables Certifiés" : "Work Packages & Certified Deliverables"}
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              {isFr ? "Spécifications exactes et formats attendus pour l'exécution du contrat." : "Exact specifications and expected formats for contract execution."}
            </p>
          </div>

          <span className="text-xs bg-[#2563EB]/10 text-[#2563EB] px-3 py-1 border border-[#2563EB]/30 font-black uppercase tracking-wider">
            {projectBrief.deliverables.length} {isFr ? "Livrables" : "Deliverables"}
          </span>
        </div>

        <div className="space-y-3">
          {projectBrief.deliverables.map((deliv, idx) => (
            <div
              key={deliv.id || idx}
              className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs hover:border-[#2563EB] transition-colors"
            >
              <div className="flex items-start space-x-3">
                <span className="text-xs font-black text-[#2563EB] mt-0.5">
                  #{String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h4 className="font-bold text-sm text-[#0F172A] uppercase">
                    {deliv.title}
                  </h4>
                  <p className="text-[#64748B] text-xs mt-0.5">
                    {deliv.description}
                  </p>
                  <div className="flex items-center space-x-3 text-[11px] text-[#475569] mt-2">
                    <span className="bg-white px-2 py-0.5 border border-[#CBD5E1] text-[#2563EB] font-bold">
                      Format: {deliv.format}
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-[#64748B]" />
                      <span>{deliv.estimated_hours}h {isFr ? "estimées" : "estimated"}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 self-end md:self-center">
                <button
                  onClick={() => handleRemoveDeliverable(deliv.id)}
                  className="p-2 text-[#94A3B8] hover:text-red-600 cursor-pointer transition-colors"
                  title={isFr ? "Supprimer le livrable" : "Delete deliverable"}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add custom deliverable form */}
        <div className="bg-[#F8FAFC] p-4 border border-[#E2E8F0] space-y-3 text-xs">
          <span className="text-[10px] text-[#2563EB] uppercase font-black tracking-wider block">
            {isFr ? "+ Ajouter un Lot de Livrable Spécifique" : "+ Add a Specific Deliverable Package"}
          </span>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5">
              <input
                type="text"
                value={newDeliverableTitle}
                onChange={e => setNewDeliverableTitle(e.target.value)}
                placeholder={isFr ? "Intitulé du livrable..." : "Deliverable title..."}
                className="w-full p-2.5 bg-white border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
            <div className="md:col-span-4">
              <input
                type="text"
                value={newDeliverableFormat}
                onChange={e => setNewDeliverableFormat(e.target.value)}
                placeholder={isFr ? "Format (ex: Figma Design System, 4K Master, React Component...)" : "Format (e.g. Figma Design System, 4K Master, React Component...)"}
                className="w-full p-2.5 bg-white border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
            <div className="md:col-span-2">
              <input
                type="number"
                value={newDeliverableHours}
                onChange={e => setNewDeliverableHours(Number(e.target.value))}
                placeholder={isFr ? "Heures" : "Hours"}
                className="w-full p-2.5 bg-white border border-[#CBD5E1] text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
            <div className="md:col-span-1">
              <button
                onClick={handleAddDeliverable}
                className="w-full h-full py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black uppercase text-xs flex items-center justify-center cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* CTA Proceed to Phase 4 (Post Studio) */}
        <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#64748B]">
            {isFr ? "Étape suivante : Génération des 3 angles de publication X et prévisualisation officielle." : "Next step: Generation of 3 X publication angles and official preview."}
          </div>

          <button
            id="btn-proceed-to-phase4"
            onClick={() => setMarketPhase(4)}
            className="w-full sm:w-auto px-8 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black text-xs uppercase tracking-wider shadow-sm flex items-center justify-center space-x-2 transition-all cursor-pointer"
          >
            <span>{t('p3_proceed_post_studio', 'PASSER AU POST STUDIO X (ÉTAPE 04)')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
