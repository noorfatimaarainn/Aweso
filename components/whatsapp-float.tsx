'use client'

import { motion } from 'framer-motion'
import { buildWhatsAppUrl } from '@/lib/contact'
import { WhatsAppIcon } from '@/components/brand-icons'

export function WhatsAppFloat() {
  const url = buildWhatsAppUrl(
    "Hello Lumina Homestays, I'd like to enquire about a reservation."
  )

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with our concierge on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      style={{
        bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))',
        right: 'calc(1.25rem + env(safe-area-inset-right, 0px))',
      }}
      className="fixed z-50 flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-black/40 transition-colors hover:bg-foreground sm:size-14"
    >
      <WhatsAppIcon className="size-6" />
      <span className="sr-only">Chat with our concierge on WhatsApp</span>
    </motion.a>
  )
}
