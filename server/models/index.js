const sequelize = require("../config/db.js");
const Role = require("./Role.js");
const User = require("./User.js");
const Category = require("./Category.js");
const Supplier = require("./Supplier.js");
const Product = require("./Product.js");
const Transaction = require("./Transaction.js");
const TransactionDetail = require("./TransactionDetail.js");
const StockHistory = require("./StockHistory.js");
const Notification = require("./Notification.js");
const StoreProfile = require("./StoreProfile.js");

// --- Associations (all foreign keys live here so each model file
// stays focused on just its own columns) ---

Role.hasMany(User, { foreignKey: "roleId" });
User.belongsTo(Role, { foreignKey: "roleId" });

Category.hasMany(Product, { foreignKey: "categoryId" });
Product.belongsTo(Category, { foreignKey: "categoryId" });

Supplier.hasMany(Product, { foreignKey: "supplierId" });
Product.belongsTo(Supplier, { foreignKey: "supplierId" });

User.hasMany(Transaction, { foreignKey: "userId" });
Transaction.belongsTo(User, { foreignKey: "userId" });

Transaction.hasMany(TransactionDetail, { foreignKey: "transactionId" });
TransactionDetail.belongsTo(Transaction, { foreignKey: "transactionId" });

Product.hasMany(TransactionDetail, { foreignKey: "productId" });
TransactionDetail.belongsTo(Product, { foreignKey: "productId" });

Product.hasMany(StockHistory, { foreignKey: "productId" });
StockHistory.belongsTo(Product, { foreignKey: "productId" });

User.hasMany(StockHistory, { foreignKey: "userId" });
StockHistory.belongsTo(User, { foreignKey: "userId" });

User.hasMany(Notification, { foreignKey: "userId" });
Notification.belongsTo(User, { foreignKey: "userId" });

module.exports = {
  sequelize,
  Role,
  User,
  Category,
  Supplier,
  Product,
  Transaction,
  TransactionDetail,
  StockHistory,
  Notification,
  StoreProfile,
};
