const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController.js");
const authMiddleware = require("../middlewares/authMiddleware.js");
const roleMiddleware = require("../middlewares/roleMiddleware.js");

router.use(authMiddleware);

router.get("/", categoryController.getAll);
router.post("/", roleMiddleware("admin"), categoryController.create);
router.put("/:id", roleMiddleware("admin"), categoryController.update);
router.delete("/:id", roleMiddleware("admin"), categoryController.remove);

module.exports = router;
