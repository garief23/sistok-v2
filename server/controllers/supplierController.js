const { Op } = require("sequelize");
const { Supplier, Product } = require("../models/index.js");
const asyncHandler = require("../utils/asyncHandler.js");
const { ApiError } = require("../utils/apiResponse.js");

const getAll = asyncHandler(async (req, res) => {
  const { search } = req.query;
  const where = search ? { name: { [Op.like]: `%${search}%` } } : {};
  const suppliers = await Supplier.findAll({ where, order: [["name", "ASC"]] });
  res.json(suppliers);
});

const create = asyncHandler(async (req, res) => {
  const { name, phone, address } = req.body;
  if (!name) throw new ApiError(400, "Nama supplier wajib diisi");
  const supplier = await Supplier.create({ name, phone, address });
  res.status(201).json(supplier);
});

const update = asyncHandler(async (req, res) => {
  const supplier = await Supplier.findByPk(req.params.id);
  if (!supplier) throw new ApiError(404, "Supplier tidak ditemukan");
  const { name, phone, address } = req.body;
  await supplier.update({ name: name ?? supplier.name, phone, address });
  res.json(supplier);
});

const remove = asyncHandler(async (req, res) => {
  const supplier = await Supplier.findByPk(req.params.id);
  if (!supplier) throw new ApiError(404, "Supplier tidak ditemukan");
  const inUse = await Product.count({ where: { supplierId: supplier.id } });
  if (inUse > 0) throw new ApiError(409, "Supplier masih dipakai oleh produk, tidak dapat dihapus");
  await supplier.destroy();
  res.json({ message: "Supplier berhasil dihapus" });
});

module.exports = { getAll, create, update, remove };
