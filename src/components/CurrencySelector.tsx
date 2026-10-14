import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext.js';
import { Coins, ChevronDown, Check } from 'lucide-react';

export const CURRENCY_OPTIONS = [
  { code: 'USD', symbol: '$', label: 'US Dollar', flag: '🇺🇸', rateLabel: 'Devise de référence ($ 1.00)' },
  { code: 'EUR', symbol: '€', label: 'Euro', flag: '🇪🇺', rateLabel: '1 USD = 0.92 € (BCE)' },
  { code: 'GBP', symbol: '£', label: 'British Pound', flag: '🇬🇧', rateLabel: '1 USD = 0.79 £ (BoE)' },
  { code: 'FCFA', symbol: 'FCFA', label: 'Franc CFA', flag: '🌍', rateLabel: '1 USD = 605 FCFA (BEAC/BCEAO)' },
  { code: 'CTR', symbol: 'CTR', label: 'Points Natifs', flag: '⚡', rateLabel: '1 CTR = 1 000 FCFA' }
];

export const CurrencySelector: React.FC<{ className?: string; variant?: 'pill' | 'compact' | 'full' }> = ({
  className = '',
  variant = 'compact'
}) => {
  const { displayCurrency, setDisplayCurrency, language } = useApp() as any;
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isFr = language === 'fr';

  const currentOption = CURRENCY_OPTIONS.find(c => c.code === displayCurrency) || CURRENCY_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div
      ref={dropdownRef}
      id="currency-selector-control"
      className={`relative inline-block font-mono text-[11px] ${className}`}
    >
      <button
        type="button"
        id="btn-currency-selector-toggle"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center space-x-1.5 bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#CBD5E1] hover:border-[#2563EB] px-2 py-1 transition-all cursor-pointer text-[#0F172A] font-bold"
        title={isFr ? `Devise active : ${currentOption.label} (${currentOption.code}). Cliquez pour changer.` : `Active currency: ${currentOption.label} (${currentOption.code}). Click to switch.`}
      >
        <Coins className="w-3.5 h-3.5 text-[#2563EB]" />
        <span className="font-black text-[10px] tracking-wider text-[#2563EB]">{currentOption.code}</span>
        <span className="text-[10px] text-[#64748B]">({currentOption.symbol})</span>
        <ChevronDown className={`w-3 h-3 text-[#64748B] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          id="currency-selector-dropdown"
          className="absolute right-0 mt-1 w-56 bg-white border border-[#CBD5E1] shadow-lg z-50 py-1 divide-y divide-[#F1F5F9] animate-in fade-in zoom-in-95 duration-100"
        >
          <div className="px-3 py-1.5 bg-[#F8FAFC] text-[9px] font-black uppercase tracking-wider text-[#64748B]">
            {isFr ? "Sélectionner la Devise d'Affichage" : "Select Display Currency"}
          </div>

          <div className="py-1">
            {CURRENCY_OPTIONS.map(opt => {
              const isSelected = displayCurrency === opt.code;
              return (
                <button
                  key={opt.code}
                  id={`btn-select-currency-${opt.code.toLowerCase()}`}
                  onClick={() => {
                    setDisplayCurrency(opt.code);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-[#EFF6FF] transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#EFF6FF] text-[#2563EB]' : 'text-[#0F172A]'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-base leading-none">{opt.flag}</span>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="font-black text-xs">{opt.code}</span>
                        <span className="text-[10px] text-[#64748B]">({opt.symbol})</span>
                      </div>
                      <div className="text-[10px] text-[#64748B] font-normal leading-tight">
                        {opt.label}
                      </div>
                    </div>
                  </div>

                  {isSelected && (
                    <Check className="w-4 h-4 text-[#2563EB] shrink-0 font-black" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="px-3 py-1.5 bg-[#F8FAFC] text-[9px] text-[#64748B] flex items-center justify-between font-bold uppercase">
            <span>{isFr ? "Frais de conversion" : "Conversion Fees"}</span>
            <span className="text-purple-600 font-black">0% (ACID Protocol)</span>
          </div>
        </div>
      )}
    </div>
  );
};
