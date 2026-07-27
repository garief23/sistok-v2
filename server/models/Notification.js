const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db.js");

class Notification extends Model {}

Notification.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: true, field: "user_id" }, // null = broadcast to all
    type: { type: DataTypes.ENUM("low_stock", "transaction", "system"), allowNull: false, defaultValue: "system" },
    title: { type: DataTypes.STRING(150), allowNull: false },
    message: { type: DataTypes.STRING(255), allowNull: false },
    isRead: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: "is_read" },
  },
  { sequelize, modelName: "Notification", tableName: "notifications" }
);

module.exports = Notification;
