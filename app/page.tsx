import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Marquee } from '@/components/marquee'
import { SuitesShowcase } from '@/components/suites-showcase'
import { Experience } from '@/components/experience'
import { Testimonials } from '@/components/testimonials'
import { Journal } from '@/components/journal'
import { BookingSection } from '@/components/booking-section'
import { Footer } from '@/components/footer'
import { AnimatedBackground } from '@/components/animated-background'
import { WhatsAppFloat } from '@/components/whatsapp-float'

export default function Page() {
  return (
    <main className="relative">
      <AnimatedBackground />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Marquee />
        <SuitesShowcase />
        <Experience />
        <Testimonials />
        <Journal />
        <BookingSection />
        <Footer />
      </div>
      <WhatsAppFloat />
    </main>
  )
}
