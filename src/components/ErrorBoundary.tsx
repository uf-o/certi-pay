import React, { ErrorInfo, ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by ErrorBoundary:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 bg-white border-2 border-red-300 shadow-sm max-w-xl mx-auto my-6 text-center font-mono space-y-4">
          <div className="w-12 h-12 bg-red-50 border border-red-200 text-red-600 flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="font-display font-black text-lg text-[#0F172A] uppercase tracking-tight">
            {this.props.fallbackTitle || "Erreur d'affichage de l'onglet"}
          </h3>
          <p className="text-xs text-[#64748B] leading-relaxed max-w-md mx-auto">
            Une erreur inattendue est survenue lors du chargement de cette vue. Cliquez ci-dessous pour recharger l'interface en toute sécurité.
          </p>
          {this.state.error && (
            <div className="p-2.5 bg-[#F8FAFC] border border-[#CBD5E1] text-[10px] text-red-700 font-mono text-left overflow-x-auto max-h-24">
              {this.state.error.message || String(this.state.error)}
            </div>
          )}
          <button
            onClick={this.handleReset}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider cursor-pointer shadow-sm transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Réinitialiser & Réessayer</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

