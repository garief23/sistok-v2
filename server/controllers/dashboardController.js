const { Op, fn, col, literal } = require("sequelize");
const { Product, Category, Transaction, TransactionDetail } = require("../models/index.js");
const asyncHandler = require("../utils/asyncHandler.js");

// GET /api/dashboard/summary
// Powers the Dashboard page: same 4 numbers as the prototype's
// StatCards, plus a 7-day sales trend (feeds SalesChart/Recharts)
// and a top-5 best-selling products list (feeds TopProductsChart).
const getSummary = asyncHandler(async (req, res) => {
  const products = await Product.findAll({ include: Category });
  const totalProducts = products.length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const lowStockProducts = products
    .filter((p) => p.stock <= p.minStock)
    .map((p) => ({ id: p.id, name: p.name, sku: p.sku, stock: p.stock, category: p.Category?.name || "-" }));

  const totalTransactions = await Transaction.count();
  const totalRevenue = (await Transaction.sum("total")) || 0;

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const trendRows = await Transaction.findAll({
    attributes: [
      [fn("DATE", col("transaction_date")), "day"],
      [fn("SUM", col("total")), "total"],
    ],
    where: { transactionDate: { [Op.gte]: sevenDaysAgo } },
    group: [literal("day")],
    order: [literal("day ASC")],
    raw: true,
  });

  const salesTrend = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayKey = d.toISOString().slice(0, 10);
    const found = trendRows.find((r) => r.day === dayKey);
    salesTrend.push({
      label: d.toLocaleDateString("id-ID", { day: "2-digit", month: "short" }),
      total: found ? Number(found.total) : 0,
    });
  }

  const topRows = await TransactionDetail.findAll({
    attributes: ["productId", [fn("SUM", col("quantity")), "qty"]],
    group: ["productId"],
    order: [[literal("qty"), "DESC"]],
    limit: 5,
    raw: true,
  });
  const topProducts = topRows.map((row) => {
    const p = products.find((prod) => prod.id === row.productId);
    return { name: p?.name || `Produk #${row.productId}`, qty: Number(row.qty) };
  });

  res.json({ totalProducts, totalStock, totalTransactions, totalRevenue, lowStockProducts, salesTrend, topProducts });
});

module.exports = { getSummary };
