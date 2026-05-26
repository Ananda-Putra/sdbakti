import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Mengizinkan akses dari IP jaringan lokal (hilangkan peringatan)
  allowedDevOrigins: ['192.168.248.1', 'localhost', '*.local-ip.com'],
  
  // Mode strict React (deteksi potensi masalah)
  reactStrictMode: true,
  
  // Jika perlu mengizinkan semua akses jaringan (hati-hati!)
  // allowedDevOrigins: ['*'],
}

export default nextConfig