'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const entries = [
  {
    image: '/suites/vela-2.png',
    alt: 'The Vela Sky Loft interior detail',
    tag: 'Guest Guide',
    title: 'Everything included in your stay: From high-speed fiber to keyless check-in',
    date: 'August 2026',
  },
  {
    image: '/suites/emerald-1.png',
    alt: 'Neighborhood view outside the homestay',
    tag: 'Neighborhood',
    title: 'Our local map: 5 coffee spots & quiet places to work within 3 minutes',
    date: 'July 2026',
  },
  {
    image: '/suites/atelier-1.png',
    alt: 'Clean suite layout details',
    tag: 'House Standards',
    title: 'Behind our cleaning protocol & how we prepare suites between guests',
    date: 'June 2026',
  },
]

export function Journal() {
  return (
    <section id="journal" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-8 md:py-36">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="text-[11px] uppercase tracking-[0.4em] text-primary">
            The Journal
          </p>
          <h2 className="mt-4 max-w-xl font-serif text-4xl text-balance text-foreground md:text-6xl">
            Notes from the residences
          </h2>
        </div>
        <a
          href="#journal"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-primary transition-colors hover:text-foreground"
        >
          
          <ArrowUpRight className="size-4" />
        </a>
      </motion.div>

      <div className="grid gap-10 md:grid-cols-3 md:gap-8">
        {entries.map((entry, i) => (
          <motion.article
            key={entry.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.12 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={entry.image}
                alt={entry.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-40" />
              <span className="absolute left-4 top-4 border border-foreground/20 bg-background/60 px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-foreground backdrop-blur-sm">
                {entry.tag}
              </span>
            </div>
            <p className="mt-5 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              {entry.date}
            </p>
            <h3 className="mt-2 font-serif text-xl leading-snug text-balance text-foreground transition-colors group-hover:text-primary md:text-2xl">
              {entry.title}
            </h3>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
