'use client'

import { useState, useEffect } from 'react'
import Splash from '@/components/Splash'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import AIConsultancy from '@/components/AIConsultancy'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)
  const [scrollEnabled, setScrollEnabled] = useState(false)

  useEffect(() => {
    // Disable scroll during splash
    if (showSplash) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }

    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [showSplash])

  const handleSplashComplete = () => {
    setShowSplash(false)
    setScrollEnabled(true)
  }

  return (
    <>
      {showSplash && <Splash onComplete={handleSplashComplete} />}
      
      {/* Header - only show after splash */}
      {!showSplash && <Header />}
      
      <main className={`transition-opacity duration-300 ${showSplash ? 'opacity-0' : 'opacity-100'}`}>
        <Hero />
        <About />
        <Services />
        <AIConsultancy />
        <Contact />
        <Footer />
      </main>
    </>
  )
}

