import { Pencil, Trash2, ImageOff } from "lucide-react";
import { formatCurrency } from "../utils/formatCurrency.js";
import { getFileUrl } from "../utils/getFileUrl.js";

// Same table layout/columns as the prototype's ProductsView table,
// split out as its own reusable component.
export default function ProductTable({ products, canManage, onEdit, onDelete }) {
  if (products.length === 0) {
    return <p className="text-sm text-slate-400 text-center py-10">Tidak ada produk yang cocok.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
            <th className="py-2 pr-3 font-medium">Produk</th>
            <th className="py-2 pr-3 font-medium">Kategori</th>
            <th className="py-2 pr-3 font-medium">Harga Jual</th>
            <th className="py-2 pr-3 font-medium">Stok</th>
            <th className="py-2 pr-3 font-medium">Supplier</th>
            {canManage && <th className="py-2 pr-3 font-medium text-right">Aksi</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {products.map((p) => {
            const low = p.stock <= p.minStock;
            return (
              <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden shrink-0">
                      {p.photoUrl ? (
                        <img src={getFileUrl(p.photoUrl)} alt={p.name} className="w-full h-full object-cover" />
                      ) : (
                        <ImageOff size={14} className="text-slate-300" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-slate-800 dark:text-white">{p.name}</p>
                      <p className="text-xs text-slate-400">SKU: {p.sku}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">{p.category}</td>
                <td className="py-3 pr-3 font-medium text-slate-700 dark:text-slate-200">
                  {formatCurrency(p.sellPrice)}
                </td>
                <td className="py-3 pr-3">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      low ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    {p.stock}
                  </span>
                </td>
                <td className="py-3 pr-3 text-slate-500 dark:text-slate-400">{p.supplier || "-"}</td>
                {canManage && (
                  <td className="py-3 pr-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onEdit(p)}
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 hover:text-indigo-600 text-slate-500 transition"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => onDelete(p.id)}
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-red-100 hover:text-red-600 text-slate-500 transition"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
