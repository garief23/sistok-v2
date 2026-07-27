const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController.js");
const authMiddleware = require("../middlewares/authMiddleware.js");
const roleMiddleware = require("../middlewares/roleMiddleware.js");

router.use(authMiddleware, roleMiddleware("admin"));

router.get("/", userController.getAll);
router.patch("/:id/role", userController.updateRole);

module.exports = router;
