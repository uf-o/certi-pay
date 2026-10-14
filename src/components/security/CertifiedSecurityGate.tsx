import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  Lock,
  Unlock,
  KeyRound,
  ShieldCheck,
  Eye,
  EyeOff,
  AlertTriangle,
  Smartphone,
  Laptop,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';

interface SecurityGateProps {
  onUnlocked?: () => void;
}

export const CertifiedSecurityGate: React.FC<SecurityGateProps> = ({ onUnlocked }) => {
  const { unlockAppWithPassword } = useApp();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessUnlocked, setIsSuccessUnlocked] = useState(false);
  const [shake, setShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus password input on mount
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const result = await unlockAppWithPassword(password.trim(), false);

      if (result.success) {
        setIsSuccessUnlocked(true);
        setTimeout(() => {
          if (onUnlocked) onUnlocked();
        }, 1200);
      } else {
        setFailedAttempts(prev => prev + 1);
        setErrorMessage(result.error || 'Mot de passe incorrect. Accès refusé.');
        setShake(true);
        setTimeout(() => setShake(false), 500);
        if (inputRef.current) {
          inputRef.current.select();
        }
      }
    } catch (err: any) {
      setErrorMessage('Une erreur de connexion est survenue. Veuillez vérifier votre réseau.');
      setShake(true);
      setTimeout(() => setShake(false), 500);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="certified-security-gate-wrapper"
      className="min-h-screen w-full bg-[#F8FAFC] flex flex-col justify-between items-center px-4 py-8 sm:py-12 relative select-none font-sans text-[#0F172A]"
    >
      {/* Background Architectural Watermark */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-[0.03]">
        <span className="text-[28vw] font-black tracking-tighter text-[#0F172A] leading-none uppercase">
          SECURE
        </span>
      </div>

      {/* Top Protocol Status Bar */}
      <header className="w-full max-w-xl flex items-center justify-between border-b border-[#CBD5E1] pb-3 text-[10px] font-mono uppercase tracking-widest text-[#64748B] relative z-10">
        <div className="flex items-center space-x-2">
          <OfficialCertificationBadge size="xs" />
          <span className="font-bold text-[#0F172A]">CERTIFIED // GATEWAY</span>
        </div>
        <div className="flex items-center space-x-1 text-[#2563EB] font-bold">
          <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
          <span>IMMUTABLE ACCESS PROTOCOL</span>
        </div>
      </header>

      {/* Central Security Card */}
      <div
        className={`w-full max-w-lg bg-white border border-[#CBD5E1] border-t-4 border-t-[#2563EB] shadow-2xl p-6 sm:p-10 relative z-10 transition-transform ${
          shake ? 'animate-shake' : ''
        }`}
      >
        {/* Header with Icon & Badges */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] mb-3 shadow-xs">
            {isSuccessUnlocked ? (
              <Unlock className="w-7 h-7 text-[#7C3AED] animate-bounce" />
            ) : (
              <Lock className="w-7 h-7 text-[#2563EB]" />
            )}
          </div>

          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="px-2 py-0.5 bg-[#EFF6FF] border border-[#2563EB] text-[#2563EB] text-[9px] font-mono font-black uppercase tracking-wider">
              CONTRÔLE D'ACCÈS DU SYSTÈME
            </span>
            <span className="px-2 py-0.5 bg-[#F1F5F9] border border-[#CBD5E1] text-[#475569] text-[9px] font-mono font-bold uppercase tracking-wider">
              RESTREINT
            </span>
          </div>

          <h1 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-[#0F172A]">
            CERTIFIED PLATFORM
          </h1>
          <p className="text-xs font-mono text-[#64748B] mt-1">
            Veuillez entrer la clé d'accès maître pour déverrouiller l'interface.
          </p>
        </div>

        {/* Success Feedback Screen */}
        {isSuccessUnlocked ? (
          <div className="py-6 text-center space-y-4 animate-in fade-in duration-300">
            <div className="w-12 h-12 bg-purple-50 border border-purple-500 text-purple-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-mono font-black text-base uppercase text-purple-700">
                Accès Autorisé & Déverrouillé
              </h3>
              <p className="text-xs font-mono text-[#64748B] mt-1">
                Initialisation sécurisée des modules Certified...
              </p>
            </div>
            <div className="flex items-center justify-center space-x-2 text-[11px] font-mono text-[#2563EB]">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Chargement des modules Certified...</span>
            </div>
          </div>
        ) : (
          /* Password Form */
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="certified-security-password"
                  className="block text-[11px] font-mono font-bold uppercase tracking-wider text-[#334155]"
                >
                  Mot de Passe de Sécurité
                </label>
                <span className="text-[10px] font-mono text-[#94A3B8]">
                  SHA-256 Vérifié
                </span>
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#94A3B8]">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  id="certified-security-password"
                  ref={inputRef}
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder="Entrez le mot de passe maître..."
                  autoComplete="current-password"
                  disabled={isSubmitting}
                  className={`w-full pl-9 pr-10 py-2.5 bg-white border text-sm font-mono placeholder:text-[#94A3B8] focus:outline-none transition-all ${
                    errorMessage
                      ? 'border-red-500 ring-2 ring-red-500/20 text-red-900'
                      : 'border-[#CBD5E1] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 text-[#0F172A]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                  title={showPassword ? 'Masquer' : 'Afficher'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Banner */}
            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-200 flex items-start space-x-2 text-red-700 text-xs font-mono animate-in fade-in duration-150">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <div>
                  <span className="font-bold uppercase tracking-wider block text-[10px]">
                    Échec d'authentification ({failedAttempts})
                  </span>
                  <span>{errorMessage}</span>
                </div>
              </div>
            )}

            {/* Submit Unlock Button */}
            <button
              id="btn-submit-security-unlock"
              type="submit"
              disabled={isSubmitting || !password.trim()}
              className="w-full py-3 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#94A3B8] text-white font-mono font-black text-xs uppercase tracking-widest transition-all shadow-sm flex items-center justify-center space-x-2 cursor-pointer disabled:cursor-not-allowed border border-[#2563EB]"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Vérification en cours...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Déverrouiller l'accès Certified</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Device & Compatibility Badges */}
        <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex items-center justify-between text-[10px] font-mono text-[#64748B]">
          <div className="flex items-center space-x-1.5">
            <Smartphone className="w-3.5 h-3.5 text-[#2563EB]" />
            <Laptop className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Mobile & Desktop Prêt</span>
          </div>

          <div className="flex items-center space-x-1 text-[#7C3AED] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
            <span>Serveur Certifié En Ligne</span>
          </div>
        </div>
      </div>

      {/* Footer Legal & Protocol Statement */}
      <footer className="w-full max-w-xl text-center space-y-1 mt-6 relative z-10">
        <p className="text-[11px] font-mono text-[#64748B]">
          all the assets, companies and all the content inside this app belong to{' '}
          <span className="font-semibold text-[#0F172A]">ז'אן-כריסטוף</span>
        </p>
        <p className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-wider">
          CERTIFIED NETWORK • PROTOCOLE 0.00% ZERO-FEE • NOTIFICATIONS OFFICIELLES
        </p>
      </footer>
    </div>
  );
};
