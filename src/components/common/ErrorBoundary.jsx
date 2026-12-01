import React from 'react';
import { AlertCircle, RotateCcw, Home } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error('[BharatVerse ErrorBoundary caught error]:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (this.props.onReset) {
      this.props.onReset();
    } else {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback(this.state.error, this.handleReset);
      }

      return (
        <div className="min-h-[500px] w-full flex items-center justify-center p-6 bg-[#050D18] text-white">
          <div className="max-w-lg w-full p-6 sm:p-8 rounded-3xl bg-[#061522] border border-[#F5B942]/30 shadow-2xl text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-[#F5B942] mx-auto flex items-center justify-center shadow-lg">
              <AlertCircle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-wide">
                {this.props.title || 'Unable to Load Exploration View'}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {this.props.message ||
                  'A component encountered an unexpected error while preparing the heritage view. You can reload this section or return to the main dashboard.'}
              </p>
            </div>

            {process.env.NODE_ENV !== 'production' && this.state.error?.message && (
              <div className="p-3 rounded-xl bg-black/50 border border-white/10 text-left font-mono text-[11px] text-red-300 max-h-32 overflow-y-auto">
                {this.state.error.message}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] text-xs font-bold tracking-wide shadow-md hover:scale-105 transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reload Page</span>
              </button>

              <a
                href="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold border border-white/15 transition-all cursor-pointer"
              >
                <Home className="w-3.5 h-3.5 text-gray-300" />
                <span>Return to Dashboard</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
