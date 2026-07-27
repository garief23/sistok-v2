import { Link } from "react-router-dom";
import { PackageSearch } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-950 text-center p-6">
      <PackageSearch size={40} className="text-slate-300 mb-3" />
      <h1 className="text-xl font-bold text-slate-700 dark:text-white">Halaman tidak ditemukan</h1>
      <p className="text-sm text-slate-400 mt-1 mb-4">URL yang Anda tuju tidak tersedia.</p>
      <Link to="/dashboard" className="text-indigo-600 text-sm font-medium hover:underline">
        Kembali ke Dashboard
      </Link>
    </div>
  );
}
