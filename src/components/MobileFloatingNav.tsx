import React from 'react';
import { useApp } from '../context/AppContext.js';
import { Send, QrCode, ShieldCheck, Link2, BookOpen } from 'lucide-react';

export const MobileFloatingNav: React.FC = () => {
  const {
    payTab = 'transfer',
    setPayTab,
    language,
    showOfficialAgrementModal,
    setShowOfficialAgrementModal
  } = useApp() as any;
  const isFr = language === 'fr';

  const mobileP2pTabs = [
    {
      id: 'transfer',
      label: isFr ? 'Virement' : 'Transfer',
      badge: 'P2P',
      icon: Send
    },
    {
      id: 'payment_link',
      label: isFr ? 'Lien Pay' : 'Pay Link',
      badge: isFr ? 'LIENS' : 'LINKS',
      icon: Link2
    },
    {
      id: 'receive',
      label: isFr ? 'Recevoir' : 'Receive',
      badge: 'QR ID',
      icon: QrCode
    },
    {
      id: 'agent_guide',
      label: isFr ? 'Guide' : 'Guide',
      badge: 'AGENTS',
      icon: BookOpen
    },
    {
      id: 'autorisation',
      label: isFr ? 'Autorisation' : 'Authorization',
      badge: 'AGRÉMENT',
      icon: ShieldCheck
    }
  ];

  return (
    <nav
      id="bottom-floating-nav-bar"
      aria-label="Navigation fixe Certi-Pay"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-[#2563EB] shadow-[0_-8px_30px_rgba(15,23,42,0.15)] px-2 py-1.5"
    >
      <div className="max-w-md mx-auto flex items-center gap-1 sm:gap-1.5">
        {mobileP2pTabs.map(tab => {
          const Icon = tab.icon;
          const isAutorisation = tab.id === 'autorisation';
          const isActive = isAutorisation
            ? showOfficialAgrementModal
            : (payTab === tab.id && !showOfficialAgrementModal);

          return (
            <button
              key={tab.id}
              id={`mobile-tab-${tab.id}`}
              onClick={() => {
                if (isAutorisation) {
                  setShowOfficialAgrementModal(true);
                } else {
                  if (showOfficialAgrementModal) {
                    setShowOfficialAgrementModal(false);
                  }
                  setPayTab(tab.id as any);
                }
              }}
              title={
                isAutorisation
                  ? (isFr
                      ? "Consulter la Décision d'Agrément Officiel N° 2026/FINTECH/CP-0091-AG & références légales"
                      : "View Official Licensing Decision N° 2026/FINTECH/CP-0091-AG & legal references")
                  : tab.id === 'payment_link'
                    ? (isFr ? "Interface des liens de paiement" : "Payment links interface")
                    : tab.label
              }
              className={`flex-1 relative flex flex-col items-center justify-center py-1.5 px-1 border transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-md'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:border-[#2563EB]'
              }`}
            >
              <div className="flex items-center space-x-1">
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-[#2563EB]'}`} />
                <span className="font-display font-black text-[9px] sm:text-[11px] tracking-wider uppercase leading-none">
                  {tab.label}
                </span>
              </div>
              <div
                className={`mt-0.5 text-[7px] sm:text-[8px] font-mono font-black uppercase px-1 py-0.2 truncate max-w-full ${
                  isActive ? 'bg-white text-[#2563EB]' : 'bg-[#EFF6FF] text-[#2563EB]'
                }`}
              >
                {tab.badge}
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
