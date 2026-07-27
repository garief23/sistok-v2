import { useMemo, useState } from "react";
import { Plus, Tag } from "lucide-react";
import SearchBar from "../components/SearchBar.jsx";
import ProductTable from "../components/ProductTable.jsx";
import ProductModal from "../components/ProductModal.jsx";
import CategoryModal from "../components/CategoryModal.jsx";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";
import Pagination from "../components/Pagination.jsx";
import useFetch from "../hooks/useFetch.js";
import useDebounce from "../hooks/useDebounce.js";
import useAuth from "../hooks/useAuth.js";
import productService from "../services/productService.js";
import categoryService from "../services/categoryService.js";
import showToast from "../components/Toast.jsx";

const PAGE_SIZE = 8;

// Port of the prototype's ProductsView: search + category filter,
// add/edit modal, delete. Category management (CRUD) is new, added
// as a small side panel since it wasn't in the single-file prototype.
export default function Products() {
  const { isAdmin } = useAuth();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [page, setPage] = useState(1);
  const [productModal, setProductModal] = useState({ open: false, data: null });
  const [categoryModal, setCategoryModal] = useState({ open: false, data: null });

  const { data: products, loading, refetch } = useFetch(() => productService.getAll(), []);
  const { data: categories, refetch: refetchCategories } = useFetch(() => categoryService.getAll(), []);

  const filtered = useMemo(() => {
    if (!products) return [];
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        p.sku.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesCategory = selectedCategory === "Semua" || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, debouncedSearch, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSaveProduct = async (formData, photoFile) => {
    try {
      let saved;
      if (productModal.data) {
        saved = await productService.update(productModal.data.id, formData);
        showToast("Produk berhasil diperbarui");
      } else {
        saved = await productService.create(formData);
        showToast("Produk berhasil ditambahkan");
      }
      if (photoFile && saved?.id) {
        await productService.uploadPhoto(saved.id, photoFile);
      }
      setProductModal({ open: false, data: null });
      refetch();
    } catch (err) {
      showToast(err?.response?.data?.message || "Gagal menyimpan produk", "error");
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Hapus produk ini?")) return;
    try {
      await productService.remove(id);
      showToast("Produk berhasil dihapus");
      refetch();
    } catch (err) {
      showToast(err?.response?.data?.message || "Gagal menghapus produk", "error");
    }
  };

  const handleSaveCategory = async (formData) => {
    try {
      if (categoryModal.data) {
        await categoryService.update(categoryModal.data.id, formData);
      } else {
        await categoryService.create(formData);
      }
      setCategoryModal({ open: false, data: null });
      refetchCategories();
      showToast("Kategori berhasil disimpan");
    } catch (err) {
      showToast(err?.response?.data?.message || "Gagal menyimpan kategori", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <SearchBar value={search} onChange={setSearch} placeholder="Cari nama atau SKU produk..." />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              <option value="Semua">Semua Kategori</option>
              {categories?.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {isAdmin && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCategoryModal({ open: true, data: null })}
                className="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-xs font-medium flex items-center gap-1.5 transition"
              >
                <Tag size={14} /> Kategori
              </button>
              <button
                onClick={() => setProductModal({ open: true, data: null })}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium flex items-center gap-1.5 transition"
              >
                <Plus size={16} /> Tambah Produk
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <LoadingSkeleton rows={6} />
        ) : (
          <>
            <ProductTable
              products={paginated}
              canManage={isAdmin}
              onEdit={(p) => setProductModal({ open: true, data: p })}
              onDelete={handleDeleteProduct}
            />
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>

      <ProductModal
        open={productModal.open}
        initialData={productModal.data}
        categories={categories || []}
        onClose={() => setProductModal({ open: false, data: null })}
        onSubmit={handleSaveProduct}
      />

      <CategoryModal
        open={categoryModal.open}
        initialData={categoryModal.data}
        onClose={() => setCategoryModal({ open: false, data: null })}
        onSubmit={handleSaveCategory}
      />
    </div>
  );
}
