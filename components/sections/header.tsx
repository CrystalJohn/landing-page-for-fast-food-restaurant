'use client'

import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { useEffect, useState } from 'react'

export function Header() {
  const prefersReducedMotion = useReducedMotion()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-md border-b border-border/50 shadow-lg'
          : 'bg-transparent'
      }`}
      initial={{ y: 0 }}
      animate={{ y: 0 }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4 sm:py-6">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex-shrink-0"
          >
            <a href="#" className="text-2xl sm:text-3xl font-serif font-bold text-primary">
              AURA
            </a>
          </motion.div>

          {/* Navigation Links */}
          <motion.nav
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="hidden sm:flex items-center gap-8"
          >
            <motion.a
              href="#concierge"
              className="text-sm font-medium text-foreground uppercase tracking-wide transition-colors"
              whileHover={
                prefersReducedMotion
                  ? {}
                  : {
                      color: '#D4AF37',
                      textDecoration: 'underline',
                    }
              }
              transition={{ duration: 0.2 }}
            >
              Concierge
            </motion.a>

            <motion.a
              href="#waitlist"
              className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm uppercase tracking-wide transition-all"
              whileHover={
                prefersReducedMotion
                  ? {}
                  : {
                      scale: 1.02,
                      boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)',
                    }
              }
              whileTap={
                prefersReducedMotion
                  ? {}
                  : {
                      scale: 0.98,
                      transition: { type: 'spring', stiffness: 400, damping: 10 },
                    }
              }
            >
              Waitlist
            </motion.a>
          </motion.nav>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="sm:hidden text-foreground"
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.header>
  )
}
