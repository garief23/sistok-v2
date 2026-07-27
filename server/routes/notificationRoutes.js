const express = require("express");
const router = express.Router();
const notificationController = require("../controllers/notificationController.js");
const authMiddleware = require("../middlewares/authMiddleware.js");

router.use(authMiddleware);
router.get("/", notificationController.getAll);
router.patch("/:id/read", notificationController.markRead);
router.patch("/read-all", notificationController.markAllRead);

module.exports = router;
