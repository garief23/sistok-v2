const { User, Role } = require("../models/index.js");
const asyncHandler = require("../utils/asyncHandler.js");
const { ApiError } = require("../utils/apiResponse.js");

function toClient(user) {
  return { id: user.id, name: user.name, username: user.username, role: user.Role.name };
}

// GET /api/users  (admin only)
const getAll = asyncHandler(async (req, res) => {
  const users = await User.findAll({ include: Role, order: [["name", "ASC"]] });
  res.json(users.map(toClient));
});

// PATCH /api/users/:id/role  (admin only)
// Body: { role: "admin" | "kasir" }
const updateRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!["admin", "kasir"].includes(role)) {
    throw new ApiError(400, "Role tidak valid, gunakan 'admin' atau 'kasir'");
  }

  const targetId = Number(req.params.id);
  if (targetId === req.user.id) {
    throw new ApiError(400, "Tidak dapat mengubah role akun sendiri, minta admin lain untuk melakukannya");
  }

  const user = await User.findByPk(targetId, { include: Role });
  if (!user) throw new ApiError(404, "Pengguna tidak ditemukan");

  if (user.Role.name === "admin" && role === "kasir") {
    const adminCount = await User.count({ include: { model: Role, where: { name: "admin" } } });
    if (adminCount <= 1) {
      throw new ApiError(409, "Tidak dapat mengubah role, minimal harus ada 1 akun admin aktif");
    }
  }

  const roleRecord = await Role.findOne({ where: { name: role } });
  await user.update({ roleId: roleRecord.id });

  const full = await User.findByPk(user.id, { include: Role });
  res.json(toClient(full));
});

module.exports = { getAll, updateRole };
