const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db.js");

class Transaction extends Model {}

Transaction.init(
  {
    id: { type: DataTypes.STRING(20), primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false, field: "user_id" },
    paymentMethod: {
      type: DataTypes.ENUM("Tunai", "QRIS", "Transfer"),
      allowNull: false,
      field: "payment_method",
    },
    itemsCount: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: "items_count" },
    total: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
    transactionDate: { type: DataTypes.DATE, allowNull: false, field: "transaction_date" },
  },
  { sequelize, modelName: "Transaction", tableName: "transactions" }
);

module.exports = Transaction;
