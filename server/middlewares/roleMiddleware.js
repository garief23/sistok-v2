const { ApiError } = require("../utils/apiResponse.js");

// RBAC guard: usage `roleMiddleware("admin")` or `roleMiddleware("admin", "kasir")`.
// Must run after authMiddleware so req.user is already populated.
module.exports = function roleMiddleware(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(new ApiError(403, "Anda tidak memiliki akses untuk aksi ini"));
    }
    next();
  };
};
