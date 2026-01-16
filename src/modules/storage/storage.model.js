const mongoose = require("mongoose");

const storageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Storage name is required"],
    },
    location: {
      type: String,
      required: [true, "Location is required"],
    },
    capacity: {
      type: Number,
      required: [true, "Capacity is required"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Storage", storageSchema);
