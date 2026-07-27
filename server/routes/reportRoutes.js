const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController.js");
const authMiddleware = require("../middlewares/authMiddleware.js");

router.use(authMiddleware);

router.get("/summary", reportController.getSalesSummary);
router.get("/top-products", reportController.getTopProducts);
router.get("/stock-history", reportController.getStockHistory);

module.exports = router;
