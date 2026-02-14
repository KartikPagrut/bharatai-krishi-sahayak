const GrowthTimeline = ({ crop, currentStage = 1 }) => {
  if (!crop) return null

  const stages = [
    { id: 1, name: 'Seed', icon: '🌱', desc: 'Sowing stage' },
    { id: 2, name: 'Plant', icon: '🌿', desc: 'Growing stage' },
    { id: 3, name: 'Flower', icon: '🌸', desc: 'Flowering stage' },
    { id: 4, name: 'Harvest', icon: '🌾', desc: 'Ready to harvest' },
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        📊 Growth Stage Timeline
      </h3>

      <div className="relative">
        {/* Progress Line */}
        <div className="absolute top-12 left-0 right-0 h-2 bg-gray-200 rounded-full">
          <div
            className="h-full bg-green-600 rounded-full transition-all duration-500"
            style={{ width: `${(currentStage / stages.length) * 100}%` }}
          ></div>
        </div>

        {/* Stages */}
        <div className="relative flex justify-between">
          {stages.map((stage) => (
            <div key={stage.id} className="flex flex-col items-center w-1/4">
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-3 transition-all ${
                  stage.id <= currentStage
                    ? 'bg-green-600 shadow-lg scale-110'
                    : 'bg-gray-200'
                }`}
              >
                {stage.icon}
              </div>
              <p
                className={`text-sm font-bold text-center ${
                  stage.id <= currentStage ? 'text-green-800' : 'text-gray-500'
                }`}
              >
                {stage.name}
              </p>
              <p className="text-xs text-gray-600 text-center mt-1">
                {stage.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Current Stage Info */}
      <div className="mt-8 bg-green-50 rounded-xl p-4 text-center">
        <p className="text-lg font-semibold text-green-800">
          Current Stage: {stages[currentStage - 1]?.name}
        </p>
      </div>
    </div>
  )
}

export default GrowthTimeline
