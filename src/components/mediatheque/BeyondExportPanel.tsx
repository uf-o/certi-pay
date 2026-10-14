import React, { useState } from 'react';
import * as THREE from 'three';
import { Beyond3DItem, BeyondModelParams } from '../../types.js';
import { Beyond3DExporter } from '../../utils/exporters3D.js';
import { Download, FileCode, Check, ShieldCheck, Copy, Sparkles, Box } from 'lucide-react';

interface BeyondExportPanelProps {
  item: Beyond3DItem;
  params: BeyondModelParams;
  modelGroup: THREE.Group | null;
}

export const BeyondExportPanel: React.FC<BeyondExportPanelProps> = ({ item, params, modelGroup }) => {
  const [downloadingFormat, setDownloadingFormat] = useState<string | null>(null);
  const [copiedHash, setCopiedHash] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const baseFilename = `Certified_2126_${item.modelCode}_${params.materialFinish}`;

  const handleExport = async (format: 'glb' | 'gltf' | 'ply' | 'b3d' | 'json') => {
    if (!modelGroup && format !== 'json') {
      setStatusMessage('Génération 3D en cours...');
      return;
    }

    setDownloadingFormat(format);
    setStatusMessage(`Préparation de l'export ${format.toUpperCase()}...`);

    try {
      if (format === 'glb' && modelGroup) {
        await Beyond3DExporter.exportGLB(modelGroup, baseFilename);
      } else if (format === 'gltf' && modelGroup) {
        await Beyond3DExporter.exportGLTF(modelGroup, baseFilename);
      } else if (format === 'ply' && modelGroup) {
        await Beyond3DExporter.exportPLY(modelGroup, baseFilename);
      } else if (format === 'b3d' && modelGroup) {
        await Beyond3DExporter.exportB3D(modelGroup, item, params, baseFilename);
      } else if (format === 'json') {
        Beyond3DExporter.exportJSONSpec(item, params, baseFilename);
      }

      setStatusMessage(`Téléchargement ${format.toUpperCase()} terminé avec succès.`);
      setTimeout(() => setStatusMessage(null), 4000);
    } catch (err: any) {
      console.error(err);
      setStatusMessage(`Erreur lors de l'export: ${err?.message || 'Erreur inconnue'}`);
    } finally {
      setDownloadingFormat(null);
    }
  };

  const copyHash = () => {
    navigator.clipboard.writeText(item.certHash);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  return (
    <div id="beyond-export-panel-card" className="bg-white border border-[#CBD5E1] p-5 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-purple-50 border border-purple-600 flex items-center justify-center">
            <Download className="w-3.5 h-3.5 text-purple-600" />
          </div>
          <div>
            <h3 className="font-mono font-black text-xs uppercase tracking-wider text-[#0F172A]">
              EXPORT 3D CERTIFIÉ & STANDARDS DE L'INDUSTRIE
            </h3>
            <p className="text-[10px] font-mono text-[#64748B]">
              Téléchargez le modèle généré dans les formats .glb, .gltf, .ply, .b3d et .json
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-purple-50 border border-purple-300 text-purple-800 text-[10px] font-mono font-bold">
          <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
          <span>0.00% ZERO-FEE REGISTRY // IMMUTABLE</span>
        </div>
      </div>

      {/* Export Format Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* 1. GLB (Binary GLTF) */}
        <button
          onClick={() => handleExport('glb')}
          disabled={downloadingFormat !== null}
          className="p-3 border border-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE] text-left transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono font-black text-xs text-[#2563EB]">.GLB</span>
              <span className="text-[9px] font-mono font-bold bg-[#2563EB] text-white px-1">
                STANDARD WEB
              </span>
            </div>
            <p className="text-[10px] font-mono text-[#334155] mt-1">
              Binaire compact tout-en-un (Mesh + Matériaux + Émissifs). Idéal Web, AR, Three.js, Blender.
            </p>
          </div>
          <div className="mt-3 flex items-center gap-1 text-[10px] font-mono font-bold text-[#2563EB]">
            <Download className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" />
            <span>{downloadingFormat === 'glb' ? 'GÉNÉRATION...' : 'TÉLÉCHARGER .GLB'}</span>
          </div>
        </button>

        {/* 2. GLTF (JSON) */}
        <button
          onClick={() => handleExport('gltf')}
          disabled={downloadingFormat !== null}
          className="p-3 border border-[#CBD5E1] bg-white hover:bg-slate-50 text-left transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono font-black text-xs text-[#0F172A]">.GLTF</span>
              <span className="text-[9px] font-mono font-bold bg-slate-200 text-[#0F172A] px-1">
                JSON
              </span>
            </div>
            <p className="text-[10px] font-mono text-[#64748B] mt-1">
              Format textuel inspectable Khronos Group pour intégrations sur mesure ou shaders personnalisés.
            </p>
          </div>
          <div className="mt-3 flex items-center gap-1 text-[10px] font-mono font-bold text-[#0F172A]">
            <Download className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" />
            <span>{downloadingFormat === 'gltf' ? 'GÉNÉRATION...' : 'TÉLÉCHARGER .GLTF'}</span>
          </div>
        </button>

        {/* 3. PLY (Polygon File) */}
        <button
          onClick={() => handleExport('ply')}
          disabled={downloadingFormat !== null}
          className="p-3 border border-[#CBD5E1] bg-white hover:bg-slate-50 text-left transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono font-black text-xs text-[#0F172A]">.PLY</span>
              <span className="text-[9px] font-mono font-bold bg-slate-200 text-[#0F172A] px-1">
                POLYGON
              </span>
            </div>
            <p className="text-[10px] font-mono text-[#64748B] mt-1">
              Nuage de sommets et maillage surfacique universel (Stanford PLY). Compatible CAO et impression 3D.
            </p>
          </div>
          <div className="mt-3 flex items-center gap-1 text-[10px] font-mono font-bold text-[#0F172A]">
            <Download className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" />
            <span>{downloadingFormat === 'ply' ? 'GÉNÉRATION...' : 'TÉLÉCHARGER .PLY'}</span>
          </div>
        </button>

        {/* 4. B3D (Blitz3D Format) */}
        <button
          onClick={() => handleExport('b3d')}
          disabled={downloadingFormat !== null}
          className="p-3 border border-[#CBD5E1] bg-white hover:bg-slate-50 text-left transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono font-black text-xs text-[#0F172A]">.B3D</span>
              <span className="text-[9px] font-mono font-bold bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] px-1">
                BLITZ3D
              </span>
            </div>
            <p className="text-[10px] font-mono text-[#64748B] mt-1">
              Structure binaire BB3D native (Chunks VRTS, TRIS, MESH, NODE) pour moteurs rétro et compatibilité.
            </p>
          </div>
          <div className="mt-3 flex items-center gap-1 text-[10px] font-mono font-bold text-[#0F172A]">
            <Download className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" />
            <span>{downloadingFormat === 'b3d' ? 'GÉNÉRATION...' : 'TÉLÉCHARGER .B3D'}</span>
          </div>
        </button>

        {/* 5. JSON Spec Paramétrique */}
        <button
          onClick={() => handleExport('json')}
          disabled={downloadingFormat !== null}
          className="p-3 border border-purple-300 bg-purple-50/50 hover:bg-purple-50 text-left transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono font-black text-xs text-purple-800">.JSON SPEC</span>
              <span className="text-[9px] font-mono font-bold bg-purple-600 text-white px-1">
                OFFICIEL
              </span>
            </div>
            <p className="text-[10px] font-mono text-[#334155] mt-1">
              Spécification paramétrique complète, tokens de la charte Certified, dimensions et hachage d'intégrité.
            </p>
          </div>
          <div className="mt-3 flex items-center gap-1 text-[10px] font-mono font-bold text-purple-800">
            <FileCode className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" />
            <span>{downloadingFormat === 'json' ? 'GÉNÉRATION...' : 'TÉLÉCHARGER .JSON'}</span>
          </div>
        </button>
      </div>

      {/* Status Notice */}
      {statusMessage && (
        <div className="px-3 py-2 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] text-xs font-mono font-bold flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Certified SHA-256 Hash & Grammar Signature */}
      <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="text-[#64748B] text-[11px]">CERTIFICAT D'AUTHENTICITÉ SHA-256 :</span>
          <code className="px-2 py-0.5 bg-white border border-[#CBD5E1] text-[#0F172A] font-mono text-[10px] font-bold">
            {item.certHash}
          </code>
        </div>

        <button
          onClick={copyHash}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono font-bold uppercase bg-white hover:bg-slate-100 text-[#0F172A] border border-[#CBD5E1] cursor-pointer"
        >
          {copiedHash ? <Check className="w-3 h-3 text-purple-600" /> : <Copy className="w-3 h-3" />}
          <span>{copiedHash ? 'COPIÉ' : 'COPIER LE HASH'}</span>
        </button>
      </div>
    </div>
  );
};
