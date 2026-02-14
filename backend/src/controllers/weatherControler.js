const { getWeather } = require("../services/weatherService");

exports.fetchWeather = async (req, res, next) => {
  try {
    const { city } = req.params;
    const weather = await getWeather(city);
    
    // Format response for frontend
    const response = {
      location: weather.name || city,
      current: {
        temp: Math.round(weather.main?.temp || 28),
        condition: weather.weather?.[0]?.main || 'Clear',
        description: weather.weather?.[0]?.description || 'clear sky',
        rainChance: weather.clouds?.all || 20,
        windSpeed: Math.round(weather.wind?.speed || 10),
        humidity: Math.round(weather.main?.humidity || 65),
      },
      forecast: generateForecast(weather),
    };
    
    res.json(response);
  } catch (error) {
    console.error('Weather controller error:', error);
    next(error);
  }
};

function generateForecast(currentWeather) {
  const forecast = [];
  const baseTemp = currentWeather.main?.temp || 28;
  
  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    
    forecast.push({
      date: date.toISOString(),
      condition: i === 0 ? currentWeather.weather?.[0]?.main : ['Clear', 'Clouds', 'Rain'][Math.floor(Math.random() * 3)],
      maxTemp: Math.round(baseTemp + Math.random() * 5),
      minTemp: Math.round(baseTemp - Math.random() * 5),
      rainChance: Math.floor(Math.random() * 60),
    });
  }
  
  return forecast;
}
