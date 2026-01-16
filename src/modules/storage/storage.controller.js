const service = require("./storage.service");

exports.createStorage = async (req, res, next) => {
  try {
    const storage = await service.create(req.body);
    res.status(201).json({
      message: "Storage created successfully",
      data: storage,
    });
  } catch (error) {
    next(error);
  }
};

exports.getStorages = async (req, res, next) => {
  try {
    const storages = await service.getAll();
    res.json(storages);
  } catch (error) {
    next(error);
  }
};
