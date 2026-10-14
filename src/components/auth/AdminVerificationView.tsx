import React, { useState } from 'react';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  ShieldCheck,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  AlertTriangle
} from 'lucide-react';

interface AdminVerificationViewProps {
  onVerify: (password: string) => void;
  onCancel: () => void;
  isLoggingIn: boolean;
  isFr: boolean;
  error: string | null;
  setError: (err: string | null) => void;
}

export const AdminVerificationView: React.FC<AdminVerificationViewProps> = ({
  onVerify,
  onCancel,
  isLoggingIn,
  isFr,
  error,
  setError
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onVerify(password);
  };

  return (
    <div className="p-6 space-y-5 text-xs text-[#0F172A]">
      {/* Warning Alert Banner */}
      <div className="bg-[#EFF6FF] border-2 border-[#2563EB] p-4 space-y-2">
        <div className="flex items-center space-x-2.5">
          <div className="w-7 h-7 bg-[#2563EB] text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-[#0F172A] uppercase text-xs">
              {isFr ? "Dernière Vérification de Sécurité (Admin)" : "Final Security Verification (Admin)"}
            </h4>
            <p className="text-[11px] text-[#1E40AF]">
              {isFr
                ? "Connexion au profil Certified. Veuillez entrer le mot de passe de confirmation."
                : "Logging into Certified admin profile. Please enter confirmation password."}
            </p>
          </div>
        </div>
      </div>

      {/* Profile Card Summary */}
      <div className="p-3 bg-[#F8FAFC] border border-[#CBD5E1] flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80"
            alt="Certified"
            className="w-11 h-11 object-cover border border-[#CBD5E1]"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-bold text-[#0F172A] text-sm">Certified</span>
              <OfficialCertificationBadge size="xs" />
            </div>
            <p className="text-[11px] text-[#64748B]">admin@certified.app • CR-9901</p>
            <div className="flex items-center space-x-2 mt-0.5">
              <span className="text-[10px] text-[#2563EB] font-black">150,000 CTR</span>
              <span className="text-[#CBD5E1]">•</span>
              <span className="text-[10px] text-[#475569]">$45,000.00 USD</span>
            </div>
          </div>
        </div>

        <span className="px-2 py-1 bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] text-[10px] font-bold uppercase">
          Admin
        </span>
      </div>

      {/* Password Verification Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[11px] font-bold uppercase text-[#334155] mb-1.5 flex items-center justify-between">
            <span className="flex items-center space-x-1.5">
              <KeyRound className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{isFr ? "Mot de passe administrateur" : "Administrator password"}</span>
            </span>
            <span className="text-[10px] text-[#2563EB] font-bold uppercase">
              {isFr ? "Dernière étape" : "Final step"}
            </span>
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              autoFocus
              required
              value={password}
              onChange={e => {
                setPassword(e.target.value);
                if (error) setError(null);
              }}
              placeholder={isFr ? "Saisir le mot de passe administrateur..." : "Enter admin password..."}
              className={`w-full px-3.5 py-2.5 bg-[#F8FAFC] border text-[#0F172A] text-xs font-mono pr-10 focus:outline-none transition-colors ${
                error
                  ? 'border-red-500 bg-red-50/30 focus:border-red-600'
                  : 'border-[#CBD5E1] focus:border-[#2563EB]'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] p-1 transition-colors cursor-pointer"
              title={showPassword ? (isFr ? 'Masquer' : 'Hide') : (isFr ? 'Afficher' : 'Show')}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {error && (
            <div className="mt-2 p-2.5 bg-red-50 border border-red-300 text-red-700 text-xs flex items-center space-x-2 animate-in fade-in">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
              <span className="font-semibold">{error}</span>
            </div>
          )}
        </div>

        <div className="pt-2 flex items-center space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2.5 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#475569] font-bold uppercase text-xs transition-colors cursor-pointer text-center"
          >
            {isFr ? "Annuler" : "Cancel"}
          </button>

          <button
            type="submit"
            disabled={isLoggingIn || !password.trim()}
            className="flex-2 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-display font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer transition-all shadow-sm active:scale-98 disabled:opacity-50"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>
              {isLoggingIn
                ? (isFr ? "Vérification..." : "Verifying...")
                : (isFr ? "Valider & Déverrouiller" : "Verify & Unlock")}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
};
