const CropSelector = ({ selectedCrop, onSelectCrop }) => {
  const crops = [
    { id: 'wheat', name: 'Wheat', icon: '🌾', season: 'Rabi', soil: '🟤' },
    { id: 'rice', name: 'Rice', icon: '🌾', season: 'Kharif', soil: '🟫' },
    { id: 'cotton', name: 'Cotton', icon: '☁️', season: 'Kharif', soil: '🟤' },
    { id: 'sugarcane', name: 'Sugarcane', icon: '🎋', season: 'Year-round', soil: '🟫' },
    { id: 'maize', name: 'Maize', icon: '🌽', season: 'Kharif', soil: '🟤' },
    { id: 'soybean', name: 'Soybean', icon: '🫘', season: 'Kharif', soil: '🟫' },
  ]

  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 px-2">
        🌱 Select Your Crop
      </h2>
      
      <div className="grid grid-cols-2 gap-4 px-2">
        {crops.map((crop) => (
          <button
            key={crop.id}
            onClick={() => onSelectCrop(crop)}
            className={`bg-white rounded-2xl shadow-lg p-6 text-center transition-all transform hover:scale-105 ${
              selectedCrop?.id === crop.id
                ? 'ring-4 ring-green-600 shadow-xl'
                : 'hover:shadow-xl'
            }`}
          >
            <div className="text-6xl mb-3">{crop.icon}</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{crop.name}</h3>
            <div className="flex items-center justify-center space-x-2 text-sm">
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                {crop.season}
              </span>
              <span className="text-2xl">{crop.soil}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default CropSelector
