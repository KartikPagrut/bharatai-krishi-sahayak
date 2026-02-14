const SchemeCard = ({ scheme, onViewDetails }) => {
  const getEligibilityBadge = () => {
    if (scheme.isEligible === true) {
      return (
        <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-bold">
          ✅ Eligible
        </span>
      )
    } else if (scheme.isEligible === false) {
      return (
        <span className="bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-bold">
          ❌ Not Eligible
        </span>
      )
    } else {
      return (
        <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-bold">
          ⚠️ Check
        </span>
      )
    }
  }

  const isDeadlineNear = () => {
    if (!scheme.deadline || scheme.deadline === 'Ongoing') return false
    const deadline = new Date(scheme.deadline)
    const today = new Date()
    const daysLeft = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24))
    return daysLeft <= 30 && daysLeft > 0
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-green-700">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
            {scheme.name}
          </h3>
          <p className="text-sm text-gray-600 mb-2">{scheme.fullName}</p>
          <p className="text-base text-gray-700">{scheme.description}</p>
        </div>
        {getEligibilityBadge()}
      </div>

      <div className="space-y-3 mb-4">
        {/* Benefit */}
        <div className="bg-green-50 rounded-xl p-4 border-2 border-green-200">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">💰</div>
            <div>
              <p className="text-sm text-gray-600">Benefit</p>
              <p className="text-2xl font-bold text-green-800">{scheme.benefit}</p>
            </div>
          </div>
        </div>

        {/* Deadline */}
        {scheme.deadline && (
          <div className={`rounded-xl p-4 border-2 ${
            isDeadlineNear()
              ? 'bg-red-50 border-red-200'
              : 'bg-blue-50 border-blue-200'
          }`}>
            <div className="flex items-center space-x-3">
              <div className="text-3xl">📅</div>
              <div>
                <p className="text-sm text-gray-600">Last Date</p>
                <p className={`text-lg font-bold ${
                  isDeadlineNear() ? 'text-red-800' : 'text-blue-800'
                }`}>
                  {scheme.deadline === 'Ongoing' ? 'Ongoing' : new Date(scheme.deadline).toLocaleDateString('en-IN')}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={onViewDetails}
        className="w-full bg-gradient-to-r from-green-700 to-blue-700 hover:from-green-800 hover:to-blue-800 text-white text-lg font-bold py-4 px-6 rounded-xl shadow-lg transition-all transform hover:scale-105"
      >
        View Full Details →
      </button>
    </div>
  )
}

export default SchemeCard
