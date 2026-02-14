import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import axios from '../services/axios'
import WeatherHeroCard from '../components/weather/WeatherHeroCard'
import ForecastCarousel from '../components/weather/ForecastCarousel'
import RainAlertBanner from '../components/weather/RainAlertBanner'
import SmartAdviceCard from '../components/weather/SmartAdviceCard'
import WeatherLoader from '../components/weather/WeatherLoader'
import WeatherError from '../components/weather/WeatherError'

const WeatherSection = () => {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([])
  const [location, setLocation] = useState('Your Location')
  const [customCity, setCustomCity] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)
  const [language, setLanguage] = useState('en-IN')
  const { user } = useSelector((state) => state.auth)

  const languages = [
    { code: 'en-IN', name: 'English', flag: '🇬🇧' },
    { code: 'hi-IN', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'mr-IN', name: 'मराठी', flag: '🇮🇳' },
    { code: 'ta-IN', name: 'தமிழ்', flag: '🇮🇳' },
    { code: 'te-IN', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'kn-IN', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
    { code: 'gu-IN', name: 'ગુજરાતી', flag: '🇮🇳' },
    { code: 'pa-IN', name: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
    { code: 'bn-IN', name: 'বাংলা', flag: '🇮🇳' },
    { code: 'ml-IN', name: 'മലയാളം', flag: '🇮🇳' },
  ]

  const fetchWeather = async (city = null) => {
    setIsLoading(true)
    setError(false)

    try {
      const cityParam = city || user?.district || 'Mumbai'
      const response = await axios.get(`/weather/${cityParam}`)
      
      if (response.data) {
        setWeather({
          temp: response.data.current?.temp || 28,
          condition: response.data.current?.condition || 'Clear',
          description: response.data.current?.description || 'Clear sky',
          rainChance: response.data.current?.rainChance || 20,
          windSpeed: response.data.current?.windSpeed || 10,
          humidity: response.data.current?.humidity || 65,
        })

        setForecast(
          response.data.forecast?.map((day) => ({
            date: day.date,
            condition: day.condition || 'Clear',
            maxTemp: day.maxTemp || 30,
            minTemp: day.minTemp || 22,
            rainChance: day.rainChance || 0,
          })) || []
        )

        setLocation(response.data.location || cityParam)
      }
    } catch (err) {
      console.error('Weather fetch error:', err)
      setError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather()
  }, [])

  const handleCitySearch = (e) => {
    e.preventDefault()
    if (customCity.trim()) {
      fetchWeather(customCity)
      setCustomCity('')
    }
  }

  const speakWeather = () => {
    if (weather && 'speechSynthesis' in window) {
      const text = `Today's weather: ${weather.description}. Temperature ${Math.round(
        weather.temp
      )} degrees celsius. ${weather.rainChance}% chance of rain.`
      
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = language
      utterance.rate = 0.9
      
      const voices = window.speechSynthesis.getVoices()
      const selectedVoice = voices.find(voice => voice.lang === language) || 
                           voices.find(voice => voice.lang.startsWith(language.split('-')[0]))
      if (selectedVoice) {
        utterance.voice = selectedVoice
      }
      
      window.speechSynthesis.speak(utterance)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
        <WeatherLoader />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4 flex items-center justify-center">
        <WeatherError onRetry={() => fetchWeather()} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 pb-8">
      {/* Header */}
      <div className="bg-green-700 text-white p-4 shadow-lg sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">🌦️ Weather Updates</h1>
            <p className="text-sm md:text-base text-green-100">
              Smart farming weather forecast
            </p>
          </div>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-semibold focus:outline-none"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Location Search */}
        <form onSubmit={handleCitySearch} className="flex space-x-3">
          <input
            type="text"
            value={customCity}
            onChange={(e) => setCustomCity(e.target.value)}
            placeholder="Enter your city or village..."
            className="flex-1 px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-600"
          />
          <button
            type="submit"
            className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg"
          >
            Search
          </button>
        </form>

        {/* Voice Button */}
        <button
          onClick={speakWeather}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white text-xl font-bold py-4 px-6 rounded-2xl shadow-lg flex items-center justify-center space-x-3 transition-all transform hover:scale-105"
        >
          <span className="text-3xl">🎤</span>
          <span>Tell Me Today's Weather</span>
        </button>

        {/* Weather Hero Card */}
        <WeatherHeroCard weather={weather} location={location} />

        {/* Rain Alert */}
        <RainAlertBanner
          rainChance={weather?.rainChance || 0}
          nextDayRain={forecast[1]?.rainChance || 0}
        />

        {/* 7-Day Forecast */}
        <ForecastCarousel forecast={forecast} />

        {/* Smart Advice */}
        <SmartAdviceCard weather={weather} forecast={forecast} />
      </div>
    </div>
  )
}

export default WeatherSection
