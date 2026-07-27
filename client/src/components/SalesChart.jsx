import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp } from "lucide-react";

// Recharts replacement for the prototype's Chart.js line/area chart.
// `data` is an array of { label, total } points (e.g. last 7 days).
export default function SalesChart({ data }) {
  return (
    <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
      <h3 className="font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
        <TrendingUp size={18} className="text-indigo-600" /> Tren Penjualan 7 Hari Terakhir
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="label" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip formatter={(value) => [`Rp ${Number(value).toLocaleString("id-ID")}`, "Penjualan"]} />
          <Area type="monotone" dataKey="total" stroke="#6366f1" strokeWidth={3} fill="url(#salesGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
