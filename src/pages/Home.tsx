import { useEffect } from 'react'
import { useSeo } from '../lib/seo'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { WhatsAppButton } from '../components/layout/WhatsAppButton'
import { Hero } from '../components/sections/Hero'
import { Portfolio } from '../components/sections/Portfolio'
import { Services } from '../components/sections/Services'
import { Benefits } from '../components/sections/Benefits'
import { Process } from '../components/sections/Process'
import { About } from '../components/sections/About'
import { CTA } from '../components/sections/CTA'
import { Contact } from '../components/sections/Contact'
import { Offer } from '../components/sections/Offer'
import { FAQ } from '../components/sections/FAQ'
import { QRMenuDemo } from '../components/sections/QRMenuDemo'

export default function Home() {
  useSeo({
    title: 'Vantage Web | Diseño y Desarrollo de Páginas Web',
    description:
      'En Vantage Web diseñamos páginas web modernas, landing pages y menús digitales QR para restaurantes y negocios. Impulsa tu presencia digital.',
    path: '/',
  })

  useEffect(() => {
    // Al volver desde una demo con un ancla (p. ej. /#disenos), desplaza a esa sección.
    const id = location.hash.slice(1)
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-ink">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Portfolio />
        <Services />
        <Benefits />
        <Process />
        <Offer />
        <QRMenuDemo />
        <About />
        <FAQ />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
