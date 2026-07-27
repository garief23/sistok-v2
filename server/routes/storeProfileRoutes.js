const express = require("express");
const router = express.Router();
const storeProfileController = require("../controllers/storeProfileController.js");
const authMiddleware = require("../middlewares/authMiddleware.js");
const roleMiddleware = require("../middlewares/roleMiddleware.js");

router.use(authMiddleware);
router.get("/", storeProfileController.get);
router.put("/", roleMiddleware("admin"), storeProfileController.update);

module.exports = router;
