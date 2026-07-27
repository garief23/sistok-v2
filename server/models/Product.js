const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db.js");

class Product extends Model {}

Product.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    sku: { type: DataTypes.STRING(30), allowNull: false, unique: true },
    name: { type: DataTypes.STRING(150), allowNull: false },
    categoryId: { type: DataTypes.INTEGER, allowNull: true, field: "category_id" },
    supplierId: { type: DataTypes.INTEGER, allowNull: true, field: "supplier_id" },
    buyPrice: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0, field: "buy_price" },
    sellPrice: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0, field: "sell_price" },
    stock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    minStock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 5, field: "min_stock" },
    photoUrl: { type: DataTypes.STRING(255), allowNull: true, field: "photo_url" },
  },
  { sequelize, modelName: "Product", tableName: "products" }
);

module.exports = Product;
