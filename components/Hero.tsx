'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const clients = [
  { name: 'Omax A.Ş', category: 'Teknoloji', work: 'Web Site Kurulumları' },
  { name: 'Seranit A.Ş', category: 'Üretim', work: 'Fotoğraf ve Video Üretimi' },
  { name: 'May Grup A.Ş', category: 'Pazarlama', work: 'Dijital Pazarlama & Reklam' },
  { name: 'Yılmaz İnşaat A.Ş', category: 'İnşaat', work: 'Web Site Kurulumu' },
]

const services = [
  'Marka Kimliği & Tasarım',
  'Sosyal Medya Üretimi', 
  'Fotoğraf & Video Üretimi',
  'Web Tasarım & Geliştirme',
  'Reklam & Danışmanlık',
  'Dijital Pazarlama',
  'E-ticaret Çözümleri',
  'Kurumsal Kimlik'
]

export default function Hero() {
  const [currentClientIndex, setCurrentClientIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentClientIndex((prev) => (prev + 1) % clients.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])


  const openAIModal = () => {
    const aiElement = document.getElementById('ai-consultancy')
    aiElement?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20 lg:pt-32">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-luxury-white/20 to-luxury-white z-10" />
        <div className="w-full h-full bg-gradient-to-br from-gray-100 to-white" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-7xl mx-auto mt-8 sm:mt-12 lg:mt-16">
        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            textShadow: [
              '0 0 40px rgba(203, 178, 106, 0.6), 0 0 80px rgba(203, 178, 106, 0.4), 0 0 120px rgba(203, 178, 106, 0.2)',
              '0 0 50px rgba(203, 178, 106, 0.8), 0 0 100px rgba(203, 178, 106, 0.6), 0 0 150px rgba(203, 178, 106, 0.4)',
              '0 0 40px rgba(203, 178, 106, 0.6), 0 0 80px rgba(203, 178, 106, 0.4), 0 0 120px rgba(203, 178, 106, 0.2)'
            ]
          }}
          transition={{ 
            duration: 1, 
            delay: 0.2,
            textShadow: {
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut'
            }
          }}
          className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl tracking-widest mb-2 sm:mb-4 relative"
          style={{ 
            letterSpacing: '0.15em',
            WebkitTextStroke: '1px rgba(203, 178, 106, 0.8)',
            background: 'linear-gradient(45deg, #CBB26A, #D4C4A8, #CBB26A)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          LUXERRAM
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-inter text-lg sm:text-xl md:text-2xl lg:text-3xl text-luxury-black/80 mb-4 sm:mb-6 tracking-wide px-4"
        >
          Çalıştığımız Markalar & Yaptığımız İşler
        </motion.p>

        {/* Client Showcase */}
        <div className="mb-12">
          <motion.div
            key={currentClientIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="bg-luxury-gold/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 md:p-12 shadow-2xl border border-luxury-gold/30 mx-4"
          >
            <div className="text-luxury-gold text-sm uppercase tracking-wider mb-4">
              {clients[currentClientIndex].category}
            </div>
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl mb-4 text-luxury-black">
              {clients[currentClientIndex].name}
            </h2>
            <p className="text-lg sm:text-xl text-luxury-black/70 mb-6">
              {clients[currentClientIndex].work}
            </p>
            <div className="flex justify-center">
              <div className="w-16 h-1 bg-luxury-gold rounded-full"></div>
            </div>
          </motion.div>
        </div>

        {/* Services Scroll */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mb-4 sm:mb-6"
        >
          <h3 className="font-inter text-xl sm:text-2xl md:text-3xl text-luxury-black/80 mb-4 sm:mb-6 px-4">
            Neler Yapıyoruz?
          </h3>
          <div className="overflow-hidden">
            <motion.div
              animate={{ x: [0, -100 * services.length] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="flex space-x-8"
            >
              {[...services, ...services].map((service, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 bg-luxury-gold/10 text-luxury-black px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium whitespace-nowrap text-sm sm:text-base"
                >
                  {service}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex justify-center items-center mt-8 sm:mt-12"
        >
          <button onClick={openAIModal} className="btn-secondary">
            Hemen Başlayalım
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 border-2 border-luxury-gold rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-luxury-gold rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  )
}