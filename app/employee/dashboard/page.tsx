'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  FaUser, 
  FaBuilding, 
  FaCalendarAlt, 
  FaMoneyBillWave, 
  FaTasks, 
  FaSignOutAlt,
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaCalendar,
  FaStickyNote,
  FaEye,
  FaEdit,
  FaTimes
} from 'react-icons/fa'

interface AuthData {
  memberId: string
  memberName: string
  memberPosition: string
  businessIds: string[]
  businessNames: string[]
  loginTime: string
}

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
  businessIds: string[]
  tasks: string[]
  notes: string
  createdAt: string
}

interface ContentCalendar {
  id: string
  title: string
  description: string
  businessId: string
  date: string
  status: 'pending' | 'approved' | 'rejected'
  type: 'instagram' | 'facebook' | 'twitter' | 'linkedin' | 'general'
  createdAt: string
}

interface TeamNote {
  id: string
  title: string
  content: string
  businessId: string
  author: string
  priority: 'low' | 'medium' | 'high'
  createdAt: string
}


export default function EmployeeDashboard() {
  const [authData, setAuthData] = useState<AuthData | null>(null)
  const [memberData, setMemberData] = useState<TeamMember | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'calendar' | 'notes'>('overview')
  const [contentCalendar, setContentCalendar] = useState<ContentCalendar[]>([])
  const [teamNotes, setTeamNotes] = useState<TeamNote[]>([])
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('')
  const [businesses, setBusinesses] = useState<any[]>([])
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [showContentDetail, setShowContentDetail] = useState(false)

  useEffect(() => {
    // Check authentication
    const auth = localStorage.getItem('luxerram_employee_auth')
    if (!auth) {
      window.location.href = '/employee'
      return
    }

    const parsedAuth = JSON.parse(auth)
    setAuthData(parsedAuth)

    // Load member data
    const savedTeamMembers = localStorage.getItem('luxerram_team_members')
    if (savedTeamMembers) {
      const members = JSON.parse(savedTeamMembers)
      const member = members.find((m: TeamMember) => m.id === parsedAuth.memberId)
      setMemberData(member)
    }

    // Load content calendar data for employee's businesses from API
    const loadContentCalendar = async () => {
      if (parsedAuth.businessIds && parsedAuth.businessIds.length > 0) {
        try {
          const response = await fetch('/api/content-calendar')
          if (response.ok) {
            const result = await response.json()
            const filteredCalendar = result.contents
              .filter((content: any) => parsedAuth.businessIds.includes(content.businessId))
              .map((content: any) => ({
                id: content._id,
                title: content.title,
                date: content.date,
                description: content.description,
                status: content.status,
                type: content.type,
                createdAt: content.createdAt,
                businessId: content.businessId
              }))
            setContentCalendar(filteredCalendar)
            // localStorage'ı da güncelle (fallback için)
            localStorage.setItem('luxerram_content_calendar', JSON.stringify(filteredCalendar))
          } else {
            // Fallback to localStorage
            const savedContents = localStorage.getItem('luxerram_contents')
            if (savedContents) {
              const calendar = JSON.parse(savedContents)
              const filteredCalendar = calendar.filter((item: ContentCalendar) => 
                parsedAuth.businessIds.includes(item.businessId)
              )
              setContentCalendar(filteredCalendar)
            }
          }
        } catch (error) {
          console.error('Error loading content calendar:', error)
          // Fallback to localStorage
          const savedContents = localStorage.getItem('luxerram_contents')
          if (savedContents) {
            const calendar = JSON.parse(savedContents)
            const filteredCalendar = calendar.filter((item: ContentCalendar) => 
              parsedAuth.businessIds.includes(item.businessId)
            )
            setContentCalendar(filteredCalendar)
          }
        }
      }
    }
    
    loadContentCalendar()


    // Load team notes data for employee's businesses
    const savedTeamNotes = localStorage.getItem('luxerram_team_notes')
    if (savedTeamNotes && parsedAuth.businessIds) {
      const notes = JSON.parse(savedTeamNotes)
      const filteredNotes = notes.filter((note: TeamNote) => 
        parsedAuth.businessIds.includes(note.businessId)
      )
      setTeamNotes(filteredNotes)
    }


    // Load businesses data
    const savedBusinesses = localStorage.getItem('luxerram_businesses')
    if (savedBusinesses && parsedAuth.businessIds) {
      const businessesData = JSON.parse(savedBusinesses)
      const employeeBusinesses = businessesData.filter((business: any) => 
        parsedAuth.businessIds.includes(business.id)
      )
      setBusinesses(employeeBusinesses)
      // Set first business as default if available
      if (employeeBusinesses.length > 0) {
        setSelectedBusinessId(employeeBusinesses[0].id)
      }
    }

    setLoading(false)
  }, [])

  // Content calendar için gerçek zamanlı güncelleme
  useEffect(() => {
    if (!authData || !authData.businessIds || authData.businessIds.length === 0) return

    const interval = setInterval(() => {
      // localStorage'dan veri kontrolü (API yerine)
      const savedContents = localStorage.getItem('luxerram_contents')
      if (savedContents) {
        const calendar = JSON.parse(savedContents)
        const filteredCalendar = calendar.filter((item: ContentCalendar) => 
          authData.businessIds.includes(item.businessId)
        )
        
        // Sadece değişiklik varsa güncelle
        if (JSON.stringify(filteredCalendar) !== JSON.stringify(contentCalendar)) {
          setContentCalendar(filteredCalendar)
        }
      }
    }, 2000) // Her 2 saniyede bir localStorage kontrol et

    return () => clearInterval(interval)
  }, [authData, contentCalendar])

  const handleLogout = () => {
    localStorage.removeItem('luxerram_employee_auth')
    window.location.href = '/employee'
  }

  const getWorkDays = () => {
    if (!memberData) return 0
    const startDate = new Date(memberData.startDate)
    const today = new Date()
    const diffTime = Math.abs(today.getTime() - startDate.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const getSalaryFormatted = () => {
    if (!memberData) return '₺0'
    return `₺${memberData.salary.toLocaleString()}`
  }

  // Calendar Functions
  const navigateMonth = (direction: 'prev' | 'next' | 'today') => {
    if (direction === 'prev') {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
    } else if (direction === 'next') {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
    } else {
      setCurrentDate(new Date())
    }
  }

  const getContentForDay = (day: number) => {
    const currentYear = currentDate.getFullYear()
    const currentMonth = currentDate.getMonth() + 1
    const dayKey = `${currentYear}-${currentMonth.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
    
    const dayContents = contentCalendar.filter(content => content.date === dayKey && content.businessId === selectedBusinessId)
    if (dayContents.length === 0) return null
    
    return {
      count: dayContents.length,
      contents: dayContents
    }
  }

  const handleDateClick = (day: number) => {
    const currentYear = currentDate.getFullYear()
    const currentMonth = currentDate.getMonth() + 1
    const dayKey = `${currentYear}-${currentMonth.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
    
    const dayContents = contentCalendar.filter(content => content.date === dayKey && content.businessId === selectedBusinessId)
    
    if (dayContents.length > 0) {
      // Show content detail modal for this day
      setShowContentDetail(true)
      setSelectedDate(dayKey)
    }
  }

  const renderCalendar = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()
    
    const days = []
    const dayNames = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(
        <div key={`empty-${i}`} className="min-h-20 border border-gray-200 rounded-lg p-2"></div>
      )
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const content = getContentForDay(day)
      const today = new Date().toDateString() === new Date(year, month, day).toDateString()
      
      days.push(
        <div
          key={day}
          onClick={() => handleDateClick(day)}
          className={`min-h-16 sm:min-h-20 border border-gray-200 rounded-lg p-1 sm:p-2 cursor-pointer hover:bg-luxury-gold/10 transition-colors relative ${
            content ? 'bg-luxury-gold/5 border-luxury-gold/20' : ''
          } ${today ? 'bg-blue-50 border-blue-200' : ''}`}
        >
          <div className={`text-xs sm:text-sm font-medium ${today ? 'text-blue-600 font-bold' : 'text-gray-700'}`}>
            {day}
          </div>
          
          {content && (
            <div className="mt-1 text-center">
              <div className="text-xs text-luxury-gold font-medium mb-1">
                {content.count} içerik
              </div>
              {content.contents.slice(0, 2).map((item, index) => (
                <div key={index} className="text-xs text-gray-600 truncate" title={item.title}>
                  {item.title}
                </div>
              ))}
              {content.count > 2 && (
                <div className="text-xs text-gray-500">
                  +{content.count - 2} daha
                </div>
              )}
            </div>
          )}
          
          {today && (
            <div className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></div>
          )}
        </div>
      )
    }

    return (
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-xl border border-luxury-gold/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-4">
          <div className="flex-1">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-playfair text-luxury-black">
              {currentDate.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' })}
            </h3>
            <p className="text-gray-600 text-sm sm:text-base hidden sm:block">AI ile oluşturulan içerikleri planlayın ve onay durumlarını takip edin</p>
          </div>
          <div className="flex gap-1 sm:gap-2">
            <button
              onClick={() => navigateMonth('prev')}
              className="px-2 sm:px-4 py-2 text-gray-600 hover:text-luxury-gold transition-colors text-xs sm:text-sm"
            >
              <span className="hidden sm:inline">Önceki Ay</span>
              <span className="sm:hidden">‹</span>
            </button>
            <button
              onClick={() => navigateMonth('today')}
              className="px-3 sm:px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-xs sm:text-sm"
            >
              Bugün
            </button>
            <button
              onClick={() => navigateMonth('next')}
              className="px-2 sm:px-4 py-2 text-gray-600 hover:text-luxury-gold transition-colors text-xs sm:text-sm"
            >
              <span className="hidden sm:inline">Sonraki Ay</span>
              <span className="sm:hidden">›</span>
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2 sm:mb-4">
          {dayNames.map((dayName) => (
            <div key={dayName} className="text-center text-xs sm:text-sm font-medium text-gray-500 py-1 sm:py-2">
              {dayName}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {days}
        </div>
        
        <div className="mt-4 text-center text-sm text-gray-500">
          İçerikleri görüntülemek için takvimdeki günlere bakın
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-luxury-gold/5 via-white to-luxury-gold/10 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-luxury-black">Yükleniyor...</p>
        </div>
      </div>
    )
  }

  if (!authData || !memberData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-luxury-gold/5 via-white to-luxury-gold/10 flex items-center justify-center">
        <div className="text-center">
          <FaExclamationTriangle size={48} className="text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-playfair text-luxury-black mb-2">Erişim Hatası</h2>
          <p className="text-gray-600 mb-4">Çalışan bilgileri bulunamadı.</p>
          <button
            onClick={() => window.location.href = '/employee'}
            className="bg-luxury-gold text-white px-6 py-2 rounded-lg hover:bg-luxury-gold/90 transition-colors"
          >
            Giriş Sayfasına Dön
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-luxury-gold/5 via-white to-luxury-gold/10">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-luxury-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-start sm:items-center py-3 sm:py-4">
            <div className="flex items-start sm:items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-luxury-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                <FaUser size={18} className="text-luxury-gold sm:w-5 sm:h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-lg sm:text-xl font-playfair text-luxury-black truncate">
                  Hoş Geldiniz, {authData.memberName}
                </h1>
                <div className="text-gray-600">
                  <p className="text-xs sm:text-sm">Çalıştığınız Firmalar:</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {authData.businessNames && authData.businessNames.map((businessName, index) => (
                      <span key={index} className="bg-luxury-gold/10 text-luxury-gold px-2 py-1 rounded text-xs">
                        {businessName}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-4 py-2 text-gray-600 hover:text-luxury-gold transition-colors flex-shrink-0"
            >
              <FaSignOutAlt size={16} />
              <span className="hidden sm:inline">Çıkış</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white/80 backdrop-blur-xl border-b border-luxury-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-2 sm:space-x-8 overflow-x-auto">
            {[
            { id: 'overview', label: 'Genel Bakış', icon: FaUser },
            { id: 'calendar', label: 'İçerik Takvimi', icon: FaCalendar },
            { id: 'notes', label: 'Ekip Notları', icon: FaStickyNote }
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-1 sm:space-x-2 py-3 sm:py-4 px-2 border-b-2 transition-colors flex-shrink-0 ${
                    activeTab === tab.id
                      ? 'border-luxury-gold text-luxury-gold'
                      : 'border-transparent text-gray-600 hover:text-luxury-gold'
                  }`}
                >
                  <Icon size={14} className="sm:w-4 sm:h-4" />
                  <span className="font-medium text-xs sm:text-sm whitespace-nowrap">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Tab Content */}
        {activeTab === 'overview' && (
          <>
            {/* Welcome Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 shadow-xl border border-luxury-gold/20"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-playfair text-luxury-black mb-2">
                    Çalışan Paneli
                  </h2>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Pozisyonunuz: <span className="font-medium text-luxury-gold">{memberData.position}</span>
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs sm:text-sm text-gray-500">Son Giriş</p>
                  <p className="text-xs sm:text-sm text-luxury-gold">
                    {new Date(authData.loginTime).toLocaleString('tr-TR')}
                  </p>
                </div>
              </div>
            </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-xl border border-luxury-gold/20"
          >
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <FaCalendarAlt size={18} className="text-green-600 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-500">Çalışma Günü</p>
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-luxury-black">{getWorkDays()}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-xl border border-luxury-gold/20"
          >
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <FaMoneyBillWave size={18} className="text-blue-600 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-500">Maaş</p>
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-luxury-black">{getSalaryFormatted()}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-xl border border-luxury-gold/20"
          >
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <FaTasks size={18} className="text-purple-600 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-500">Görev Sayısı</p>
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-luxury-black">{memberData.tasks.length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-xl border border-luxury-gold/20"
          >
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <FaCheckCircle size={18} className="text-green-600 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-500">Durum</p>
                <p className="text-sm sm:text-base lg:text-lg font-bold text-green-600">
                  {memberData.status === 'active' ? 'Aktif' : 
                   memberData.status === 'inactive' ? 'Pasif' : 'İşten Ayrıldı'}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tasks and Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Tasks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-xl border border-luxury-gold/20"
          >
            <h3 className="text-xl font-playfair text-luxury-black mb-4">Görevlerim</h3>
            {memberData.tasks.length > 0 ? (
              <div className="space-y-3">
                {memberData.tasks.map((task, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <FaTasks size={16} className="text-luxury-gold" />
                    <span className="text-gray-700">{task}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FaTasks size={48} className="text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Henüz görev atanmamış</p>
              </div>
            )}
          </motion.div>

          {/* Personal Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-xl border border-luxury-gold/20"
          >
            <h3 className="text-xl font-playfair text-luxury-black mb-4">Kişisel Bilgiler</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-500">Email:</span>
                <span className="text-gray-700">{memberData.email}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-500">Telefon:</span>
                <span className="text-gray-700">{memberData.phone}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-500">İşe Başlama:</span>
                <span className="text-gray-700">
                  {new Date(memberData.startDate).toLocaleDateString('tr-TR')}
                </span>
              </div>
              {memberData.notes && (
                <div className="mt-4">
                  <span className="text-gray-500 block mb-2">Notlar:</span>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">
                    {memberData.notes}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
          </>
        )}

        {/* Content Calendar Tab */}
        {activeTab === 'calendar' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-playfair text-luxury-black mb-2">İçerik Takvimi</h2>
                <p className="text-gray-600">AI ile oluşturulan içerikleri planlayın ve onay durumlarını takip edin</p>
              </div>
            </div>

            {/* Business Selection */}
            {businesses.length > 0 ? (
              <div className="mb-6">
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  İşletme Seçin *
                </label>
                <select
                  value={selectedBusinessId}
                  onChange={(e) => setSelectedBusinessId(e.target.value)}
                  className="w-full max-w-md px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                >
                  <option value="">İşletme seçin</option>
                  {businesses.map((business) => (
                    <option key={business.id} value={business.id}>
                      {business.name}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-luxury-gold/20">
                <p className="text-gray-500 text-center">
                  Henüz çalıştığınız işletme bulunmuyor. Lütfen admin panelinden size atanmış işletmeler olduğundan emin olun.
                </p>
              </div>
            )}

            {/* Calendar */}
            {selectedBusinessId && renderCalendar()}

            {/* Content List */}
            {selectedBusinessId && contentCalendar.filter(c => c.businessId === selectedBusinessId).length > 0 && (
              <div className="mt-8 bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-luxury-gold/20">
                <h3 className="text-lg font-playfair text-luxury-black mb-4 flex items-center gap-2">
                  <FaCalendar size={18} />
                  İçerik Listesi - {businesses.find(b => b.id === selectedBusinessId)?.name}
                </h3>
                <div className="space-y-3">
                  {contentCalendar
                    .filter(c => c.businessId === selectedBusinessId)
                    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                    .map((content) => (
                      <div
                        key={content.id}
                        className="flex items-center justify-between p-3 bg-white/50 rounded-lg border border-gray-200/50"
                      >
                        <div className="flex-1">
                          <div className="text-sm font-medium text-luxury-black">
                            {new Date(content.date).toLocaleDateString('tr-TR')}
                          </div>
                          <div className="text-sm text-gray-600 truncate">
                            {content.title}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            content.status === 'approved' 
                              ? 'bg-green-100 text-green-800' 
                              : content.status === 'rejected'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {content.status === 'approved' ? 'Onaylandı' : 
                             content.status === 'rejected' ? 'Reddedildi' : 'Beklemede'}
                          </span>
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                            {content.type}
                          </span>
                          <FaEye size={12} className="text-gray-400" />
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {!selectedBusinessId && (
              <div className="text-center py-12">
                <FaCalendar size={48} className="text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">İçerik takvimini görüntülemek için bir işletme seçin</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Team Notes Tab */}
        {activeTab === 'notes' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-playfair text-luxury-black mb-2">Ekip Notları</h2>
                <p className="text-gray-600">Müşteriler için ekip notlarını görüntüleyin</p>
              </div>
            </div>

            {teamNotes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teamNotes.map((note) => (
                  <motion.div
                    key={note.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        note.priority === 'high' ? 'bg-red-100' :
                        note.priority === 'medium' ? 'bg-yellow-100' : 'bg-green-100'
                      }`}>
                        <FaStickyNote size={20} className={
                          note.priority === 'high' ? 'text-red-600' :
                          note.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'
                        } />
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        note.priority === 'high' ? 'bg-red-100 text-red-800' :
                        note.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {note.priority === 'high' ? 'Yüksek' :
                         note.priority === 'medium' ? 'Orta' : 'Düşük'}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-playfair text-luxury-black mb-2">{note.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{note.content}</p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>Yazar: {note.author}</span>
                      <span>{new Date(note.createdAt).toLocaleDateString('tr-TR')}</span>
                    </div>
                    
                    <div className="mt-3 text-xs text-gray-500">
                      İşletme: {businesses.find(b => b.id === note.businessId)?.name || 'Bilinmiyor'}
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="bg-gray-50 rounded-lg p-8 max-w-md mx-auto">
                  <FaStickyNote size={48} className="text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Henüz ekip notu bulunmuyor</p>
                  <p className="text-sm text-gray-500">
                    Admin panelinden size atanmış işletmeler için notlar görünecektir.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        )}

      </main>

      {/* Content Detail Modal */}
      {showContentDetail && selectedDate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-4 sm:p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-playfair text-luxury-black">
                {new Date(selectedDate).toLocaleDateString('tr-TR')} - İçerik Detayları
              </h3>
              <button
                onClick={() => {
                  setShowContentDetail(false)
                  setSelectedDate(null)
                }}
                className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
              >
                <FaTimes size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              {contentCalendar
                .filter(content => content.date === selectedDate && content.businessId === selectedBusinessId)
                .map((content) => (
                  <div key={content.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-medium text-luxury-black text-lg">{content.title}</h4>
                      <div className="flex gap-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          content.status === 'approved' ? 'bg-green-100 text-green-800' :
                          content.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {content.status === 'approved' ? 'Onaylandı' :
                           content.status === 'rejected' ? 'Reddedildi' : 'Beklemede'}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          content.type === 'instagram' ? 'bg-pink-100 text-pink-800' :
                          content.type === 'facebook' ? 'bg-blue-100 text-blue-800' :
                          content.type === 'twitter' ? 'bg-sky-100 text-sky-800' :
                          content.type === 'linkedin' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {content.type === 'instagram' ? 'Instagram' :
                           content.type === 'facebook' ? 'Facebook' :
                           content.type === 'twitter' ? 'Twitter' :
                           content.type === 'linkedin' ? 'LinkedIn' : 'Genel'}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-3">{content.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>Oluşturulma: {new Date(content.createdAt).toLocaleDateString('tr-TR')}</span>
                      <span>İşletme: {businesses.find(b => b.id === content.businessId)?.name}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
