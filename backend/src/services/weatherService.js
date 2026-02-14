const axios = require("axios");

async function getWeather(city) {
  try {
    // Try real API if key is valid
    if (process.env.WEATHER_KEY && process.env.WEATHER_KEY !== 'dummy-weather-key') {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_KEY}&units=metric`
      );
      return res.data;
    }
  } catch (error) {
    console.log('Weather API error, using mock data');
  }

  // Return mock data for development
  return getMockWeatherData(city);
}

function getMockWeatherData(city) {
  const mockData = {
    name: city,
    main: {
      temp: 28 + Math.random() * 10,
      humidity: 60 + Math.random() * 20,
      feels_like: 30,
      temp_min: 22,
      temp_max: 35,
    },
    weather: [
      {
        main: ['Clear', 'Clouds', 'Rain'][Math.floor(Math.random() * 3)],
        description: 'partly cloudy',
        icon: '02d',
      },
    ],
    wind: {
      speed: 5 + Math.random() * 15,
    },
    clouds: {
      all: Math.floor(Math.random() * 100),
    },
    sys: {
      country: 'IN',
    },
  };

  return mockData;
}

module.exports = { getWeather };
