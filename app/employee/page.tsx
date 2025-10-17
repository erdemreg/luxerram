'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaUser, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa'

interface TeamMember {
  id: string
  name: string
  position: string
  email: string
  phone: string
  password: string
  startDate: string
  salary: number
  status: 'active' | 'inactive' | 'terminated'
  businessId: string
  tasks: string[]
  notes: string
  createdAt: string
}

interface Business {
  id: string
  name: string
  owner: string
  email: string
  phone: string
  city: string
  sector: string
  foundedYear: string
  password: string
  status: 'active' | 'inactive' | 'suspended'
  createdAt: string
  revenue: number
  projects: number
}

export default function EmployeeLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [businesses, setBusinesses] = useState<Business[]>([])

  useEffect(() => {
    // Load team members and businesses from localStorage
    const savedTeamMembers = localStorage.getItem('luxerram_team_members')
    if (savedTeamMembers) setTeamMembers(JSON.parse(savedTeamMembers))
    
    const savedBusinesses = localStorage.getItem('luxerram_businesses')
    if (savedBusinesses) setBusinesses(JSON.parse(savedBusinesses))
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Find team member by email and password
      const member = teamMembers.find(
        m => m.email === email && m.password === password && m.status === 'active'
      )

      if (!member) {
        setError('Geçersiz email veya şifre!')
        setLoading(false)
        return
      }

      // Find business information
      const business = businesses.find(b => b.id === member.businessId)
      
      // Store authentication info
      const authData = {
        memberId: member.id,
        memberName: member.name,
        memberPosition: member.position,
        businessId: member.businessId,
        businessName: business?.name || 'Bilinmeyen İşletme',
        loginTime: new Date().toISOString()
      }
      
      localStorage.setItem('luxerram_employee_auth', JSON.stringify(authData))
      
      // Redirect to employee dashboard
      window.location.href = '/employee/dashboard'
      
    } catch (error) {
      setError('Giriş sırasında bir hata oluştu!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-luxury-gold/5 via-white to-luxury-gold/10 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 w-full max-w-md shadow-2xl border border-luxury-gold/20"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-luxury-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaUser size={32} className="text-luxury-gold" />
          </div>
          <h1 className="text-2xl font-playfair text-luxury-black mb-2">
            Çalışan Girişi
          </h1>
          <p className="text-gray-600">
            Kendi paneline erişim için giriş yapın
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-luxury-black/70 mb-2">
              Email Adresi
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 pl-12 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                placeholder="ornek@email.com"
                required
              />
              <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-luxury-gold/60" size={16} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-luxury-black/70 mb-2">
              Şifre
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 pl-12 pr-12 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                placeholder="Şifrenizi girin"
                required
              />
              <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-luxury-gold/60" size={16} />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-luxury-gold/60 hover:text-luxury-gold transition-colors"
              >
                {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-luxury-gold text-white py-3 rounded-lg hover:bg-luxury-gold/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Admin paneline erişim için{' '}
            <a href="/admin" className="text-luxury-gold hover:underline">
              buraya tıklayın
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
