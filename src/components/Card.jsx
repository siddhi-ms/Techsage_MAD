/**
 * Card Component
 * Reusable card container
 */

export const Card = ({ children, className = '', hoverable = true, ...props }) => {
  return (
    <div 
      className={`bg-dark-800 rounded-2xl p-6 shadow-card ${hoverable ? 'hover:shadow-neon transition-shadow duration-300' : ''} backdrop-blur-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
