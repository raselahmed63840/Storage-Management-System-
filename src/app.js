const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Storage Management System API is running");
});

app.use("/api/auth", require("./modules/auth/auth.routes"));
app.use("/api/users", require("./modules/user/user.routes"));
app.use("/api/storages", require("./modules/storage/storage.routes"));
app.use("/api/items", require("./modules/item/item.routes"));

// Error handling middleware
app.use(require("./middlewares/error.middleware"));

module.exports = app;
