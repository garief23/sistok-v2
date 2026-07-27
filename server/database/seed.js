require("dotenv").config();
const bcrypt = require("bcryptjs");
const {
  sequelize,
  Role,
  User,
  Category,
  Supplier,
  Product,
  Transaction,
  TransactionDetail,
  StoreProfile,
} = require("../models/index.js");

// Seeds the same sample data the original HTML prototype shipped with
// (INITIAL_CATEGORIES / INITIAL_PRODUCTS / INITIAL_TRANSACTIONS), plus
// two login accounts (admin / kasir) so the app is usable immediately
// after `npm run seed`.
const CATEGORIES = ["Elektronik", "Pakaian", "Makanan & Minuman", "Aksesoris", "ATK"];

const PRODUCTS = [
  { sku: "PRD-001", name: "Mouse Wireless Logitech", category: "Elektronik", buyPrice: 120000, sellPrice: 175000, stock: 15, minStock: 5, supplier: "PT Tech Logistics" },
  { sku: "PRD-002", name: "Keyboard Mekanikal RGB", category: "Elektronik", buyPrice: 350000, sellPrice: 499000, stock: 3, minStock: 5, supplier: "PT Tech Logistics" },
  { sku: "PRD-003", name: "Kopi Arabika 250g", category: "Makanan & Minuman", buyPrice: 45000, sellPrice: 75000, stock: 24, minStock: 10, supplier: "CV Kopi Nusantara" },
  { sku: "PRD-004", name: "Kaos Polos Cotton 30s", category: "Pakaian", buyPrice: 28000, sellPrice: 55000, stock: 2, minStock: 8, supplier: "Grosir Fashion Indo" },
  { sku: "PRD-005", name: "Buku Catatan A5 Leather", category: "ATK", buyPrice: 15000, sellPrice: 32000, stock: 42, minStock: 10, supplier: "Toko Alat Tulis Kita" },
  { sku: "PRD-006", name: "Kabel USB Type-C 1m", category: "Aksesoris", buyPrice: 10000, sellPrice: 25000, stock: 4, minStock: 10, supplier: "PT Tech Logistics" },
];

async function run() {
  await sequelize.sync({ force: true });
  console.log("Skema database di-reset & disinkronkan.");

  const [adminRole] = await Role.findOrCreate({ where: { name: "admin" } });
  const [kasirRole] = await Role.findOrCreate({ where: { name: "kasir" } });

  await User.create({ name: "Admin Manager", username: "admin", password: await bcrypt.hash("admin123", 10), roleId: adminRole.id }, { hooks: false });
  const kasir = await User.create({ name: "Budi (Kasir)", username: "kasir", password: await bcrypt.hash("kasir123", 10), roleId: kasirRole.id }, { hooks: false });

  const categoryMap = {};
  for (const name of CATEGORIES) {
    const [category] = await Category.findOrCreate({ where: { name } });
    categoryMap[name] = category.id;
  }

  const supplierMap = {};
  const productRecords = [];
  for (const p of PRODUCTS) {
    if (!supplierMap[p.supplier]) {
      const [supplier] = await Supplier.findOrCreate({
        where: { name: p.supplier },
        defaults: { phone: "081234567890", address: "Bandung, Jawa Barat" },
      });
      supplierMap[p.supplier] = supplier.id;
    }
    const product = await Product.create({
      sku: p.sku,
      name: p.name,
      categoryId: categoryMap[p.category],
      supplierId: supplierMap[p.supplier],
      buyPrice: p.buyPrice,
      sellPrice: p.sellPrice,
      stock: p.stock,
      minStock: p.minStock,
    });
    productRecords.push(product);
  }

  await StoreProfile.create({
    storeName: "SISTOK STORE",
    address: "Jl. Raya Digital No. 123, Bandung",
    phone: "(022) 8000-9000",
  });

  // A couple of sample transactions so Dashboard/Reports aren't empty.
  const sample = [
    { product: productRecords[1], qty: 1, method: "QRIS" },
    { product: productRecords[2], qty: 2, method: "Tunai" },
  ];
  for (const s of sample) {
    const total = Number(s.product.sellPrice) * s.qty;
    const trx = await Transaction.create({
      id: `TRX-${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 10)}`,
      userId: kasir.id,
      paymentMethod: s.method,
      itemsCount: s.qty,
      total,
      transactionDate: new Date(),
    });
    await TransactionDetail.create({
      transactionId: trx.id,
      productId: s.product.id,
      quantity: s.qty,
      price: s.product.sellPrice,
      subtotal: total,
    });
  }

  console.log("Seed selesai.");
  console.log("Login admin -> username: admin | password: admin123");
  console.log("Login kasir -> username: kasir | password: kasir123");
  process.exit(0);
}

run().catch((err) => {
  console.error("Seed gagal:", err);
  process.exit(1);
});
