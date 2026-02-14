import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axios from '../services/axios'
import SchemeCategories from '../components/schemes/SchemeCategories'
import SchemeCard from '../components/schemes/SchemeCard'
import SchemeDetails from '../components/schemes/SchemeDetails'
import EligibilityChecker from '../components/schemes/EligibilityChecker'
import DeadlineBanner from '../components/schemes/DeadlineBanner'
import SchemeLoader from '../components/schemes/SchemeLoader'
import SchemeError from '../components/schemes/SchemeError'

const GovernmentSchemesSection = () => {
  const [schemes, setSchemes] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedScheme, setSelectedScheme] = useState(null)
  const [showEligibility, setShowEligibility] = useState(false)
  const [eligibleSchemes, setEligibleSchemes] = useState([])
  const [isLoading, setIsLoading] = useState(true)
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
    fetchSchemes()
  }, [])

  const fetchSchemes = async () => {
    setIsLoading(true)
    setError(false)

    try {
      const response = await axios.get('/schemes')
      if (response.data) {
        setSchemes(response.data)
      } else {
        // Fallback to mock data
        setSchemes(getMockSchemes())
      }
    } catch (err) {
      console.error('Schemes fetch error:', err)
      // Use mock data on error
      setSchemes(getMockSchemes())
    } finally {
      setIsLoading(false)
    }
  }

  const getMockSchemes = () => [
    {
      id: 'pm-kisan',
      name: 'PM-KISAN',
      fullName: 'Pradhan Mantri Kisan Samman Nidhi',
      category: 'financial',
      description: 'Direct income support to farmers',
      benefit: '₹6000 per year',
      benefitDetails: '₹2000 in 3 installments every 4 months',
      deadline: '2024-12-31',
      eligibility: ['All landholding farmers', 'Valid Aadhaar card', 'Bank account'],
      documents: ['Aadhaar Card', 'Land Documents', 'Bank Passbook'],
      applyAt: 'Online at pmkisan.gov.in or CSC Center',
      isEligible: true,
    },
    {
      id: 'pmfby',
      name: 'PMFBY',
      fullName: 'Pradhan Mantri Fasal Bima Yojana',
      category: 'insurance',
      description: 'Crop insurance against natural calamities',
      benefit: 'Up to 100% crop loss coverage',
      benefitDetails: 'Premium: 2% for Kharif, 1.5% for Rabi crops',
      deadline: '2024-06-30',
      eligibility: ['All farmers', 'Crop cultivation proof', 'Land documents'],
      documents: ['Aadhaar Card', 'Land Records', 'Bank Account', 'Sowing Certificate'],
      applyAt: 'Banks, CSC Centers, or pmfby.gov.in',
      isEligible: true,
    },
    {
      id: 'kcc',
      name: 'KCC',
      fullName: 'Kisan Credit Card',
      category: 'financial',
      description: 'Easy credit for farming needs',
      benefit: 'Up to ₹3 lakh loan',
      benefitDetails: 'Low interest rate of 4% per annum',
      deadline: 'Ongoing',
      eligibility: ['Farmers with land', 'Good credit history', 'Age 18-75 years'],
      documents: ['Aadhaar Card', 'Land Documents', 'Bank Account', 'Passport Photo'],
      applyAt: 'Any Nationalized Bank or Cooperative Bank',
      isEligible: true,
    },
    {
      id: 'pmksy',
      name: 'PMKSY',
      fullName: 'Pradhan Mantri Krishi Sinchai Yojana',
      category: 'irrigation',
      description: 'Subsidy for irrigation equipment',
      benefit: 'Up to 90% subsidy',
      benefitDetails: 'For drip irrigation, sprinklers, and water conservation',
      deadline: '2024-09-30',
      eligibility: ['All farmers', 'Land ownership proof', 'Water source availability'],
      documents: ['Aadhaar Card', 'Land Documents', 'Bank Account', 'Water Source Proof'],
      applyAt: 'District Agriculture Office or online portal',
      isEligible: false,
    },
    {
      id: 'smam',
      name: 'SMAM',
      fullName: 'Sub-Mission on Agricultural Mechanization',
      category: 'equipment',
      description: 'Subsidy on farm equipment purchase',
      benefit: '40-50% subsidy',
      benefitDetails: 'On tractors, harvesters, and other farm machinery',
      deadline: '2024-08-31',
      eligibility: ['Small & marginal farmers', 'SC/ST/Women get priority', 'Land documents'],
      documents: ['Aadhaar Card', 'Land Documents', 'Bank Account', 'Caste Certificate (if applicable)'],
      applyAt: 'District Agriculture Office',
      isEligible: true,
    },
    {
      id: 'mksp',
      name: 'MKSP',
      fullName: 'Mahila Kisan Sashaktikaran Pariyojana',
      category: 'women',
      description: 'Support for women farmers',
      benefit: 'Training & financial support',
      benefitDetails: 'Skill development and livelihood support for women in agriculture',
      deadline: 'Ongoing',
      eligibility: ['Women farmers', 'Rural women in agriculture', 'SHG members'],
      documents: ['Aadhaar Card', 'Bank Account', 'SHG Membership (if any)'],
      applyAt: 'District Rural Development Office',
      isEligible: false,
    },
  ]

  const filteredSchemes = selectedCategory === 'all'
    ? schemes
    : schemes.filter((s) => s.category === selectedCategory)

  const handleCheckEligibility = (formData) => {
    const eligible = schemes.filter((scheme) => {
      if (formData.landSize < 2 && scheme.id === 'pmksy') return false
      if (formData.gender !== 'female' && scheme.category === 'women') return false
      return true
    })
    setEligibleSchemes(eligible)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <SchemeLoader />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 flex items-center justify-center">
        <SchemeError onRetry={fetchSchemes} />
      </div>
    )
  }

  if (selectedScheme) {
    return (
      <SchemeDetails
        scheme={selectedScheme}
        onBack={() => setSelectedScheme(null)}
        language={language}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-800 to-blue-800 text-white p-4 shadow-lg sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="text-white hover:text-green-200 transition-colors"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex-1 text-center">
            <h1 className="text-2xl md:text-3xl font-bold">🏛️ Government Schemes</h1>
            <p className="text-sm md:text-base text-green-100">
              Find schemes for you
            </p>
          </div>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-semibold focus:outline-none"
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
        {/* Deadline Banner */}
        <DeadlineBanner schemes={schemes} />

        {/* Eligibility Checker Button */}
        <button
          onClick={() => setShowEligibility(!showEligibility)}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-xl font-bold py-4 px-6 rounded-2xl shadow-lg flex items-center justify-center space-x-3 transition-all transform hover:scale-105"
        >
          <span className="text-3xl">✅</span>
          <span>Check Your Eligibility</span>
        </button>

        {/* Eligibility Checker */}
        {showEligibility && (
          <EligibilityChecker
            onCheck={handleCheckEligibility}
            eligibleSchemes={eligibleSchemes}
            onClose={() => setShowEligibility(false)}
          />
        )}

        {/* Categories */}
        <SchemeCategories
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Schemes List */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 px-2">
            {selectedCategory === 'all' ? '📋 All Schemes' : '📋 Filtered Schemes'}
          </h2>

          {filteredSchemes.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                No Schemes Found
              </h3>
              <p className="text-lg text-gray-600">
                Try selecting a different category
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 px-2">
              {filteredSchemes.map((scheme) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  onViewDetails={() => setSelectedScheme(scheme)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default GovernmentSchemesSection
