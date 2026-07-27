// Same CSV export approach as the original prototype (data URI + anchor click),
// kept as-is per "jangan mengubah fitur" — just moved into a reusable util.
export function exportTransactionsCSV(transactions, filename) {
  let csvContent = "data:text/csv;charset=utf-8,ID Transaksi,Tanggal,Jumlah Barang,Total,Metode Pembayaran,Kasir\n";
  transactions.forEach((t) => {
    csvContent += `${t.id},${t.date},${t.itemsCount},${t.total},${t.paymentMethod},${t.cashier}\n`;
  });
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename || `Laporan_Transaksi_SiStok_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
