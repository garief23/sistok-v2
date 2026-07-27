const express = require("express");
const router = express.Router();
const supplierController = require("../controllers/supplierController.js");
const authMiddleware = require("../middlewares/authMiddleware.js");
const roleMiddleware = require("../middlewares/roleMiddleware.js");

router.use(authMiddleware, roleMiddleware("admin"));

router.get("/", supplierController.getAll);
router.post("/", supplierController.create);
router.put("/:id", supplierController.update);
router.delete("/:id", supplierController.remove);

module.exports = router;
