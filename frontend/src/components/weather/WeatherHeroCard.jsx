const WeatherHeroCard = ({ weather, location }) => {
  if (!weather) return null

  const getWeatherIcon = (condition) => {
    const icons = {
      Clear: '☀️',
      Clouds: '☁️',
      Rain: '🌧️',
      Drizzle: '🌦️',
      Thunderstorm: '⛈️',
      Snow: '❄️',
      Mist: '🌫️',
      Haze: '🌫️',
    }
    return icons[condition] || '🌤️'
  }

  const getBackgroundGradient = (condition) => {
    const gradients = {
      Clear: 'from-blue-400 to-blue-200',
      Clouds: 'from-gray-400 to-gray-200',
      Rain: 'from-blue-700 to-blue-500',
      Drizzle: 'from-blue-600 to-blue-400',
      Thunderstorm: 'from-gray-700 to-gray-500',
    }
    return gradients[condition] || 'from-blue-400 to-blue-200'
  }

  return (
    <div
      className={`bg-gradient-to-br ${getBackgroundGradient(
        weather.condition
      )} rounded-3xl shadow-2xl p-8 text-white mb-6`}
    >
      {/* Location */}
      <div className="flex items-center justify-center mb-4">
        <span className="text-2xl mr-2">📍</span>
        <h2 className="text-2xl font-bold">{location}</h2>
      </div>

      {/* Main Weather Icon & Temp */}
      <div className="text-center mb-6">
        <div className="text-9xl mb-4">{getWeatherIcon(weather.condition)}</div>
        <div className="text-6xl font-bold mb-2">{Math.round(weather.temp)}°C</div>
        <p className="text-2xl font-semibold capitalize">{weather.description}</p>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-3 gap-4 mt-8">
        <div className="bg-white bg-opacity-20 rounded-2xl p-4 text-center">
          <div className="text-3xl mb-2">🌧️</div>
          <div className="text-2xl font-bold">{weather.rainChance}%</div>
          <div className="text-sm">Rain</div>
        </div>

        <div className="bg-white bg-opacity-20 rounded-2xl p-4 text-center">
          <div className="text-3xl mb-2">💨</div>
          <div className="text-2xl font-bold">{Math.round(weather.windSpeed)}</div>
          <div className="text-sm">km/h</div>
        </div>

        <div className="bg-white bg-opacity-20 rounded-2xl p-4 text-center">
          <div className="text-3xl mb-2">💧</div>
          <div className="text-2xl font-bold">{weather.humidity}%</div>
          <div className="text-sm">Humidity</div>
        </div>
      </div>
    </div>
  )
}

export default WeatherHeroCard
