import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

const FarmerHome = () => {
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)

  const features = [
    { icon: '🌾', label: 'Crop Advice', path: '/crops' },
    { icon: '🌦', label: 'Weather Updates', path: '/weather' },
    { icon: '📋', label: 'Govt Schemes', path: '/schemes' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full text-center space-y-8 animate-fade-in">
        {/* Logo */}
        <div className="text-8xl mb-4 animate-bounce-slow">🌾</div>

        {/* Heading */}
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-bold text-green-800">
            BharatAI Krishi Sahayak+
          </h1>
          <p className="text-2xl md:text-3xl text-green-700 font-semibold">
            Your Smart Farming Assistant
          </p>
        </div>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-700 max-w-xl mx-auto leading-relaxed">
          Ask about crops, government schemes, and weather in simple language.
        </p>

        {/* Start Chat Button */}
        <button
          onClick={() => navigate('/chat')}
          className="bg-green-700 hover:bg-green-800 text-white text-xl md:text-2xl font-bold py-6 px-12 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 w-full max-w-md mx-auto"
        >
          Start Chat 💬
        </button>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto pt-8">
          {features.map((feature, index) => (
            <button
              key={index}
              onClick={() => navigate(feature.path)}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="text-4xl mb-2">{feature.icon}</div>
              <p className="text-sm md:text-base font-semibold text-gray-700">
                {feature.label}
              </p>
            </button>
          ))}
        </div>

        {/* User Badge */}
        {user && (
          <div className="bg-white rounded-full px-6 py-3 shadow-md inline-block">
            <p className="text-green-800 font-semibold">
              Welcome, {user.name} 👋
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default FarmerHome
