const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db.js");

class StockHistory extends Model {}

StockHistory.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    productId: { type: DataTypes.INTEGER, allowNull: false, field: "product_id" },
    userId: { type: DataTypes.INTEGER, allowNull: true, field: "user_id" },
    type: { type: DataTypes.ENUM("in", "out", "adjustment"), allowNull: false },
    quantity: { type: DataTypes.INTEGER, allowNull: false },
    note: { type: DataTypes.STRING(255) },
  },
  { sequelize, modelName: "StockHistory", tableName: "stock_history" }
);

module.exports = StockHistory;
