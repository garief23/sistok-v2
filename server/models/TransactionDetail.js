const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db.js");

class TransactionDetail extends Model {}

TransactionDetail.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    transactionId: { type: DataTypes.STRING(20), allowNull: false, field: "transaction_id" },
    productId: { type: DataTypes.INTEGER, allowNull: false, field: "product_id" },
    quantity: { type: DataTypes.INTEGER, allowNull: false },
    price: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
    subtotal: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  },
  { sequelize, modelName: "TransactionDetail", tableName: "transaction_details" }
);

module.exports = TransactionDetail;
