'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FaInstagram, FaPalette, FaCamera, FaCode, FaBullhorn } from 'react-icons/fa'

const services = [
  {
    icon: FaInstagram,
    title: 'Sosyal Medya Üretimi',
    description: 'Premium içerik üretimi, strateji ve topluluk yönetimi ile takipçileri sadık marka savunucularına dönüştürün.',
    features: ['İçerik Stratejisi', 'Görsel Üretim', 'Topluluk Yönetimi', 'Analiz & Raporlama'],
  },
  {
    icon: FaPalette,
    title: 'Marka Kimliği & Tasarım',
    description: 'Özü yakalayan, değeri ileten ve premium konumlandırma sağlayan kapsamlı marka sistemleri.',
    features: ['Marka Stratejisi', 'Görsel Kimlik', 'Marka Kılavuzu', 'Kurumsal Kimlik Tasarımı'],
  },
  {
    icon: FaCamera,
    title: 'Fotoğraf & Video Üretimi',
    description: 'Marka hikayenizi yükselten yüksek kaliteli fotoğraf ve video ile sinematik hikaye anlatımı.',
    features: ['Ticari Fotoğrafçılık', 'Video Üretimi', 'Post-Prodüksiyon', 'Yaratıcı Yönetmenlik'],
  },
  {
    icon: FaCode,
    title: 'Web Tasarım & Geliştirme',
    description: 'Dönüşüm için tasarlanmış, ölçeklenebilir ve büyüleyici lüks dijital deneyimler.',
    features: ['Özel Web Tasarım', 'Geliştirme', 'E-ticaret', 'Bakım & Destek'],
  },
  {
    icon: FaBullhorn,
    title: 'Reklam & Danışmanlık',
    description: 'Ölçülebilir büyüme ve pazar liderliği sağlayan stratejik kampanyalar ve yönetici danışmanlığı.',
    features: ['Medya Stratejisi', 'Kampanya Yönetimi', 'Pazarlama Danışmanlığı', 'Performans Analizi'],
  },
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section ref={ref} className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50" id="services">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <h2 className="section-title">Hizmetlerimiz</h2>
          <p className="section-subtitle">
            Mükemmellik için tasarlanmış kapsamlı yaratıcı çözümler.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="luxury-card p-4 sm:p-6 group h-full flex flex-col"
            >
              <motion.div
                animate={{
                  scale: hoveredIndex === index ? 1.1 : 1,
                  rotate: hoveredIndex === index ? 5 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="text-luxury-gold mb-4 sm:mb-6"
              >
                <service.icon size={48} />
              </motion.div>

              <h3 className="font-playfair text-lg sm:text-xl mb-3">{service.title}</h3>
              <p className="text-luxury-black/70 mb-4 leading-relaxed text-xs sm:text-sm flex-grow">
                {service.description}
              </p>

              <ul className="space-y-1 mb-6 flex-grow">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-xs sm:text-xs text-luxury-black/70">
                    <span className="w-1 h-1 bg-luxury-gold rounded-full mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => window.open(`https://wa.me/905411632505?text=${encodeURIComponent(`Merhaba, ${service.title} hizmeti için teklif almak istiyorum.`)}`, '_blank')}
                className="w-full btn-secondary py-2 text-xs sm:text-sm mt-auto"
              >
                Teklif İsteyin
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

