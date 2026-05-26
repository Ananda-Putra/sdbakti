'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const Services = () => {
  const facilities = [
    { image: '/images/kelas.jpg', title: 'Ruang Kelas Modern', desc: 'Dilengkapi AC, proyektor, dan fasilitas multimedia interaktif' },
    { image: '/images/perpus.jpg', title: 'Perpustakaan', desc: 'Koleksi buku lengkap dengan akses e-library' },
    { image: '/images/lab.jpg', title: 'Laboratorium', desc: 'Lab sains dan komputer dengan peralatan terkini' },
    { image: '/images/lapangan.jfif', title: 'Lapangan Olahraga', desc: 'Futsal, basket, dan area bermain yang aman' },
    { image: '/images/seni.jpeg', title: 'Ruang Kesenian', desc: 'Studio musik, tari, dan ruang seni rupa' },
    { image: '/images/kantin.jpg', title: 'Kantin MBG', desc: 'Menu bergizi dengan standar kebersihan tinggi' },
  ]

  return (
    <section id="services" className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0F14]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-3 py-1.5 md:px-4 md:py-2 mb-4">
            <span className="text-xs md:text-sm text-blue-400">#FasilitasKami</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
            <span className="text-gradient">Fasilitas Unggulan</span>
          </h2>
          <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto px-4">
            Berbagai fasilitas modern untuk mendukung proses belajar mengajar
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {facilities.map((facility, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-card rounded-xl overflow-hidden transition-all duration-300 cursor-pointer group"
            >
              <div className="h-40 md:h-48 overflow-hidden relative">
                <Image
                  src={facility.image}
                  alt={facility.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4 md:p-5">
                <h3 className="text-base md:text-xl font-semibold text-white mb-1 md:mb-2">{facility.title}</h3>
                <p className="text-xs md:text-sm text-gray-400 line-clamp-2">{facility.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services