const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboardController.js");
const authMiddleware = require("../middlewares/authMiddleware.js");

router.use(authMiddleware);
router.get("/summary", dashboardController.getSummary);

module.exports = router;
