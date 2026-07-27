import { Component } from "react";
import { AlertTriangle } from "lucide-react";

// Catches render errors anywhere below it in the tree so one broken
// page doesn't take down the whole app with a blank white screen.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("SiStok ErrorBoundary caught an error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-950 p-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-8 max-w-md text-center">
            <AlertTriangle className="mx-auto text-red-500 mb-3" size={36} />
            <h1 className="font-bold text-lg text-slate-800 dark:text-white mb-1">Terjadi kesalahan</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              Halaman ini gagal dimuat. Coba muat ulang aplikasi.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition"
            >
              Muat Ulang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
