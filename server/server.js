const app = require("./app.js");
const config = require("./config/config.js");
const { sequelize } = require("./models/index.js");

async function start() {
  try {
    await sequelize.authenticate();
    console.log("Koneksi database berhasil.");

    // In development, sync schema automatically. In production, prefer
    // running database/schema.sql (or Sequelize migrations) explicitly.
    if (config.nodeEnv === "development") {
      await sequelize.sync({ alter: true });
    }

    app.listen(config.port, () => {
      console.log(`SiStok API berjalan di http://localhost:${config.port}`);
    });
  } catch (err) {
    console.error("Gagal memulai server:", err);
    process.exit(1);
  }
}

start();
