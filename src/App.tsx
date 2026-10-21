import React from 'react';
import { AppProvider, useApp } from './context/AppContext.js';
import { Header } from './components/Header.js';
import { MobileFloatingNav } from './components/MobileFloatingNav.js';
import { CertifiedPayHub } from './components/pay/CertifiedPayHub.js';
import { ExpenseValidationPage } from './components/pay/ExpenseValidationPage.js';
import { RecipientExpenseValidationModal } from './components/market/RecipientExpenseValidationModal.js';
import { ReceiptModal } from './components/pay/ReceiptModal.js';
import { PaymentClaimConfirmationModal } from './components/pay/PaymentClaimConfirmationModal.js';
import { GoogleAuthModal } from './components/auth/GoogleAuthModal.js';
import { SupportChat } from './components/SupportChat.js';
import { OfficialCertificationBadge } from './components/OfficialCertificationBadge.js';
import {
  AlertCircle,
  Info,
  X,
  Twitter,
  Instagram,
  ShieldCheck,
  Scale,
  FileText
} from 'lucide-react';
import { LegalJustificatifModal } from './components/legal/LegalJustificatifModal.js';

const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col space-y-2 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`pointer-events-auto p-4 border shadow-xl flex items-start space-x-3 transition-all animate-in slide-in-from-right duration-200 ${
            toast.type === 'success'
              ? 'bg-white border-[#2563EB] text-[#0F172A]'
              : toast.type === 'error'
              ? 'bg-white border-red-600 text-[#0F172A]'
              : 'bg-white border-[#E2E8F0] text-[#0F172A]'
          }`}
        >
          {toast.type === 'success' ? (
            <OfficialCertificationBadge size="sm" className="shrink-0 mt-0.5" />
          ) : toast.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          ) : (
            <Info className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
          )}

          <div className="flex-1">
            <h5 className="font-display font-black uppercase tracking-tight text-xs text-[#0F172A] leading-none">
              {toast.title}
            </h5>
            <p className="text-[11px] font-mono text-[#64748B] mt-1 leading-snug">
              {toast.message}
            </p>
          </div>

          <button
            onClick={() => removeToast(toast.id)}
            className="text-[#94A3B8] hover:text-[#0F172A] cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};

const MainContent: React.FC = () => {
  return (
    <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 relative">
      <div className="relative z-10">
        <CertifiedPayHub />
      </div>
    </main>
  );
};

const AppFooter: React.FC = () => {
  const { language } = useApp() as any;
  const [showLegalModal, setShowLegalModal] = React.useState(false);
  const isFr = language === 'fr';

  return (
    <footer id="main-app-footer" className="border-t border-[#E2E8F0] bg-white py-6 text-xs font-mono text-[#64748B] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-3 text-center sm:text-left">
            <div className="flex items-center space-x-2">
              <OfficialCertificationBadge size="xs" />
              <span className="font-display font-black text-sm tracking-tight text-[#0F172A] uppercase">CERTIFIED PAY</span>
            </div>
            <span className="text-[#CBD5E1] hidden sm:inline">•</span>
            <span className="text-[#64748B] tracking-wider uppercase text-[11px]">
              {isFr ? "Plateforme Monétique & Virement P2P 0.00% Frais" : "Electronic Money & Zero-Fee P2P Settlement Platform"}
            </span>
          </div>

          {/* Official Social Media Links */}
          <div className="flex items-center gap-2">
            <a
              id="link-social-x"
              href="https://x.com/certified_ply"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center bg-[#F8FAFC] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-[#E2E8F0] hover:border-[#2563EB] transition-all cursor-pointer shadow-2xs group"
              title="X (@certified_ply)"
              aria-label="X (@certified_ply)"
            >
              <Twitter className="w-4 h-4 transition-colors" />
            </a>

            <a
              id="link-social-instagram"
              href="https://www.instagram.com/certified.ply/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center bg-[#F8FAFC] hover:bg-[#2563EB] text-[#2563EB] hover:text-white border border-[#E2E8F0] hover:border-[#2563EB] transition-all cursor-pointer shadow-2xs group"
              title="Instagram (@certified.ply)"
              aria-label="Instagram (@certified.ply)"
            >
              <Instagram className="w-4 h-4 transition-colors" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 sm:gap-4 text-[10px] uppercase tracking-widest text-center">
            <span className="text-[#2563EB] font-black flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Protocole 0.00% Zero-Fee</span>
            </span>
            <span className="text-[#CBD5E1] hidden xs:inline">•</span>
            <span className="text-[#475569] font-bold">MULTI-DEVISES • CTR, FCFA, USD, EUR, GBP</span>
            <span className="text-[#CBD5E1] hidden xs:inline">•</span>
            <span className="text-[#94A3B8]">SYS.VER 3.1.0</span>
          </div>
        </div>

        {/* Legal Justification Banner & Patrimonial Rights Directive */}
        <div id="footer-legal-statutes-box" className="pt-3 border-t border-[#E2E8F0] text-[11px] font-mono">
          <div className="p-3 sm:p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div className="flex items-start space-x-2.5 min-w-0 flex-1">
              <Scale className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
              <div className="space-y-1 min-w-0">
                <div className="text-[10px] sm:text-[11px] text-[#0F172A] leading-relaxed">
                  <span className="font-bold text-[#2563EB] uppercase mr-1">
                    {isFr ? "Cadre Légal & Droits Patrimoniaux :" : "Legal Basis & Patrimonial Rights:"}
                  </span>
                  <span>
                    Selon L'Article 2284 du Code civil, L'Instruction N°008-05-2015 de la BCEAO et l'Instruction N°001-01-2024 régissant les services de paiement et les Fintechs et Le Règlement N°04/18/CEMAC/UMAC/COBAC relatif aux services de paiement,
                  </span>
                  <span className="italic text-[#334155] mx-1">
                    "Toutes les monnaies numériques émises par une Fintech sont des droits patrimoniaux, car elles possèdent une valeur économique, sont évaluables en argent, transférables, saisissables par les créanciers et font partie du patrimoine de leur détenteur."
                  </span>
                  <span className="font-semibold text-[#0F172A]">
                    En vertu de ces lois, la monnaie numérique émise par Certi Pay a la valeur d'un droit patrimonial.
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[9px] sm:text-[10px] text-[#64748B]">
                  <span className="font-bold text-[#475569] uppercase">Textes applicables :</span>
                  <span className="px-1.5 py-0.2 bg-white border border-[#CBD5E1] text-[#0F172A] font-medium">Article 2284 du Code civil</span>
                  <span className="text-[#CBD5E1]">•</span>
                  <span className="px-1.5 py-0.2 bg-white border border-[#CBD5E1] text-[#0F172A] font-medium">Instruction N°008-05-2015 BCEAO</span>
                  <span className="text-[#CBD5E1]">•</span>
                  <span className="px-1.5 py-0.2 bg-white border border-[#CBD5E1] text-[#0F172A] font-medium">Instruction N°001-01-2024</span>
                  <span className="text-[#CBD5E1]">•</span>
                  <span className="px-1.5 py-0.2 bg-white border border-[#CBD5E1] text-[#0F172A] font-medium">Règlement N°04/18/CEMAC/UMAC/COBAC</span>
                </div>
              </div>
            </div>

            {/* Justificatif Link Button */}
            <button
              id="btn-footer-justificatif"
              onClick={() => setShowLegalModal(true)}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-mono font-black text-[10px] sm:text-xs uppercase tracking-wider cursor-pointer shadow-2xs shrink-0 transition-all border border-[#1D4ED8]"
              title={isFr ? "Ouvrir le justificatif complet" : "Open full legal justification"}
            >
              <FileText className="w-3.5 h-3.5 text-white shrink-0" />
              <span>{isFr ? "Justificatif" : "Justification"}</span>
            </button>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div id="footer-bottom-bar" className="pt-3 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#64748B] font-mono gap-2 text-center sm:text-left">
          <span className="text-[10px] text-[#94A3B8] uppercase tracking-wider">
            {isFr ? '© CERTIFIED PAY • TOUS DROITS RÉSERVÉS • MONÉTIQUE SANS ESPÈCES' : '© CERTIFIED PAY • ALL RIGHTS RESERVED • CASHLESS MONETICS'}
          </span>
          <span className="text-[10px] text-[#2563EB] font-bold uppercase tracking-wider">
            {isFr ? 'RÈGLEMENT IMMÉDIAT & FINALITÉ P2P' : 'INSTANT SETTLEMENT & P2P FINALITY'}
          </span>
        </div>
      </div>

      <LegalJustificatifModal
        isOpen={showLegalModal}
        onClose={() => setShowLegalModal(false)}
        language={language}
      />
    </footer>
  );
};

class CertifiedErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  state = { hasError: false, message: '' };

  static getDerivedStateFromError(error: unknown) {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : 'Unknown application error'
    };
  }

  componentDidCatch(error: unknown) {
    console.error('[CERTIFIED PAY] Runtime error isolated:', error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-mono">
        <div className="w-full max-w-xl bg-white border border-[#CBD5E1] p-6 space-y-4">
          <div className="flex items-center gap-3">
            <OfficialCertificationBadge size="sm" />
            <div>
              <h1 className="font-display font-black uppercase">CERTIFIED PAY — MODE DE RÉCUPÉRATION</h1>
              <p className="text-[11px] font-mono text-[#64748B]">Une erreur runtime a été isolée.</p>
            </div>
          </div>
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-3 text-xs font-mono text-red-700 break-words">
            {this.state.message}
          </div>
          <div className="flex gap-2">
            <button onClick={() => this.setState({hasError:false,message:''})} className="px-4 py-2 bg-[#2563EB] text-white text-xs font-mono font-black uppercase">Réessayer</button>
            <button onClick={() => window.location.reload()} className="px-4 py-2 border border-[#CBD5E1] text-xs font-mono font-black uppercase">Recharger</button>
          </div>
        </div>
      </div>
    );
  }
}

const AppContainer: React.FC = () => {
  const [urlValidateExpenseCode, setUrlValidateExpenseCode] = React.useState<string | null>(null);
  const { currentUser, authInitialized, setShowGoogleAuthModal } = useApp();
  // Keep authentication navigation inside the existing React session. A full page reload
  // can lose an authenticated in-memory session when browsers block embedded cookies.
  const [isAuthPage, setIsAuthPage] = React.useState(() =>
    typeof window !== 'undefined' && window.location.pathname.endsWith('/connexion.html')
  );

  React.useEffect(() => {
    if (typeof window === 'undefined') return;

    if (isAuthPage) {
      setShowGoogleAuthModal(!currentUser);
      // Change the URL without reloading React: preserve the just-authenticated user state
      // and avoid a second session check that could reopen the login page in embedded browsers.
      if (currentUser) {
        window.history.replaceState({}, '', '/');
        setIsAuthPage(false);
        setShowGoogleAuthModal(false);
      }
      return;
    }

    setShowGoogleAuthModal(false);
    // Do not redirect until the server has checked the existing HttpOnly session cookie.
    if (authInitialized && !currentUser) {
      window.location.replace('/connexion.html');
    }
  }, [isAuthPage, currentUser, authInitialized, setShowGoogleAuthModal]);

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('validateExpense');
      if (code) {
        setUrlValidateExpenseCode(code);
      }
    }
  }, []);

  // The login/register screen lives on its own URL, separate from the application home.
  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        <GoogleAuthModal />
        <ToastContainer />
      </div>
    );
  }

  // Keep the private app hidden while the server validates the existing session.
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex items-center justify-center">
        <div className="text-xs font-mono uppercase tracking-widest text-[#2563EB]">
          Chargement sécurisé de votre compte…
        </div>
      </div>
    );
  }

  const expenseToken = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('expense') : null;
  if (expenseToken) {
    return <ExpenseValidationPage />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] tech-grid-subtle flex flex-col font-sans selection:bg-[#2563EB] selection:text-white overflow-x-hidden w-full max-w-full">
      <Header />
      <div className="flex-1 pb-16 sm:pb-20">
        <MainContent />
      </div>
      <ToastContainer />
      <ReceiptModal />
      <PaymentClaimConfirmationModal />
      <GoogleAuthModal />
      {urlValidateExpenseCode && (
        <RecipientExpenseValidationModal
          paymentCode={urlValidateExpenseCode}
          onClose={() => setUrlValidateExpenseCode(null)}
        />
      )}
      <MobileFloatingNav />
      <SupportChat />
      <AppFooter />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <CertifiedErrorBoundary>
      <AppProvider>
        <AppContainer />
      </AppProvider>
    </CertifiedErrorBoundary>
  );
};

export default App;
