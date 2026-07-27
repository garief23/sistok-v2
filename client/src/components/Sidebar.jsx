import { LayoutDashboard, Boxes, Truck, ShoppingCart, FileText, Settings as SettingsIcon } from "lucide-react";
import NavItem from "./NavItem.jsx";
import useAuth from "../hooks/useAuth.js";
import useFetch from "../hooks/useFetch.js";
import productService from "../services/productService.js";

// Direct port of the prototype's dark sidebar (bg-slate-900), including
// the low-stock badge next to "Kelola Produk". The role-switch button
// from the prototype (a fake RBAC toggle) is replaced with the real
// logged-in role, since auth is now backed by JWT.
export default function Sidebar() {
  const { user, isAdmin } = useAuth();
  const { data: products } = useFetch(() => productService.getAll(), []);
  const lowStockCount = products?.filter((p) => p.stock <= p.minStock).length || 0;

  return (
    <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col justify-between p-4 shadow-xl shrink-0">
      <div>
        <div className="flex items-center gap-3 px-2 py-3 mb-6 border-b border-slate-800">
          <div className="p-2 bg-indigo-600 rounded-lg text-white font-bold text-xl">
            <Boxes size={22} />
          </div>
          <div>
            <h1 className="font-extrabold text-white text-lg leading-none">
              SiStok{" "}
              <span className="text-xs bg-indigo-500/30 text-indigo-300 px-1.5 py-0.5 rounded ml-1">
                v2.0
              </span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">Sistem Stok & Kasir</p>
          </div>
        </div>

        <div className="mb-6 p-3 bg-slate-800 rounded-lg flex items-center justify-between border border-slate-700">
          <div className="text-xs">
            <span className="block text-slate-400">Masuk sebagai:</span>
            <span className="font-semibold text-indigo-400">{user?.name || user?.username}</span>
          </div>
          <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-200 capitalize">
            {user?.role}
          </span>
        </div>

        <nav className="space-y-1">
          <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem to="/products" icon={Boxes} label="Kelola Produk" badge={lowStockCount || null} />
          {isAdmin && <NavItem to="/suppliers" icon={Truck} label="Supplier" />}
          <NavItem to="/pos" icon={ShoppingCart} label="Kasir / POS" />
          <NavItem to="/reports" icon={FileText} label="Laporan Transaksi" />
          {isAdmin && <NavItem to="/settings" icon={SettingsIcon} label="Pengaturan Toko" />}
        </nav>
      </div>

      <div className="pt-4 border-t border-slate-800 text-xs text-slate-500 text-center">
        SiStok App &copy; 2026 Ready
      </div>
    </aside>
  );
}
