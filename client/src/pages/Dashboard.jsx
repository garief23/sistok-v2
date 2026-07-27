import { Boxes, Cuboid, Receipt, Wallet, TriangleAlert, Bell } from "lucide-react";
import DashboardCard from "../components/DashboardCard.jsx";
import SalesChart from "../components/SalesChart.jsx";
import TopProductsChart from "../components/TopProductsChart.jsx";
import LoadingSkeleton, { CardSkeleton } from "../components/LoadingSkeleton.jsx";
import useFetch from "../hooks/useFetch.js";
import dashboardService from "../services/dashboardService.js";
import { formatCurrency } from "../utils/formatCurrency.js";
import { useNavigate } from "react-router-dom";

// Direct port of the prototype's DashboardView: same 4 stat cards,
// low-stock warning banner, sales trend chart + low-stock list.
// Chart.js -> Recharts (SalesChart component); data now comes from
// GET /api/dashboard/summary instead of client-side useMemo.
export default function Dashboard() {
  const navigate = useNavigate();
  const { data, loading } = useFetch(() => dashboardService.getSummary(), []);

  if (loading) {
    return (
      <div className="space-y-6">
        <CardSkeleton />
        <LoadingSkeleton rows={4} />
      </div>
    );
  }

  const lowStockProducts = data?.lowStockProducts || [];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard icon={Boxes} title="Total Jenis Produk" value={data?.totalProducts ?? 0} color="bg-blue-500" />
        <DashboardCard icon={Cuboid} title="Total Stok Barang" value={data?.totalStock ?? 0} color="bg-emerald-500" />
        <DashboardCard icon={Receipt} title="Total Transaksi" value={data?.totalTransactions ?? 0} color="bg-indigo-500" />
        <DashboardCard
          icon={Wallet}
          title="Total Pendapatan"
          value={formatCurrency(data?.totalRevenue ?? 0)}
          color="bg-violet-500"
        />
      </div>

      {lowStockProducts.length > 0 && (
        <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-300 dark:border-amber-500/30 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500 text-white rounded-lg">
              <TriangleAlert size={20} />
            </div>
            <div>
              <h4 className="font-bold text-amber-900 dark:text-amber-300">
                Peringatan: {lowStockProducts.length} Produk Mencapai Batas Minimum Stok!
              </h4>
              <p className="text-xs text-amber-700 dark:text-amber-400 mt-0.5">
                {lowStockProducts.map((p) => `${p.name} (Sisa ${p.stock})`).join(", ")}
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate("/products")}
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-lg transition whitespace-nowrap"
          >
            Restok Sekarang
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SalesChart data={data?.salesTrend || []} />

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col">
          <h3 className="font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            <Bell size={18} className="text-amber-500" /> Stok Perlu Perhatian
          </h3>
          <div className="flex-1 overflow-y-auto space-y-3 max-h-72">
            {lowStockProducts.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-8">Semua produk dalam kondisi stok aman.</p>
            ) : (
              lowStockProducts.map((p) => (
                <div
                  key={p.id}
                  className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700 flex items-center justify-between"
                >
                  <div>
                    <p className="font-semibold text-sm text-slate-800 dark:text-white">{p.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {p.category} | SKU: {p.sku}
                    </p>
                  </div>
                  <span className="bg-red-100 text-red-700 text-xs font-bold px-2.5 py-1 rounded-full">
                    Stok: {p.stock}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {data?.topProducts?.length > 0 && <TopProductsChart data={data.topProducts} />}
    </div>
  );
}
