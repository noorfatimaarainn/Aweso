'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Bath, BedDouble, MapPin, Star, Users } from 'lucide-react'
import { suites, type Suite } from '@/lib/suites'
import { cn } from '@/lib/utils'

function SuiteCard({ suite, index }: { suite: Suite; index: number }) {
  const [activeImage, setActiveImage] = useState(0)
  const reversed = index % 2 === 1

  return (
    <motion.article
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group grid items-center gap-8 md:gap-12 lg:grid-cols-2',
        reversed && 'lg:[&>*:first-child]:order-2'
      )}
    >
      <div className="relative">
        <div className="relative aspect-[4/3] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              <Image
                src={suite.images[activeImage]}
                alt={`${suite.name} — ${activeImage === 0 ? 'living area' : 'bedroom'}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
          <div className="absolute left-4 top-4 border border-foreground/20 bg-background/60 px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-foreground backdrop-blur-sm">
            {suite.mood}
          </div>
        </div>

        <div className="mt-3 flex gap-3">
          {suite.images.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => setActiveImage(i)}
              aria-label={`View image ${i + 1} of ${suite.name}`}
              className={cn(
                'relative h-16 w-24 overflow-hidden border transition-all',
                activeImage === i
                  ? 'border-primary'
                  : 'border-border/60 opacity-50 hover:opacity-90'
              )}
            >
              <Image
                src={img}
                alt=""
                fill
                className="object-cover"
                sizes="96px"
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-primary">
          <MapPin className="size-3.5" />
          {suite.location}
        </div>

        <h3 className="mt-4 font-serif text-3xl text-balance text-foreground md:text-5xl">
          {suite.name}
        </h3>
        <p className="mt-2 font-serif text-lg italic text-muted-foreground">
          {suite.tagline}
        </p>

        <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
          {suite.description}
        </p>

        <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-sm text-foreground/80">
          <div className="flex items-center gap-2">
            <Users className="size-4 text-primary" />
            <span>{suite.guests} guests</span>
          </div>
          <div className="flex items-center gap-2">
            <BedDouble className="size-4 text-primary" />
            <span>
              {suite.bedrooms} bedroom{suite.bedrooms > 1 ? 's' : ''}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Bath className="size-4 text-primary" />
            <span>
              {suite.baths} bath{suite.baths > 1 ? 's' : ''}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="size-4 fill-primary text-primary" />
            <span>
              {suite.rating} ({suite.reviews} reviews)
            </span>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6">
          <p className="text-foreground">
            <span className="font-serif text-3xl">${suite.price}</span>
            <span className="ml-1 text-sm text-muted-foreground">/ night</span>
          </p>
          <a
            href="#booking"
            className="flex items-center gap-2 border border-primary/60 px-6 py-3 text-xs uppercase tracking-[0.2em] text-primary transition-all hover:bg-primary hover:text-primary-foreground"
          >
            Reserve this suite
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export function SuitesShowcase() {
  return (
    <section id="suites" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-8 md:py-36">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16 flex flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="text-[11px] uppercase tracking-[0.4em] text-primary">
            The Collection
          </p>
          <h2 className="mt-4 max-w-xl font-serif text-4xl text-balance text-foreground md:text-6xl">
            Four residences, four moods
          </h2>
        </div>
        <p className="max-w-sm leading-relaxed text-muted-foreground">
          Every Lumina residence is chosen, styled, and maintained by our own
          team — never listed, never outsourced.
        </p>
      </motion.div>

      <div className="flex flex-col gap-24 md:gap-36">
        {suites.map((suite, i) => (
          <SuiteCard key={suite.id} suite={suite} index={i} />
        ))}
      </div>
    </section>
  )
}
