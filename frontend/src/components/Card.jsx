import { motion } from 'framer-motion'

const Card = ({ 
  title, 
  children, 
  className = '', 
  icon = null, 
  badge = null,
  onClick = null,
  hoverEffect = true
 }) => {
  const cardVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    hover: hoverEffect ? { y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' } : {}
  }

  return (
    <motion.div
      className={`bg-white rounded-lg shadow-md overflow-hidden ${onClick ? 'cursor-pointer' : ''} ${className}`}
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      transition={{ duration: 0.3 }}
      onClick={onClick}
    >
      {/* Card Header */}
      {title && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <div className="flex items-center space-x-2">
            {icon && <span className="text-krishi-green-600">{icon}</span>}
            <h3 className="font-medium text-gray-800">{title}</h3>
          </div>
          {badge && (
            <span className={`badge ${badge.color || 'badge-green'}`}>
              {badge.text}
            </span>
          )}
        </div>
      )}
      
      {/* Card Content */}
      <div className="p-4">
        {children}
      </div>
    </motion.div>
  )
}

export default Card