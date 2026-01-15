const mongoose = require("mongoose");

const storageSchema = new mongoose.Schema({
  name: String,
  location: String,
  capacity: Number,
});

module.exports = mongoose.model("Storage", storageSchema);
