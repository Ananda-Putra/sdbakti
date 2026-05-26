'use client'

import { motion } from 'framer-motion'
import { User, UserCircle, Users } from 'lucide-react'

const Teachers = () => {
  const teachers = [
    { name: 'Dra. Hj. Siti Aminah', role: 'Kepala Sekolah', subject: 'Pendidikan Karakter', icon: UserCircle },
    { name: 'Dr. Ahmad Fauzi, M.Pd', role: 'Wakil Kepala', subject: 'Kurikulum', icon: User },
    { name: 'Sri Mulyani, S.Pd', role: 'Guru Kelas', subject: 'Matematika & IPA', icon: User },
    { name: 'Budi Santoso, S.Pd', role: 'Guru Kelas', subject: 'Bahasa Indonesia', icon: User },
    { name: 'Dewi Lestari, S.Pd', role: 'Guru Ekstra', subject: 'Seni Tari', icon: UserCircle },
    { name: 'Rizky Hidayat, S.Pd', role: 'Guru Olahraga', subject: 'Penjasorkes', icon: Users },
  ]

  return (
    <section id="teachers" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0F14]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 mb-4">
            <span className="text-sm text-blue-400">#TenagaPendidik</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-gradient">Guru Profesional</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Didukung oleh tenaga pendidik berpengalaman dan bersertifikasi
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachers.map((teacher, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-card rounded-xl p-6 text-center transition-all duration-300"
            >
              <teacher.icon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white">{teacher.name}</h3>
              <p className="text-blue-400 text-sm mt-1">{teacher.role}</p>
              <p className="text-gray-500 text-xs mt-2">{teacher.subject}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Teachers