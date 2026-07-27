const { Op } = require("sequelize");
const {
  sequelize,
  Transaction,
  TransactionDetail,
  Product,
  StockHistory,
  Notification,
  User,
} = require("../models/index.js");
const asyncHandler = require("../utils/asyncHandler.js");
const { ApiError } = require("../utils/apiResponse.js");

function toClient(t) {
  return {
    id: t.id,
    date: t.transactionDate,
    itemsCount: t.itemsCount,
    total: Number(t.total),
    paymentMethod: t.paymentMethod,
    cashier: t.User?.name || "Kasir",
  };
}

// GET /api/transactions?from=&to=
const getAll = asyncHandler(async (req, res) => {
  const { from, to } = req.query;
  const where = {};
  if (from || to) {
    where.transactionDate = {};
    if (from) where.transactionDate[Op.gte] = new Date(`${from}T00:00:00`);
    if (to) where.transactionDate[Op.lte] = new Date(`${to}T23:59:59`);
  }
  const transactions = await Transaction.findAll({
    where,
    include: User,
    order: [["transactionDate", "DESC"]],
  });
  res.json(transactions.map(toClient));
});

// POST /api/transactions
// Body: { paymentMethod, items: [{ productId, quantity }] }
// This is the POS checkout endpoint: validates stock, creates the
// transaction + its line items inside a DB transaction, deducts stock,
// logs stock_history, and raises a low-stock notification if needed.
//
// SECURITY: price is intentionally NOT read from the request body.
// The client only sends productId + quantity; the actual sellPrice is
// looked up from the database inside the same locked transaction, so a
// tampered request can never check out at an attacker-chosen price.
const create = asyncHandler(async (req, res) => {
  const { paymentMethod, items } = req.body;
  if (!paymentMethod || !Array.isArray(items) || items.length === 0) {
    throw new ApiError(400, "Data transaksi tidak lengkap");
  }

  for (const item of items) {
    const quantity = Number(item?.quantity);
    if (!item?.productId || !Number.isInteger(quantity) || quantity <= 0) {
      throw new ApiError(400, "Jumlah item pada transaksi tidak valid");
    }
  }

  const result = await sequelize.transaction(async (t) => {
    let total = 0;
    let itemsCount = 0;
    const products = [];

    for (const item of items) {
      const quantity = Number(item.quantity);
      const product = await Product.findByPk(item.productId, { transaction: t, lock: t.LOCK.UPDATE });
      if (!product) throw new ApiError(404, `Produk #${item.productId} tidak ditemukan`);
      if (product.stock < quantity) {
        throw new ApiError(409, `Stok ${product.name} tidak mencukupi`);
      }
      const price = Number(product.sellPrice);
      total += price * quantity;
      itemsCount += quantity;
      products.push({ product, quantity, price });
    }

    const trxId = `TRX-${Date.now().toString().slice(-8)}`;
    const transaction = await Transaction.create(
      {
        id: trxId,
        userId: req.user.id,
        paymentMethod,
        total,
        itemsCount,
        transactionDate: new Date(),
      },
      { transaction: t }
    );

    for (const { product, quantity, price } of products) {
      await TransactionDetail.create(
        {
          transactionId: trxId,
          productId: product.id,
          quantity,
          price,
          subtotal: price * quantity,
        },
        { transaction: t }
      );

      await product.update({ stock: product.stock - quantity }, { transaction: t });

      await StockHistory.create(
        {
          productId: product.id,
          userId: req.user.id,
          type: "out",
          quantity,
          note: `Terjual pada transaksi ${trxId}`,
        },
        { transaction: t }
      );

      if (product.stock - quantity <= product.minStock) {
        await Notification.create(
          {
            userId: null,
            type: "low_stock",
            title: "Stok Menipis",
            message: `${product.name} tersisa ${product.stock - quantity} unit`,
          },
          { transaction: t }
        );
      }
    }

    await Notification.create(
      {
        userId: null,
        type: "transaction",
        title: "Transaksi Baru",
        message: `${trxId} sebesar Rp ${total.toLocaleString("id-ID")} berhasil diproses`,
      },
      { transaction: t }
    );

    return transaction;
  });

  const full = await Transaction.findByPk(result.id, { include: User });
  res.status(201).json(toClient(full));
});

module.exports = { getAll, create };
