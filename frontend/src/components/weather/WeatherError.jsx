const WeatherError = ({ onRetry }) => {
  return (
    <div className="bg-red-50 rounded-2xl shadow-lg p-8 text-center border-2 border-red-200">
      <div className="text-6xl mb-4">⚠️</div>
      
      <h3 className="text-2xl font-bold text-red-800 mb-3">
        Network Problem
      </h3>
      
      <p className="text-lg text-gray-700 mb-6">
        Unable to load weather data. Please check your internet connection.
      </p>

      <button
        onClick={onRetry}
        className="bg-red-600 hover:bg-red-700 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transition-all transform hover:scale-105"
      >
        Try Again
      </button>
    </div>
  )
}

export default WeatherError
