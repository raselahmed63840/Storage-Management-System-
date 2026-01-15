const router = require("express").Router();
const auth = require("../../middlewares/auth.middleware");
const controller = require("./item.controller");

router.post("/", auth, controller.addItem);
router.get("/:id", auth, controller.getItems);

module.exports = router;
