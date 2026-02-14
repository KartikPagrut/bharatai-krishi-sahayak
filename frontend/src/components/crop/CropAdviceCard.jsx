const CropAdviceCard = ({ crop, weather }) => {
  if (!crop) return null

  const getAdvice = () => {
    const advice = {
      wheat: {
        sowing: '15 Nov – 30 Nov',
        irrigation: 'Water every 7–10 days',
        fertilizer: 'Use Urea after 20 days of sowing',
        pest: 'Check for aphids this week',
        harvest: '90–120 days after sowing',
      },
      rice: {
        sowing: '15 Jun – 15 Jul',
        irrigation: 'Keep field flooded 2–3 inches',
        fertilizer: 'Apply NPK at transplanting',
        pest: 'Watch for stem borers',
        harvest: '120–150 days after sowing',
      },
      cotton: {
        sowing: '15 May – 15 Jun',
        irrigation: 'Water every 10–15 days',
        fertilizer: 'Apply DAP before sowing',
        pest: 'Monitor for bollworms',
        harvest: '150–180 days after sowing',
      },
      sugarcane: {
        sowing: 'Feb–Mar or Oct–Nov',
        irrigation: 'Water every 7 days in summer',
        fertilizer: 'Apply FYM before planting',
        pest: 'Check for shoot borers',
        harvest: '10–12 months after planting',
      },
      maize: {
        sowing: 'Jun–Jul',
        irrigation: 'Water at knee-high stage',
        fertilizer: 'Apply Urea in 2 splits',
        pest: 'Watch for fall armyworm',
        harvest: '80–100 days after sowing',
      },
      soybean: {
        sowing: '15 Jun – 30 Jun',
        irrigation: 'Water at flowering stage',
        fertilizer: 'Apply DAP at sowing',
        pest: 'Monitor for pod borers',
        harvest: '90–110 days after sowing',
      },
    }

    return advice[crop.id] || advice.wheat
  }

  const cropAdvice = getAdvice()

  const getWeatherTip = () => {
    if (!weather) return 'Check weather regularly for best results'
    
    if (weather.rainChance > 60) {
      return 'Rain expected. Delay irrigation for 3 days'
    } else if (weather.rainChance > 30) {
      return 'Light rain possible. Avoid spraying pesticides'
    } else if (weather.temp > 35) {
      return 'Very hot. Irrigate in evening hours'
    } else {
      return 'Good weather for field activities'
    }
  }

  return (
    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-lg p-6 mb-6 border-2 border-green-300">
      <div className="flex items-center mb-6">
        <div className="text-5xl mr-3">{crop.icon}</div>
        <div>
          <h3 className="text-2xl font-bold text-gray-800">
            AI Advice for {crop.name}
          </h3>
          <p className="text-sm text-gray-600">In Your Area</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Sowing Time */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-start space-x-3">
            <div className="text-3xl">📅</div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800 mb-1">Best Sowing Time</h4>
              <p className="text-lg text-gray-700">{cropAdvice.sowing}</p>
            </div>
          </div>
        </div>

        {/* Irrigation */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-start space-x-3">
            <div className="text-3xl">💧</div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800 mb-1">Irrigation Advice</h4>
              <p className="text-lg text-gray-700">{cropAdvice.irrigation}</p>
            </div>
          </div>
        </div>

        {/* Fertilizer */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-start space-x-3">
            <div className="text-3xl">🌱</div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800 mb-1">Fertilizer Suggestion</h4>
              <p className="text-lg text-gray-700">{cropAdvice.fertilizer}</p>
            </div>
          </div>
        </div>

        {/* Pest Alert */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-start space-x-3">
            <div className="text-3xl">🐛</div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800 mb-1">Pest Alert</h4>
              <p className="text-lg text-gray-700">{cropAdvice.pest}</p>
            </div>
          </div>
        </div>

        {/* Harvest Time */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-start space-x-3">
            <div className="text-3xl">🌾</div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800 mb-1">Harvest Time</h4>
              <p className="text-lg text-gray-700">{cropAdvice.harvest}</p>
            </div>
          </div>
        </div>

        {/* Weather-Based Tip */}
        <div className="bg-yellow-100 rounded-xl p-4 shadow-sm border-2 border-yellow-300">
          <div className="flex items-start space-x-3">
            <div className="text-3xl">💡</div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800 mb-1">Smart Weather Tip</h4>
              <p className="text-lg text-gray-700">{getWeatherTip()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CropAdviceCard
