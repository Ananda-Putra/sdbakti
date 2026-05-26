'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Play, Users, Star, Trophy, GraduationCap } from 'lucide-react'

const Hero = () => {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Kolom Kiri - Teks */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-sm text-blue-400">#SekolahUnggulan</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-gradient">Membangun Generasi</span>
              <br />
              <span className="text-gradient-blue">Cerdas & Berakhlak</span>
            </h1>
            
            <p className="text-gray-400 text-lg mb-8">
              SD Bakti menyediakan pendidikan berkualitas dengan kurikulum terpadu, 
              fasilitas modern, dan tenaga pendidik profesional.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToContact}
                className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full text-white font-semibold transition-all duration-200 hover:scale-105 shadow-lg shadow-blue-500/25 flex items-center gap-2"
              >
                Daftar Sekarang <ArrowRight className="w-4 h-4" />
              </button>
              <button className="border border-gray-600 hover:border-blue-500 px-8 py-3 rounded-full text-gray-300 hover:text-white transition-all duration-200 flex items-center gap-2">
                <Play className="w-4 h-4" /> Virtual Tour
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12">
              <div>
                <div className="text-2xl font-bold text-blue-400">500+</div>
                <div className="text-sm text-gray-500">Siswa Aktif</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">30+</div>
                <div className="text-sm text-gray-500">Guru Profesional</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">15+</div>
                <div className="text-sm text-gray-500">Prestasi Nasional</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-2">
              <div className="bg-[#11151E] rounded-xl p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <GraduationCap className="w-12 h-12 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold text-white">Pendidikan Berkualitas</h3>
                <p className="text-gray-400 text-sm mt-2">Membentuk karakter unggul sejak dini</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero