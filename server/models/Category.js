const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db.js");

class Category extends Model {}

Category.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  },
  { sequelize, modelName: "Category", tableName: "categories" }
);

module.exports = Category;
