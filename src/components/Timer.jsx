/**
 * Timer Component
 * Displays remaining time for quiz
 */

export const Timer = ({ timeRemaining, isLow = false, isExpired = false }) => {
  const minutes = Math.floor(timeRemaining / 60)
  const seconds = timeRemaining % 60

  return (
    <div className={`flex items-center justify-center space-x-2 px-4 py-2 rounded-lg font-mono font-bold ${
      isExpired 
        ? 'bg-red-900/30 text-red-400'
        : isLow
        ? 'bg-yellow-900/30 text-yellow-400 animate-pulse'
        : 'bg-purple-900/30 text-purple-400'
    }`}>
      <span className="text-2xl">⏱️</span>
      <span className="text-xl">
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    </div>
  )
}

export default Timer
