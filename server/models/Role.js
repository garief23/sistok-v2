const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db.js");

class Role extends Model {}

Role.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.ENUM("admin", "kasir"), allowNull: false, unique: true },
  },
  { sequelize, modelName: "Role", tableName: "roles" }
);

module.exports = Role;
