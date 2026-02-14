const SmartAdviceCard = ({ weather, forecast }) => {
  const getAdvice = () => {
    if (!weather || !forecast) return []

    const advice = []
    const nextDayRain = forecast[1]?.rainChance || 0

    // Rain-based advice
    if (weather.rainChance > 60) {
      advice.push('Delay irrigation as rain is expected')
      advice.push('Avoid spraying pesticides today')
      advice.push('Check drainage in your fields')
    } else if (nextDayRain > 60) {
      advice.push('Complete pesticide spraying today')
      advice.push('Rain expected tomorrow, plan accordingly')
    } else if (weather.rainChance < 20) {
      advice.push('Good time for irrigation')
      advice.push('Ideal conditions for sowing')
    }

    // Temperature-based advice
    if (weather.temp > 35) {
      advice.push('Very hot weather - irrigate in evening')
      advice.push('Protect crops from heat stress')
    } else if (weather.temp < 15) {
      advice.push('Cold weather - protect sensitive crops')
    }

    // Wind-based advice
    if (weather.windSpeed > 20) {
      advice.push('Strong winds - avoid spraying')
      advice.push('Secure loose farm equipment')
    }

    // Humidity-based advice
    if (weather.humidity > 80) {
      advice.push('High humidity - watch for fungal diseases')
    }

    return advice.length > 0 ? advice : ['Weather conditions are normal. Continue regular farming activities.']
  }

  const adviceList = getAdvice()

  return (
    <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl shadow-lg p-6 mb-6 border-2 border-yellow-300">
      <div className="flex items-center mb-4">
        <div className="text-4xl mr-3">💡</div>
        <h3 className="text-2xl font-bold text-gray-800">
          Smart Farming Advice
        </h3>
      </div>

      <div className="space-y-3">
        {adviceList.map((tip, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-4 shadow-sm flex items-start space-x-3"
          >
            <div className="text-2xl flex-shrink-0">✓</div>
            <p className="text-lg text-gray-800 leading-relaxed">{tip}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SmartAdviceCard
