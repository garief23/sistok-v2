import * as XLSX from "xlsx";

export function exportTransactionsExcel(transactions, filename) {
  const rows = transactions.map((t) => ({
    "ID Transaksi": t.id,
    Tanggal: t.date,
    "Jumlah Barang": t.itemsCount,
    Total: t.total,
    "Metode Pembayaran": t.paymentMethod,
    Kasir: t.cashier,
  }));
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Laporan Transaksi");
  XLSX.writeFile(workbook, filename || `Laporan_Transaksi_SiStok_${new Date().toISOString().slice(0, 10)}.xlsx`);
}
