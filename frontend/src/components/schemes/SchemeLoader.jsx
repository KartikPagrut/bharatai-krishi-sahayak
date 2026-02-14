const SchemeLoader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6">
      <div className="relative">
        <div className="w-24 h-24 border-8 border-green-200 rounded-full"></div>
        <div className="w-24 h-24 border-8 border-green-700 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
      </div>
      
      <div className="text-center">
        <p className="text-2xl font-bold text-gray-800 mb-2">
          Loading Government Schemes...
        </p>
        <p className="text-lg text-gray-600">
          Please wait a moment
        </p>
      </div>

      <div className="flex space-x-3">
        <div className="text-4xl animate-bounce">🏛️</div>
        <div className="text-4xl animate-bounce delay-100">📋</div>
        <div className="text-4xl animate-bounce delay-200">💰</div>
      </div>
    </div>
  )
}

export default SchemeLoader
