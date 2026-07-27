const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db.js");

class StoreProfile extends Model {}

StoreProfile.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    storeName: { type: DataTypes.STRING(150), allowNull: false, defaultValue: "SISTOK STORE", field: "store_name" },
    address: { type: DataTypes.TEXT },
    phone: { type: DataTypes.STRING(30) },
  },
  { sequelize, modelName: "StoreProfile", tableName: "store_profile" }
);

module.exports = StoreProfile;
