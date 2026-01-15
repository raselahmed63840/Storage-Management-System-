const service = require("./user.service");

exports.getAllUsers = async (req, res) => {
  const users = await service.getAll();
  res.json(users);
};
