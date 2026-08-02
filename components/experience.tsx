'use client'

import { motion } from 'framer-motion'
import { ConciergeBell, KeyRound, Sparkles, Wine } from 'lucide-react'

const pillars = [
  {
    icon: KeyRound,
    title: 'Seamless Arrival',
    text: 'Self check-in with a personal welcome — a bottle of something local, a handwritten note, and a home that already knows your name.',
  },
  {
    icon: ConciergeBell,
    title: '24/7 Digital Host',
    text: 'Need extra towels or local recommendations? Our attentive messaging support ensures instant care without interrupting your privacy.',
  },
  {
    icon: Sparkles,
    title: 'Work & Unwind',
    text: 'High-speed fiber internet, ergonomic setups, and acoustically isolated interiors built for maximum productivity.',
  },
  {
    icon: Wine,
    title: 'Restful Details',
    text: 'Hypoallergenic luxury bedding, blackout curtains, and artisanal bath products selected for deep relaxation.',
  },
]

export function Experience() {
  return (
    <section
      id="experience"
      className="grain relative scroll-mt-24 border-y border-border/60 bg-secondary/30"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-16 max-w-2xl text-center md:mb-20"
        >
          <p className="text-[11px] uppercase tracking-[0.4em] text-primary">
            The Lumina Standard
          </p>
          <h2 className="mt-4 font-serif text-4xl text-balance text-foreground md:text-6xl">
            The soul of a home, the polish of a hotel
          </h2>
        </motion.div>

        <div className="grid gap-px overflow-hidden border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group bg-card p-8 transition-colors duration-500 hover:bg-secondary md:p-10"
            >
              <pillar.icon
                className="size-7 text-primary transition-transform duration-500 group-hover:-translate-y-1"
                strokeWidth={1.5}
              />
              <h3 className="mt-6 font-serif text-xl text-foreground md:text-2xl">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {pillar.text}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-16 grid gap-10 text-center sm:grid-cols-3 md:mt-24"
        >
          {[
            { value: '12', label: 'Residences worldwide' },
            { value: '4.8', label: 'Average guest rating' },
            { value: '15 mins', label: 'Average response time' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-5xl text-primary md:text-6xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
