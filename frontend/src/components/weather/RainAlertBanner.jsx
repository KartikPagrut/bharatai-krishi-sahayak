const RainAlertBanner = ({ rainChance, nextDayRain }) => {
  const isHighRain = rainChance > 50 || nextDayRain > 50

  if (isHighRain) {
    return (
      <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl shadow-lg p-6 mb-6 text-white">
        <div className="flex items-start space-x-4">
          <div className="text-4xl">⚠️</div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-2">Heavy Rain Alert!</h3>
            <p className="text-lg leading-relaxed">
              {nextDayRain > 50
                ? 'Heavy rain expected tomorrow. Avoid spraying pesticides and fertilizers.'
                : 'Rain expected today. Postpone field activities if possible.'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-r from-green-500 to-green-400 rounded-2xl shadow-lg p-6 mb-6 text-white">
      <div className="flex items-start space-x-4">
        <div className="text-4xl">✅</div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-2">Good Weather!</h3>
          <p className="text-lg leading-relaxed">
            Perfect day for irrigation, sowing, and field work. Make the most of it!
          </p>
        </div>
      </div>
    </div>
  )
}

export default RainAlertBanner
