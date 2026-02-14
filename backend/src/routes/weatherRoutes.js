const express = require("express");
const router = express.Router();
const { fetchWeather } = require("../controllers/weatherControler");

router.get("/:city", fetchWeather);

module.exports = router;
