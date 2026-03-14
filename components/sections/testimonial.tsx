'use client'

import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

export function Testimonial() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="relative py-20 sm:py-28 bg-background border-t border-border/50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 1,
            ease: prefersReducedMotion ? undefined : [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center space-y-8"
        >
          {/* Quote Mark */}
          <div className="flex justify-center">
            <motion.svg
              className="w-12 h-12 text-primary/30"
              fill="currentColor"
              viewBox="0 0 24 24"
              animate={{
                y: prefersReducedMotion ? 0 : [0, 4, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.716-6-7-6S0 5.75 0 5s.5 1.5 1 3c1-1 1.5-1.5 2-1v5c0 1 0 7-1 7s-1 .5-1 1v1c0 1-1 2-2 2s-1-.5-1-1 .5-1 1-1c1 0 1 0 1-1v-5c0-1 0-1 .5-3 1-2 2-3 3-3s2.5 0 2.5 3 0 4-1 6-2 4-3 4 0 0-1 1z" />
            </motion.svg>
          </div>

          {/* Quote Text */}
          <motion.blockquote
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.9,
              ease: prefersReducedMotion ? undefined : [0.22, 1, 0.36, 1],
              delay: 0.1,
            }}
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6"
          >
            <p className="text-3xl sm:text-4xl lg:text-5xl font-serif leading-tight text-foreground text-balance">
              "In a world of noise, AURA whispers—and everyone listens."
            </p>
            <footer className="text-base sm:text-lg text-muted-foreground uppercase tracking-widest font-medium">
              — The Vanguard
            </footer>
          </motion.blockquote>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.8,
              ease: prefersReducedMotion ? undefined : [0.22, 1, 0.36, 1],
              delay: 0.3,
            }}
            viewport={{ once: true, amount: 0.3 }}
            className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent origin-center"
          />
        </motion.div>
      </div>
    </section>
  )
}
