import { Pencil, Trash2, Phone } from "lucide-react";

export default function SupplierTable({ suppliers, onEdit, onDelete }) {
  if (suppliers.length === 0) {
    return <p className="text-sm text-slate-400 text-center py-10">Belum ada data supplier.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
            <th className="py-2 pr-3 font-medium">Nama Supplier</th>
            <th className="py-2 pr-3 font-medium">Kontak</th>
            <th className="py-2 pr-3 font-medium">Alamat</th>
            <th className="py-2 pr-3 font-medium text-right">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {suppliers.map((s) => (
            <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
              <td className="py-3 pr-3 font-medium text-slate-800 dark:text-white">{s.name}</td>
              <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Phone size={12} className="text-slate-400" /> {s.phone || "-"}
                </span>
              </td>
              <td className="py-3 pr-3 text-slate-500 dark:text-slate-400">{s.address || "-"}</td>
              <td className="py-3 pr-3">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => onEdit(s)}
                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 hover:text-indigo-600 text-slate-500 transition"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => onDelete(s.id)}
                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-red-100 hover:text-red-600 text-slate-500 transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
