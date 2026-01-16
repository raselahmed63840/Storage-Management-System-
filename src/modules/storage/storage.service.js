const Storage = require("./storage.model");

exports.create = (data) => Storage.create(data);
exports.getAll = () => Storage.find();
exports.getById = (id) => Storage.findById(id);
exports.update = (id, data) =>
  Storage.findByIdAndUpdate(id, data, { new: true });
exports.delete = (id) => Storage.findByIdAndDelete(id);
