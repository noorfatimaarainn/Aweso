'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarDays, Check, Users } from 'lucide-react'
import { suites } from '@/lib/suites'
import { buildWhatsAppUrl } from '@/lib/contact'
import { cn } from '@/lib/utils'

function formatDate(d: Date) {
  return d.toISOString().split('T')[0]
}

export function BookingSection() {
  const today = useMemo(() => new Date(), [])
  const defaultIn = useMemo(() => {
    const d = new Date(today)
    d.setDate(d.getDate() + 14)
    return formatDate(d)
  }, [today])
  const defaultOut = useMemo(() => {
    const d = new Date(today)
    d.setDate(d.getDate() + 18)
    return formatDate(d)
  }, [today])

  const [suiteId, setSuiteId] = useState(suites[0].id)
  const [checkIn, setCheckIn] = useState(defaultIn)
  const [checkOut, setCheckOut] = useState(defaultOut)
  const [guests, setGuests] = useState(2)
  const [submitted, setSubmitted] = useState(false)

  const suite = suites.find((s) => s.id === suiteId) ?? suites[0]

  const nights = useMemo(() => {
    const start = new Date(checkIn).getTime()
    const end = new Date(checkOut).getTime()
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24))
    return Number.isFinite(diff) && diff > 0 ? diff : 0
  }, [checkIn, checkOut])

  const total = nights * suite.price

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (nights <= 0) return

    const message = [
      'Hello Lumina Homestays, I would like to request a reservation.',
      '',
      `Residence: ${suite.name} (${suite.location})`,
      `Check-in: ${checkIn}`,
      `Check-out: ${checkOut}`,
      `Nights: ${nights}`,
      `Guests: ${guests}`,
      `Estimated total: $${total.toLocaleString()}`,
      '',
      'Please confirm availability. Thank you.',
    ].join('\n')

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <section
      id="booking"
      className="grain relative scroll-mt-24 border-y border-border/60 bg-secondary/30"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 md:py-36 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[11px] uppercase tracking-[0.4em] text-primary">
            Reserve Your Stay
          </p>
          <h2 className="mt-4 font-serif text-4xl text-balance text-foreground md:text-6xl">
            Your evening starts here
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
            Tell us when, and we will have the lights dimmed, the record
            spinning, and the welcome bottle chilled. Every reservation is
            confirmed personally by our team within the hour.
          </p>

          <ul className="mt-10 flex flex-col gap-4">
            {[
              'Flexible cancellation up to 7 days before arrival',
              'Personal confirmation from our concierge team',
              'Best-rate guarantee — always book direct',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-foreground/85">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="border border-border/60 bg-card p-6 md:p-10"
        >
          {submitted ? (
            <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
              <div className="flex size-14 items-center justify-center rounded-full border border-primary/50">
                <Check className="size-6 text-primary" />
              </div>
              <h3 className="mt-6 font-serif text-3xl text-foreground">
                Request received
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Your reservation details for{' '}
                <span className="text-foreground">{suite.name}</span> have been
                sent to our concierge on WhatsApp. We will confirm your stay
                there within the hour.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-8 text-xs uppercase tracking-[0.2em] text-primary underline-offset-4 hover:underline"
              >
                Amend request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <label
                  htmlFor="suite"
                  className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-muted-foreground"
                >
                  Residence
                </label>
                <select
                  id="suite"
                  value={suiteId}
                  onChange={(e) => setSuiteId(e.target.value)}
                  className="w-full border border-input bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
                >
                  {suites.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — {s.location}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="checkin"
                    className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-muted-foreground"
                  >
                    <CalendarDays className="size-3.5" /> Check in
                  </label>
                  <input
                    id="checkin"
                    type="date"
                    value={checkIn}
                    min={formatDate(today)}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full border border-input bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary [color-scheme:dark]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout"
                    className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-muted-foreground"
                  >
                    <CalendarDays className="size-3.5" /> Check out
                  </label>
                  <input
                    id="checkout"
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full border border-input bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary [color-scheme:dark]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="guests"
                  className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-muted-foreground"
                >
                  <Users className="size-3.5" /> Guests
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setGuests(n)}
                      className={cn(
                        'flex-1 border py-3 text-sm transition-all',
                        guests === n
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-input text-muted-foreground hover:border-muted-foreground'
                      )}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-border/60 pt-6 sm:items-end sm:justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    Estimated total
                  </p>
                  <p className="mt-1 font-serif text-2xl text-foreground sm:text-3xl">
                    {nights > 0 ? `$${total.toLocaleString()}` : '—'}
                    <span className="ml-2 text-sm text-muted-foreground">
                      {nights > 0 && `for ${nights} night${nights > 1 ? 's' : ''}`}
                    </span>
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={nights <= 0}
                  className="flex w-full items-center justify-center gap-2 bg-primary px-7 py-4 text-xs uppercase tracking-[0.25em] text-primary-foreground transition-all hover:bg-foreground disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
                >
                  Request stay
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
