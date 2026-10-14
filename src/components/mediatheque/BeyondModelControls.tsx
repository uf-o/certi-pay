import React from 'react';
import { BeyondModelParams, Beyond3DItem } from '../../types.js';
import { Sliders, Sparkles, Activity, Layers, Palette, RefreshCw } from 'lucide-react';

interface BeyondModelControlsProps {
  item: Beyond3DItem;
  params: BeyondModelParams;
  onChange: (updated: BeyondModelParams) => void;
  onReset: () => void;
}

export const BeyondModelControls: React.FC<BeyondModelControlsProps> = ({
  item,
  params,
  onChange,
  onReset
}) => {
  const updateParam = <K extends keyof BeyondModelParams>(key: K, value: BeyondModelParams[K]) => {
    onChange({ ...params, [key]: value });
  };

  return (
    <div id="beyond-model-controls-card" className="bg-white border border-[#CBD5E1] p-5 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#EFF6FF] border border-[#2563EB] flex items-center justify-center">
            <Sliders className="w-3.5 h-3.5 text-[#2563EB]" />
          </div>
          <div>
            <h3 className="font-mono font-black text-xs uppercase tracking-wider text-[#0F172A]">
              PARAMÈTRES GÉOMÉTRIQUES & FLUID MINIMALISM
            </h3>
            <p className="text-[10px] font-mono text-[#64748B]">
              Ajustez les courbures, lévitation et flux d'énergie en temps réel
            </p>
          </div>
        </div>

        <button
          onClick={onReset}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono font-bold uppercase bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#334155] border border-[#CBD5E1] transition-all cursor-pointer"
          title="Réinitialiser les paramètres par défaut du modèle"
        >
          <RefreshCw className="w-3 h-3" />
          RÉINITIALISER
        </button>
      </div>

      {/* Grid of Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
        {/* Group 1: Materials & Finishes */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-black text-[#0F172A] uppercase tracking-wider">
            <Palette className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>FINITION MONOCOQUE</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'pearl_white', label: 'Blanc Perle', hex: '#FFFFFF', border: 'border-slate-300' },
              { id: 'titanium_brushed', label: 'Titane Brossé', hex: '#E2E8F0', border: 'border-slate-400' },
              { id: 'obsidian_black', label: 'Obsidienne', hex: '#0F172A', border: 'border-slate-800' }
            ].map((mat) => (
              <button
                key={mat.id}
                onClick={() => updateParam('materialFinish', mat.id as any)}
                className={`p-2 text-left border flex flex-col justify-between h-16 transition-all cursor-pointer ${
                  params.materialFinish === mat.id
                    ? 'border-[#2563EB] bg-[#EFF6FF] ring-1 ring-[#2563EB]'
                    : 'border-[#CBD5E1] bg-white hover:bg-slate-50'
                }`}
              >
                <span
                  className="w-4 h-4 border shadow-2xs"
                  style={{ backgroundColor: mat.hex }}
                />
                <span className="text-[10px] font-mono font-bold leading-tight text-[#0F172A]">
                  {mat.label}
                </span>
              </button>
            ))}
          </div>

          {/* Energy Core Color */}
          <div className="pt-2">
            <label className="block text-[10px] font-mono font-bold text-[#64748B] uppercase mb-1.5">
              SPECTRE D'ÉNERGIE (ACCENT 5%)
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: 'royal_blue', label: 'Bleu Roi Certified', hex: '#2563EB', desc: 'Interface / Flux' },
                { id: 'success_purple', label: 'Pourpre Réacteur', hex: '#7C3AED', desc: 'Réacteur 0-Fee' },
                { id: 'ultraviolet', label: 'Ultraviolet', hex: '#8B5CF6', desc: 'Champ Quantique' },
                { id: 'pure_white', label: 'Lumière Pure', hex: '#FFFFFF', desc: 'Singularité' }
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => updateParam('energyColor', c.id as any)}
                  className={`p-1.5 border flex items-center gap-2 transition-all cursor-pointer ${
                    params.energyColor === c.id
                      ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB] font-bold'
                      : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-slate-50'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full shrink-0 shadow-2xs" style={{ backgroundColor: c.hex }} />
                  <div className="text-left leading-none">
                    <div className="text-[10px] font-mono font-bold">{c.label}</div>
                    <div className="text-[8px] font-mono text-[#64748B]">{c.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Group 2: Core Reactor & Levitation Rings */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-black text-[#0F172A] uppercase tracking-wider">
            <Activity className="w-3.5 h-3.5 text-[#7C3AED]" />
            <span>RÉACTEUR & LÉVITATION MAGNÉTIQUE</span>
          </div>

          {/* Core Shape */}
          <div>
            <label className="block text-[10px] font-mono font-bold text-[#64748B] uppercase mb-1">
              GÉOMÉTRIE DU CŒUR CENTRAL
            </label>
            <div className="grid grid-cols-4 gap-1">
              {[
                { id: 'spherical', label: 'Sphère' },
                { id: 'toroidal', label: 'Torus' },
                { id: 'crystalline', label: 'Cristal' },
                { id: 'cylindrical', label: 'Cylindre' }
              ].map((shape) => (
                <button
                  key={shape.id}
                  onClick={() => updateParam('coreType', shape.id as any)}
                  className={`py-1 text-center text-[10px] font-mono font-bold uppercase border transition-all cursor-pointer ${
                    params.coreType === shape.id
                      ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                      : 'bg-white text-[#334155] border-[#CBD5E1] hover:bg-slate-50'
                  }`}
                >
                  {shape.label}
                </button>
              ))}
            </div>
          </div>

          {/* Core Intensity Slider */}
          <div>
            <div className="flex justify-between text-[10px] font-mono text-[#64748B] mb-1">
              <span>LUMINANCE DU CŒUR</span>
              <strong className="text-[#0F172A]">{params.coreIntensity.toFixed(1)}x</strong>
            </div>
            <input
              type="range"
              min="0.2"
              max="2.5"
              step="0.1"
              value={params.coreIntensity}
              onChange={(e) => updateParam('coreIntensity', parseFloat(e.target.value))}
              className="w-full h-1.5 bg-[#E2E8F0] accent-[#7C3AED] cursor-pointer"
            />
          </div>

          {/* Ring Count & Radius */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <div className="flex justify-between text-[10px] font-mono text-[#64748B] mb-1">
                <span>ANNEAUX (TORUS)</span>
                <strong className="text-[#0F172A]">{params.ringCount}</strong>
              </div>
              <input
                type="range"
                min="0"
                max="4"
                step="1"
                value={params.ringCount}
                onChange={(e) => updateParam('ringCount', parseInt(e.target.value))}
                className="w-full h-1.5 bg-[#E2E8F0] accent-[#2563EB] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[10px] font-mono text-[#64748B] mb-1">
                <span>RAYON D'ANNEAU</span>
                <strong className="text-[#0F172A]">{params.ringRadius.toFixed(1)}m</strong>
              </div>
              <input
                type="range"
                min="0.6"
                max="3.0"
                step="0.1"
                value={params.ringRadius}
                onChange={(e) => updateParam('ringRadius', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-[#E2E8F0] accent-[#2563EB] cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Group 3: Proportions & Dynamics */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-black text-[#0F172A] uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>DIMENSIONS & DYNAMIQUE</span>
          </div>

          {/* Sliders for length and width */}
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-[10px] font-mono text-[#64748B] mb-1">
                <span>LONGUEUR FUSELAGE</span>
                <strong className="text-[#0F172A]">{params.bodyLength.toFixed(1)}m</strong>
              </div>
              <input
                type="range"
                min="1.5"
                max="7.0"
                step="0.2"
                value={params.bodyLength}
                onChange={(e) => updateParam('bodyLength', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-[#E2E8F0] accent-[#8B5CF6] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[10px] font-mono text-[#64748B] mb-1">
                <span>LARGEUR / ENVERGURE</span>
                <strong className="text-[#0F172A]">{params.bodyWidth.toFixed(1)}m</strong>
              </div>
              <input
                type="range"
                min="0.6"
                max="5.0"
                step="0.2"
                value={params.bodyWidth}
                onChange={(e) => updateParam('bodyWidth', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-[#E2E8F0] accent-[#8B5CF6] cursor-pointer"
              />
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="pt-2 space-y-2 border-t border-[#E2E8F0]">
            <label className="flex items-center justify-between text-[10px] font-mono font-bold cursor-pointer">
              <span className="text-[#334155]">MODE FIL DE FER (WIREFRAME)</span>
              <input
                type="checkbox"
                checked={params.wireframe}
                onChange={(e) => updateParam('wireframe', e.target.checked)}
                className="w-4 h-4 accent-[#2563EB] cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between text-[10px] font-mono font-bold cursor-pointer">
              <span className="text-[#334155]">ANIMATION DE LÉVITATION</span>
              <input
                type="checkbox"
                checked={params.levitationAnimation}
                onChange={(e) => updateParam('levitationAnimation', e.target.checked)}
                className="w-4 h-4 accent-[#2563EB] cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between text-[10px] font-mono font-bold cursor-pointer">
              <span className="text-[#334155]">PULSATION DU CŒUR QUANTIQUE</span>
              <input
                type="checkbox"
                checked={params.pulseAnimation}
                onChange={(e) => updateParam('pulseAnimation', e.target.checked)}
                className="w-4 h-4 accent-[#7C3AED] cursor-pointer"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
