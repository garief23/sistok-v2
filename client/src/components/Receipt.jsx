import { Printer, X } from "lucide-react";
import { formatCurrency, formatDate } from "../utils/formatCurrency.js";

// Extracted from the prototype's inline "Print Struk Modal" — same
// markup/classes (including the #printable-receipt id the print CSS
// in index.css targets), just moved into its own component.
//
// `storeProfile` comes from GET /api/store-profile (see Settings page)
// so the header reflects whatever the admin configured there, instead
// of the prototype's hardcoded "SISTOK STORE" address/phone.
export default function Receipt({ receiptData, storeProfile, onClose }) {
  if (!receiptData) return null;
  const { transaction, items } = receiptData;

  const storeName = storeProfile?.storeName || "SISTOK STORE";
  const storeAddress = storeProfile?.address || "Jl. Raya Digital No. 123, Bandung";
  const storePhone = storeProfile?.phone || "(022) 8000-9000";

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md border border-slate-200">
        <div id="printable-receipt" className="text-slate-800 text-sm font-mono p-2">
          <div className="text-center mb-4 pb-2 border-b border-dashed border-slate-300">
            <h3 className="font-bold text-lg text-slate-900">{storeName}</h3>
            <p className="text-xs text-slate-500">{storeAddress}</p>
            <p className="text-xs text-slate-500">Telp: {storePhone}</p>
          </div>
          <div className="mb-3 text-xs space-y-1">
            <div className="flex justify-between">
              <span>No. Nota:</span>
              <span className="font-bold">{transaction.id}</span>
            </div>
            <div className="flex justify-between">
              <span>Tanggal:</span>
              <span>{formatDate(transaction.date)}</span>
            </div>
            <div className="flex justify-between">
              <span>Kasir:</span>
              <span>{transaction.cashier}</span>
            </div>
            <div className="flex justify-between">
              <span>Metode:</span>
              <span>{transaction.paymentMethod}</span>
            </div>
          </div>
          <div className="border-t border-b border-dashed border-slate-300 py-2 my-2 space-y-1">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-xs">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-slate-500">
                    {item.qty} x {formatCurrency(item.sellPrice)}
                  </p>
                </div>
                <span className="font-semibold">{formatCurrency(item.qty * item.sellPrice)}</span>
              </div>
            ))}
          </div>
          <div className="space-y-1 text-xs pt-1">
            <div className="flex justify-between font-bold text-sm text-slate-900 pt-1 border-t">
              <span>TOTAL:</span>
              <span>{formatCurrency(transaction.total)}</span>
            </div>
          </div>
          <div className="text-center mt-6 pt-3 border-t border-dashed border-slate-300 text-xs text-slate-500">
            <p>*** Terima Kasih Atas Kunjungan Anda ***</p>
            <p>Barang yang sudah dibeli tidak dapat ditukar</p>
          </div>
        </div>

        <div className="mt-6 flex gap-2 justify-end">
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium flex items-center gap-1.5 transition"
          >
            <Printer size={16} /> Cetak Struk
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-sm font-medium transition flex items-center gap-1.5"
          >
            <X size={16} /> Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
