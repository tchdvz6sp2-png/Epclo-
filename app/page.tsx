'use client'

import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import HorizontalGallery from '@/components/HorizontalGallery'
import ProcessTimeline from '@/components/ProcessTimeline'
import Showroom from '@/components/Showroom'
import ContactForm from '@/components/ContactForm'

export default function Home() {
  return (
    <main className="min-h-screen bg-anthracite">
      <Navigation />
      
      <section id="hero">
        <HeroSection />
      </section>

      <section id="portfolio">
        <HorizontalGallery />
      </section>

      <section id="process">
        <ProcessTimeline />
      </section>

      <section id="showroom">
        <Showroom />
      </section>

      <section id="contact">
        <ContactForm />
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-white/10">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-amber">EPCLO</h3>
              <p className="text-gray-400 text-sm">
                Luxusní nábytek z masivního dřeva a epoxidové pryskyřice.
                Každý kus je uměleckým dílem.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Kontakt</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Email: info@epclo.cz</p>
                <p>Telefon: +420 123 456 789</p>
                <p>Adresa: Praha, Česká republika</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Sledujte nás</h4>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-amber transition-colors duration-300">
                  Instagram
                </a>
                <a href="#" className="text-gray-400 hover:text-amber transition-colors duration-300">
                  Facebook
                </a>
                <a href="#" className="text-gray-400 hover:text-amber transition-colors duration-300">
                  Pinterest
                </a>
              </div>
            </div>
          </div>
          <div className="text-center text-sm text-gray-500 pt-8 border-t border-white/5">
            <p>&copy; 2024 EPCLO. Všechna práva vyhrazena.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
