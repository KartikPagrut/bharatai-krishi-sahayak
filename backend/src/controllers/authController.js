const jwt = require("jsonwebtoken");
const Farmer = require("../models/Farmer");

/* Generate JWT */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });
};

/* Register Farmer */
exports.registerFarmer = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const farmerExists = await Farmer.findOne({ email });
    if (farmerExists) {
      return res.status(400).json({ message: "Farmer already exists" });
    }

    const farmer = await Farmer.create({
      name,
      email,
      password
    });

    res.status(201).json({
      user: {
        _id: farmer._id,
        name: farmer.name,
        email: farmer.email
      },
      token: generateToken(farmer._id)
    });

  } catch (error) {
    next(error);
  }
};

/* Login Farmer */
exports.loginFarmer = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const farmer = await Farmer.findOne({ email });

    if (farmer && await farmer.matchPassword(password)) {
      res.json({
        user: {
          _id: farmer._id,
          name: farmer.name,
          email: farmer.email
        },
        token: generateToken(farmer._id)
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }

  } catch (error) {
    next(error);
  }
};
