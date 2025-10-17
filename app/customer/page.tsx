'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaBuilding, 
  FaCog, 
  FaCalendarAlt, 
  FaSignOutAlt,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendar,
  FaCamera,
  FaGlobe,
  FaMoneyBillWave,
  FaEdit,
  FaEye,
  FaCheck,
  FaTimes,
  FaChartLine,
  FaBullhorn,
  FaStickyNote,
  FaThumbsUp,
  FaComment,
  FaUsers,
  FaEye as FaEyeIcon,
  FaShare
} from 'react-icons/fa'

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
  agreedPrice?: number
  servicesReceived?: string
  instagramUrl?: string
  website?: string
  address?: string
  notes?: string
  contractStartDate?: string
  contractEndDate?: string
}

interface Service {
  id: string
  name: string
  quantity: number
  clientId: string
  createdAt: string
}

interface Content {
  id: string
  title: string
  description: string
  date: string
  status: 'pending' | 'approved' | 'rejected'
  notes?: string
  createdAt: string
}

interface InstagramAnalytics {
  id: string
  instagramUsername: string
  accountOwner: string
  followers: number
  profileVisits: number
  likes: number
  comments: number
  createdAt: string
  businessId?: string
}

interface MetaAd {
  id: string
  campaignName: string
  platform: 'facebook' | 'instagram' | 'both'
  budget: number
  engagement: number
  messages: number
  conversions: number
  createdAt: string
  businessId?: string
}

interface TeamNote {
  id: string
  title: string
  content: string
  author: string
  businessId: string
  createdAt: string
  priority: 'low' | 'medium' | 'high'
}

export default function CustomerPanel() {
  const [currentCustomer, setCurrentCustomer] = useState<Business | null>(null)
  const [services, setServices] = useState<Service[]>([])
  const [contents, setContents] = useState<Content[]>([])
  const [instagramAnalytics, setInstagramAnalytics] = useState<InstagramAnalytics[]>([])
  const [metaAds, setMetaAds] = useState<MetaAd[]>([])
  const [teamNotes, setTeamNotes] = useState<TeamNote[]>([])
  const [activeMenu, setActiveMenu] = useState('dashboard')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [currentDate, setCurrentDate] = useState(new Date())
  const [showContentDetail, setShowContentDetail] = useState(false)
  const [selectedContent, setSelectedContent] = useState<Content | null>(null)

  useEffect(() => {
    // Müşteri bilgilerini yükle
    const savedCustomer = localStorage.getItem('luxerram_current_customer')
    if (savedCustomer) {
      setCurrentCustomer(JSON.parse(savedCustomer))
    } else {
      // Giriş yapmamış, ana sayfaya yönlendir
      window.location.href = '/'
    }

    // Hizmetleri yükle
    const savedServices = localStorage.getItem('luxerram_services')
    if (savedServices) {
      const allServices = JSON.parse(savedServices)
      // Sadece bu müşteriye ait hizmetleri filtrele
      const customerServices = allServices.filter((service: Service) => 
        service.clientId === JSON.parse(savedCustomer || '{}').id
      )
      setServices(customerServices)
    }

    // İçerikleri localStorage'dan yükle (API yerine)
    const savedContents = localStorage.getItem('luxerram_contents')
    if (savedContents) {
      const customerContents = JSON.parse(savedContents)
        .filter((content: any) => content.businessId === JSON.parse(savedCustomer || '{}').id)
      setContents(customerContents)
    }

    // Instagram analizlerini yükle
    const savedInstagramAnalytics = localStorage.getItem('luxerram_instagram_analytics')
    if (savedInstagramAnalytics) {
      const allInstagramAnalytics = JSON.parse(savedInstagramAnalytics)
      const customerInstagramAnalytics = allInstagramAnalytics.filter((analytics: InstagramAnalytics) => 
        analytics.businessId === JSON.parse(savedCustomer || '{}').id
      )
      setInstagramAnalytics(customerInstagramAnalytics)
    }

    // Meta reklamları yükle
    const savedMetaAds = localStorage.getItem('luxerram_meta_ads')
    if (savedMetaAds) {
      const allMetaAds = JSON.parse(savedMetaAds)
      const customerMetaAds = allMetaAds.filter((metaAd: MetaAd) => 
        metaAd.businessId === JSON.parse(savedCustomer || '{}').id
      )
      setMetaAds(customerMetaAds)
    }

    // Ekip notlarını yükle
    const savedTeamNotes = localStorage.getItem('luxerram_team_notes')
    if (savedTeamNotes) {
      const allTeamNotes = JSON.parse(savedTeamNotes)
      const customerTeamNotes = allTeamNotes.filter((note: TeamNote) => 
        note.businessId === JSON.parse(savedCustomer || '{}').id
      )
      setTeamNotes(customerTeamNotes)
    }
  }, [])

  // Content calendar için gerçek zamanlı güncelleme
  useEffect(() => {
    if (!currentCustomer) return

    const interval = setInterval(() => {
      // localStorage'dan veri kontrolü (API yerine)
      const savedContents = localStorage.getItem('luxerram_contents')
      if (savedContents) {
        const customerContents = JSON.parse(savedContents)
          .filter((content: any) => content.businessId === currentCustomer.id)
        
        // Sadece değişiklik varsa güncelle
        if (JSON.stringify(customerContents) !== JSON.stringify(contents)) {
          setContents(customerContents)
        }
      }
    }, 2000) // Her 2 saniyede bir localStorage kontrol et

    return () => clearInterval(interval)
  }, [currentCustomer, contents])

  const handleLogout = () => {
    localStorage.removeItem('luxerram_current_customer')
    window.location.href = '/'
  }

  const handleContentClick = (content: Content) => {
    setSelectedContent(content)
    setShowContentDetail(true)
  }

  const getContentForDay = (day: number) => {
    const currentYear = currentDate.getFullYear()
    const currentMonth = currentDate.getMonth() + 1
    const dateString = `${currentYear}-${currentMonth.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
    
    return contents.filter(content => content.date === dateString)
  }

  const navigateMonth = (direction: 'prev' | 'next' | 'today') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1)
      } else if (direction === 'next') {
        newDate.setMonth(newDate.getMonth() + 1)
      } else if (direction === 'today') {
        return new Date()
      }
      return newDate
    })
  }

  const handleDateClick = (day: number) => {
    const dayContents = getContentForDay(day)
    if (dayContents.length > 0) {
      setSelectedContent(dayContents[0])
      setShowContentDetail(true)
    }
  }

  const renderCalendar = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const monthNames = [
      'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
      'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
    ]

    const days = []
    
    // Önceki ayın son günleri
    for (let i = 0; i < startingDayOfWeek; i++) {
      const prevMonth = new Date(year, month - 1, 0)
      const day = prevMonth.getDate() - startingDayOfWeek + i + 1
      days.push(
        <div key={`prev-${day}`} className="p-2 text-gray-300">
          {day}
        </div>
      )
    }

    // Bu ayın günleri
    for (let day = 1; day <= daysInMonth; day++) {
      const content = getContentForDay(day)
      const isToday = new Date().toDateString() === new Date(year, month, day).toDateString()
      
      days.push(
        <div 
          key={day} 
          className={`min-h-16 sm:min-h-20 border border-gray-200 rounded-lg p-1 sm:p-2 cursor-pointer hover:bg-gray-50 transition-colors ${
            isToday ? 'bg-blue-100 border-blue-300' : ''
          }`}
          onClick={() => handleDateClick(day)}
        >
          <div className="flex items-center justify-between mb-1">
            <span className={`text-xs sm:text-sm font-medium ${isToday ? 'text-blue-600' : 'text-gray-700'}`}>
              {day}
            </span>
            {content.length > 0 && (
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            )}
          </div>
          
          {content.length > 0 && (
            <div className="space-y-1">
              {content.slice(0, 2).map((item, index) => (
                <div 
                  key={index} 
                  className="text-xs p-1 bg-yellow-100 rounded text-yellow-800 truncate"
                  title={item.title}
                >
                  {item.title}
                </div>
              ))}
              {content.length > 2 && (
                <div className="text-xs text-gray-500">
                  +{content.length - 2} daha
                </div>
              )}
            </div>
          )}
        </div>
      )
    }

    return (
      <>
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl">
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
                className="px-2 sm:px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors text-xs sm:text-sm"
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
                className="px-2 sm:px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors text-xs sm:text-sm"
              >
                <span className="hidden sm:inline">Sonraki Ay</span>
                <span className="sm:hidden">›</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2 sm:mb-4">
            {['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map(day => (
              <div key={day} className="p-1 sm:p-2 text-center text-xs sm:text-sm font-medium text-gray-600">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {days}
          </div>

          <div className="mt-4 flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded"></div>
              <span>Beklemede</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span>Onaylandı</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span>Reddedildi</span>
            </div>
          </div>
        </div>

        {/* İçerik Listesi */}
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl mt-6">
          <h3 className="text-xl font-playfair text-luxury-black mb-4">İçerik Listesi</h3>
          <div className="space-y-3">
            {contents.map((content) => (
              <div
                key={content.id}
                onClick={() => handleContentClick(content)}
                className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm text-gray-500">
                      {new Date(content.date).toLocaleDateString('tr-TR')}:
                    </span>
                    <span className="ml-2 font-medium">{content.title}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    content.status === 'approved' ? 'bg-green-100 text-green-800' :
                    content.status === 'rejected' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {content.status === 'approved' ? 'Onaylandı' :
                     content.status === 'rejected' ? 'Reddedildi' : 'Beklemede'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    )
  }

  const renderDashboard = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
      >
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
            <FaBuilding size={18} className="text-luxury-gold sm:w-5 sm:h-5" />
          </div>
        </div>
        <h3 className="text-base sm:text-lg font-playfair text-luxury-black mb-2">İşletme Bilgileri</h3>
        <p className="text-gray-600 text-sm sm:text-base">İşletme detaylarınızı görüntüleyin</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
      >
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
            <FaCog size={18} className="text-luxury-gold sm:w-5 sm:h-5" />
          </div>
        </div>
        <h3 className="text-base sm:text-lg font-playfair text-luxury-black mb-2">Hizmetler</h3>
        <p className="text-gray-600 text-sm sm:text-base">{services.length} aktif hizmet</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
      >
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
            <FaChartLine size={18} className="text-luxury-gold sm:w-5 sm:h-5" />
          </div>
        </div>
        <h3 className="text-base sm:text-lg font-playfair text-luxury-black mb-2">Analizler</h3>
        <p className="text-gray-600 text-sm sm:text-base">{instagramAnalytics.length + metaAds.length} analiz</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
      >
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
            <FaStickyNote size={18} className="text-luxury-gold sm:w-5 sm:h-5" />
          </div>
        </div>
        <h3 className="text-base sm:text-lg font-playfair text-luxury-black mb-2">Ekip Notları</h3>
        <p className="text-gray-600 text-sm sm:text-base">{teamNotes.length} not</p>
      </motion.div>
    </div>
  )

  const renderBusinessInfo = () => (
    <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
      <h2 className="text-2xl font-playfair text-luxury-black mb-6">İşletme Bilgileri</h2>
      
      {currentCustomer && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <FaBuilding className="text-luxury-gold" />
              <div>
                <span className="text-sm text-gray-500">İşletme Adı</span>
                <p className="font-medium">{currentCustomer.name}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <FaUser className="text-luxury-gold" />
              <div>
                <span className="text-sm text-gray-500">Sahip</span>
                <p className="font-medium">{currentCustomer.owner}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <FaEnvelope className="text-luxury-gold" />
              <div>
                <span className="text-sm text-gray-500">E-posta</span>
                <p className="font-medium">{currentCustomer.email}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <FaPhone className="text-luxury-gold" />
              <div>
                <span className="text-sm text-gray-500">Telefon</span>
                <p className="font-medium">{currentCustomer.phone}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-luxury-gold" />
              <div>
                <span className="text-sm text-gray-500">Şehir</span>
                <p className="font-medium">{currentCustomer.city}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <FaBuilding className="text-luxury-gold" />
              <div>
                <span className="text-sm text-gray-500">Sektör</span>
                <p className="font-medium">{currentCustomer.sector}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <FaCalendar className="text-luxury-gold" />
              <div>
                <span className="text-sm text-gray-500">Kuruluş Yılı</span>
                <p className="font-medium">{currentCustomer.foundedYear}</p>
              </div>
            </div>
            
            {currentCustomer.agreedPrice && currentCustomer.agreedPrice > 0 && (
              <div className="flex items-center gap-3">
                <FaMoneyBillWave className="text-luxury-gold" />
                <div>
                  <span className="text-sm text-gray-500">Anlaşılan Fiyat</span>
                  <p className="font-medium">₺{currentCustomer.agreedPrice.toLocaleString()}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      
      {currentCustomer?.instagramUrl && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-medium mb-2">Sosyal Medya</h3>
          <div className="flex items-center gap-3">
            <FaCamera className="text-pink-500" />
            <a 
              href={currentCustomer.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-pink-600 hover:text-pink-800"
            >
              Instagram Profili
            </a>
          </div>
        </div>
      )}
      
      {currentCustomer?.website && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-3">
            <FaGlobe className="text-blue-500" />
            <a 
              href={currentCustomer.website} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800"
            >
              Website
            </a>
          </div>
        </div>
      )}
    </div>
  )

  const renderServices = () => (
    <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
      <h2 className="text-2xl font-playfair text-luxury-black mb-6">Hizmetlerim</h2>
      
      {services.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCog size={32} className="text-gray-400" />
          </div>
          <h3 className="text-xl font-playfair text-luxury-black mb-2">Henüz hizmet yok</h3>
          <p className="text-gray-500">Admin panelinden size hizmet atandığında burada görünecek</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
                  <FaCog size={20} className="text-luxury-gold" />
                </div>
                <span className="text-sm text-gray-500">
                  {new Date(service.createdAt).toLocaleDateString('tr-TR')}
                </span>
              </div>
              
              <h3 className="text-lg font-playfair text-luxury-black mb-2">{service.name}</h3>
              <p className="text-gray-600 mb-4">Miktar: {service.quantity}</p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )

  const renderAnalytics = () => (
    <div className="space-y-6">
      {/* Instagram Analizleri */}
      <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <FaCamera className="text-pink-500" size={24} />
          <h2 className="text-2xl font-playfair text-luxury-black">Instagram Analizleri</h2>
        </div>
        
        {instagramAnalytics.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaCamera size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-playfair text-luxury-black mb-2">Henüz analiz yok</h3>
            <p className="text-gray-500">Admin panelinden Instagram hesabınız eklendiğinde burada görünecek</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {instagramAnalytics.map((analytics) => (
              <motion.div
                key={analytics.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                    <FaCamera size={20} className="text-pink-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-luxury-black">@{analytics.instagramUsername}</h3>
                    <p className="text-sm text-gray-600">{analytics.accountOwner}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-luxury-black">{analytics.followers.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Takipçi</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-luxury-black">{analytics.likes.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Beğeni</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-luxury-black">{analytics.comments.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Yorum</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-luxury-black">{analytics.profileVisits.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Görüntüleme</div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>Son güncelleme:</span>
                    <span>{new Date(analytics.createdAt).toLocaleDateString('tr-TR')}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Meta Reklam Analizleri */}
      <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <FaBullhorn className="text-blue-500" size={24} />
          <h2 className="text-2xl font-playfair text-luxury-black">Meta Reklam Analizleri</h2>
        </div>
        
        {metaAds.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaBullhorn size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-playfair text-luxury-black mb-2">Henüz kampanya yok</h3>
            <p className="text-gray-500">Admin panelinden reklam kampanyaları oluşturulduğunda burada görünecek</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {metaAds.map((metaAd) => (
              <motion.div
                key={metaAd.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <FaBullhorn size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-luxury-black">{metaAd.campaignName}</h3>
                    <p className="text-sm text-gray-600">
                      {metaAd.platform === 'both' ? 'Facebook & Instagram' : metaAd.platform}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-600">Günlük Bütçe</span>
                    <span className="font-medium">₺{metaAd.budget.toLocaleString()}</span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-center p-2 bg-gray-50 rounded">
                      <div className="text-lg font-bold text-luxury-black">{metaAd.engagement.toLocaleString()}</div>
                      <div className="text-xs text-gray-600">Etkileşim</div>
                    </div>
                    <div className="text-center p-2 bg-gray-50 rounded">
                      <div className="text-lg font-bold text-luxury-black">{metaAd.messages.toLocaleString()}</div>
                      <div className="text-xs text-gray-600">Mesaj</div>
                    </div>
                    <div className="text-center p-2 bg-gray-50 rounded">
                      <div className="text-lg font-bold text-luxury-black">{metaAd.conversions.toLocaleString()}</div>
                      <div className="text-xs text-gray-600">Dönüşüm</div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>Oluşturulma:</span>
                    <span>{new Date(metaAd.createdAt).toLocaleDateString('tr-TR')}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )

  const renderTeamNotes = () => (
    <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <FaStickyNote className="text-green-500" size={24} />
        <h2 className="text-2xl font-playfair text-luxury-black">Ekip Notları</h2>
      </div>
      
      {teamNotes.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaStickyNote size={32} className="text-gray-400" />
          </div>
          <h3 className="text-xl font-playfair text-luxury-black mb-2">Henüz not yok</h3>
          <p className="text-gray-500">Ekip tarafından yazılan notlar burada görünecek</p>
        </div>
      ) : (
        <div className="space-y-4">
          {teamNotes.map((note) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    note.priority === 'high' ? 'bg-red-100' :
                    note.priority === 'medium' ? 'bg-yellow-100' : 'bg-green-100'
                  }`}>
                    <FaStickyNote 
                      size={16} 
                      className={
                        note.priority === 'high' ? 'text-red-600' :
                        note.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'
                      } 
                    />
                  </div>
                  <div>
                    <h3 className="font-medium text-luxury-black">{note.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FaUser size={12} />
                      <span>{note.author}</span>
                      <span>•</span>
                      <span>{new Date(note.createdAt).toLocaleDateString('tr-TR')}</span>
                    </div>
                  </div>
                </div>
                
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  note.priority === 'high' ? 'bg-red-100 text-red-800' :
                  note.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                }`}>
                  {note.priority === 'high' ? 'Yüksek Öncelik' :
                   note.priority === 'medium' ? 'Orta Öncelik' : 'Düşük Öncelik'}
                </span>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700 whitespace-pre-wrap">{note.content}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )

  const renderMainContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return renderDashboard()
      case 'business':
        return renderBusinessInfo()
      case 'services':
        return renderServices()
      case 'calendar':
        return renderCalendar()
      case 'analytics':
        return renderAnalytics()
      case 'notes':
        return renderTeamNotes()
      default:
        return renderDashboard()
    }
  }

  if (!currentCustomer) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-luxury-white to-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-luxury-gold mx-auto mb-4"></div>
          <p className="text-gray-600">Yükleniyor...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-luxury-white to-gray-50">
      {/* Header */}
      <header className="bg-luxury-white/95 backdrop-blur-md border-b border-luxury-black/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
              <h1 className="font-playfair text-lg sm:text-xl lg:text-2xl tracking-widest text-luxury-black truncate">
                LUXERRAM
              </h1>
              <span className="text-gray-500 hidden sm:inline">|</span>
              <span className="text-sm sm:text-lg text-luxury-gold hidden sm:inline">Müşteri Paneli</span>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FaBuilding size={20} />
              </button>
              
              <span className="text-xs sm:text-sm text-gray-600 hidden sm:inline">
                Hoş geldiniz, <span className="font-medium text-luxury-black">{currentCustomer.owner}</span>
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <FaSignOutAlt size={14} className="sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Çıkış</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`w-64 bg-luxury-white/95 backdrop-blur-md border-r border-luxury-black/10 min-h-screen fixed lg:relative z-50 lg:z-auto transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}>
          <nav className="p-4 lg:p-6">
            {/* Mobile close button */}
            <div className="flex justify-between items-center mb-4 lg:hidden">
              <h2 className="text-lg font-playfair text-luxury-black">Menü</h2>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FaTimes size={18} />
              </button>
            </div>
            <div className="space-y-1 lg:space-y-2">
              <button
                onClick={() => {
                  setActiveMenu('dashboard')
                  setIsMobileMenuOpen(false)
                }}
                className={`w-full flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 rounded-lg transition-colors text-sm lg:text-base ${
                  activeMenu === 'dashboard' 
                    ? 'bg-luxury-gold text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaBuilding size={16} className="lg:w-5 lg:h-5" />
                Dashboard
              </button>
              
              <button
                onClick={() => {
                  setActiveMenu('business')
                  setIsMobileMenuOpen(false)
                }}
                className={`w-full flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 rounded-lg transition-colors text-sm lg:text-base ${
                  activeMenu === 'business' 
                    ? 'bg-luxury-gold text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaUser size={16} className="lg:w-5 lg:h-5" />
                İşletme Bilgileri
              </button>
              
              <button
                onClick={() => {
                  setActiveMenu('services')
                  setIsMobileMenuOpen(false)
                }}
                className={`w-full flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 rounded-lg transition-colors text-sm lg:text-base ${
                  activeMenu === 'services' 
                    ? 'bg-luxury-gold text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaCog size={16} className="lg:w-5 lg:h-5" />
                Hizmetlerim
              </button>
              
              <button
                onClick={() => {
                  setActiveMenu('calendar')
                  setIsMobileMenuOpen(false)
                }}
                className={`w-full flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 rounded-lg transition-colors text-sm lg:text-base ${
                  activeMenu === 'calendar' 
                    ? 'bg-luxury-gold text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaCalendarAlt size={16} className="lg:w-5 lg:h-5" />
                İçerik Takvimi
              </button>
              
              <button
                onClick={() => {
                  setActiveMenu('analytics')
                  setIsMobileMenuOpen(false)
                }}
                className={`w-full flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 rounded-lg transition-colors text-sm lg:text-base ${
                  activeMenu === 'analytics' 
                    ? 'bg-luxury-gold text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaChartLine size={16} className="lg:w-5 lg:h-5" />
                Analizler
              </button>
              
              <button
                onClick={() => {
                  setActiveMenu('notes')
                  setIsMobileMenuOpen(false)
                }}
                className={`w-full flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 rounded-lg transition-colors text-sm lg:text-base ${
                  activeMenu === 'notes' 
                    ? 'bg-luxury-gold text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <FaStickyNote size={16} className="lg:w-5 lg:h-5" />
                Ekip Notları
              </button>
            </div>
          </nav>
        </aside>

        {/* Mobile overlay */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 lg:ml-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMenu}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderMainContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Content Detail Modal */}
      <AnimatePresence>
        {showContentDetail && selectedContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowContentDetail(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-4 sm:p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4 sm:mb-6">
                <h3 className="text-lg sm:text-xl font-playfair text-luxury-black">İçerik Detayı</h3>
                <button
                  onClick={() => setShowContentDetail(false)}
                  className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
                >
                  <FaTimes size={20} />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Başlık</label>
                  <p className="text-luxury-black font-medium">{selectedContent.title}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Tarih</label>
                  <p className="text-luxury-black">{new Date(selectedContent.date).toLocaleDateString('tr-TR')}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Durum</label>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    selectedContent.status === 'approved' ? 'bg-green-100 text-green-800' :
                    selectedContent.status === 'rejected' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {selectedContent.status === 'approved' ? 'Onaylandı' :
                     selectedContent.status === 'rejected' ? 'Reddedildi' : 'Beklemede'}
                  </span>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Açıklama</label>
                  <p className="text-luxury-black">{selectedContent.description}</p>
                </div>
                
                {selectedContent.notes && (
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Notlar</label>
                    <p className="text-luxury-black bg-gray-50 p-3 rounded-lg">{selectedContent.notes}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
