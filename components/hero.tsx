'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '60%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      ref={ref}
      id="top"
      className="grain relative flex h-svh min-h-[560px] items-end overflow-hidden"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <Image
          src="/suites/aurora-1.png"
          alt="The Aurora Penthouse living room overlooking the city skyline at dusk"
          fill
          priority
          className="scale-110 object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-background/45" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 md:px-8 md:pb-32"
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mb-5 text-[11px] uppercase tracking-[0.4em] text-primary"
        >
          Boutique Homestays &middot; Est. 2019
        </motion.p>

        <h1 className="max-w-4xl font-serif text-5xl leading-[1.05] text-balance text-foreground md:text-7xl lg:text-8xl">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="block"
          >
            Stay somewhere
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="block italic text-primary"
          >
            worth remembering
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-foreground/80 md:text-lg"
        >
          A curated collection of design-led residences across four cities —
          each one pairing the soul of a private home with the polish of a
          five-star stay.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#suites"
            className="bg-primary px-8 py-4 text-xs uppercase tracking-[0.25em] text-primary-foreground transition-all hover:bg-foreground"
          >
            Explore the Suites
          </a>
          <a
            href="#experience"
            className="border border-foreground/30 px-8 py-4 text-xs uppercase tracking-[0.25em] text-foreground transition-all hover:border-primary hover:text-primary"
          >
            Our Philosophy
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#suites"
        aria-label="Scroll to suites"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 right-5 z-10 hidden text-foreground/60 transition-colors hover:text-primary md:right-8 md:block"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="block"
        >
          <ArrowDown className="size-5" />
        </motion.span>
      </motion.a>
    </section>
  )
}
