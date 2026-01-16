const router = require("express").Router();
const auth = require("../../middlewares/auth.middleware");
const controller = require("./storage.controller");

router.post("/", auth, controller.createStorage);
router.get("/", auth, controller.getStorages);
router.get("/:id", auth, controller.getStorageById);
router.put("/:id", auth, controller.updateStorage);
router.delete("/:id", auth, controller.deleteStorage);

module.exports = router;
