'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

type TabType = 'all' | 'academic' | 'nonAcademic'

const Gallery = () => {
  const [activeTab, setActiveTab] = useState<TabType>('all')
  
  const galleries = {
    all: [
      { 
        image: '/images/study.jpg',
        title: 'Kegiatan Belajar', 
        desc: 'Suasana kelas yang interaktif dan menyenangkan',
        category: 'academic'
      },
      { 
        image: '/images/prestasi.jpeg',
        title: 'Prestasi', 
        desc: 'Penghargaan lomba tingkat kota dan provinsi',
        category: 'academic'
      },
      { 
        image: '/images/pentas.jpg',
        title: 'Pentas Seni', 
        desc: 'Pertunjukan seni tahunan yang meriah',
        category: 'nonAcademic'
      },
      { 
        image: '/images/outbound.jpg',
        title: 'Outbound', 
        desc: 'Kegiatan petualangan di alam terbuka',
        category: 'nonAcademic'
      },
      { 
        image: '/images/bakti-sosial.jpg',
        title: 'Bakti Sosial', 
        desc: 'Kegiatan peduli sesama dan lingkungan',
        category: 'nonAcademic'
      },
      { 
        image: '/images/olahraga.jpeg',
        title: 'Olahraga', 
        desc: 'Kompetisi antar sekolah yang seru',
        category: 'nonAcademic'
      },
    ],
    academic: [
      { 
        image: '/images/study.jpg',
        title: 'Kegiatan Belajar', 
        desc: 'Suasana kelas yang interaktif dan menyenangkan'
      },
      { 
        image: '/images/prestasi.jpeg',
        title: 'Prestasi', 
        desc: 'Penghargaan lomba tingkat kota dan provinsi'
      },
    ],
    nonAcademic: [
      { 
        image: '/images/pentas.jpg',
        title: 'Pentas Seni', 
        desc: 'Pertunjukan seni tahunan yang meriah'
      },
      { 
        image: '/images/outbound.jpg',
        title: 'Outbound', 
        desc: 'Kegiatan petualangan di alam terbuka'
      },
      { 
        image: '/images/bakti-sosial.jpg',
        title: 'Bakti Sosial', 
        desc: 'Kegiatan peduli sesama dan lingkungan'
      },
      { 
        image: '/images/olahraga.jpeg',
        title: 'Olahraga', 
        desc: 'Kompetisi antar sekolah yang seru'
      },
    ]
  }

  // Filter berdasarkan tab
  const getCurrentGallery = () => {
    if (activeTab === 'all') {
      return galleries.all
    }
    return galleries[activeTab]
  }

  const currentGallery = getCurrentGallery()

  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 mb-4">
            <span className="text-sm text-blue-400">#GaleriKegiatan</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-gradient">Momen Terbaik Kami</span>
          </h2>
          
          {/* Tabs */}
          <div className="flex justify-center gap-4 mt-6 flex-wrap">
            {[
              { id: 'all' as TabType, label: 'Semua Kegiatan' },
              { id: 'academic' as TabType, label: 'Akademik' },
              { id: 'nonAcademic' as TabType, label: 'Non-Akademik' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2 rounded-full transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentGallery.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-card rounded-xl overflow-hidden group cursor-pointer transition-all duration-300"
            >
              <div className="h-56 overflow-hidden relative">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-white text-lg mb-1">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery