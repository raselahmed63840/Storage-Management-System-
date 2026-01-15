const router = require("express").Router();
const auth = require("../../middlewares/auth.middleware");
const controller = require("./storage.controller");

router.post("/", auth, controller.createStorage);
router.get("/", auth, controller.getStorages);

module.exports = router;
