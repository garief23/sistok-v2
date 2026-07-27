import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { ShieldCheck, Store } from "lucide-react";
import useFetch from "../hooks/useFetch.js";
import storeProfileService from "../services/storeProfileService.js";
import showToast from "../components/Toast.jsx";
import UserRoleTable from "../components/UserRoleTable.jsx";

// Store profile settings (used by the printed receipt header), plus
// the prototype's "Keamanan & API" panel folded in here as a read-only
// status section, since the requested page list has no separate
// Security page. Admin-only route.
export default function Settings() {
  const { data: profile, loading } = useFetch(() => storeProfileService.get(), []);
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

  useEffect(() => {
    if (profile) reset(profile);
  }, [profile, reset]);

  const onSubmit = async (data) => {
    try {
      await storeProfileService.update(data);
      showToast("Profil toko berhasil disimpan");
    } catch (err) {
      showToast(err?.response?.data?.message || "Gagal menyimpan profil toko", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5">
        <h3 className="font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
          <Store size={18} className="text-indigo-600" /> Profil Toko
        </h3>
        {!loading && (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-lg">
            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Nama Toko</label>
              <input
                {...register("storeName")}
                className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Alamat</label>
              <textarea
                {...register("address")}
                rows={2}
                className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">No. Telepon</label>
              <input
                {...register("phone")}
                className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition disabled:opacity-60"
            >
              Simpan Perubahan
            </button>
          </form>
        )}
      </div>

      <UserRoleTable />

      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-md border border-slate-800">
        <h3 className="text-lg font-bold flex items-center gap-2 text-indigo-400">
          <ShieldCheck size={20} /> Dashboard Keamanan Backend & API Health
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Status proteksi Express.js, Rate Limiter, JWT Auth, dan MySQL (Sequelize).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Rate Limiter Status</span>
            <span className="w-3 h-3 bg-emerald-500 rounded-full animate-ping" />
          </div>
          <p className="text-lg font-bold text-slate-800 dark:text-white">Aktif (100 req / 15m)</p>
          <p className="text-xs text-slate-400 mt-1">Mencegah brute force pada endpoint login</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Query Protection</span>
            <span className="w-3 h-3 bg-emerald-500 rounded-full" />
          </div>
          <p className="text-lg font-bold text-slate-800 dark:text-white">SQL Injection Safe</p>
          <p className="text-xs text-slate-400 mt-1">Query melalui Sequelize ORM (parameterized)</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">JWT Token Security</span>
            <span className="w-3 h-3 bg-indigo-500 rounded-full" />
          </div>
          <p className="text-lg font-bold text-slate-800 dark:text-white">HMAC-SHA256</p>
          <p className="text-xs text-slate-400 mt-1">Access + refresh token, RBAC middleware aktif</p>
        </div>
      </div>
    </div>
  );
}
