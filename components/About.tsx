'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-luxury-white"
      id="about"
    >
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title mb-12">
            Ankara'da Tasarlanmış.<br />Vizyonerler İçin.
          </h2>

          <div className="space-y-6 sm:space-y-8 text-base sm:text-lg md:text-xl text-luxury-black/70 leading-relaxed max-w-3xl mx-auto px-2 sm:px-0">
            <p>
              Luxerram, stratejik vizyon ile sanatsal mükemmelliğin buluştuğu yerdir. Hırslı markaları hassas işlenmiş yaratıcı çözümlerle kültürel ikonlara dönüştürüyoruz.
            </p>
            
            <p>
              Yaklaşımımız, veri odaklı stratejiyi tavizsiz estetikle birleştirerek, sadece dikkat çekmekle kalmayıp pazarları tanımlayan kampanyalar sunar.
            </p>
            
            <p>
              Fortune 500 şirketlerinden vizyoner startuplara kadar, olağanüstü yaratıcı çalışmanın bir gider değil, gelecekleri için en güçlü yatırım olduğunu anlayan liderlerle ortaklık kuruyoruz.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 sm:mt-16 flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-16 text-center"
          >
            <div>
              <div className="text-5xl font-playfair text-luxury-gold mb-2">50+</div>
              <div className="text-sm uppercase tracking-wider text-luxury-black/60">Premium Marka</div>
            </div>
            <div className="hidden sm:block w-px bg-luxury-black/10 h-12" />
            <div>
              <div className="text-5xl font-playfair text-luxury-gold mb-2">200+</div>
              <div className="text-sm uppercase tracking-wider text-luxury-black/60">Teslim Edilen Proje</div>
            </div>
            <div className="hidden sm:block w-px bg-luxury-black/10 h-12" />
            <div>
              <div className="text-5xl font-playfair text-luxury-gold mb-2">98%</div>
              <div className="text-sm uppercase tracking-wider text-luxury-black/60">Müşteri Sadakati</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

