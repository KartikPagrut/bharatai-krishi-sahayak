const DeadlineBanner = ({ schemes }) => {
  const getUpcomingDeadlines = () => {
    const today = new Date()
    return schemes
      .filter((scheme) => {
        if (!scheme.deadline || scheme.deadline === 'Ongoing') return false
        const deadline = new Date(scheme.deadline)
        const daysLeft = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24))
        return daysLeft <= 30 && daysLeft > 0
      })
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
  }

  const upcomingDeadlines = getUpcomingDeadlines()

  if (upcomingDeadlines.length === 0) {
    return (
      <div className="bg-gradient-to-r from-green-500 to-green-400 rounded-2xl shadow-lg p-6 text-white">
        <div className="flex items-start space-x-4">
          <div className="text-5xl">✅</div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-2">No Urgent Deadlines</h3>
            <p className="text-lg">All scheme deadlines are comfortable. Take your time to apply.</p>
          </div>
        </div>
      </div>
    )
  }

  const nearestScheme = upcomingDeadlines[0]
  const deadline = new Date(nearestScheme.deadline)
  const today = new Date()
  const daysLeft = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24))

  return (
    <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl shadow-lg p-6 text-white animate-pulse">
      <div className="flex items-start space-x-4">
        <div className="text-5xl">⚠️</div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-2">Urgent Deadline Alert!</h3>
          <p className="text-xl mb-2">
            <span className="font-bold">{nearestScheme.name}</span> - Last Date: {daysLeft} Days Left
          </p>
          <p className="text-lg">
            Deadline: {deadline.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
      </div>
    </div>
  )
}

export default DeadlineBanner
