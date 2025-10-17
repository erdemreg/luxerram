'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { FaUser, FaUsers, FaUserShield, FaBars, FaTimes } from 'react-icons/fa'
import { useRouter } from 'next/navigation'

export default function Header() {
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authType, setAuthType] = useState<'customer' | 'employee' | 'admin'>('customer')
  const [employeeEmail, setEmployeeEmail] = useState('')
  const [employeePassword, setEmployeePassword] = useState('')
  const [customerPassword, setCustomerPassword] = useState('')
  const [adminPassword, setAdminPassword] = useState('')

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  const openAuthModal = (type: 'customer' | 'employee' | 'admin') => {
    setAuthType(type)
    setShowAuthModal(true)
    setIsMenuOpen(false)
    // Form alanlarını temizle
    setEmployeeEmail('')
    setEmployeePassword('')
    setCustomerPassword('')
    setAdminPassword('')
  }

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    
    let password = ''
    if (authType === 'customer') {
      password = customerPassword
    } else if (authType === 'employee') {
      password = employeePassword
    } else if (authType === 'admin') {
      password = adminPassword
    }
    
    // Basit giriş kontrolü (gerçek uygulamada API olacak)
    if (authType === 'customer') {
      // Admin panelinde oluşturulan işletmelerden şifre kontrolü
      const businesses = JSON.parse(localStorage.getItem('luxerram_businesses') || '[]')
      const matchedBusiness = businesses.find((business: any) => business.password === password)
      
      if (matchedBusiness) {
        // Müşteri bilgilerini localStorage'a kaydet
        localStorage.setItem('luxerram_current_customer', JSON.stringify(matchedBusiness))
        router.push('/customer')
      } else {
        alert('Şifre hatalı! Admin panelinden oluşturulan şifreyi kullanın.')
        return
      }
    } else if (authType === 'employee') {
      // Çalışan girişi - ekip üyelerinden kontrol
      const teamMembers = JSON.parse(localStorage.getItem('luxerram_team_members') || '[]')
      const businesses = JSON.parse(localStorage.getItem('luxerram_businesses') || '[]')
      
      const member = teamMembers.find(
        (m: any) => m.email === employeeEmail && m.password === employeePassword && m.status === 'active'
      )

      if (!member) {
        alert('Geçersiz email veya şifre!')
        return
      }

      // Çalıştığı firmaların isimlerini bul (eski ve yeni format desteği)
      const businessIds = member.businessIds || (member.businessId ? [member.businessId] : [])
      const businessNames = businessIds.map((businessId: string) => {
        const business = businesses.find((b: any) => b.id === businessId)
        return business?.name || 'Bilinmeyen İşletme'
      })
      
      // Çalışan bilgilerini localStorage'a kaydet
      const authData = {
        memberId: member.id,
        memberName: member.name,
        memberPosition: member.position,
        businessIds: businessIds,
        businessNames: businessNames,
        loginTime: new Date().toISOString()
      }
      
      localStorage.setItem('luxerram_employee_auth', JSON.stringify(authData))
      router.push('/employee/dashboard')
    } else if (authType === 'admin') {
      // Admin girişi - güvenli kontrol
      if (password === '17074099052Eb') {
        localStorage.setItem('luxerram_admin_auth', 'true')
        router.push('/admin')
      } else {
        alert('Admin şifresi hatalı!')
        return
      }
    }
    
    setShowAuthModal(false)
  }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-40 bg-luxury-white/95 backdrop-blur-md border-b border-luxury-black/10 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex-shrink-0"
            >
              <h1 className="font-playfair text-2xl md:text-3xl tracking-widest text-luxury-black">
                LUXERRAM
              </h1>
            </motion.div>

            {/* Desktop Navigation */}
            <motion.nav
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              className="hidden md:flex items-center space-x-8"
            >
              <a href="#about" className="text-luxury-black/70 hover:text-luxury-gold transition-colors text-lg font-medium">
                Hakkımızda
              </a>
              <a href="#services" className="text-luxury-black/70 hover:text-luxury-gold transition-colors text-lg font-medium">
                Hizmetler
              </a>
              <a href="#showcase" className="text-luxury-black/70 hover:text-luxury-gold transition-colors text-lg font-medium">
                Çalışmalar
              </a>
              <a href="#contact" className="text-luxury-black/70 hover:text-luxury-gold transition-colors text-lg font-medium">
                İletişim
              </a>
            </motion.nav>

            {/* Desktop Auth Buttons */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="hidden md:flex items-center space-x-3"
            >
              <button
                onClick={() => openAuthModal('customer')}
                className="flex items-center gap-2 text-luxury-black/70 hover:text-luxury-gold transition-colors text-sm font-medium px-3 py-2 rounded-lg hover:bg-luxury-gold/10"
              >
                <FaUser size={16} />
                Müşteri Giriş
              </button>
              <button
                onClick={() => openAuthModal('employee')}
                className="flex items-center gap-2 text-luxury-black/70 hover:text-luxury-gold transition-colors text-sm font-medium px-3 py-2 rounded-lg hover:bg-luxury-gold/10"
              >
                <FaUsers size={16} />
                Çalışan Giriş
              </button>
              <button
                onClick={() => openAuthModal('admin')}
                className="btn-primary flex items-center gap-2 text-sm font-medium px-3 py-2"
              >
                <FaUserShield size={16} />
                Admin Giriş
              </button>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              onClick={toggleMenu}
              className="md:hidden text-luxury-black/70 hover:text-luxury-gold transition-colors"
            >
              {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </motion.button>
          </div>

          {/* Mobile Menu */}
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: isMenuOpen ? 1 : 0,
              height: isMenuOpen ? 'auto' : 0,
            }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 border-t border-luxury-black/10">
              <a
                href="#about"
                className="block px-3 py-2 text-luxury-black/70 hover:text-luxury-gold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Hakkımızda
              </a>
              <a
                href="#services"
                className="block px-3 py-2 text-luxury-black/70 hover:text-luxury-gold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Hizmetler
              </a>
              <a
                href="#showcase"
                className="block px-3 py-2 text-luxury-black/70 hover:text-luxury-gold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Çalışmalar
              </a>
              <a
                href="#contact"
                className="block px-3 py-2 text-luxury-black/70 hover:text-luxury-gold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                İletişim
              </a>
              <div className="pt-4 space-y-2">
                <button
                  onClick={() => openAuthModal('customer')}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 text-luxury-black/70 hover:text-luxury-gold transition-colors rounded-lg hover:bg-luxury-gold/10"
                >
                  <FaUser size={16} />
                  Müşteri Giriş
                </button>
                <button
                  onClick={() => openAuthModal('employee')}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 text-luxury-black/70 hover:text-luxury-gold transition-colors rounded-lg hover:bg-luxury-gold/10"
                >
                  <FaUsers size={16} />
                  Çalışan Giriş
                </button>
                <button
                  onClick={() => openAuthModal('admin')}
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  <FaUserShield size={16} />
                  Admin Giriş
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.header>

      {/* Auth Modal */}
      {showAuthModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setShowAuthModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-lg p-8 w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-playfair text-2xl">
                {authType === 'customer' ? 'Müşteri Giriş' : 
                 authType === 'employee' ? 'Çalışan Giriş' : 'Admin Giriş'}
              </h2>
              <button
                onClick={() => setShowAuthModal(false)}
                className="text-luxury-black/50 hover:text-luxury-gold transition-colors"
              >
                <FaTimes size={20} />
              </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {authType === 'employee' && (
                <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={employeeEmail}
                    onChange={(e) => setEmployeeEmail(e.target.value)}
                    placeholder="ornek@email.com"
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                    required
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Şifre
                </label>
                <input
                  type="password"
                  name="password"
                  value={
                    authType === 'employee' ? employeePassword : 
                    authType === 'customer' ? customerPassword : 
                    adminPassword
                  }
                  onChange={(e) => {
                    if (authType === 'employee') {
                      setEmployeePassword(e.target.value)
                    } else if (authType === 'customer') {
                      setCustomerPassword(e.target.value)
                    } else if (authType === 'admin') {
                      setAdminPassword(e.target.value)
                    }
                  }}
                  placeholder="Şifrenizi girin"
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full btn-primary py-3"
              >
                Giriş Yap
              </button>
            </form>

          </motion.div>
        </motion.div>
      )}
    </>
  )
}

