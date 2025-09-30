import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

const Button = React.forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  animated = true,
  disabled = false,
  loading = false,
  className,
  ...props
}, ref) => {
  const baseClasses = 'font-semibold rounded-xl transition-all duration-200 inline-flex items-center justify-center'

  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    success: 'btn-success',
    ghost: 'btn-ghost',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 shadow-lg hover:shadow-xl'
  }

  const sizes = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-6',
    lg: 'py-4 px-8 text-lg'
  }

  const Component = animated ? motion.button : 'button'

  const animationProps = animated ? {
    whileHover: disabled ? {} : { scale: 1.02 },
    whileTap: disabled ? {} : { scale: 0.98 },
    transition: { duration: 0.1 }
  } : {}

  return (
    <Component
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        {
          'opacity-50 cursor-not-allowed': disabled,
          'cursor-wait': loading
        },
        className
      )}
      {...animationProps}
      {...props}
    >
      {loading && (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
        />
      )}
      {children}
    </Component>
  )
})

Button.displayName = 'Button'

export default Button