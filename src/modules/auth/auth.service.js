const User = require("./auth.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../../config/env");

exports.register = async (data) => {
  data.password = await bcrypt.hash(data.password, 10);
  return User.create(data);
};

exports.login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw Error("User not found");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw Error("Invalid credentials");

  const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET);
  return { token };
};
