import { ArrowUpRight } from 'lucide-react'
import { SOCIALS } from '@/lib/contact'
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from '@/components/brand-icons'

const socials = [
  { label: 'Instagram', href: SOCIALS.instagram, icon: InstagramIcon },
  { label: 'Facebook', href: SOCIALS.facebook, icon: FacebookIcon },
  { label: 'WhatsApp', href: SOCIALS.whatsapp, icon: WhatsAppIcon },
]

const columns = [
  {
    title: 'Residences',
    links: ['The Aurora Penthouse', 'The Emerald Garden Suite', 'The Vela Sky Loft', 'The Atelier Residence'],
  },
  {
    title: 'Company',
    links: ['Our Story', 'Journal', 'Careers', 'Press'],
  },
  {
    title: 'Support',
    links: ['Contact Concierge', 'House Rules', 'Cancellation Policy', 'FAQ'],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-baseline gap-2">
              <span className="font-serif text-2xl tracking-wide text-foreground">
                Lumina
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-primary">
                Homestays
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A curated collection of design-led residences in New York, London,
              Tokyo, and Paris. Stay somewhere worth remembering.
            </p>
            <a
              href="#booking"
              className="mt-7 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-primary transition-colors hover:text-foreground"
            >
              concierge@luminahomestays.com
              <ArrowUpRight className="size-3.5" />
            </a>

            <div className="mt-8 flex items-center gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Lumina Homestays on ${label}`}
                  className="flex size-10 items-center justify-center border border-border/60 text-muted-foreground transition-all hover:border-primary hover:text-primary"
                >
                  <Icon className="size-4" />
                  <span className="sr-only">{label}</span>
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                {col.title}
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="text-sm text-foreground/75 transition-colors hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 text-xs text-muted-foreground md:flex-row">
          <p>&copy; {new Date().getFullYear()} Lumina Homestays. All rights reserved.</p>
          <p className="font-serif italic">New York &middot; London &middot; Tokyo &middot; Paris</p>
        </div>
      </div>
    </footer>
  )
}
