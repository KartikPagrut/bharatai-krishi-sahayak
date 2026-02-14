const PestAlertBanner = ({ crop, weather }) => {
  if (!crop) return null

  const getPestRisk = () => {
    // High humidity increases pest risk
    if (weather?.humidity > 80) {
      return {
        level: 'high',
        message: `High Risk of Pest Attack This Week`,
        advice: 'Monitor your fields daily. Consider preventive spraying.',
      }
    }

    // Rain increases disease risk
    if (weather?.rainChance > 60) {
      return {
        level: 'medium',
        message: `Moderate Disease Risk Due to Rain`,
        advice: 'Check for fungal infections after rain stops.',
      }
    }

    return {
      level: 'low',
      message: `No Major Pest or Disease Risk`,
      advice: 'Continue regular field monitoring.',
    }
  }

  const risk = getPestRisk()

  if (risk.level === 'high') {
    return (
      <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl shadow-lg p-6 mb-6 text-white">
        <div className="flex items-start space-x-4">
          <div className="text-5xl">⚠️</div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-2">{risk.message}</h3>
            <p className="text-lg leading-relaxed">{risk.advice}</p>
          </div>
        </div>
      </div>
    )
  }

  if (risk.level === 'medium') {
    return (
      <div className="bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-2xl shadow-lg p-6 mb-6 text-white">
        <div className="flex items-start space-x-4">
          <div className="text-5xl">⚡</div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-2">{risk.message}</h3>
            <p className="text-lg leading-relaxed">{risk.advice}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-r from-green-500 to-green-400 rounded-2xl shadow-lg p-6 mb-6 text-white">
      <div className="flex items-start space-x-4">
        <div className="text-5xl">✅</div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-2">{risk.message}</h3>
          <p className="text-lg leading-relaxed">{risk.advice}</p>
        </div>
      </div>
    </div>
  )
}

export default PestAlertBanner
