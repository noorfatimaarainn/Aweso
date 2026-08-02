'use client'

import { motion } from 'framer-motion'

const items = [
  'High-Speed Fiber Wi-Fi',
  'Keyless Smart Entry',
  'Zero Service Fees',
  'Flexible Check-In',
  'Private & Personal',
  'Air Conditioned Suites',
]

export function Marquee() {
  const row = [...items, ...items]

  return (
    <div className="overflow-hidden border-y border-border/60 bg-secondary/40 py-5">
      <div className="marquee-track flex w-max items-center">
        {row.map((item, i) => (
          <motion.span
            key={`${item}-${i}`}
            className="flex items-center whitespace-nowrap"
          >
            <span className="px-8 font-serif text-lg italic text-muted-foreground md:text-xl">
              {item}
            </span>
            <span className="size-1.5 rotate-45 bg-primary/70" aria-hidden />
          </motion.span>
        ))}
      </div>
    </div>
  )
}
