const express = require("express");
const router = express.Router();
const transactionController = require("../controllers/transactionController.js");
const authMiddleware = require("../middlewares/authMiddleware.js");

router.use(authMiddleware);

router.get("/", transactionController.getAll);
router.post("/", transactionController.create);

module.exports = router;
