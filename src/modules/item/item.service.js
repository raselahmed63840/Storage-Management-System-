const Item = require("./item.model");

exports.create = (data) => Item.create(data);
exports.getByStorage = (storageId) => Item.find({ storageId });
