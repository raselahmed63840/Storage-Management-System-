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
