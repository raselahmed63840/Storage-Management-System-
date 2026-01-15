const service = require("./storage.service");

exports.createStorage = async (req, res) => {
  const storage = await service.create(req.body);
  res.status(201).json(storage);
};

exports.getStorages = async (req, res) => {
  const storages = await service.getAll();
  res.json(storages);
};
