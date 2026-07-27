import { useState } from "react";
import { Plus } from "lucide-react";
import SearchBar from "../components/SearchBar.jsx";
import SupplierTable from "../components/SupplierTable.jsx";
import SupplierModal from "../components/SupplierModal.jsx";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";
import useFetch from "../hooks/useFetch.js";
import useDebounce from "../hooks/useDebounce.js";
import supplierService from "../services/supplierService.js";
import showToast from "../components/Toast.jsx";

// New page (not in the prototype) covering the "Supplier CRUD" feature.
// Admin-only, guarded by <ProtectedRoute roles={["admin"]}> in App.jsx.
export default function Suppliers() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);
  const [modal, setModal] = useState({ open: false, data: null });

  const { data: suppliers, loading, refetch } = useFetch(
    () => supplierService.getAll({ search: debouncedSearch }),
    [debouncedSearch]
  );

  const handleSave = async (formData) => {
    try {
      if (modal.data) {
        await supplierService.update(modal.data.id, formData);
        showToast("Supplier berhasil diperbarui");
      } else {
        await supplierService.create(formData);
        showToast("Supplier berhasil ditambahkan");
      }
      setModal({ open: false, data: null });
      refetch();
    } catch (err) {
      showToast(err?.response?.data?.message || "Gagal menyimpan supplier", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Hapus supplier ini?")) return;
    try {
      await supplierService.remove(id);
      showToast("Supplier berhasil dihapus");
      refetch();
    } catch (err) {
      showToast(err?.response?.data?.message || "Gagal menghapus supplier", "error");
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Cari nama supplier..." />
        <button
          onClick={() => setModal({ open: true, data: null })}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium flex items-center gap-1.5 transition"
        >
          <Plus size={16} /> Tambah Supplier
        </button>
      </div>

      {loading ? (
        <LoadingSkeleton rows={5} />
      ) : (
        <SupplierTable
          suppliers={suppliers || []}
          onEdit={(s) => setModal({ open: true, data: s })}
          onDelete={handleDelete}
        />
      )}

      <SupplierModal
        open={modal.open}
        initialData={modal.data}
        onClose={() => setModal({ open: false, data: null })}
        onSubmit={handleSave}
      />
    </div>
  );
}
