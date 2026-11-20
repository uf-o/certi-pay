import React from 'react';
import { RefreshCw, X } from 'lucide-react';
import { useAppUpdate } from '../hooks/useAppUpdate.js';
import { useApp } from '../context/AppContext.js';

export const AppUpdatePrompt: React.FC = () => {
  const { language } = useApp() as any;
  const isFr = language === 'fr';
  const {
    updateAvailable,
    dismissed,
    isUpdating,
    isStandaloneApp,
    statusText,
    applyAppUpdate,
    dismissPrompt
  } = useAppUpdate();

  if (!updateAvailable || dismissed) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={isFr ? 'Mise à jour disponible' : 'Update available'}
      className="fixed bottom-20 sm:bottom-5 left-3 right-3 sm:left-auto sm:right-5 sm:w-96 z-50 bg-white border-2 border-[#2563EB] shadow-2xl p-4 font-mono animate-in slide-in-from-bottom-4 duration-200"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="w-8 h-8 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
            <RefreshCw className={`w-4 h-4 ${isUpdating ? 'animate-spin' : ''}`} />
          </div>
          <div className="min-w-0">
            <h4 className="font-display font-black text-xs sm:text-sm uppercase tracking-tight text-[#0F172A]">
              {isFr ? 'Mise à jour disponible' : 'Update available'}
            </h4>
            <p className="text-[11px] text-[#475569] mt-1 leading-snug">
              {isUpdating && statusText
                ? statusText
                : isFr
                ? isStandaloneApp
                  ? 'Une nouvelle version publiée de Certi-Pay est prête pour votre application installée.'
                  : 'Une nouvelle version publiée de Certi-Pay est disponible.'
                : 'A newly published version of Certi-Pay is ready.'}
            </p>
          </div>
        </div>

        {!isUpdating && (
          <button
            type="button"
            onClick={dismissPrompt}
            className="text-[#94A3B8] hover:text-[#0F172A] p-0.5 cursor-pointer shrink-0"
            aria-label={isFr ? 'Fermer' : 'Close'}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => void applyAppUpdate()}
          disabled={isUpdating}
          className="flex-1 px-3 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-70 text-white font-mono font-bold text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isUpdating ? 'animate-spin' : ''}`} />
          <span>
            {isUpdating
              ? isFr
                ? 'Mise à jour…'
                : 'Updating…'
              : isFr
              ? "Mettre l'appli à jour"
              : 'Update app'}
          </span>
        </button>

        {!isUpdating && (
          <button
            type="button"
            onClick={dismissPrompt}
            className="px-3 py-2 bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#475569] border border-[#CBD5E1] font-mono font-bold text-[11px] uppercase tracking-wider cursor-pointer transition-colors"
          >
            {isFr ? 'Plus tard' : 'Later'}
          </button>
        )}
      </div>
    </div>
  );
};
