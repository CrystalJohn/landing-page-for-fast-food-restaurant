'use client'

import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { BentoCard } from '@/components/ui/bento-card'

const ingredients = [
  {
    title: 'A5 Kobe Beef',
    description: 'The finest marbling from the Hyogo Prefecture, hand-selected for unparalleled tenderness.',
    image: '/images/kobe-beef.jpg',
  },
  {
    title: 'White Alba Truffle',
    description: 'Harvested from the hills of Piedmont, the truffle season\'s rarest delicacy.',
    image: '/images/white-truffle.jpg',
  },
  {
    title: '24K Gold Leaf',
    description: 'Pure culinary gold that adds luxury and elegance to every bite.',
    image: '/images/gold-leaf.jpg',
  },
  {
    title: 'Saffron Aioli',
    description: 'Infused with threads from Kashmir, the world\'s most precious spice.',
    image: '/images/saffron-aioli.jpg',
  },
  {
    title: 'Burrata & Caviar',
    description: 'Italian burrata paired with Beluga caviar for a symphony of flavors.',
    image: '/images/burrata-caviar.jpg',
  },
  {
    title: 'Miso Butter',
    description: 'Handcrafted by master artisans using heritage techniques and premium Japanese ingredients.',
    image: '/images/miso-butter.jpg',
  },
]

export function Ingredients() {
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

  return (
    <section className="relative py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            ease: prefersReducedMotion ? undefined : [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 text-center space-y-4"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground">
            The Ingredients
          </h2>
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-muted-foreground">
            Every element is sourced from the world's most exclusive suppliers,
            ensuring excellence in every detail.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max"
        >
          {ingredients.map((ingredient, index) => (
            <BentoCard
              key={index}
              index={index}
              title={ingredient.title}
              description={ingredient.description}
              image={ingredient.image}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
