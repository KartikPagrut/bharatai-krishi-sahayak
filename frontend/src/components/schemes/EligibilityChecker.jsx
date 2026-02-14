import { useState } from 'react'

const EligibilityChecker = ({ onCheck, eligibleSchemes, onClose }) => {
  const [formData, setFormData] = useState({
    landSize: '',
    state: '',
    cropType: '',
    annualIncome: '',
    gender: '',
  })

  const [showResults, setShowResults] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onCheck(formData)
    setShowResults(true)
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-blue-300">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800">
          🔍 Check Your Eligibility
        </h3>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 text-2xl"
        >
          ✕
        </button>
      </div>

      {!showResults ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">
              Land Size (in acres)
            </label>
            <input
              type="number"
              name="landSize"
              value={formData.landSize}
              onChange={handleChange}
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-600"
              placeholder="Enter land size"
              required
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">
              State
            </label>
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-600"
              required
            >
              <option value="">Select State</option>
              <option value="maharashtra">Maharashtra</option>
              <option value="punjab">Punjab</option>
              <option value="up">Uttar Pradesh</option>
              <option value="mp">Madhya Pradesh</option>
              <option value="gujarat">Gujarat</option>
              <option value="rajasthan">Rajasthan</option>
            </select>
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">
              Main Crop Type
            </label>
            <select
              name="cropType"
              value={formData.cropType}
              onChange={handleChange}
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-600"
              required
            >
              <option value="">Select Crop</option>
              <option value="wheat">Wheat</option>
              <option value="rice">Rice</option>
              <option value="cotton">Cotton</option>
              <option value="sugarcane">Sugarcane</option>
              <option value="maize">Maize</option>
              <option value="soybean">Soybean</option>
            </select>
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">
              Annual Income
            </label>
            <select
              name="annualIncome"
              value={formData.annualIncome}
              onChange={handleChange}
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-600"
              required
            >
              <option value="">Select Range</option>
              <option value="below-1">Below ₹1 Lakh</option>
              <option value="1-3">₹1-3 Lakh</option>
              <option value="3-5">₹3-5 Lakh</option>
              <option value="above-5">Above ₹5 Lakh</option>
            </select>
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">
              Gender
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-600"
              required
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white text-xl font-bold py-4 px-6 rounded-xl shadow-lg transition-all transform hover:scale-105"
          >
            Check Eligibility
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="bg-green-50 rounded-xl p-6 border-2 border-green-300 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-green-800 mb-2">
              You are eligible for {eligibleSchemes.length} schemes!
            </h3>
          </div>

          <div className="space-y-3">
            {eligibleSchemes.map((scheme) => (
              <div
                key={scheme.id}
                className="bg-white rounded-xl p-4 border-2 border-green-200 shadow-sm"
              >
                <h4 className="text-lg font-bold text-gray-800">{scheme.name}</h4>
                <p className="text-sm text-gray-600">{scheme.description}</p>
                <p className="text-xl font-bold text-green-700 mt-2">{scheme.benefit}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => {
              setShowResults(false)
              setFormData({
                landSize: '',
                state: '',
                cropType: '',
                annualIncome: '',
                gender: '',
              })
            }}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 text-lg font-bold py-3 px-6 rounded-xl transition-colors"
          >
            Check Again
          </button>
        </div>
      )}
    </div>
  )
}

export default EligibilityChecker
