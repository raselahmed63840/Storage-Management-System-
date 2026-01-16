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

exports.getStorageById = async (req, res, next) => {
  try {
    const storage = await service.getById(req.params.id);
    if (!storage) {
      return res.status(404).json({ message: "Storage not found" });
    }
    res.json(storage);
  } catch (error) {
    next(error);
  }
};

exports.updateStorage = async (req, res, next) => {
  try {
    const storage = await service.update(req.params.id, req.body);
    if (!storage) {
      return res.status(404).json({ message: "Storage not found" });
    }
    res.json({
      message: "Storage updated successfully",
      data: storage,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteStorage = async (req, res, next) => {
  try {
    const storage = await service.delete(req.params.id);
    if (!storage) {
      return res.status(404).json({ message: "Storage not found" });
    }
    res.json({ message: "Storage deleted successfully" });
  } catch (error) {
    next(error);
  }
};
