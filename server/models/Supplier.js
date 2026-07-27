const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db.js");

class Supplier extends Model {}

Supplier.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    phone: { type: DataTypes.STRING(30) },
    address: { type: DataTypes.TEXT },
  },
  { sequelize, modelName: "Supplier", tableName: "suppliers" }
);

module.exports = Supplier;
