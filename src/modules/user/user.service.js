const User = require("./user.model");

exports.getAll = () => User.find();
