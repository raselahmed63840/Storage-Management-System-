const router = require("express").Router();
const auth = require("../../middlewares/auth.middleware");
const controller = require("./item.controller");

router.post("/", auth, controller.addItem);
router.get("/:id", auth, controller.getItems);
router.get("/single/:id", auth, controller.getItemById);
router.put("/:id", auth, controller.updateItem);
router.delete("/:id", auth, controller.deleteItem);

module.exports = router;
