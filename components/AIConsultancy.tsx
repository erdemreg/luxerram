'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FaRobot } from 'react-icons/fa'


export default function AIConsultancy() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    sector: '',
    goal: '',
    budget: '',
    problem: '',
  })
  

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Form verilerini WhatsApp mesajına dönüştür
    const message = `Merhaba, firma analizi için başvuru yapmak istiyorum.

📋 Başvuru Bilgileri:
👤 Ad Soyad: ${formData.name}
📧 E-posta: ${formData.email}
📞 Telefon: ${formData.phone}
🏢 Şirket: ${formData.company}
🏭 Sektör: ${formData.sector}
💰 Mevcut Aylık Bütçe: ${formData.budget} TL
🎯 Ana Hedef: ${formData.goal}
⚠️ Ana Zorluk: ${formData.problem}

Detaylı analiz için görüşme yapmak istiyorum.`

    // WhatsApp URL'sini oluştur
    const whatsappUrl = `https://wa.me/905411632505?text=${encodeURIComponent(message)}`
    
    // WhatsApp'ı yeni sekmede aç
    window.open(whatsappUrl, '_blank')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }


  return (
    <section ref={ref} className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white" id="ai-consultancy">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="p-4 sm:p-6 bg-luxury-gold/10 rounded-full">
              <FaRobot size={40} className="sm:w-12 sm:h-12 text-luxury-gold" />
            </div>
          </div>
          <h2 className="section-title">FİRMA ANALİZİ</h2>
          <p className="section-subtitle">
            Uzman ekibimiz firmanızı detaylı analiz eder ve size özel stratejik öneriler sunar. Profesyonel danışmanlık hizmetimizle işinizi bir üst seviyeye taşıyın.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="luxury-card p-4 sm:p-6 md:p-8 lg:p-12"
        >
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-xs sm:text-sm uppercase tracking-wider text-luxury-black/70 mb-2">
                    Adınız *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input-luxury"
                    placeholder="Ad Soyad"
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
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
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

                <div>
                  <label className="block text-xs sm:text-sm uppercase tracking-wider text-luxury-black/70 mb-2">
                    Sektör *
                  </label>
                  <select
                    name="sector"
                    value={formData.sector}
                    onChange={handleChange}
                    required
                    className="input-luxury"
                  >
                    <option value="">Sektör Seçin</option>
                    <option value="fashion">Moda & Lüks Ürünler</option>
                    <option value="realestate">Emlak</option>
                    <option value="hospitality">Otelcilik & Turizm</option>
                    <option value="automotive">Otomotiv</option>
                    <option value="food">Yiyecek & İçecek</option>
                    <option value="beauty">Güzellik & Wellness</option>
                    <option value="technology">Teknoloji</option>
                    <option value="finance">Finans & Profesyonel Hizmetler</option>
                    <option value="retail">Perakende</option>
                    <option value="other">Diğer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm uppercase tracking-wider text-luxury-black/70 mb-2">
                    Mevcut Aylık Bütçe (TL) *
                  </label>
                  <input
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    required
                    className="input-luxury"
                    placeholder="örn: 50,000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm uppercase tracking-wider text-luxury-black/70 mb-2">
                  Ana Hedef *
                </label>
                <input
                  type="text"
                  name="goal"
                  value={formData.goal}
                  onChange={handleChange}
                  required
                  className="input-luxury"
                  placeholder="örn: Marka bilinirliğini artırma, Potansiyel müşteri üretme, Yeni ürün lansmanı"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm uppercase tracking-wider text-luxury-black/70 mb-2">
                  Ana Zorluk *
                </label>
                <textarea
                  name="problem"
                  value={formData.problem}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="input-luxury resize-none"
                  placeholder="Ana pazarlama veya marka kimliği zorluğunuzu açıklayın..."
                />
              </div>


              <button
                type="submit"
                className="btn-primary w-full flex items-center justify-center gap-3"
              >
                Stratejik Öneriler Al
              </button>

              <p className="text-xs sm:text-sm text-center text-luxury-black/50">
                Bilgileriniz gizlidir ve sadece size kişiselleştirilmiş danışmanlık sağlamak için kullanılacaktır.
              </p>
            </form>
        </motion.div>
      </div>
    </section>
  )
}

