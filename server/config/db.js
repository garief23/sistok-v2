const { Sequelize } = require("sequelize");
const config = require("./config.js");

// Single Sequelize instance shared by all models (see models/index.js).
const sequelize = new Sequelize(config.db.name, config.db.user, config.db.password, {
  host: config.db.host,
  port: config.db.port,
  dialect: "mysql",
  logging: config.nodeEnv === "development" ? console.log : false,
  define: {
    underscored: true,
    timestamps: true,
  },
});

module.exports = sequelize;
