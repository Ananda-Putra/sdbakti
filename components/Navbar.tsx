'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href: string) => {
    const element = document.querySelector(href)
    if (element) element.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0A0C10]/95 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo dengan Gambar */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('#home')}>
            <div className="w-8 h-8 md:w-10 md:h-10 relative">
              <Image
                src="/images/mbg.png"
                alt="Logo SD Bakti"
                width={40}
                height={40}
                className="object-contain rounded-lg md:rounded-xl"
              />
            </div>
            <div>
              <h1 className="text-sm md:text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                SD BAKTI
              </h1>
              <p className="text-[10px] md:text-xs text-blue-400 hidden sm:block">Sekolah Unggulan</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {['Beranda', 'Tentang', 'Fasilitas', 'Galeri', 'Guru', 'Kontak'].map((item, idx) => {
              const href = ['#home', '#about', '#services', '#gallery', '#teachers', '#contact'][idx]
              return (
                <button key={item} onClick={() => scrollTo(href)} className="text-gray-300 hover:text-blue-400 transition-colors font-medium text-sm lg:text-base">
                  {item}
                </button>
              )
            })}
            <button onClick={() => scrollTo('#contact')} className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full text-white font-semibold transition-all text-sm">
              Daftar
            </button>
          </div>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white">
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10 bg-[#0A0C10]">
            {['Beranda', 'Tentang', 'Fasilitas', 'Galeri', 'Guru', 'Kontak'].map((item, idx) => {
              const href = ['#home', '#about', '#services', '#gallery', '#teachers', '#contact'][idx]
              return (
                <button key={item} onClick={() => scrollTo(href)} className="block w-full text-left py-3 text-gray-300 hover:text-blue-400 transition-colors">
                  {item}
                </button>
              )
            })}
            <button onClick={() => scrollTo('#contact')} className="w-full mt-3 bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-full text-white font-semibold">
              Daftar Sekarang
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar