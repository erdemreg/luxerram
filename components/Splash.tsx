'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Image from 'next/image'

interface SplashProps {
  onComplete: () => void
}

export default function Splash({ onComplete }: SplashProps) {
  const [animationStage, setAnimationStage] = useState(0)

  useEffect(() => {
    // Stage 0: Fade in (0.5s)
    const fadeInTimer = setTimeout(() => setAnimationStage(1), 500)

    // Stage 1: Scale up (1.5s)
    const scaleUpTimer = setTimeout(() => setAnimationStage(2), 2000)

    // Stage 2: Hold (0.5s)
    const holdTimer = setTimeout(() => setAnimationStage(3), 2500)

    // Stage 3: Slide up and fade out (0.5s) then complete
    const slideUpTimer = setTimeout(() => setAnimationStage(4), 3000)
    const completeTimer = setTimeout(() => {
      onComplete()
    }, 3500)

    return () => {
      clearTimeout(fadeInTimer)
      clearTimeout(scaleUpTimer)
      clearTimeout(holdTimer)
      clearTimeout(slideUpTimer)
      clearTimeout(completeTimer)
    }
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-luxury-white flex items-center justify-center"
      initial={{ opacity: 1, y: 0 }}
      animate={{
        opacity: animationStage >= 4 ? 0 : 1,
        y: animationStage >= 4 ? '-100vh' : 0,
      }}
      transition={{ 
        opacity: { duration: 0.5 },
        y: { duration: 1, ease: 'easeInOut' }
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 1 }}
        animate={{
          opacity: animationStage >= 1 ? 1 : 0,
          scale: animationStage >= 1 && animationStage < 3 ? 1.06 : 1,
          filter: animationStage === 3 ? 'blur(8px)' : 'blur(0px)',
        }}
        transition={{
          opacity: { duration: 0.5 },
          scale: { duration: 1.5, ease: 'easeOut' },
          filter: { duration: 0.5 },
        }}
        className="relative"
      >
        {/* Logo with gold outline for visibility on white */}
        <div className="relative">
          <div
            className="absolute inset-0 blur-sm"
            style={{
              filter: 'drop-shadow(0 0 2px rgba(203, 178, 106, 0.5))',
            }}
          >
            <LogoSVG />
          </div>
          <div className="relative">
            <LogoSVG />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Inline SVG Logo component (fallback - replace with actual logo)
function LogoSVG() {
  return (
    <div className="w-48 h-24 sm:w-64 sm:h-32 flex items-center justify-center">
      <h1 className="font-playfair text-4xl sm:text-6xl tracking-widest text-luxury-black" style={{
        textShadow: '0 0 30px rgba(203, 178, 106, 0.3)',
        WebkitTextStroke: '0.5px rgba(203, 178, 106, 0.5)',
      }}>
        LUXERRAM
      </h1>
    </div>
  )
}

