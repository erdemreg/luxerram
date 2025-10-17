'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FaTimes } from 'react-icons/fa'
import Image from 'next/image'

const projects = [
  {
    id: 1,
    title: 'Omax A.Ş Web Sitesi',
    category: 'Web Site Kurulumları',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&crop=center',
    description: 'Omax A.Ş için modern ve kullanıcı dostu web sitesi kurulumu. Responsive tasarım ve SEO optimizasyonu ile tam dijital dönüşüm.',
    results: [
      'Web sitesi yükleme hızında %300 artış',
      'Mobil kullanıcı deneyiminde %250 iyileşme',
      'Organik trafikte %180 artış',
    ],
    testimonial: {
      text: 'Luxerram, şirketimizin dijital varlığını güçlendirdi ve profesyonel imajımızı yansıtan mükemmel bir web sitesi oluşturdu.',
      author: 'Ahmet Özkan',
      position: 'Genel Müdür, Omax A.Ş',
    },
  },
  {
    id: 2,
    title: 'Seranit A.Ş Fotoğraf & Video',
    category: 'Fotoğraf ve Video Üretimi',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&h=600&fit=crop&crop=center',
    description: 'Seranit A.Ş için ürün fotoğrafçılığı ve video üretimi. Profesyonel stüdyo çekimleri ve pazarlama materyalleri.',
    results: [
      'Ürün görsellerinde %200 kalite artışı',
      'Satış dönüşüm oranında %150 artış',
      'Marka algısında %180 iyileşme',
    ],
    testimonial: {
      text: 'Luxerram\'ın ürettiği fotoğraf ve videolar, ürünlerimizin değerini mükemmel şekilde yansıtıyor.',
      author: 'Mehmet Seranit',
      position: 'Pazarlama Müdürü, Seranit A.Ş',
    },
  },
  {
    id: 3,
    title: 'May Grup Dijital Pazarlama',
    category: 'Dijital Pazarlama & Reklam',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop&crop=center',
    description: 'May Grup A.Ş için kapsamlı dijital pazarlama stratejisi. Sosyal medya yönetimi, reklam kampanyaları ve analitik takip.',
    results: [
      'Dijital reklam ROI\'sinde %250 artış',
      'Sosyal medya erişiminde %400 artış',
      'Potansiyel müşteri sayısında %180 artış',
    ],
    testimonial: {
      text: 'Luxerram, dijital pazarlama stratejimizi yeniden şekillendirdi ve ölçülebilir sonuçlar elde ettik.',
      author: 'Ayşe May',
      position: 'CEO, May Grup A.Ş',
    },
  },
  {
    id: 4,
    title: 'Yılmaz İnşaat Web Sitesi',
    category: 'Web Site Kurulumu',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop&crop=center',
    description: 'Yılmaz İnşaat A.Ş için kurumsal web sitesi tasarımı ve geliştirme. Proje portföyü ve müşteri referansları ile güçlü online varlık.',
    results: [
      'Web sitesi trafiğinde %220 artış',
      'Proje sorgularında %180 artış',
      'Online görünürlükte %300 artış',
    ],
    testimonial: {
      text: 'Luxerram, inşaat projelerimizi profesyonel şekilde sergileyen etkileyici bir web sitesi oluşturdu.',
      author: 'Hasan Yılmaz',
      position: 'Genel Müdür, Yılmaz İnşaat A.Ş',
    },
  },
]

export default function Showcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  return (
    <>
      <section ref={ref} className="py-32 px-4 bg-luxury-white" id="showcase">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
          <h2 className="section-title">Öne Çıkan Çalışmalar</h2>
          <p className="section-subtitle">
            Stratejik mükemmellik ve yaratıcı ustalık örnekleri.
          </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer overflow-hidden luxury-card"
              >
                <div className="relative h-80 bg-gray-200 overflow-hidden">
                  {/* Project Image */}
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-luxury-black/40 group-hover:bg-luxury-black/60 transition-colors duration-500 flex items-end p-8">
                    <div className="text-white">
                      <div className="text-sm uppercase tracking-wider mb-2 text-luxury-gold">
                        {project.category}
                      </div>
                      <h3 className="font-playfair text-3xl">{project.title}</h3>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <p className="text-luxury-black/70 leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <button className="text-luxury-gold hover:text-luxury-gold/80 transition-colors font-medium uppercase text-sm tracking-wider">
                    View Case Study →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-luxury-black/90 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 z-10 text-luxury-black hover:text-luxury-gold transition-colors"
            >
              <FaTimes size={24} />
            </button>

            <div className="relative h-96 bg-gradient-to-br from-gray-300 to-gray-100" />

            <div className="p-12">
              <div className="text-sm uppercase tracking-wider text-luxury-gold mb-2">
                {selectedProject.category}
              </div>
              <h2 className="font-playfair text-5xl mb-6">{selectedProject.title}</h2>
              <p className="text-xl text-luxury-black/70 leading-relaxed mb-12">
                {selectedProject.description}
              </p>

              <div className="mb-12">
                <h3 className="font-playfair text-3xl mb-6">Sonuçlar</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {selectedProject.results.map((result, i) => (
                    <div key={i} className="border border-luxury-black/10 p-6">
                      <div className="text-luxury-gold font-playfair text-4xl mb-2">
                        {i + 1}
                      </div>
                      <p className="text-luxury-black/80">{result}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-l-4 border-luxury-gold pl-8 py-4">
                <p className="text-xl italic text-luxury-black/80 mb-4">
                  "{selectedProject.testimonial.text}"
                </p>
                <div>
                  <div className="font-semibold">{selectedProject.testimonial.author}</div>
                  <div className="text-sm text-luxury-black/60">{selectedProject.testimonial.position}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  )
}

