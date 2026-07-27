const express = require("express");
const router = express.Router();

router.use("/auth", require("./authRoutes.js"));
router.use("/products", require("./productRoutes.js"));
router.use("/categories", require("./categoryRoutes.js"));
router.use("/suppliers", require("./supplierRoutes.js"));
router.use("/transactions", require("./transactionRoutes.js"));
router.use("/reports", require("./reportRoutes.js"));
router.use("/dashboard", require("./dashboardRoutes.js"));
router.use("/notifications", require("./notificationRoutes.js"));
router.use("/store-profile", require("./storeProfileRoutes.js"));
router.use("/users", require("./userRoutes.js"));

module.exports = router;
