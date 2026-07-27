const express = require("express");
const rateLimit = require("express-rate-limit");
const router = express.Router();
const authController = require("../controllers/authController.js");
const authMiddleware = require("../middlewares/authMiddleware.js");

// Same protection the prototype's "Security Monitor" panel advertises:
// 100 requests / 15 minutes on the auth endpoints, to blunt brute force.
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });

router.post("/register", authLimiter, authController.register);
router.post("/login", authLimiter, authController.login);
router.post("/refresh-token", authController.refreshToken);
router.post("/logout", authController.logout);
router.get("/me", authMiddleware, authController.me);

module.exports = router;
