const service = require("./item.service");

exports.addItem = async (req, res) => {
  const item = await service.create(req.body);
  res.status(201).json(item);
};

exports.getItems = async (req, res) => {
  const items = await service.getByStorage(req.params.id);
  res.json(items);
};
