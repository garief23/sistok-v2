import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { UserCircle, Moon, Sun, TriangleAlert, LogOut, ChevronDown } from "lucide-react";
import useAuth from "../hooks/useAuth.js";
import useDarkMode from "../hooks/useDarkMode.js";
import useFetch from "../hooks/useFetch.js";
import productService from "../services/productService.js";
import NotificationBell from "./NotificationBell.jsx";
import showToast from "./Toast.jsx";

const TITLES = {
  "/dashboard": "Dashboard Analitis",
  "/products": "Manajemen Stok & Produk",
  "/suppliers": "Manajemen Supplier",
  "/pos": "Point of Sales (Kasir)",
  "/reports": "Laporan Penjualan",
  "/settings": "Pengaturan Toko",
};

// Sticky top header, mirrors the prototype's <header> including the
// amber "stok menipis" pill and the current-role indicator.
export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useDarkMode();
  const { data: products } = useFetch(() => productService.getAll(), []);
  const lowStockCount = products?.filter((p) => p.stock <= p.minStock).length || 0;

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    showToast("Berhasil keluar", "success");
    navigate("/login");
  };

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center gap-2">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white capitalize">
          {TITLES[location.pathname] || "SiStok"}
        </h2>
      </div>

      <div className="flex items-center gap-4">
        {lowStockCount > 0 && (
          <div className="bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30 text-xs px-3 py-1.5 rounded-full flex items-center gap-2">
            <TriangleAlert size={14} className="text-amber-500 animate-pulse" />
            <span>
              <strong>{lowStockCount} Produk</strong> stok menipis!
            </span>
          </div>
        )}

        <NotificationBell />

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
          title="Ganti tema"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
          >
            <UserCircle size={18} className="text-slate-400" />
            <span className="font-medium">{user?.role === "admin" ? "Administrator" : "Petugas Kasir"}</span>
            <ChevronDown size={14} className={`text-slate-400 transition-transform ${menuOpen ? "rotate-180" : ""}`} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg py-1 z-20">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                <p className="text-sm font-medium text-slate-800 dark:text-white truncate">
                  {user?.name || user?.username}
                </p>
                <p className="text-xs text-slate-400">@{user?.username}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition"
              >
                <LogOut size={15} /> Keluar &amp; ganti akun
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
