const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController.js");
const authMiddleware = require("../middlewares/authMiddleware.js");
const roleMiddleware = require("../middlewares/roleMiddleware.js");
const upload = require("../middlewares/uploadMiddleware.js");

router.use(authMiddleware);

router.get("/", productController.getAll);
router.get("/barcode/:sku", productController.getByBarcode);
router.get("/:id", productController.getById);
router.post("/", roleMiddleware("admin"), productController.create);
router.put("/:id", roleMiddleware("admin"), productController.update);
router.post("/:id/photo", roleMiddleware("admin"), upload.single("photo"), productController.uploadPhoto);
router.delete("/:id", roleMiddleware("admin"), productController.remove);

module.exports = router;
