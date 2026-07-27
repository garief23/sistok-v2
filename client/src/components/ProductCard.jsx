import { PackageX } from "lucide-react";
import { formatCurrency } from "../utils/formatCurrency.js";
import { getFileUrl } from "../utils/getFileUrl.js";

// Used on the POS page: a clickable product tile that adds the item
// to the cart. Disabled state when stock is 0, matching the prototype's
// addToCart() guard ("Stok telah habis!").
export default function ProductCard({ product, onAdd }) {
  const outOfStock = product.stock <= 0;

  return (
    <button
      onClick={() => onAdd(product)}
      disabled={outOfStock}
      className={`text-left bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm transition hover:shadow-md hover:border-indigo-300 disabled:opacity-40 disabled:cursor-not-allowed`}
    >
      <div className="w-full h-20 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 overflow-hidden">
        {product.photoUrl ? (
          <img src={getFileUrl(product.photoUrl)} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <PackageX size={24} className="text-slate-300" />
        )}
      </div>
      <p className="text-sm font-semibold text-slate-800 dark:text-white line-clamp-2">{product.name}</p>
      <p className="text-xs text-slate-400 mt-0.5">SKU: {product.sku}</p>
      <div className="flex items-center justify-between mt-2">
        <span className="text-sm font-bold text-indigo-600">{formatCurrency(product.sellPrice)}</span>
        <span className={`text-xs font-medium ${outOfStock ? "text-red-500" : "text-slate-400"}`}>
          Stok: {product.stock}
        </span>
      </div>
    </button>
  );
}
