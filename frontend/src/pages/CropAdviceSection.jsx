import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axios from '../services/axios'
import CropSelector from '../components/crop/CropSelector'
import CropAdviceCard from '../components/crop/CropAdviceCard'
import GrowthTimeline from '../components/crop/GrowthTimeline'
import MarketPriceCard from '../components/crop/MarketPriceCard'
import PestAlertBanner from '../components/crop/PestAlertBanner'
import CropLoader from '../components/crop/CropLoader'
import CropError from '../components/crop/CropError'

const CropAdviceSection = () => {
  const [selectedCrop, setSelectedCrop] = useState(null)
  const [weather, setWeather] = useState(null)
  const [currentStage, setCurrentStage] = useState(2)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(false)
  const [language, setLanguage] = useState('en-IN')
  const { user } = useSelector((state) => state.auth)
  const navigate = useNavigate()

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

  useEffect(() => {
    fetchWeatherData()
  }, [])

  const fetchWeatherData = async () => {
    try {
      const cityParam = user?.district || 'Mumbai'
      const response = await axios.get(`/weather/${cityParam}`)
      if (response.data?.current) {
        setWeather(response.data.current)
      }
    } catch (err) {
      console.error('Weather fetch error:', err)
    }
  }

  const handleCropSelect = (crop) => {
    setSelectedCrop(crop)
    setCurrentStage(2) // Default to growing stage
  }

  const speakCropAdvice = () => {
    if (selectedCrop && 'speechSynthesis' in window) {
      const text = `You selected ${selectedCrop.name}. This is a ${selectedCrop.season} season crop. Check the advice below for detailed information.`
      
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

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 p-4 flex items-center justify-center">
        <CropError onRetry={() => setError(false)} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 pb-8">
      {/* Header */}
      <div className="bg-green-700 text-white p-4 shadow-lg sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="text-white hover:text-green-200 transition-colors"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <div className="flex-1 text-center">
            <h1 className="text-2xl md:text-3xl font-bold">🌾 Crop Advice</h1>
            <p className="text-sm md:text-base text-green-100">
              Smart farming guidance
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
        {/* Voice Button */}
        {selectedCrop && (
          <button
            onClick={speakCropAdvice}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white text-xl font-bold py-4 px-6 rounded-2xl shadow-lg flex items-center justify-center space-x-3 transition-all transform hover:scale-105"
          >
            <span className="text-3xl">🎤</span>
            <span>Tell Me About {selectedCrop.name}</span>
          </button>
        )}

        {/* Crop Selector */}
        <CropSelector selectedCrop={selectedCrop} onSelectCrop={handleCropSelect} />

        {/* Show advice only when crop is selected */}
        {selectedCrop && (
          <>
            {/* Pest Alert Banner */}
            <PestAlertBanner crop={selectedCrop} weather={weather} />

            {/* Crop Advice Card */}
            <CropAdviceCard crop={selectedCrop} weather={weather} />

            {/* Growth Timeline */}
            <GrowthTimeline crop={selectedCrop} currentStage={currentStage} />

            {/* Market Price Card */}
            <MarketPriceCard crop={selectedCrop} />

            {/* Stage Control (Demo) */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Update Growth Stage
              </h3>
              <div className="flex justify-center space-x-3">
                {[1, 2, 3, 4].map((stage) => (
                  <button
                    key={stage}
                    onClick={() => setCurrentStage(stage)}
                    className={`px-6 py-3 rounded-xl font-bold text-lg transition-all ${
                      currentStage === stage
                        ? 'bg-green-600 text-white shadow-lg'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {stage}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Empty State */}
        {!selectedCrop && (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">🌾</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Select a Crop to Get Started
            </h3>
            <p className="text-lg text-gray-600">
              Choose your crop from the options above to see personalized advice
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default CropAdviceSection
