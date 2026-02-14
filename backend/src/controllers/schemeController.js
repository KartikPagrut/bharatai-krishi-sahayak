const Scheme = require("../models/Schema");

exports.getSchemes = async (req, res, next) => {
  try {
    const schemes = await Scheme.find();
    res.json(schemes);
  } catch (error) {
    next(error);
  }
};
