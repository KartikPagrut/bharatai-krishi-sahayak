import { useNavigate } from 'react-router-dom'

const SchemeDetails = ({ scheme, onBack, language }) => {
  const navigate = useNavigate()

  const handleApply = () => {
    window.open('https://www.india.gov.in/', '_blank')
  }

  const speakScheme = () => {
    if ('speechSynthesis' in window) {
      const text = `${scheme.fullName}. Benefit: ${scheme.benefit}. ${scheme.benefitDetails}`
      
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-800 to-blue-800 text-white p-4 shadow-lg sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={onBack}
            className="text-white hover:text-green-200 transition-colors"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex-1 text-center">
            <h1 className="text-xl md:text-2xl font-bold">{scheme.name}</h1>
          </div>
          <button
            onClick={speakScheme}
            className="bg-yellow-500 hover:bg-yellow-600 p-2 rounded-lg transition-colors"
          >
            <span className="text-2xl">🎤</span>
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Scheme Name */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            {scheme.fullName}
          </h2>
          <p className="text-lg text-gray-600">{scheme.description}</p>
        </div>

        {/* Benefit */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-lg p-6 border-2 border-green-300">
          <div className="flex items-start space-x-4">
            <div className="text-5xl">💰</div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Benefit Amount</h3>
              <p className="text-3xl font-bold text-green-800 mb-2">{scheme.benefit}</p>
              <p className="text-lg text-gray-700">{scheme.benefitDetails}</p>
            </div>
          </div>
        </div>

        {/* Eligibility */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-start space-x-4 mb-4">
            <div className="text-4xl">✅</div>
            <h3 className="text-2xl font-bold text-gray-800">Who Can Apply</h3>
          </div>
          <ul className="space-y-3">
            {scheme.eligibility.map((item, index) => (
              <li key={index} className="flex items-start space-x-3">
                <span className="text-green-600 text-xl mt-1">✓</span>
                <span className="text-lg text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Required Documents */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-start space-x-4 mb-4">
            <div className="text-4xl">📄</div>
            <h3 className="text-2xl font-bold text-gray-800">Required Documents</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {scheme.documents.map((doc, index) => (
              <div
                key={index}
                className="bg-blue-50 rounded-xl p-4 border-2 border-blue-200"
              >
                <p className="text-lg font-semibold text-gray-800">{doc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Deadline */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-start space-x-4">
            <div className="text-4xl">📅</div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Application Deadline</h3>
              <p className="text-2xl font-bold text-red-600">
                {scheme.deadline === 'Ongoing' ? 'Ongoing - Apply Anytime' : new Date(scheme.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>
        </div>

        {/* Where to Apply */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-start space-x-4">
            <div className="text-4xl">📍</div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Where to Apply</h3>
              <p className="text-lg text-gray-700">{scheme.applyAt}</p>
            </div>
          </div>
        </div>

        {/* Apply Button */}
        <button
          onClick={handleApply}
          className="w-full bg-gradient-to-r from-green-700 to-blue-700 hover:from-green-800 hover:to-blue-800 text-white text-2xl font-bold py-6 px-8 rounded-2xl shadow-lg transition-all transform hover:scale-105 flex items-center justify-center space-x-3"
        >
          <span>Apply Now</span>
          <span className="text-3xl">→</span>
        </button>

        {/* Help Section */}
        <div className="bg-yellow-50 rounded-2xl shadow-lg p-6 border-2 border-yellow-300">
          <div className="flex items-start space-x-4">
            <div className="text-4xl">💡</div>
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Need Help?</h3>
              <p className="text-base text-gray-700">
                Visit your nearest CSC Center or Agriculture Office for assistance with application.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SchemeDetails
