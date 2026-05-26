'use client'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Gallery from '@/components/Gallery'
import Teachers from '@/components/Teachers'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0C10]">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Teachers />
      <Contact />
      <Footer />
    </main>
  )
}