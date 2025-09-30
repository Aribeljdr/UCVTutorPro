import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

const ProgressBar = ({
  percentage = 0,
  size = 'md',
  color = 'blue',
  showPercentage = true,
  animated = true,
  className = '',
  label = ''
}) => {
  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  }

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    yellow: 'from-yellow-500 to-yellow-600',
    pink: 'from-pink-500 to-pink-600',
    indigo: 'from-indigo-500 to-indigo-600',
    red: 'from-red-500 to-red-600',
    orange: 'from-orange-500 to-orange-600'
  }

  const ProgressFill = animated ? motion.div : 'div'

  const progressProps = animated ? {
    initial: { width: 0 },
    animate: { width: `${Math.min(Math.max(percentage, 0), 100)}%` },
    transition: { duration: 1, ease: 'easeOut' }
  } : {
    style: { width: `${Math.min(Math.max(percentage, 0), 100)}%` }
  }

  return (
    <div className={cn('w-full', className)}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && (
            <span className="text-sm font-medium text-slate-700">
              {label}
            </span>
          )}
          {showPercentage && (
            <span className="text-sm font-semibold text-slate-600">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}

      <div className={cn(
        'progress-bar bg-slate-200',
        sizeClasses[size]
      )}>
        <ProgressFill
          {...progressProps}
          className={cn(
            'progress-fill bg-gradient-to-r',
            colorClasses[color] || colorClasses.blue
          )}
        />
      </div>
    </div>
  )
}

export default ProgressBar