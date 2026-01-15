const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  name: String,
  quantity: Number,
  storageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Storage",
  },
});

module.exports = mongoose.model("Item", itemSchema);
