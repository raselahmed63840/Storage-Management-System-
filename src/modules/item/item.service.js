const Item = require("./item.model");

exports.create = (data) => Item.create(data);
exports.getByStorage = (storageId) => Item.find({ storageId });
exports.getById = (id) => Item.findById(id);
exports.update = (id, data) => Item.findByIdAndUpdate(id, data, { new: true });
exports.delete = (id) => Item.findByIdAndDelete(id);
