'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface DashboardSplashProps {
  onComplete: () => void
}

export default function DashboardSplash({ onComplete }: DashboardSplashProps) {
  const [animationStage, setAnimationStage] = useState(0)

  useEffect(() => {
    // Stage 0: Fade in (0.5s)
    const fadeInTimer = setTimeout(() => setAnimationStage(1), 500)

    // Stage 1: Scale up (1.5s)
    const scaleUpTimer = setTimeout(() => setAnimationStage(2), 2000)

    // Stage 2: Hold (0.5s)
    const holdTimer = setTimeout(() => setAnimationStage(3), 2500)

    // Stage 3: Fade out (0.5s) then complete
    const fadeOutTimer = setTimeout(() => setAnimationStage(4), 3000)
    const completeTimer = setTimeout(() => {
      onComplete()
    }, 3500)

    return () => {
      clearTimeout(fadeInTimer)
      clearTimeout(scaleUpTimer)
      clearTimeout(holdTimer)
      clearTimeout(fadeOutTimer)
      clearTimeout(completeTimer)
    }
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-gradient-to-br from-gray-50 via-white to-gray-50 flex items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{
        opacity: animationStage >= 4 ? 0 : 1,
      }}
      transition={{ 
        opacity: { duration: 0.5 }
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 1 }}
        animate={{
          opacity: animationStage >= 1 ? 1 : 0,
          scale: animationStage >= 1 && animationStage < 3 ? 1.05 : 1,
        }}
        transition={{
          opacity: { duration: 0.5 },
          scale: { duration: 1.5, ease: 'easeOut' },
        }}
        className="relative text-center"
      >
        {/* Logo with premium styling */}
        <div className="relative mb-8">
          <div
            className="absolute inset-0 blur-sm"
            style={{
              filter: 'drop-shadow(0 0 20px rgba(203, 178, 106, 0.4))',
            }}
          >
            <LogoSVG />
          </div>
          <div className="relative">
            <LogoSVG />
          </div>
        </div>

        {/* Welcome Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: animationStage >= 2 ? 1 : 0,
            y: animationStage >= 2 ? 0 : 20
          }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-2"
        >
          <h2 className="font-playfair text-2xl text-luxury-black tracking-wider">
            Müşteri Paneli
          </h2>
          <p className="text-gray-600 font-inter">
            Yaratıcılık lüksle buluşuyor
          </p>
        </motion.div>

        {/* Loading indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: animationStage >= 2 ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 flex justify-center"
        >
          <div className="flex space-x-2">
            <div className="w-2 h-2 bg-luxury-gold rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-luxury-gold rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-luxury-gold rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

// Inline SVG Logo component
function LogoSVG() {
  return (
    <div className="w-48 h-24 flex items-center justify-center">
      <h1 className="font-playfair text-5xl tracking-widest text-luxury-black" style={{
        textShadow: '0 0 30px rgba(203, 178, 106, 0.3)',
        WebkitTextStroke: '0.5px rgba(203, 178, 106, 0.5)',
      }}>
        LUXERRAM
      </h1>
    </div>
  )
}
