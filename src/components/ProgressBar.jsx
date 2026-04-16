/**
 * Progress Bar Component
 * Shows question progress in quiz
 */

export const ProgressBar = ({ current, total, className = '' }) => {
  const percentage = (current / total) * 100

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-gray-400">
          Question <span className="text-purple-400 font-semibold">{current}</span> of <span className="font-semibold">{total}</span>
        </span>
        <span className="text-sm text-purple-400 font-semibold">{Math.round(percentage)}%</span>
      </div>
      <div className="w-full bg-dark-900 rounded-full h-3 overflow-hidden border border-dark-700">
        <div
          className="bg-gradient-to-r from-purple-600 to-purple-400 h-full rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar
