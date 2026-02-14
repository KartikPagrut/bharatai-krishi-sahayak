const ForecastCarousel = ({ forecast }) => {
  if (!forecast || forecast.length === 0) return null

  const getWeatherIcon = (condition) => {
    const icons = {
      Clear: '☀️',
      Clouds: '☁️',
      Rain: '🌧️',
      Drizzle: '🌦️',
      Thunderstorm: '⛈️',
      Snow: '❄️',
    }
    return icons[condition] || '🌤️'
  }

  const getDayName = (dateString) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const date = new Date(dateString)
    return days[date.getDay()]
  }

  return (
    <div className="mb-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-4 px-2">
        📅 7-Day Forecast
      </h3>
      
      <div className="flex overflow-x-auto space-x-4 pb-4 px-2 scrollbar-hide">
        {forecast.map((day, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 min-w-[140px] flex-shrink-0 text-center hover:shadow-xl transition-shadow"
          >
            <p className="text-lg font-bold text-gray-800 mb-3">
              {index === 0 ? 'Today' : getDayName(day.date)}
            </p>
            
            <div className="text-5xl mb-3">{getWeatherIcon(day.condition)}</div>
            
            <div className="mb-3">
              <p className="text-2xl font-bold text-gray-800">
                {Math.round(day.maxTemp)}°
              </p>
              <p className="text-lg text-gray-600">{Math.round(day.minTemp)}°</p>
            </div>
            
            {day.rainChance > 0 && (
              <div className="bg-blue-100 rounded-lg py-2 px-3">
                <p className="text-sm font-semibold text-blue-800">
                  🌧️ {day.rainChance}%
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ForecastCarousel
