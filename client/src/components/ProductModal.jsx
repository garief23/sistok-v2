import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { X, ImagePlus } from "lucide-react";
import { getFileUrl } from "../utils/getFileUrl.js";

// Add/Edit product form. Same fields as the prototype's inline form
// (sku, name, category, buyPrice, sellPrice, stock, minStock, supplier),
// rebuilt with react-hook-form, plus an added photo upload field.
export default function ProductModal({ open, onClose, onSubmit, categories, initialData }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: initialData || {} });
  const [photoFile, setPhotoFile] = useState(null);
  const [preview, setPreview] = useState(getFileUrl(initialData?.photoUrl));

  useEffect(() => {
    reset(initialData || { category: categories?.[0] || "", minStock: 5 });
    setPreview(getFileUrl(initialData?.photoUrl));
    setPhotoFile(null);
  }, [initialData, open, reset, categories]);

  if (!open) return null;

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const submitHandler = (data) => onSubmit(data, photoFile);

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl w-full max-w-lg border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-slate-800 dark:text-white">
            {initialData ? "Edit Produk" : "Tambah Produk Baru"}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit(submitHandler)} className="p-6 space-y-4">
          <div className="flex items-center gap-4">
            <label className="w-20 h-20 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden cursor-pointer shrink-0 border border-dashed border-slate-300 dark:border-slate-700">
              {preview ? (
                <img src={preview} alt="preview" className="w-full h-full object-cover" />
              ) : (
                <ImagePlus size={20} className="text-slate-400" />
              )}
              <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
            </label>
            <p className="text-xs text-slate-400">Klik kotak untuk mengunggah foto produk (opsional).</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">SKU</label>
              <input
                {...register("sku", { required: "SKU wajib diisi" })}
                className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
              {errors.sku && <p className="text-xs text-red-500 mt-1">{errors.sku.message}</p>}
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Kategori</label>
              <select
                {...register("category", { required: true })}
                className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                {categories?.map((c) => (
                  <option key={c.id || c} value={c.name || c}>
                    {c.name || c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Nama Produk</label>
            <input
              {...register("name", { required: "Nama produk wajib diisi" })}
              className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Harga Beli</label>
              <input
                type="number"
                {...register("buyPrice", { required: true, min: 0 })}
                className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Harga Jual</label>
              <input
                type="number"
                {...register("sellPrice", { required: true, min: 0 })}
                className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Stok</label>
              <input
                type="number"
                {...register("stock", { required: true, min: 0 })}
                className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Min. Stok</label>
              <input
                type="number"
                {...register("minStock", { required: true, min: 0 })}
                className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Supplier</label>
              <input
                {...register("supplier")}
                className="mt-1 w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-medium transition"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition disabled:opacity-60"
            >
              {isSubmitting ? "Menyimpan..." : "Simpan Produk"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
