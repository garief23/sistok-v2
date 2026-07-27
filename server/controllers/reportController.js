const { Op, fn, col, literal } = require("sequelize");
const { Transaction, TransactionDetail, Product, StockHistory, User } = require("../models/index.js");
const asyncHandler = require("../utils/asyncHandler.js");

// GET /api/reports/summary?from=&to=
const getSalesSummary = asyncHandler(async (req, res) => {
  const { from, to } = req.query;
  const where = {};
  if (from || to) {
    where.transactionDate = {};
    if (from) where.transactionDate[Op.gte] = new Date(`${from}T00:00:00`);
    if (to) where.transactionDate[Op.lte] = new Date(`${to}T23:59:59`);
  }

  const totalRevenue = (await Transaction.sum("total", { where })) || 0;
  const totalTransactions = await Transaction.count({ where });

  res.json({ totalRevenue, totalTransactions });
});

// GET /api/reports/top-products?limit=5
const getTopProducts = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 5;
  const rows = await TransactionDetail.findAll({
    attributes: ["productId", [fn("SUM", col("quantity")), "qty"], [fn("SUM", col("subtotal")), "revenue"]],
    group: ["productId"],
    order: [[literal("qty"), "DESC"]],
    limit,
    include: [{ model: Product, attributes: ["name", "sku"] }],
  });
  res.json(
    rows.map((r) => ({
      productId: r.productId,
      name: r.Product?.name,
      sku: r.Product?.sku,
      qty: Number(r.get("qty")),
      revenue: Number(r.get("revenue")),
    }))
  );
});

// GET /api/reports/stock-history?productId=
const getStockHistory = asyncHandler(async (req, res) => {
  const { productId } = req.query;
  const where = productId ? { productId } : {};
  const history = await StockHistory.findAll({
    where,
    include: [{ model: Product, attributes: ["name", "sku"] }, { model: User, attributes: ["name"] }],
    order: [["createdAt", "DESC"]],
    limit: 100,
  });
  res.json(
    history.map((h) => ({
      id: h.id,
      product: h.Product?.name,
      type: h.type,
      quantity: h.quantity,
      note: h.note,
      by: h.User?.name || "Sistem",
      date: h.createdAt,
    }))
  );
});

module.exports = { getSalesSummary, getTopProducts, getStockHistory };
