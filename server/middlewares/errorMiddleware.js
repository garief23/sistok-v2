// Centralized error handler: ApiError instances carry their own status
// code, everything else (Sequelize validation errors, unexpected
// exceptions) falls back to a generic 500.
module.exports = function errorMiddleware(err, req, res, next) { // eslint-disable-line no-unused-vars
  const status = err.status || 500;
  const message = err.message || "Terjadi kesalahan pada server";

  if (process.env.NODE_ENV !== "production") {
    console.error(err);
  }

  res.status(status).json({ message });
};
