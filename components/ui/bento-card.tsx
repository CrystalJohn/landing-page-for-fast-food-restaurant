'use client'

import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import Image from 'next/image'

interface BentoCardProps {
  title: string
  description: string
  image: string
  index?: number
}

export function BentoCard({
  title,
  description,
  image,
  index = 0,
}: BentoCardProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.9,
        ease: prefersReducedMotion ? undefined : [0.22, 1, 0.36, 1],
        delay: prefersReducedMotion ? 0 : index * 0.1,
      }}
      viewport={{ once: true, amount: 0.3 }}
      className="group relative h-full overflow-hidden rounded-lg border border-border bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-[inset_0_0_20px_rgba(212,175,55,0.1)]"
    >
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden">
        <motion.div
          whileHover={
            prefersReducedMotion ? {} : { scale: 1.05 }
          }
          transition={{ duration: 0.4 }}
          className="relative h-full w-full"
        >
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </motion.div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative space-y-2 p-6">
        <h3 className="font-serif text-lg font-semibold text-foreground">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>

      {/* Subtle gold border on hover */}
      <div className="absolute inset-0 rounded-lg border border-primary/0 transition-all duration-300 group-hover:border-primary/20 pointer-events-none" />
    </motion.div>
  )
}
