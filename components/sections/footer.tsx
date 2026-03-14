'use client'

import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

export function Footer() {
  const prefersReducedMotion = useReducedMotion()

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
        delayChildren: 0,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.6,
        ease: prefersReducedMotion ? undefined : [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <footer className="relative py-16 sm:py-20 bg-background border-t border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-8"
        >
          {/* Logo & Tagline */}
          <motion.div variants={itemVariants} className="text-center">
            <h3 className="text-2xl font-serif font-bold text-primary mb-2">
              AURA
            </h3>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">
              Luxury. Redefined.
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12"
          >
            {[
              { name: 'Private Events', href: '#' },
              { name: 'Press', href: '#' },
              { name: 'Terms of Exclusivity', href: '#' },
            ].map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                variants={itemVariants}
                className="text-sm font-medium text-foreground/80 uppercase tracking-wide transition-colors"
                whileHover={
                  prefersReducedMotion
                    ? {}
                    : {
                        color: '#D4AF37',
                      }
                }
              >
                {link.name}
              </motion.a>
            ))}
          </motion.div>

          {/* Divider */}
          <motion.div
            variants={itemVariants}
            className="h-px bg-border/30 w-full"
          />

          {/* Copyright */}
          <motion.div variants={itemVariants} className="text-center">
            <p className="text-xs text-muted-foreground/60 uppercase tracking-wider">
              © 2024 AURA. All rights reserved. • Luxury Redefined.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}
