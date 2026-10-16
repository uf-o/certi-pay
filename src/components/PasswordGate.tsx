import React from 'react';
import { LockKeyhole, ShieldCheck } from 'lucide-react';

const ACCESS_PASSWORD = 'r3108Y1905@';
const SESSION_KEY = 'certi-pay-access-granted';

type PasswordGateProps = {
  children: React.ReactNode;
};

export const PasswordGate: React.FC<PasswordGateProps> = ({ children }) => {
  const [unlocked, setUnlocked] = React.useState(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password === ACCESS_PASSWORD) {
      try {
        window.sessionStorage.setItem(SESSION_KEY, 'true');
      } catch {
        // The app remains unlocked for this page session if storage is unavailable.
      }
      setError(false);
      setUnlocked(true);
      setPassword('');
      return;
    }
    setError(true);
    setPassword('');
  };

  if (unlocked) return <>{children}</>;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4 py-10 text-[#0F172A]">
      <div className="w-full max-w-md border border-[#CBD5E1] bg-white shadow-xl">
        <div className="border-b border-[#E2E8F0] px-6 py-6">
          <div className="mb-5 flex h-12 w-12 items-center justify-center border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]">
            <LockKeyhole className="h-6 w-6" />
          </div>
          <p className="mb-2 flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#2563EB]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Accès protégé
          </p>
          <h1 className="text-2xl font-black tracking-tight">CERTIFIED PAY</h1>
          <p className="mt-2 text-sm leading-6 text-[#64748B]">
            Saisissez le mot de passe pour accéder à l’application.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-6">
          <label htmlFor="certi-pay-password" className="block text-xs font-bold uppercase tracking-wider text-[#334155]">
            Mot de passe
          </label>
          <input
            id="certi-pay-password"
            type="password"
            autoComplete="current-password"
            autoFocus
            required
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (error) setError(false);
            }}
            aria-invalid={error}
            aria-describedby={error ? 'certi-pay-password-error' : undefined}
            placeholder="Entrez votre mot de passe"
            className={`w-full border bg-white px-4 py-3 text-sm outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#BFDBFE] ${error ? 'border-red-500' : 'border-[#CBD5E1]'}`}
          />
          {error && (
            <p id="certi-pay-password-error" role="alert" className="text-sm text-red-600">
              Mot de passe incorrect. Veuillez réessayer.
            </p>
          )}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 bg-[#2563EB] px-4 py-3 text-xs font-black uppercase tracking-widest text-white transition hover:bg-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#93C5FD] focus:ring-offset-2"
          >
            <LockKeyhole className="h-4 w-4" />
            Déverrouiller l’application
          </button>
        </form>
      </div>
    </div>
  );
};

export default PasswordGate;
