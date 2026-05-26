'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'

interface FormData {
  name: string
  email: string
  phone: string
  message: string
}

const Contact = () => {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const contactInfo = [
    { icon: MapPin, title: 'Alamat', detail: 'Jl. Pendidikan No. 45, Kota Bandung, Jawa Barat 40287' },
    { icon: Phone, title: 'Telepon', detail: '(022) 1234-5678' },
    { icon: Mail, title: 'Email', detail: 'info@sdbakti.sch.id' },
    { icon: Clock, title: 'Jam Operasional', detail: 'Senin - Jumat, 07:00 - 16:00 WIB' },
  ]

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 mb-4">
            <span className="text-sm text-blue-400">#HubungiKami</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-gradient">Daftar & Bergabung</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Siap memberikan pendidikan terbaik untuk putra-putri Anda? Daftarkan sekarang!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {contactInfo.map((info, idx) => (
              <div key={idx} className="bg-card rounded-xl p-5 flex items-start gap-4">
                <info.icon className="w-6 h-6 text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold text-white">{info.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">{info.detail}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-card rounded-xl p-6"
          >
            <h3 className="text-2xl font-semibold text-white mb-6">Formulir Pendaftaran</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Nama Lengkap"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#11161F] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#11161F] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Nomor Telepon"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-[#11161F] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
              <textarea
                name="message"
                placeholder="Pesan / Pertanyaan"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-[#11161F] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg text-white font-semibold transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Kirim Pendaftaran
              </button>
              {submitted && (
                <p className="text-green-400 text-sm text-center">✅ Terima kasih! Kami akan segera menghubungi Anda.</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact