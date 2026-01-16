const service = require("./item.service");

exports.addItem = async (req, res, next) => {
  try {
    const item = await service.create(req.body);
    res.status(201).json({
      message: "Item added successfully",
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

exports.getItems = async (req, res, next) => {
  try {
    const items = await service.getByStorage(req.params.id);
    res.json(items);
  } catch (error) {
    next(error);
  }
};

exports.getItemById = async (req, res, next) => {
  try {
    const item = await service.getById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

exports.updateItem = async (req, res, next) => {
  try {
    const item = await service.update(req.params.id, req.body);
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }
    res.json({
      message: "Item updated successfully",
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteItem = async (req, res, next) => {
  try {
    const item = await service.delete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }
    res.json({ message: "Item deleted successfully" });
  } catch (error) {
    next(error);
  }
};
