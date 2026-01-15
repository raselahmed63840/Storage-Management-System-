const Storage = require("./storage.model");

exports.create = (data) => Storage.create(data);
exports.getAll = () => Storage.find();
