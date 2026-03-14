'use client'

import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { ReactNode } from 'react'

interface GlassButtonProps {
  children: ReactNode
  onClick?: () => void
  className?: string
  href?: string
}

export function GlassButton({
  children,
  onClick,
  className = '',
  href,
}: GlassButtonProps) {
  const prefersReducedMotion = useReducedMotion()

  const Comp = href ? 'a' : 'button'

  return (
    <motion.div
      whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
      whileTap={
        prefersReducedMotion
          ? {}
          : {
              scale: 0.98,
              transition: { type: 'spring', stiffness: 400, damping: 10 },
            }
      }
    >
      <Comp
        href={href}
        onClick={onClick}
        className={`relative px-8 py-3 text-sm font-medium text-primary-foreground rounded-lg transition-all duration-300 ${className}
          bg-gradient-to-br from-primary/90 to-primary
          border border-primary/50
          hover:border-primary
          hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]
          active:shadow-[0_0_10px_rgba(212,175,55,0.2)]
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background
          disabled:opacity-50 disabled:cursor-not-allowed
        `}
      >
        {children}
      </Comp>
    </motion.div>
  )
}
