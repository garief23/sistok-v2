const { Category, Product } = require("../models/index.js");
const asyncHandler = require("../utils/asyncHandler.js");
const { ApiError } = require("../utils/apiResponse.js");

const getAll = asyncHandler(async (req, res) => {
  const categories = await Category.findAll({ order: [["name", "ASC"]] });
  res.json(categories);
});

const create = asyncHandler(async (req, res) => {
  const { name } = req.body;
  if (!name) throw new ApiError(400, "Nama kategori wajib diisi");
  const existing = await Category.findOne({ where: { name } });
  if (existing) throw new ApiError(409, "Kategori sudah ada");
  const category = await Category.create({ name });
  res.status(201).json(category);
});

const update = asyncHandler(async (req, res) => {
  const category = await Category.findByPk(req.params.id);
  if (!category) throw new ApiError(404, "Kategori tidak ditemukan");
  await category.update({ name: req.body.name ?? category.name });
  res.json(category);
});

const remove = asyncHandler(async (req, res) => {
  const category = await Category.findByPk(req.params.id);
  if (!category) throw new ApiError(404, "Kategori tidak ditemukan");
  const inUse = await Product.count({ where: { categoryId: category.id } });
  if (inUse > 0) throw new ApiError(409, "Kategori masih dipakai oleh produk, tidak dapat dihapus");
  await category.destroy();
  res.json({ message: "Kategori berhasil dihapus" });
});

module.exports = { getAll, create, update, remove };
