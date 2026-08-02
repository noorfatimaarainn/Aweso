'use client'

import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { cn } from '@/lib/utils'

const testimonials = [
  {
    quote:
      'The Aurora felt like the city was performing just for us. We cancelled two dinner reservations just to stay in and watch the skyline.',
    name: 'Camille & Jordan Reyes',
    stay: 'The Aurora Penthouse, New York',
  },
  {
    quote:
      'I have stayed in hotels that cost three times as much and felt half as considered. The garden terrace at The Emerald is pure therapy.',
    name: 'Priya Nair',
    stay: 'The Emerald Garden Suite, London',
  },
  {
    quote:
      'That black stone bathtub at blue hour should be illegal. The Vela is the most cinematic room I have ever slept in.',
    name: 'Marcus Tan',
    stay: 'The Vela Sky Loft, Tokyo',
  },
  {
    quote:
      'Every object in The Atelier feels chosen, not bought. We spent our mornings reading in the boucle chairs and our evenings in Le Marais.',
    name: 'Sofia Laurent',
    stay: 'The Atelier Residence, Paris',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const go = useCallback(
    (dir: number) => {
      setDirection(dir)
      setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length)
    },
    []
  )

  useEffect(() => {
    const timer = setInterval(() => go(1), 7000)
    return () => clearInterval(timer)
  }, [go])

  const t = testimonials[index]

  return (
    <section id="stories" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-24 md:px-8 md:py-36">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <p className="text-[11px] uppercase tracking-[0.4em] text-primary">
          Guest Stories
        </p>
        <h2 className="mt-4 font-serif text-4xl text-balance text-foreground md:text-6xl">
          Nights worth retelling
        </h2>
      </motion.div>

      <div className="relative mt-16 md:mt-20">
        <Quote
          className="absolute -top-6 left-1/2 size-12 -translate-x-1/2 text-primary/25"
          strokeWidth={1}
          aria-hidden
        />

        <div className="relative min-h-[220px] md:min-h-[190px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -48 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <blockquote className="mx-auto max-w-3xl font-serif text-2xl italic leading-relaxed text-balance text-foreground md:text-3xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8">
                <div className="flex items-center justify-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mt-3 text-sm uppercase tracking-[0.2em] text-foreground">
                  {t.name}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{t.stay}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="border border-border p-3 text-muted-foreground transition-all hover:border-primary hover:text-primary"
          >
            <ChevronLeft className="size-4" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setDirection(i > index ? 1 : -1)
                  setIndex(i)
                }}
                aria-label={`Go to testimonial ${i + 1}`}
                className={cn(
                  'h-px w-8 transition-all duration-300',
                  i === index ? 'bg-primary' : 'bg-border hover:bg-muted-foreground'
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="border border-border p-3 text-muted-foreground transition-all hover:border-primary hover:text-primary"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
