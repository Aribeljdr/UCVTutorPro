import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

const Card = React.forwardRef(({
  children,
  className,
  animated = true,
  hover = true,
  ...props
}, ref) => {
  const Component = animated ? motion.div : 'div'

  const animationProps = animated ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
    ...(hover && {
      whileHover: { y: -2, transition: { duration: 0.2 } }
    })
  } : {}

  return (
    <Component
      ref={ref}
      className={cn('card', className)}
      {...animationProps}
      {...props}
    >
      {children}
    </Component>
  )
})

Card.displayName = 'Card'

const CardHeader = React.forwardRef(({
  children,
  className,
  ...props
}, ref) => (
  <div
    ref={ref}
    className={cn('card-header', className)}
    {...props}
  >
    {children}
  </div>
))

CardHeader.displayName = 'CardHeader'

const CardBody = React.forwardRef(({
  children,
  className,
  ...props
}, ref) => (
  <div
    ref={ref}
    className={cn('card-body', className)}
    {...props}
  >
    {children}
  </div>
))

CardBody.displayName = 'CardBody'

const CardTitle = React.forwardRef(({
  children,
  className,
  ...props
}, ref) => (
  <h3
    ref={ref}
    className={cn('text-2xl font-bold text-slate-800 mb-2', className)}
    {...props}
  >
    {children}
  </h3>
))

CardTitle.displayName = 'CardTitle'

const CardDescription = React.forwardRef(({
  children,
  className,
  ...props
}, ref) => (
  <p
    ref={ref}
    className={cn('text-slate-600', className)}
    {...props}
  >
    {children}
  </p>
))

CardDescription.displayName = 'CardDescription'

export { Card, CardHeader, CardBody, CardTitle, CardDescription }