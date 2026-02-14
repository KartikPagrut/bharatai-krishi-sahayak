const MarketPriceCard = ({ crop }) => {
  if (!crop) return null

  const marketData = {
    wheat: { yield: '20–25', price: '2100', market: 'Mandi Samiti, Delhi' },
    rice: { yield: '25–30', price: '1950', market: 'APMC Market, Punjab' },
    cotton: { yield: '15–20', price: '6500', market: 'Cotton Market, Gujarat' },
    sugarcane: { yield: '300–350', price: '350', market: 'Sugar Mill, UP' },
    maize: { yield: '18–22', price: '1850', market: 'Grain Market, MP' },
    soybean: { yield: '12–15', price: '4200', market: 'APMC, Maharashtra' },
  }

  const data = marketData[crop.id] || marketData.wheat

  return (
    <div className="space-y-4 mb-6">
      <h3 className="text-2xl font-bold text-gray-800 px-2">
        💰 Market Insights
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-2">
        {/* Expected Yield */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg p-6 text-center border-2 border-blue-300">
          <div className="text-4xl mb-3">📈</div>
          <h4 className="text-lg font-bold text-gray-800 mb-2">Expected Yield</h4>
          <p className="text-3xl font-bold text-blue-800">{data.yield}</p>
          <p className="text-sm text-gray-600 mt-1">quintals per acre</p>
        </div>

        {/* Current Price */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-lg p-6 text-center border-2 border-green-300">
          <div className="text-4xl mb-3">💰</div>
          <h4 className="text-lg font-bold text-gray-800 mb-2">Current Price</h4>
          <p className="text-3xl font-bold text-green-800">₹{data.price}</p>
          <p className="text-sm text-gray-600 mt-1">per quintal</p>
        </div>

        {/* Best Market */}
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl shadow-lg p-6 text-center border-2 border-yellow-300">
          <div className="text-4xl mb-3">🛒</div>
          <h4 className="text-lg font-bold text-gray-800 mb-2">Best Market</h4>
          <p className="text-lg font-semibold text-gray-800 mt-2">{data.market}</p>
        </div>
      </div>
    </div>
  )
}

export default MarketPriceCard
