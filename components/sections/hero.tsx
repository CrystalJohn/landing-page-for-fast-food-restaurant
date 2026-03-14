'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { GlassButton } from '@/components/ui/glass-button'
import { useRef } from 'react'
import Image from 'next/image'

export function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const { scrollY } = useScroll()
  
  // Subtle parallax effect on video - only if motion is not reduced
  const y = useTransform(
    scrollY,
    [0, 300],
    prefersReducedMotion ? [0, 0] : [0, 30]
  )

  return (
    <section
      ref={ref}
      className="relative z-0 min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Fallback Image */}
      <Image
          src="/Commercial_macro_food_photography_of_a_1000_ultral_delpmaspu.png"
          alt="The $1000 Aura Signature Burger"
          fill
          priority
          quality={75}
          className="object-cover object-center -z-30"
        />

      {/* Video Background Container */}
      <div className="absolute inset-0 -z-20 bg-black/30">
        <motion.video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-90"
          style={{ y }}
        >
          <source 
            src="/Luxury_black_burger_with_gold_delpmaspu_.mp4" 
            type="video/mp4"
          />
        </motion.video>
      </div>

      {/* Dark Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/20 to-black/80 backdrop-blur-[1px]" />

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-8 py-20">
        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 1,
            ease: prefersReducedMotion ? undefined : [0.22, 1, 0.36, 1],
            delay: 0.1,
          }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-foreground leading-tight text-balance">
            Fast Food.{' '}
            <span className="text-primary">Redefined.</span>
          </h1>
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.8,
            ease: prefersReducedMotion ? undefined : [0.22, 1, 0.36, 1],
            delay: 0.2,
          }}
          className="text-base sm:text-lg text-muted-foreground uppercase tracking-widest font-medium"
        >
          Luxury Beyond Expectation
        </motion.p>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.8,
            ease: prefersReducedMotion ? undefined : [0.22, 1, 0.36, 1],
            delay: 0.3,
          }}
        >
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-foreground/80 leading-relaxed">
            Experience the pinnacle of fast-casual dining where A5 Kobe beef
            meets white Alba truffle, and every detail is crafted for the
            discerning palate.
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.8,
            ease: prefersReducedMotion ? undefined : [0.22, 1, 0.36, 1],
            delay: 0.4,
          }}
          className="pt-4"
        >
          <GlassButton onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}>
            Join the Waitlist
          </GlassButton>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: prefersReducedMotion ? 0 : 2,
          repeat: Infinity,
          repeatDelay: 1,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="flex flex-col items-center gap-2 text-primary/60">
          <span className="text-xs uppercase tracking-widest font-medium">
            Scroll
          </span>
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}
