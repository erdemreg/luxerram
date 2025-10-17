'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  })
  

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Form verilerini WhatsApp mesajına dönüştür
    const message = `Merhaba, iletişim formu üzerinden mesaj göndermek istiyorum.

📋 İletişim Bilgileri:
👤 Ad Soyad: ${formData.name}
📧 E-posta: ${formData.email}
📞 Telefon: ${formData.phone}
🏢 Şirket: ${formData.company}

💬 Mesaj:
${formData.message}

Detaylı görüşme yapmak istiyorum.`

    // WhatsApp URL'sini oluştur
    const whatsappUrl = `https://wa.me/905411632505?text=${encodeURIComponent(message)}`
    
    // WhatsApp'ı yeni sekmede aç
    window.open(whatsappUrl, '_blank')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section ref={ref} className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-luxury-white" id="contact">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="section-title">Birlikte Yaratıcılık Yapalım</h2>
          <p className="section-subtitle">
            Vizyonunuz hakkında konuşmaya başlayın. Onu gerçeğe dönüştürelim.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 space-y-6 sm:space-y-8"
          >
            <div>
            <h3 className="font-playfair text-2xl sm:text-3xl mb-6 sm:mb-8">İletişime Geçin</h3>
            <p className="text-luxury-black/70 leading-relaxed text-sm sm:text-base">
              Yeni bir marka lansmanı yapıyor, mevcut birini yükseltiyor veya stratejik rehberlik arıyor olun, olağanüstü çözümler üretmek için buradayız.
            </p>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-luxury-gold/10 rounded-full">
                  <FaEnvelope className="text-luxury-gold" size={20} />
                </div>
                <div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-luxury-black/50 mb-1">E-posta</div>
                  <a href="mailto:info@luxerram.com" className="link-luxury text-base sm:text-lg">
                    info@luxerram.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-luxury-gold/10 rounded-full">
                  <FaPhone className="text-luxury-gold" size={20} />
                </div>
                <div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-luxury-black/50 mb-1">Telefon</div>
                  <a href="tel:+905411632505" className="link-luxury text-base sm:text-lg">
                    +90 541 163 25 05
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-luxury-gold/10 rounded-full">
                  <FaMapMarkerAlt className="text-luxury-gold" size={20} />
                </div>
                <div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-luxury-black/50 mb-1">Konum</div>
                  <p className="text-base sm:text-lg">
                    Ankara, Turkey
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <div className="text-xs sm:text-sm uppercase tracking-wider text-luxury-black/50 mb-4">
                Takip Edin
              </div>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/luxerram"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 border border-luxury-black/20 hover:border-luxury-gold hover:bg-luxury-gold/10 transition-all flex items-center justify-center"
                >
                  <span className="sr-only">Instagram</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com/company/luxerram"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 border border-luxury-black/20 hover:border-luxury-gold hover:bg-luxury-gold/10 transition-all flex items-center justify-center"
                >
                  <span className="sr-only">LinkedIn</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="luxury-card p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-xs sm:text-sm uppercase tracking-wider text-luxury-black/70 mb-2">
                    Ad *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input-luxury"
                    placeholder="Adınız"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm uppercase tracking-wider text-luxury-black/70 mb-2">
                    E-posta *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="input-luxury"
                    placeholder="email@adresiniz.com"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm uppercase tracking-wider text-luxury-black/70 mb-2">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-luxury"
                    placeholder="+90 XXX XXX XX XX"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm uppercase tracking-wider text-luxury-black/70 mb-2">
                    Şirket
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="input-luxury"
                    placeholder="Şirket Adı"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm uppercase tracking-wider text-luxury-black/70 mb-2">
                  Mesaj *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="input-luxury resize-none"
                  placeholder="Projeniz veya sorunuz hakkında bize bilgi verin..."
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full flex items-center justify-center gap-3"
              >
                Mesaj Gönder
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

