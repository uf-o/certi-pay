import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall.js';
import { useApp } from '../context/AppContext.js';
import { Download, Smartphone, Laptop, Check, X, Share, PlusSquare, ArrowDownToLine } from 'lucide-react';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { language } = useApp();
  const isFr = language === 'fr';
  const [showUniversalModal, setShowUniversalModal] = useState(false);

  // If already running as standalone PWA app, hide or display verified status
  if (isInstalled) {
    return null;
  }

  const handleButtonClick = async () => {
    if (isInstallable) {
      const installedSuccessfully = await install();
      if (!installedSuccessfully) {
        setShowUniversalModal(true);
      }
    } else {
      setShowUniversalModal(true);
    }
  };

  return (
    <>
      <button
        id="btn-nav-pwa-install"
        onClick={handleButtonClick}
        className="relative flex items-center space-x-1 sm:space-x-1.5 px-2 sm:px-2.5 py-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-[10px] sm:text-xs uppercase tracking-wider transition-all cursor-pointer shrink-0 border border-[#1D4ED8] shadow-xs hover:shadow-md animate-pulse active:scale-95"
        title={
          isFr
            ? "Télécharger et installer l'écosystème complet CERTIFIED (Landing Page, Station de travail, Pay Hub)"
            : "Download & Install complete CERTIFIED suite (Landing page, Workspace, Pay Hub)"
        }
        aria-label="Download CERTIFIED App"
      >
        <ArrowDownToLine className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5] text-white shrink-0" />
        <span className="whitespace-nowrap font-black">
          {isFr ? 'Installer App' : 'Install App'}
        </span>
        <span className="hidden md:inline-flex px-1 py-0.2 bg-[#1D4ED8] text-[#EFF6FF] font-mono text-[7px] font-black tracking-widest uppercase rounded-2xs">
          PWA
        </span>
      </button>

      {/* Universal Multi-Platform Installation Guide Modal */}
      {showUniversalModal && (
        <div
          id="pwa-install-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-3 sm:p-4 animate-in fade-in duration-150 font-mono"
          onClick={() => setShowUniversalModal(false)}
        >
          <div
            className="w-full max-w-lg bg-white border-2 border-[#2563EB] shadow-2xl p-5 sm:p-6 text-left relative overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {/* Header highlight */}
            <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] pb-3 mb-4">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#EFF6FF] border border-[#2563EB] flex items-center justify-center text-[#2563EB] shrink-0">
                  <Download className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className="text-[10px] uppercase font-black tracking-wider bg-[#EFF6FF] text-[#2563EB] px-1.5 py-0.5 border border-[#2563EB]">
                      PWA Universelle
                    </span>
                    <span className="text-[10px] text-[#64748B] font-bold">Suite Complète</span>
                  </div>
                  <h3 className="font-display font-black text-base sm:text-lg text-[#0F172A] uppercase tracking-tight mt-0.5">
                    {isFr ? "Installer la Suite CERTIFIED" : "Install CERTIFIED Full Suite"}
                  </h3>
                </div>
              </div>
              <button
                id="btn-close-pwa-modal"
                onClick={() => setShowUniversalModal(false)}
                className="text-[#64748B] hover:text-[#0F172A] p-1 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#475569] leading-relaxed mb-4">
              {isFr
                ? "Installez l'écosystème complet CERTIFIED (portail de présentation, partenaires & écoles, station de travail créative et Pay Hub) directement sur votre appareil. Vous téléchargez tout pour un accès instantané et fluide, même hors ligne."
                : "Install the complete CERTIFIED ecosystem (presentation portal, partner schools, creative workspace, and Pay Hub) directly on your device. Everything is downloaded for instant seamless access, even offline."}
            </p>

            {/* Direct Trigger button if supported on browser */}
            {isInstallable && (
              <div className="mb-4 p-3 bg-[#EFF6FF] border border-[#2563EB] flex items-center justify-between gap-2">
                <div className="text-xs text-[#1E40AF] font-bold">
                  {isFr ? "Installation automatique détectée !" : "Direct 1-click install available!"}
                </div>
                <button
                  onClick={async () => {
                    await install();
                    setShowUniversalModal(false);
                  }}
                  className="px-3 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white border border-[#1D4ED8] font-black text-xs uppercase cursor-pointer transition-colors shadow-2xs"
                >
                  {isFr ? 'Installer maintenant' : 'Install now'}
                </button>
              </div>
            )}

            {/* Step-by-step Tabs for iPhone & Android & Desktop */}
            <div className="space-y-3">
              {/* iPhone / iPad */}
              <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="flex items-center space-x-2 text-xs font-black text-[#0F172A] uppercase mb-1.5">
                  <Smartphone className="w-4 h-4 text-[#2563EB]" />
                  <span>{isFr ? 'iPhone & iPad (Apple Safari)' : 'iPhone & iPad (Apple Safari)'}</span>
                </div>
                <ol className="text-[11px] text-[#475569] space-y-1 list-decimal list-inside pl-1">
                  <li>
                    {isFr ? "Appuyez sur l'icône de" : "Tap the"}{' '}
                    <strong className="text-[#0F172A] inline-flex items-center mx-0.5">
                      <Share className="w-3 h-3 inline mr-0.5 text-[#2563EB]" /> Partage (Share)
                    </strong>{' '}
                    {isFr ? "dans la barre Safari." : "button in Safari."}
                  </li>
                  <li>
                    {isFr ? "Faites défiler vers le bas et touchez" : "Scroll down and tap"}{' '}
                    <strong className="text-[#0F172A] inline-flex items-center mx-0.5">
                      <PlusSquare className="w-3 h-3 inline mr-0.5 text-[#2563EB]" /> {isFr ? "Sur l'écran d'accueil" : "Add to Home Screen"}
                    </strong>.
                  </li>
                  <li>
                    {isFr ? "Validez en touchant" : "Confirm by tapping"}{' '}
                    <strong className="text-[#0F172A]">{isFr ? "Ajouter" : "Add"}</strong>.
                  </li>
                </ol>
              </div>

              {/* Android (Samsung, Xiaomi, Pixel, Huawei, Oppo, etc.) */}
              <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="flex items-center space-x-2 text-xs font-black text-[#0F172A] uppercase mb-1.5">
                  <Smartphone className="w-4 h-4 text-[#7C3AED]" />
                  <span>{isFr ? 'Android (Samsung, Xiaomi, Pixel, Oppo, Huawei)' : 'Android (Samsung, Xiaomi, Pixel, etc.)'}</span>
                </div>
                <ol className="text-[11px] text-[#475569] space-y-1 list-decimal list-inside pl-1">
                  <li>
                    {isFr ? "Ouvrez le menu Chrome/Navigateur" : "Open Chrome/Browser menu"}{' '}
                    <strong className="text-[#0F172A]">(⋮)</strong> {isFr ? "en haut à droite." : "in top right."}
                  </li>
                  <li>
                    {isFr ? "Touchez" : "Tap"}{' '}
                    <strong className="text-[#0F172A]">
                      {isFr ? "« Installer l'application » ou « Ajouter à l'écran d'accueil »" : "« Install app » or « Add to Home Screen »"}
                    </strong>.
                  </li>
                  <li>
                    {isFr ? "L'icône CERTIFIED apparaîtra sur votre écran d'accueil." : "The CERTIFIED icon will appear on your home screen."}
                  </li>
                </ol>
              </div>

              {/* Desktop (PC Windows, Mac, Linux) */}
              <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="flex items-center space-x-2 text-xs font-black text-[#0F172A] uppercase mb-1.5">
                  <Laptop className="w-4 h-4 text-[#7C3AED]" />
                  <span>{isFr ? 'Ordinateur Desktop (Chrome, Edge, Brave)' : 'Desktop (Chrome, Edge, Brave)'}</span>
                </div>
                <p className="text-[11px] text-[#475569] leading-snug">
                  {isFr
                    ? "Cliquez sur l'icône d'installation dans la barre d'adresse de votre navigateur (icône d'ordinateur ou flèche vers le bas) ou via le menu du navigateur (Installer CERTIFIED)."
                    : "Click the install icon in your browser address bar (desktop icon or download arrow) or use the browser menu (Install CERTIFIED)."}
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                id="btn-pwa-modal-understood"
                onClick={() => setShowUniversalModal(false)}
                className="w-full sm:w-auto px-4 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer text-center"
              >
                {isFr ? "J'ai compris" : "Got it"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
