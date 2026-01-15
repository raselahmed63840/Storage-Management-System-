const mongoose = require("mongoose");

const authSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "staff" },
});

module.exports = mongoose.model("User", authSchema);
