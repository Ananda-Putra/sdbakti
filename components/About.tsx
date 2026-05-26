'use client'

import { motion } from 'framer-motion'
import { Target, CheckCircle, Award, Users, BookOpen, Palette } from 'lucide-react'

const About = () => {
  const stats = [
    { icon: Award, title: 'Akkreditasi A', desc: 'Terakreditasi Unggul', color: 'text-yellow-500' },
    { icon: Users, title: 'Guru Berkualitas', desc: 'Bersertifikasi Profesional', color: 'text-blue-500' },
    { icon: BookOpen, title: 'Kurikulum Terpadu', desc: 'Nasional + Karakter', color: 'text-green-500' },
    { icon: Palette, title: 'Ekstrakurikuler', desc: '20+ Pilihan Kegiatan', color: 'text-purple-500' },
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 mb-4">
            <span className="text-sm text-blue-400">#TentangKami</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-gradient">Tentang SD Bakti</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Berdiri sejak 2005, SD Bakti telah menjadi mitra terpercaya orang tua dalam 
            membentuk generasi penerus bangsa yang cerdas dan berakhlak mulia.
          </p>
        </motion.div>

        {/* 2 Kolom yang SEJAJAR (equal height) */}
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Kolom Kiri - Visi & Misi (full height) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col h-full"
          >
            <div className="bg-card rounded-xl p-6 h-full flex flex-col">
              <h3 className="text-2xl font-semibold text-white flex items-center gap-2 border-l-4 border-blue-500 pl-4 mb-6">
                <Target className="w-6 h-6 text-blue-500" />
                Visi & Misi Kami
              </h3>
              
              {/* Visi */}
              <div className="mb-6">
                <h4 className="text-xl font-semibold text-blue-400 mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Visi
                </h4>
                <p className="text-gray-300 leading-relaxed">
                  Menjadi sekolah dasar unggul yang mencetak generasi beriman, berilmu, 
                  dan berprestasi di tingkat nasional.
                </p>
              </div>
              
              {/* Misi */}
              <div>
                <h4 className="text-xl font-semibold text-blue-400 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Misi
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">Menyelenggarakan pembelajaran aktif, kreatif, dan menyenangkan</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">Mengembangkan potensi akademik dan non-akademik siswa</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">Menanamkan nilai-nilai karakter dan akhlak mulia</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">Memanfaatkan teknologi dalam proses pembelajaran</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Kolom Kanan - Stats Grid (sejajar dengan Visi Misi) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="h-full"
          >
            <div className="bg-card rounded-xl p-6 h-full">
              <h3 className="text-2xl font-semibold text-white flex items-center gap-2 border-l-4 border-blue-500 pl-4 mb-6">
                Keunggulan Kami
              </h3>
              <div className="grid grid-cols-2 gap-5">
                {stats.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="text-center p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 group"
                  >
                    <div className="w-14 h-14 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-500/20 transition-all">
                      <item.icon className={`w-7 h-7 ${item.color} group-hover:scale-110 transition-transform`} />
                    </div>
                    <h4 className="font-semibold text-white text-base mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About