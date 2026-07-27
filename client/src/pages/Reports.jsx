import { useMemo, useState } from "react";
import { FileDown, FileSpreadsheet, FileText } from "lucide-react";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";
import Pagination from "../components/Pagination.jsx";
import useFetch from "../hooks/useFetch.js";
import transactionService from "../services/transactionService.js";
import { formatCurrency, formatDate } from "../utils/formatCurrency.js";
import { exportTransactionsCSV } from "../utils/exportCSV.js";
import { exportTransactionsExcel } from "../utils/exportExcel.js";
import { exportTransactionsPDF } from "../utils/exportPDF.js";
import showToast from "../components/Toast.jsx";

const PAGE_SIZE = 10;

// Port of the prototype's ReportsView (transaction history table +
// export). Original only had CSV export; Excel and PDF export were
// added per the requested feature list, reusing the same data shape.
export default function Reports() {
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [page, setPage] = useState(1);

  const { data: transactions, loading } = useFetch(
    () => transactionService.getAll({ from: dateFrom, to: dateTo }),
    [dateFrom, dateTo]
  );

  const list = transactions || [];
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const paginated = useMemo(() => list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [list, page]);

  const handleExport = (type) => {
    if (list.length === 0) {
      showToast("Tidak ada data untuk diekspor", "warning");
      return;
    }
    if (type === "csv") exportTransactionsCSV(list);
    if (type === "excel") exportTransactionsExcel(list);
    if (type === "pdf") exportTransactionsPDF(list);
    showToast("Laporan berhasil diunduh");
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
          />
          <span className="text-slate-400 text-sm">s/d</span>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleExport("csv")}
            className="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-xs font-medium flex items-center gap-1.5 transition"
          >
            <FileDown size={14} /> CSV
          </button>
          <button
            onClick={() => handleExport("excel")}
            className="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-xs font-medium flex items-center gap-1.5 transition"
          >
            <FileSpreadsheet size={14} /> Excel
          </button>
          <button
            onClick={() => handleExport("pdf")}
            className="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-xs font-medium flex items-center gap-1.5 transition"
          >
            <FileText size={14} /> PDF
          </button>
        </div>
      </div>

      {loading ? (
        <LoadingSkeleton rows={6} />
      ) : list.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-10">Belum ada transaksi pada rentang ini.</p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  <th className="py-2 pr-3 font-medium">ID Transaksi</th>
                  <th className="py-2 pr-3 font-medium">Tanggal</th>
                  <th className="py-2 pr-3 font-medium">Jumlah Barang</th>
                  <th className="py-2 pr-3 font-medium">Total</th>
                  <th className="py-2 pr-3 font-medium">Metode</th>
                  <th className="py-2 pr-3 font-medium">Kasir</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {paginated.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-3 pr-3 font-medium text-slate-800 dark:text-white">{t.id}</td>
                    <td className="py-3 pr-3 text-slate-500 dark:text-slate-400">{formatDate(t.date)}</td>
                    <td className="py-3 pr-3">{t.itemsCount}</td>
                    <td className="py-3 pr-3 font-semibold text-slate-700 dark:text-slate-200">
                      {formatCurrency(t.total)}
                    </td>
                    <td className="py-3 pr-3">
                      <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full">
                        {t.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3 pr-3 text-slate-500 dark:text-slate-400">{t.cashier}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
