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
        <div className="p-6 bg-white border border-[#CBD5E1] shadow-sm max-w-md mx-auto my-6 text-center font-sans space-y-4">
          <div className="w-11 h-11 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center mx-auto">
            <AlertCircle className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-base text-[#0F172A]">
            Un petit bug sans incidence s’est produit
          </h3>
          <p className="text-xs text-[#475569] leading-relaxed max-w-sm mx-auto">
            Vos données et votre solde restent en sécurité. Essayez simplement de rafraîchir la page pour retrouver cet écran normalement.
          </p>
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-mono font-bold uppercase tracking-wider cursor-pointer shadow-sm transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Rafraîchir la page</span>
            </button>
            <button
              type="button"
              onClick={this.handleReset}
              className="px-4 py-2 border border-[#CBD5E1] hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-mono font-bold uppercase tracking-wider cursor-pointer transition-colors"
            >
              Réessayer
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

