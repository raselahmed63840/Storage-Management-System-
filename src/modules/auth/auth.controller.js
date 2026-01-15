const service = require("./auth.service");

exports.register = async (req, res, next) => {
  try {
    const user = await service.register(req.body);
    res.status(201).json({
      message: "User registered successfully",
      data: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const token = await service.login(req.body);
    res.json(token);
  } catch (error) {
    next(error);
  }
};
