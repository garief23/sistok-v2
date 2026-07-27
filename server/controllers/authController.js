const { User, Role } = require("../models/index.js");
const asyncHandler = require("../utils/asyncHandler.js");
const { ApiError } = require("../utils/apiResponse.js");
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require("../services/tokenService.js");

function toSafeUser(user) {
  return { id: user.id, name: user.name, username: user.username, role: user.Role.name };
}

// POST /api/auth/register
// Public registration always creates a "kasir" account; promoting
// someone to admin is done by an existing admin via seed data or a
// direct DB update, not through this open endpoint.
const register = asyncHandler(async (req, res) => {
  const { name, username, password } = req.body;
  if (!name || !username || !password) {
    throw new ApiError(400, "Nama, username, dan password wajib diisi");
  }

  const existing = await User.findOne({ where: { username } });
  if (existing) throw new ApiError(409, "Username sudah digunakan");

  const kasirRole = await Role.findOne({ where: { name: "kasir" } });
  const user = await User.create({ name, username, password, roleId: kasirRole.id });

  res.status(201).json({ message: "Registrasi berhasil, silakan masuk", userId: user.id });
});

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ where: { username }, include: Role });
  if (!user || !(await user.validatePassword(password))) {
    throw new ApiError(401, "Username atau password salah");
  }

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  res.json({ user: toSafeUser(user), accessToken, refreshToken });
});

// POST /api/auth/refresh-token
const refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken: token } = req.body;
  if (!token) throw new ApiError(400, "Refresh token wajib disertakan");

  let payload;
  try {
    payload = verifyRefreshToken(token);
  } catch {
    throw new ApiError(401, "Refresh token tidak valid atau kedaluwarsa");
  }

  const user = await User.findByPk(payload.sub, { include: Role });
  if (!user) throw new ApiError(401, "Pengguna tidak ditemukan");

  res.json({ accessToken: signAccessToken(user) });
});

// POST /api/auth/logout
// Stateless tokens: logout is really just the client discarding them.
// This endpoint exists so the frontend has a symmetrical call to make.
const logout = asyncHandler(async (req, res) => {
  res.json({ message: "Berhasil keluar" });
});

// GET /api/auth/me
const me = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.user.id, { include: Role });
  res.json(toSafeUser(user));
});

module.exports = { register, login, refreshToken, logout, me };
