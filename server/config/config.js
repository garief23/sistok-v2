require("dotenv").config();

const nodeEnv = process.env.NODE_ENV || "development";

const INSECURE_DEFAULT_SECRETS = ["dev_access_secret", "dev_refresh_secret", "change_this_access_secret", "change_this_refresh_secret"];

const accessSecret = process.env.JWT_ACCESS_SECRET || "dev_access_secret";
const refreshSecret = process.env.JWT_REFRESH_SECRET || "dev_refresh_secret";

// SECURITY: refuse to boot in production with a missing/default JWT
// secret. Without this, a misconfigured VPS deploy would silently run
// with a secret that's visible right here in the source code, letting
// anyone forge admin tokens.
if (nodeEnv === "production") {
  if (INSECURE_DEFAULT_SECRETS.includes(accessSecret) || INSECURE_DEFAULT_SECRETS.includes(refreshSecret)) {
    throw new Error(
      "JWT_ACCESS_SECRET / JWT_REFRESH_SECRET belum diset ke nilai rahasia yang aman. " +
        "Set kedua env var ini di .env produksi (gunakan string acak yang panjang) sebelum menjalankan server."
    );
  }
  if (accessSecret === refreshSecret) {
    throw new Error("JWT_ACCESS_SECRET dan JWT_REFRESH_SECRET tidak boleh sama.");
  }
}

// Central place for all environment-driven config so the rest of the
// app never touches process.env directly.
module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv,
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  db: {
    host: process.env.DB_HOST || "127.0.0.1",
    port: process.env.DB_PORT || 3306,
    name: process.env.DB_NAME || "sistok_db",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
  },
  jwt: {
    accessSecret,
    refreshSecret,
    accessExpires: process.env.JWT_ACCESS_EXPIRES || "15m",
    refreshExpires: process.env.JWT_REFRESH_EXPIRES || "7d",
  },
};
