import React from 'react';
import { useApp } from '../context/AppContext.js';
import { Globe } from 'lucide-react';

export const LanguageSelector: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { language, setLanguage } = useApp();

  return (
    <div
      id="language-switcher-control"
      className={`inline-flex items-center bg-[#F1F5F9] border border-[#CBD5E1] p-0.5 font-mono text-[11px] ${className}`}
      title="Basculer entre Français et Anglais / Switch between French and English"
    >
      <div className="flex items-center px-1.5 text-[#64748B]">
        <Globe className="w-3.5 h-3.5 text-[#2563EB]" />
      </div>

      <button
        id="btn-lang-fr"
        onClick={() => setLanguage('fr')}
        className={`px-2 py-1 font-black uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-1 ${
          language === 'fr'
            ? 'bg-[#2563EB] text-white shadow-xs font-bold'
            : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#E2E8F0]'
        }`}
      >
        <span>FR</span>
      </button>

      <button
        id="btn-lang-en"
        onClick={() => setLanguage('en')}
        className={`px-2 py-1 font-black uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-1 ${
          language === 'en'
            ? 'bg-[#2563EB] text-white shadow-xs font-bold'
            : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#E2E8F0]'
        }`}
      >
        <span>EN</span>
      </button>
    </div>
  );
};
