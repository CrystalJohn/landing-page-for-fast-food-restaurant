'use client'

import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { MenuItem } from '@/components/ui/menu-item'

const menuSections = [
  {
    name: 'Signature Burgers',
    items: [
      {
        name: 'The Crown',
        price: '$1,250',
        description: 'A5 Kobe, white truffle, 24K gold, saffron aioli',
      },
      {
        name: 'The Royal',
        price: '$850',
        description: 'Wagyu beef, burrata, caviar, miso butter',
      },
      {
        name: 'The Sovereign',
        price: '$650',
        description: 'Prime beef, truffle cheese, microgreens',
      },
    ],
  },
  {
    name: 'Sides',
    items: [
      {
        name: 'White Alba Truffle Fries',
        price: '$350',
      },
      {
        name: 'Saffron Aioli Dip',
        price: '$95',
      },
      {
        name: 'Caviar & Gold Garnish',
        price: '$200',
      },
    ],
  },
  {
    name: 'Beverages',
    items: [
      {
        name: 'Vintage Champagne',
        price: '$450',
      },
      {
        name: 'Gold Leaf Infused Water',
        price: '$85',
      },
      {
        name: 'Truffle Espresso',
        price: '$65',
      },
    ],
  },
]

export function Menu() {
  const prefersReducedMotion = useReducedMotion()

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.05,
      },
    },
  }

  return (
    <section className="relative py-20 sm:py-28 bg-background border-t border-border/50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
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
            The Menu
          </h2>
          <p className="text-base text-muted-foreground">
            Curated selections for the discerning palate
          </p>
        </motion.div>

        {/* Menu Sections */}
        <div className="space-y-16">
          {menuSections.map((section, sectionIndex) => (
            <motion.div
              key={sectionIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.9,
                ease: prefersReducedMotion ? undefined : [0.22, 1, 0.36, 1],
                delay: prefersReducedMotion ? 0 : sectionIndex * 0.1,
              }}
              viewport={{ once: true, amount: 0.3 }}
              className="space-y-4"
            >
              {/* Section Title */}
              <h3 className="text-2xl font-serif font-semibold text-primary uppercase tracking-wide">
                {section.name}
              </h3>

              {/* Menu Items */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="space-y-0"
              >
                {section.items.map((item, itemIndex) => (
                  <MenuItem
                    key={itemIndex}
                    index={itemIndex}
                    name={item.name}
                    price={item.price}
                    description={item.description}
                  />
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
