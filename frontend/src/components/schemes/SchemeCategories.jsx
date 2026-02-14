const SchemeCategories = ({ selectedCategory, onSelectCategory }) => {
  const categories = [
    { id: 'all', name: 'All Schemes', icon: '📋' },
    { id: 'financial', name: 'Financial Support', icon: '💰' },
    { id: 'insurance', name: 'Crop Insurance', icon: '🌾' },
    { id: 'equipment', name: 'Equipment Subsidy', icon: '🚜' },
    { id: 'irrigation', name: 'Irrigation Schemes', icon: '💧' },
    { id: 'rural', name: 'Rural Development', icon: '🏠' },
    { id: 'women', name: 'Women Farmer Support', icon: '👩‍🌾' },
  ]

  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 px-2">
        🗂️ Categories
      </h2>
      
      <div className="grid grid-cols-2 gap-4 px-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className={`bg-white rounded-2xl shadow-lg p-6 text-center transition-all transform hover:scale-105 ${
              selectedCategory === category.id
                ? 'ring-4 ring-green-600 shadow-xl'
                : 'hover:shadow-xl'
            }`}
          >
            <div className="text-5xl mb-3">{category.icon}</div>
            <h3 className="text-base md:text-lg font-bold text-gray-800">
              {category.name}
            </h3>
          </button>
        ))}
      </div>
    </div>
  )
}

export default SchemeCategories
