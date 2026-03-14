'use client'

import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

interface MenuItemProps {
  name: string
  price: string
  description?: string
  index?: number
}

export function MenuItem({
  name,
  price,
  description,
  index = 0,
}: MenuItemProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.7,
        ease: prefersReducedMotion ? undefined : [0.22, 1, 0.36, 1],
        delay: prefersReducedMotion ? 0 : index * 0.05,
      }}
      viewport={{ once: true, amount: 0.5 }}
      className="group space-y-1 py-4 border-b border-border/50 last:border-b-0"
    >
      <div className="flex items-center justify-between gap-4">
        <motion.h4
          className="font-serif text-base font-semibold text-foreground flex-1 text-balance"
          whileHover={
            prefersReducedMotion ? {} : { color: '#D4AF37' }
          }
          transition={{ duration: 0.2 }}
        >
          {name}
        </motion.h4>
        
        {/* Dotted leader */}
        <div className="flex-1 flex items-center gap-1 mx-2">
          <div className="flex-1 border-b border-dotted border-muted-foreground/30 min-w-0" />
        </div>
        
        <span className="font-serif text-base font-semibold text-primary whitespace-nowrap">
          {price}
        </span>
      </div>
      
      {description && (
        <p className="text-sm text-muted-foreground italic">
          {description}
        </p>
      )}
    </motion.div>
  )
}
