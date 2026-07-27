const { Op } = require("sequelize");
const { Notification } = require("../models/index.js");
const asyncHandler = require("../utils/asyncHandler.js");
const { ApiError } = require("../utils/apiResponse.js");

// GET /api/notifications
// Returns broadcast notifications (userId null) plus any addressed
// specifically to the logged-in user, newest first.
const getAll = asyncHandler(async (req, res) => {
  const notifications = await Notification.findAll({
    where: { [Op.or]: [{ userId: null }, { userId: req.user.id }] },
    order: [["createdAt", "DESC"]],
    limit: 30,
  });
  res.json(
    notifications.map((n) => ({
      id: n.id,
      type: n.type,
      title: n.title,
      message: n.message,
      isRead: n.isRead,
      createdAt: n.createdAt,
    }))
  );
});

const markRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findByPk(req.params.id);
  if (!notification) throw new ApiError(404, "Notifikasi tidak ditemukan");
  await notification.update({ isRead: true });
  res.json({ message: "Notifikasi ditandai dibaca" });
});

const markAllRead = asyncHandler(async (req, res) => {
  await Notification.update(
    { isRead: true },
    { where: { [Op.or]: [{ userId: null }, { userId: req.user.id }] } }
  );
  res.json({ message: "Semua notifikasi ditandai dibaca" });
});

module.exports = { getAll, markRead, markAllRead };
