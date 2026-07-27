import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { formatCurrency } from "./formatCurrency.js";

export function exportTransactionsPDF(transactions, filename) {
  const doc = new jsPDF();
  doc.setFontSize(14);
  doc.text("Laporan Transaksi - SiStok", 14, 16);
  doc.setFontSize(9);
  doc.text(`Dicetak: ${new Date().toLocaleString("id-ID")}`, 14, 22);

  autoTable(doc, {
    startY: 28,
    head: [["ID Transaksi", "Tanggal", "Jumlah Barang", "Total", "Metode", "Kasir"]],
    body: transactions.map((t) => [t.id, t.date, t.itemsCount, formatCurrency(t.total), t.paymentMethod, t.cashier]),
    styles: { fontSize: 8 },
    headStyles: { fillColor: [79, 70, 229] },
  });

  doc.save(filename || `Laporan_Transaksi_SiStok_${new Date().toISOString().slice(0, 10)}.pdf`);
}
