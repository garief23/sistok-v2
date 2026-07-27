import { useState } from "react";
import { ShieldCheck, UserCog } from "lucide-react";
import useAuth from "../hooks/useAuth.js";
import useFetch from "../hooks/useFetch.js";
import userService from "../services/userService.js";
import LoadingSkeleton from "./LoadingSkeleton.jsx";
import showToast from "./Toast.jsx";

// Admin-only panel for the "ubah role user" feature: lists every
// account and lets an admin flip another user's role between
// admin/kasir via a dropdown. Changing your own role, or removing the
// last admin, is rejected by the backend (see userController.js) and
// surfaced here as a toast.
export default function UserRoleTable() {
  const { user: currentUser } = useAuth();
  const { data: users, loading, refetch } = useFetch(() => userService.getAll(), []);
  const [savingId, setSavingId] = useState(null);

  const handleRoleChange = async (id, role) => {
    setSavingId(id);
    try {
      await userService.updateRole(id, role);
      showToast("Role pengguna berhasil diubah");
      refetch();
    } catch (err) {
      showToast(err?.response?.data?.message || "Gagal mengubah role pengguna", "error");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5">
      <h3 className="font-bold text-slate-800 dark:text-white mb-1 flex items-center gap-2">
        <UserCog size={18} className="text-indigo-600" /> Manajemen Role Pengguna
      </h3>
      <p className="text-xs text-slate-400 mb-4">
        Ubah role Admin/Kasir untuk akun lain. Anda tidak dapat mengubah role akun Anda sendiri.
      </p>

      {loading ? (
        <LoadingSkeleton rows={4} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <th className="py-2 pr-3 font-medium">Nama</th>
                <th className="py-2 pr-3 font-medium">Username</th>
                <th className="py-2 pr-3 font-medium">Role</th>
                <th className="py-2 pr-3 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {users?.map((u) => {
                const isSelf = u.id === currentUser?.id;
                return (
                  <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-3 pr-3 font-medium text-slate-800 dark:text-white">
                      {u.name} {isSelf && <span className="text-xs text-slate-400">(Anda)</span>}
                    </td>
                    <td className="py-3 pr-3 text-slate-500 dark:text-slate-400">{u.username}</td>
                    <td className="py-3 pr-3">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1 ${
                          u.role === "admin"
                            ? "bg-indigo-100 text-indigo-700"
                            : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {u.role === "admin" && <ShieldCheck size={12} />}
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 pr-3 text-right">
                      <select
                        value={u.role}
                        disabled={isSelf || savingId === u.id}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                        className="px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <option value="admin">admin</option>
                        <option value="kasir">kasir</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
