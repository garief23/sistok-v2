const { ApiError } = require("../utils/apiResponse.js");
const { verifyAccessToken } = require("../services/tokenService.js");
const { User, Role } = require("../models/index.js");

// Verifies the Bearer access token and attaches req.user (with its
// Role loaded) so downstream controllers/roleMiddleware can use it.
module.exports = async function authMiddleware(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      throw new ApiError(401, "Token akses tidak ditemukan");
    }
    const token = header.split(" ")[1];
    const payload = verifyAccessToken(token);

    const user = await User.findByPk(payload.sub, { include: Role });
    if (!user) throw new ApiError(401, "Pengguna tidak ditemukan");

    req.user = { id: user.id, name: user.name, username: user.username, role: user.Role.name };
    next();
  } catch (err) {
    next(new ApiError(401, "Token tidak valid atau kedaluwarsa"));
  }
};
