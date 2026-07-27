import { useState } from "react";
import { ScanBarcode, Trash2, Plus, Minus, Wallet, CreditCard, QrCode } from "lucide-react";
import ProductCard from "../components/ProductCard.jsx";
import SearchBar from "../components/SearchBar.jsx";
import Receipt from "../components/Receipt.jsx";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";
import useFetch from "../hooks/useFetch.js";
import productService from "../services/productService.js";
import transactionService from "../services/transactionService.js";
import storeProfileService from "../services/storeProfileService.js";
import { formatCurrency } from "../utils/formatCurrency.js";
import showToast from "../components/Toast.jsx";

const PAYMENT_METHODS = [
  { key: "Tunai", icon: Wallet },
  { key: "QRIS", icon: QrCode },
  { key: "Transfer", icon: CreditCard },
];

// Port of the prototype's POSView: barcode input, product grid ->
// addToCart, quantity +/-, checkout by payment method, then shows
// the Receipt modal. Cart lives in local state (same as prototype);
// checkout now posts to POST /api/transactions which deducts stock
// server-side and records transaction_details + stock_history.
export default function POS() {
  const [search, setSearch] = useState("");
  const [barcodeInput, setBarcodeInput] = useState("");
  const [cart, setCart] = useState([]);
  const [receiptData, setReceiptData] = useState(null);
  const [processing, setProcessing] = useState(false);

  const { data: products, loading, refetch } = useFetch(() => productService.getAll(), []);
  const { data: storeProfile } = useFetch(() => storeProfileService.get(), []);

  const filteredProducts = (products || []).filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {
    if (product.stock <= 0) {
      showToast(`Stok ${product.name} telah habis!`, "error");
      return;
    }
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        if (existing.qty >= product.stock) {
          showToast(`Jumlah melebihi stok yang tersedia (${product.stock})`, "warning");
          return prev;
        }
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.qty + delta;
            if (newQty > item.stock) {
              showToast("Stok tidak mencukupi!", "warning");
              return item;
            }
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const handleBarcodeSubmit = (e) => {
    e.preventDefault();
    const found = (products || []).find((p) => p.sku.toLowerCase() === barcodeInput.trim().toLowerCase());
    if (found) {
      addToCart(found);
      setBarcodeInput("");
      showToast(`Berhasil menambahkan ${found.name} via Barcode`);
    } else {
      showToast("Produk dengan SKU tersebut tidak ditemukan", "error");
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.sellPrice * item.qty, 0);

  const handleCheckout = async (paymentMethod) => {
    if (cart.length === 0 || processing) return;
    setProcessing(true);
    try {
      const payload = {
        paymentMethod,
        items: cart.map((item) => ({ productId: item.id, quantity: item.qty, price: item.sellPrice })),
      };
      const trx = await transactionService.create(payload);
      setReceiptData({ transaction: trx, items: [...cart] });
      setCart([]);
      refetch();
      showToast(`Transaksi ${trx.id} berhasil diproses!`);
    } catch (err) {
      showToast(err?.response?.data?.message || "Transaksi gagal diproses", "error");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <form onSubmit={handleBarcodeSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <ScanBarcode size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={barcodeInput}
              onChange={(e) => setBarcodeInput(e.target.value)}
              placeholder="Scan atau ketik SKU produk lalu Enter..."
              className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </form>

        <SearchBar value={search} onChange={setSearch} placeholder="Cari produk untuk kasir..." />

        {loading ? (
          <LoadingSkeleton rows={6} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={addToCart} />
            ))}
          </div>
        )}
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 flex flex-col h-fit sticky top-20">
        <h3 className="font-bold text-slate-800 dark:text-white mb-4">Keranjang</h3>

        <div className="flex-1 space-y-3 max-h-96 overflow-y-auto mb-4">
          {cart.length === 0 ? (
            <p className="text-xs text-slate-400 text-center py-10">Keranjang masih kosong.</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{item.name}</p>
                  <p className="text-xs text-slate-400">{formatCurrency(item.sellPrice)}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => updateCartQty(item.id, -1)}
                    className="p-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="text-sm w-5 text-center">{item.qty}</span>
                  <button
                    onClick={() => updateCartQty(item.id, 1)}
                    className="p-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    onClick={() => setCart((prev) => prev.filter((i) => i.id !== item.id))}
                    className="p-1 rounded text-red-400 hover:bg-red-50"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-slate-100 dark:border-slate-800 pt-3 mb-4">
          <div className="flex justify-between text-sm font-bold text-slate-800 dark:text-white">
            <span>Total</span>
            <span>{formatCurrency(cartTotal)}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {PAYMENT_METHODS.map(({ key, icon: Icon }) => (
            <button
              key={key}
              onClick={() => handleCheckout(key)}
              disabled={cart.length === 0 || processing}
              className="flex flex-col items-center gap-1 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium transition disabled:opacity-40"
            >
              <Icon size={16} /> {key}
            </button>
          ))}
        </div>
      </div>

      <Receipt receiptData={receiptData} storeProfile={storeProfile} onClose={() => setReceiptData(null)} />
    </div>
  );
}
