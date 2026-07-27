const { Op } = require("sequelize");
const { Product, Category, Supplier, StockHistory } = require("../models/index.js");
const asyncHandler = require("../utils/asyncHandler.js");
const { ApiError } = require("../utils/apiResponse.js");

function toClient(p) {
  return {
    id: p.id,
    sku: p.sku,
    name: p.name,
    category: p.Category?.name || null,
    categoryId: p.categoryId,
    supplier: p.Supplier?.name || null,
    supplierId: p.supplierId,
    buyPrice: Number(p.buyPrice),
    sellPrice: Number(p.sellPrice),
    stock: p.stock,
    minStock: p.minStock,
    photoUrl: p.photoUrl,
  };
}

// GET /api/products?search=&category=
const getAll = asyncHandler(async (req, res) => {
  const { search, category } = req.query;
  const where = {};
  if (search) {
    where[Op.or] = [{ name: { [Op.like]: `%${search}%` } }, { sku: { [Op.like]: `%${search}%` } }];
  }

  const include = [Category, Supplier];
  if (category && category !== "Semua") {
    include[0] = { model: Category, where: { name: category } };
  }

  const products = await Product.findAll({ where, include, order: [["name", "ASC"]] });
  res.json(products.map(toClient));
});

// GET /api/products/:id
const getById = asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.id, { include: [Category, Supplier] });
  if (!product) throw new ApiError(404, "Produk tidak ditemukan");
  res.json(toClient(product));
});

// GET /api/products/barcode/:sku
const getByBarcode = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ where: { sku: req.params.sku }, include: [Category, Supplier] });
  if (!product) throw new ApiError(404, "Produk dengan SKU tersebut tidak ditemukan");
  res.json(toClient(product));
});

// POST /api/products  (admin only)
const create = asyncHandler(async (req, res) => {
  const { sku, name, category, buyPrice, sellPrice, stock, minStock, supplier } = req.body;
  if (!sku || !name) throw new ApiError(400, "SKU dan nama produk wajib diisi");

  for (const [label, value] of [
    ["Harga beli", buyPrice],
    ["Harga jual", sellPrice],
    ["Stok", stock],
    ["Stok minimum", minStock],
  ]) {
    if (value !== undefined && (Number.isNaN(Number(value)) || Number(value) < 0)) {
      throw new ApiError(400, `${label} tidak boleh bernilai negatif`);
    }
  }

  const existingSku = await Product.findOne({ where: { sku } });
  if (existingSku) throw new ApiError(409, "SKU sudah digunakan produk lain");

  let categoryRecord = null;
  if (category) {
    [categoryRecord] = await Category.findOrCreate({ where: { name: category } });
  }
  let supplierRecord = null;
  if (supplier) {
    [supplierRecord] = await Supplier.findOrCreate({ where: { name: supplier } });
  }

  const product = await Product.create({
    sku,
    name,
    buyPrice: buyPrice || 0,
    sellPrice: sellPrice || 0,
    stock: stock || 0,
    minStock: minStock || 5,
    categoryId: categoryRecord?.id || null,
    supplierId: supplierRecord?.id || null,
  });

  if (product.stock > 0) {
    await StockHistory.create({
      productId: product.id,
      userId: req.user.id,
      type: "in",
      quantity: product.stock,
      note: "Stok awal saat produk dibuat",
    });
  }

  const full = await Product.findByPk(product.id, { include: [Category, Supplier] });
  res.status(201).json(toClient(full));
});

// PUT /api/products/:id  (admin only)
const update = asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) throw new ApiError(404, "Produk tidak ditemukan");

  const { name, category, buyPrice, sellPrice, stock, minStock, supplier } = req.body;

  for (const [label, value] of [
    ["Harga beli", buyPrice],
    ["Harga jual", sellPrice],
    ["Stok", stock],
    ["Stok minimum", minStock],
  ]) {
    if (value !== undefined && (Number.isNaN(Number(value)) || Number(value) < 0)) {
      throw new ApiError(400, `${label} tidak boleh bernilai negatif`);
    }
  }

  let categoryId = product.categoryId;
  if (category) {
    const [categoryRecord] = await Category.findOrCreate({ where: { name: category } });
    categoryId = categoryRecord.id;
  }
  let supplierId = product.supplierId;
  if (supplier) {
    const [supplierRecord] = await Supplier.findOrCreate({ where: { name: supplier } });
    supplierId = supplierRecord.id;
  }

  const stockDelta = stock !== undefined ? Number(stock) - product.stock : 0;

  await product.update({
    name: name ?? product.name,
    buyPrice: buyPrice ?? product.buyPrice,
    sellPrice: sellPrice ?? product.sellPrice,
    stock: stock ?? product.stock,
    minStock: minStock ?? product.minStock,
    categoryId,
    supplierId,
  });

  if (stockDelta !== 0) {
    await StockHistory.create({
      productId: product.id,
      userId: req.user.id,
      type: stockDelta > 0 ? "in" : "adjustment",
      quantity: Math.abs(stockDelta),
      note: "Penyesuaian stok manual dari halaman Kelola Produk",
    });
  }

  const full = await Product.findByPk(product.id, { include: [Category, Supplier] });
  res.json(toClient(full));
});

// PATCH /api/products/:id/photo  (admin only)
const uploadPhoto = asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) throw new ApiError(404, "Produk tidak ditemukan");
  if (!req.file) throw new ApiError(400, "File foto tidak ditemukan");

  await product.update({ photoUrl: `/uploads/${req.file.filename}` });
  res.json(toClient(product));
});

// DELETE /api/products/:id  (admin only)
const remove = asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) throw new ApiError(404, "Produk tidak ditemukan");
  await product.destroy();
  res.json({ message: "Produk berhasil dihapus" });
});

module.exports = { getAll, getById, getByBarcode, create, update, uploadPhoto, remove };
