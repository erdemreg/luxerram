'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaPlus,
  FaBell,
  FaSync,
  FaFolder,
  FaList,
  FaComment,
  FaCalendar,
  FaPaperPlane,
  FaTimes,
  FaSpinner,
  FaUser,
  FaCog,
  FaChartLine,
  FaFileAlt,
  FaSignOutAlt,
  FaWhatsapp,
  FaPhone,
  FaCheck,
  FaArrowRight,
  FaLightbulb,
  FaTrophy,
  FaStar,
  FaRocket,
  FaCrosshairs,
  FaGlobe,
  FaVideo,
  FaCamera,
  FaBullhorn
} from 'react-icons/fa'
import DashboardSplash from '@/components/DashboardSplash'

interface User {
  id: string
  name: string
  email: string
  company: string
  city?: string
  foundedYear?: string
  phone?: string
  registeredAt?: string
}

interface Profile {
  companyName: string
  sector: string
  revenueGoal: string
  socialMediaGoal: string
  brandAwarenessGoal: string
  notes: string
  needsWebsite: boolean
  needsSocialMedia: boolean
  needsVideoProduction: boolean
  needsPromotionalVideo: boolean
}


interface Content {
  id: string
  title: string
  date: string
  description: string
  status: 'pending' | 'approved' | 'rejected'
  clientId?: string
  createdAt: string
}

interface Service {
  id: string
  name: string
  quantity: number
  price: number
  clientId: string
  createdAt: string
}

interface Analytics {
  id: string
  instagramUsername: string
  accountOwner: string
  followers: number
  profileVisits: number
  likes: number
  comments: number
  createdAt: string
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
}

interface TeamNote {
  id: string
  category: 'general' | 'project' | 'meeting' | 'reminder'
  content: string
    author: string
  createdAt: string
}

interface Message {
  id: string
  text: string
  sender: 'user' | 'ai'
  timestamp: string
}


export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [activeMenu, setActiveMenu] = useState<string>('dashboard')
  const [showProfileForm, setShowProfileForm] = useState(false)
  const [showAnalysis, setShowAnalysis] = useState(false)
  const [showSplash, setShowSplash] = useState(true)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [aiAnalysis, setAIAnalysis] = useState<any>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [profile, setProfile] = useState<Profile>({
    companyName: '',
    sector: '',
    revenueGoal: '',
    socialMediaGoal: '',
    brandAwarenessGoal: '',
    notes: '',
    needsWebsite: false,
    needsSocialMedia: false,
    needsVideoProduction: false,
    needsPromotionalVideo: false
  })
  const [currentDate, setCurrentDate] = useState(new Date())
  const [showContentForm, setShowContentForm] = useState(false)
  const [showNoteForm, setShowNoteForm] = useState(false)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [showContentDetail, setShowContentDetail] = useState(false)
  const [selectedContent, setSelectedContent] = useState<Content | null>(null)
  const [editingContentId, setEditingContentId] = useState<string | null>(null)
  
  // Veri state'leri
  const [contents, setContents] = useState<Content[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [analytics, setAnalytics] = useState<Analytics[]>([])
  const [metaAds, setMetaAds] = useState<MetaAd[]>([])
  const [teamNotes, setTeamNotes] = useState<TeamNote[]>([])
  
  // Form state'leri
  const [contentForm, setContentForm] = useState({
    title: '',
    date: '',
    description: ''
  })
  const [noteForm, setNoteForm] = useState({
    category: 'general' as 'general' | 'project' | 'meeting' | 'reminder',
    content: ''
  })


  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: FaFolder },
    { id: 'calendar', label: 'İçerik Takvimi', icon: FaCalendar },
    { id: 'analytics', label: 'Analizler', icon: FaChartLine },
    { id: 'services', label: 'Hizmetler', icon: FaCog },
    { id: 'meta-ads', label: 'Meta Reklamlar', icon: FaBullhorn },
    { id: 'team-notes', label: 'Ekip Notları', icon: FaComment },
    { id: 'logout', label: 'Çıkış', icon: FaSignOutAlt }
  ]

  useEffect(() => {
    // LocalStorage'dan kullanıcı bilgilerini al
    const savedUser = localStorage.getItem('luxerram_user')
    
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setUser({
        id: userData.id,
        name: userData.name,
        email: userData.email,
        company: userData.company,
        city: userData.city,
        foundedYear: userData.foundedYear,
        phone: userData.phone,
        registeredAt: userData.registeredAt
      })
    } else {
      // Eğer kullanıcı bilgisi yoksa ana sayfaya yönlendir
      window.location.href = '/'
      return
    }

    // İlk AI mesajını ekle
    setMessages([
      {
        id: '1',
        text: 'Merhaba! Ben Luxerram\'ın sosyal medya stratejisti ve pazarlama danışmanıyım. Projeleriniz, hedefleriniz veya stratejileriniz hakkında sorularınızı sorabilirsiniz. Size özel analizler ve öneriler sunabilirim.',
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
      }
    ])

    // Veri yükle
    loadData()
  }, [])

  // Veri yükleme fonksiyonu
  const loadData = () => {
    const savedContents = localStorage.getItem('luxerram_contents')
    const savedServices = localStorage.getItem('luxerram_services')
    const savedAnalytics = localStorage.getItem('luxerram_analytics')
    const savedMetaAds = localStorage.getItem('luxerram_meta_ads')
    const savedTeamNotes = localStorage.getItem('luxerram_team_notes')

    if (savedContents) setContents(JSON.parse(savedContents))
    if (savedServices) setServices(JSON.parse(savedServices))
    if (savedAnalytics) setAnalytics(JSON.parse(savedAnalytics))
    if (savedMetaAds) setMetaAds(JSON.parse(savedMetaAds))
    if (savedTeamNotes) setTeamNotes(JSON.parse(savedTeamNotes))
  }

  // CRUD Fonksiyonları

  const addContent = () => {
    if (!contentForm.title || !contentForm.date || !contentForm.description) {
      alert('Lütfen tüm gerekli alanları doldurun!')
      return
    }

    if (editingContentId) {
      updateContent()
      return
    }

    const newContent: Content = {
      id: Date.now().toString(),
      title: contentForm.title,
      date: contentForm.date,
      description: contentForm.description,
      status: 'pending',
      createdAt: new Date().toISOString()
    }

    const updatedContents = [...contents, newContent]
    setContents(updatedContents)
    localStorage.setItem('luxerram_contents', JSON.stringify(updatedContents))
    
    setContentForm({ title: '', date: '', description: '' })
    setSelectedDate(null)
    setEditingContentId(null)
    setShowContentForm(false)
    alert('İçerik başarıyla oluşturuldu!')
  }

  const handleDateClick = (day: number) => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth() + 1
    const dateString = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
    
    setSelectedDate(dateString)
    setContentForm(prev => ({ ...prev, date: dateString }))
    setShowContentForm(true)
  }

  const handleContentClick = (content: Content) => {
    setSelectedContent(content)
    setShowContentDetail(true)
  }

  const editContent = (content: Content) => {
    setContentForm({
      title: content.title,
      date: content.date,
      description: content.description
    })
    setEditingContentId(content.id)
    setShowContentDetail(false)
    setShowContentForm(true)
  }

  const updateContent = () => {
    if (!contentForm.title || !contentForm.date || !contentForm.description) {
      alert('Lütfen tüm gerekli alanları doldurun!')
      return
    }

    const updatedContents = contents.map(content => 
      content.id === editingContentId 
        ? {
            ...content,
            title: contentForm.title,
            date: contentForm.date,
            description: contentForm.description
          }
        : content
    )
    
    setContents(updatedContents)
    localStorage.setItem('luxerram_contents', JSON.stringify(updatedContents))
    
    setContentForm({ title: '', date: '', description: '' })
    setEditingContentId(null)
    setShowContentForm(false)
    alert('İçerik başarıyla güncellendi!')
  }

  const approveContent = (contentId: string) => {
    const updatedContents = contents.map(content => 
      content.id === contentId 
        ? { ...content, status: 'approved' as const }
        : content
    )
    
    setContents(updatedContents)
    localStorage.setItem('luxerram_contents', JSON.stringify(updatedContents))
    alert('İçerik onaylandı!')
  }

  const rejectContent = (contentId: string) => {
    const updatedContents = contents.map(content => 
      content.id === contentId 
        ? { ...content, status: 'rejected' as const }
        : content
    )
    
    setContents(updatedContents)
    localStorage.setItem('luxerram_contents', JSON.stringify(updatedContents))
    alert('İçerik reddedildi!')
  }




  const addTeamNote = () => {
    if (!noteForm.content) {
      alert('Lütfen not içeriğini girin!')
      return
    }

    const newNote: TeamNote = {
      id: Date.now().toString(),
      category: noteForm.category,
      content: noteForm.content,
      author: user?.name || 'Bilinmeyen',
      createdAt: new Date().toISOString()
    }

    const updatedNotes = [...teamNotes, newNote]
    setTeamNotes(updatedNotes)
    localStorage.setItem('luxerram_team_notes', JSON.stringify(updatedNotes))
    
    setNoteForm({ category: 'general', content: '' })
    setShowNoteForm(false)
    alert('Not başarıyla eklendi!')
  }




  const sendMessage = async () => {
    if (!inputMessage.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
    }

    setMessages(prev => [...prev, newMessage])
    const userMessage = inputMessage
    setInputMessage('')
    setIsTyping(true)

    try {
      // Gerçek OpenAI API çağrısı
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          userProfile: {
            name: user?.name,
            company: user?.company,
            sector: profile.sector,
            goals: {
              revenue: profile.revenueGoal,
              socialMedia: profile.socialMediaGoal,
              brandAwareness: profile.brandAwarenessGoal
            }
          }
        })
      })

      const result = await response.json()

      if (result.success) {
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: result.message,
          sender: 'ai',
          timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
        }
        setMessages(prev => [...prev, aiResponse])
      } else {
        throw new Error(result.error || 'AI yanıtı alınamadı')
      }

    } catch (error) {
      console.error('AI Chat Error:', error)
      
      // Hata durumunda fallback cevap
      const fallbackResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Üzgünüm, şu anda teknik bir sorun yaşıyorum. Size en uygun stratejik önerileri hazırlayacağım. Profil bilgilerinizi tamamladığınızda daha detaylı analiz sunabilirim.',
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, fallbackResponse])
    } finally {
      setIsTyping(false)
    }
  }

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!profile.companyName || !profile.sector) {
      alert('Lütfen şirket adı ve sektör bilgilerini doldurun.')
      return
    }

    setIsAnalyzing(true)
    setShowProfileForm(false)

    try {
      // AI Brief Analizi başlat
      const response = await fetch('/api/ai/brief', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          companyName: profile.companyName,
          sector: profile.sector,
          revenueGoal: profile.revenueGoal,
          socialMediaGoal: profile.socialMediaGoal,
          brandAwarenessGoal: profile.brandAwarenessGoal,
          notes: profile.notes,
          needsWebsite: profile.needsWebsite,
          needsSocialMedia: profile.needsSocialMedia,
          needsVideoProduction: profile.needsVideoProduction,
          needsPromotionalVideo: profile.needsPromotionalVideo
        })
      })

      const result = await response.json()

      if (result.success) {
        // AI brief analiz sonuçlarını state'e kaydet
        setAIAnalysis(result.analysis)
        setShowAnalysis(true)
      } else {
        throw new Error(result.error || 'AI brief analizi başarısız')
      }

    } catch (error) {
      console.error('AI Brief Analysis Error:', error)
      alert('AI brief analizi sırasında bir hata oluştu. Lütfen tekrar deneyin.')
      setShowProfileForm(true)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleAnalysis = async () => {
    if (!profile.companyName || !profile.sector) {
      alert('Lütfen önce profil bilgilerinizi doldurun.')
      setShowProfileForm(true)
      return
    }

    setIsAnalyzing(true)

    try {
      // AI analizi başlat
      const response = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          companyName: profile.companyName,
          sector: profile.sector,
          revenueGoal: profile.revenueGoal,
          socialMediaGoal: profile.socialMediaGoal,
          brandAwarenessGoal: profile.brandAwarenessGoal,
          notes: profile.notes,
          needsWebsite: profile.needsWebsite,
          needsSocialMedia: profile.needsSocialMedia,
          needsVideoProduction: profile.needsVideoProduction,
          needsPromotionalVideo: profile.needsPromotionalVideo
        })
      })

      const result = await response.json()

      if (result.success) {
        // AI analiz sonuçlarını state'e kaydet
        setAIAnalysis(result.analysis)
        setShowAnalysis(true)
      } else {
        throw new Error(result.error || 'AI analizi başarısız')
      }

    } catch (error) {
      console.error('AI Analysis Error:', error)
      alert('AI analizi sırasında bir hata oluştu. Lütfen tekrar deneyin.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const renderMainContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return renderDashboard()
      case 'calendar':
        return renderCalendar()
      case 'analytics':
        return renderAnalytics()
      case 'services':
        return renderServices()
      case 'meta-ads':
        return renderMetaAds()
      case 'team-notes':
        return renderTeamNotes()
      default:
        return renderDashboard()
    }
  }

  const renderDashboard = () => (
    <>
      <h2 className="text-3xl font-playfair text-luxury-black mb-2">Dashboard</h2>
      <p className="text-gray-600 mb-8">
        Projelerinizin genel durumu ve önemli metrikler
      </p>

      {/* Özet Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl"
          >
          <div className="flex items-center justify-between">
              <div>
              <p className="text-sm text-gray-500">Aktif Müşteriler</p>
              <p className="text-2xl font-playfair text-luxury-gold">0</p>
              </div>
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
              <FaUser size={20} className="text-blue-500" />
            </div>
          </div>
          <div className="mt-2">
            <span className="text-xs text-gray-500">Henüz müşteri yok</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl"
        >
          <div className="flex items-center justify-between">
              <div>
              <p className="text-sm text-gray-500">Aylık Gelir</p>
              <p className="text-2xl font-playfair text-luxury-gold">₺0</p>
              </div>
            <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
              <FaChartLine size={20} className="text-green-500" />
            </div>
          </div>
          <div className="mt-2">
            <span className="text-xs text-gray-500">Henüz gelir yok</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl"
        >
          <div className="flex items-center justify-between">
              <div>
              <p className="text-sm text-gray-500">Aktif Projeler</p>
              <p className="text-2xl font-playfair text-luxury-gold">0</p>
              </div>
            <div className="w-12 h-12 bg-yellow-500/10 rounded-xl flex items-center justify-center">
              <FaCog size={20} className="text-yellow-500" />
            </div>
          </div>
          <div className="mt-2">
            <span className="text-xs text-gray-500">Henüz proje yok</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Bekleyen Ödemeler</p>
              <p className="text-2xl font-playfair text-luxury-gold">₺0</p>
              </div>
            <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center">
              <FaBell size={20} className="text-red-500" />
              </div>
          </div>
          <div className="mt-2">
            <span className="text-xs text-gray-500">Bekleyen ödeme yok</span>
          </div>
        </motion.div>
            </div>

      {/* Boş Durum */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl"
        >
          <h3 className="text-lg font-playfair text-luxury-black mb-4 flex items-center gap-2">
            <FaComment size={18} />
            Son Aktiviteler
          </h3>
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaComment size={24} className="text-gray-400" />
            </div>
            <p className="text-gray-500">Henüz aktivite yok</p>
            <p className="text-sm text-gray-400">İlk müşterinizi eklediğinizde burada görünecek</p>
            </div>
          </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl"
        >
          <h3 className="text-lg font-playfair text-luxury-black mb-4 flex items-center gap-2">
            <FaCalendar size={18} />
            Yaklaşan Görevler
          </h3>
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaCalendar size={24} className="text-gray-400" />
            </div>
            <p className="text-gray-500">Henüz görev yok</p>
            <p className="text-sm text-gray-400">Projelerinizi eklediğinizde görevler burada görünecek</p>
          </div>
        </motion.div>
      </div>
    </>
  )


  const renderCalendar = () => {
    
    const monthNames = [
      'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
      'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
    ]
    
    const dayNames = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']
    
    const getDaysInMonth = (date: Date) => {
      return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
    }
    
    const getFirstDayOfMonth = (date: Date) => {
      const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay()
      return firstDay === 0 ? 6 : firstDay - 1 // Pazartesi = 0
    }
    
    const isToday = (day: number) => {
      const today = new Date()
      return (
        day === today.getDate() &&
        currentDate.getMonth() === today.getMonth() &&
        currentDate.getFullYear() === today.getFullYear()
      )
    }
    
    const goToPreviousMonth = () => {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
    }
    
    const goToNextMonth = () => {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
    }
    
    const goToToday = () => {
      setCurrentDate(new Date())
    }
    
    const daysInMonth = getDaysInMonth(currentDate)
    const firstDay = getFirstDayOfMonth(currentDate)
    const days = []
    
    // Boş günler (önceki aydan kalan)
    for (let i = 0; i < firstDay; i++) {
      days.push(null)
    }
    
    // Bu ayın günleri
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }
    
    // Gerçek içerik verilerini al
    const getContentForDay = (day: number) => {
      const currentYear = currentDate.getFullYear()
      const currentMonth = currentDate.getMonth() + 1
      const dayKey = `${currentYear}-${currentMonth.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
      
      const dayContents = contents.filter(content => content.date === dayKey)
      if (dayContents.length === 0) return null
      
      return {
        count: dayContents.length,
        contents: dayContents
      }
    }

    return (
      <>
        <h2 className="text-3xl font-playfair text-luxury-black mb-2">İçerik Takvimi</h2>
        <p className="text-gray-600 mb-8">
          AI ile oluşturulan içerikleri planlayın ve onay durumlarını takip edin
        </p>

        {/* Takvim Görünümü */}
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl mb-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-playfair text-luxury-black">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <div className="flex gap-2">
              <button 
                onClick={goToPreviousMonth}
                className="px-4 py-2 bg-luxury-gold/10 text-luxury-gold rounded-lg hover:bg-luxury-gold/20 transition-colors text-sm font-medium"
              >
                Önceki Ay
              </button>
              <button 
                onClick={goToToday}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
              >
                Bugün
              </button>
              <button 
                onClick={goToNextMonth}
                className="px-4 py-2 bg-luxury-gold/10 text-luxury-gold rounded-lg hover:bg-luxury-gold/20 transition-colors text-sm font-medium"
              >
                Sonraki Ay
              </button>
            </div>
            </div>
            
          {/* Takvim Grid */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {dayNames.map(day => (
              <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                {day}
              </div>
            ))}
            </div>
            
          <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => {
              if (day === null) {
                return <div key={index} className="min-h-20"></div>
              }
              
              const content = getContentForDay(day)
              const today = isToday(day)
              
              return (
                <div
                  key={day}
                  onClick={() => handleDateClick(day)}
                  className={`min-h-20 border border-gray-200 rounded-lg p-2 cursor-pointer hover:bg-luxury-gold/10 transition-colors relative ${
                    content ? 'bg-luxury-gold/5 border-luxury-gold/20' : ''
                  } ${today ? 'bg-blue-50 border-blue-200' : ''}`}
                >
                  <div className={`text-sm font-medium ${today ? 'text-blue-600 font-bold' : 'text-gray-700'}`}>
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
            })}
            </div>
          </div>

        {/* Kullanım Talimatı */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            İçerik eklemek için takvimdeki günlere tıklayın
          </p>
        </div>

        {/* İçerik Listesi */}
        {contents.length > 0 && (
          <div className="mt-8 bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
            <h3 className="text-lg font-playfair text-luxury-black mb-4 flex items-center gap-2">
              <FaCalendar size={18} />
              İçerik Listesi
            </h3>
            <div className="space-y-3">
              {contents
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .map((content) => (
                  <div
                    key={content.id}
                    onClick={() => handleContentClick(content)}
                    className="flex items-center justify-between p-3 bg-white/50 rounded-lg cursor-pointer hover:bg-luxury-gold/10 transition-colors border border-gray-200/50"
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
                      <FaArrowRight size={12} className="text-gray-400" />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Yeni İçerik Ekleme */}
      <div className="mt-8 text-center">
        <button
            onClick={() => setShowContentForm(true)}
          className="bg-luxury-gold text-white px-8 py-3 rounded-xl font-medium hover:bg-luxury-gold/90 transition-colors shadow-lg flex items-center gap-2 mx-auto"
        >
          <FaPlus size={16} />
            Yeni İçerik Oluştur
        </button>
      </div>
    </>
  )
  }

  const renderServices = () => (
    <>
      <h2 className="text-3xl font-playfair text-luxury-black mb-2">Satın Alınan Hizmetler</h2>
      <p className="text-gray-600 mb-8">
        Admin panelinden eklenen hizmetleri görüntüleyin
      </p>

      {services.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCog size={32} className="text-gray-400" />
          </div>
          <h3 className="text-xl font-playfair text-luxury-black mb-2">Henüz hizmet yok</h3>
          <p className="text-gray-500 mb-6">Admin panelinden hizmet eklendiğinde burada görünecek</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl"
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
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {new Date(service.createdAt).toLocaleDateString('tr-TR')}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </>
  )

  const renderAnalytics = () => (
    <>
      <h2 className="text-3xl font-playfair text-luxury-black mb-2">Instagram Analizleri</h2>
      <p className="text-gray-600 mb-8">
        Admin panelinden eklenen Instagram hesaplarının detaylı istatistikleri ve performans analizleri
      </p>

      {/* Boş Durum */}
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <FaChartLine size={32} className="text-gray-400" />
        </div>
        <h3 className="text-xl font-playfair text-luxury-black mb-2">Henüz analiz yok</h3>
        <p className="text-gray-500 mb-6">Admin panelinden Instagram hesapları eklendiğinde burada görünecek</p>
      </div>
    </>
  )

  const renderMetaAds = () => (
    <>
      <h2 className="text-3xl font-playfair text-luxury-black mb-2">Meta Reklam Kampanyaları</h2>
      <p className="text-gray-600 mb-8">
        Admin panelinden eklenen Facebook ve Instagram reklam kampanyalarının performansını takip edin
      </p>

      {/* Boş Durum */}
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <FaBullhorn size={32} className="text-gray-400" />
        </div>
        <h3 className="text-xl font-playfair text-luxury-black mb-2">Henüz kampanya yok</h3>
        <p className="text-gray-500 mb-6">Admin panelinden kampanyalar eklendiğinde burada görünecek</p>
      </div>
    </>
  )

  const renderTeamNotes = () => (
    <>
      <h2 className="text-3xl font-playfair text-luxury-black mb-2">Ekip Notları</h2>
      <p className="text-gray-600 mb-8">
        Projeler hakkında ekip üyeleri arasında iletişim ve not paylaşımı
      </p>

      {/* Boş Durum */}
      <div className="text-center py-16 mb-8">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <FaComment size={32} className="text-gray-400" />
          </div>
        <h3 className="text-xl font-playfair text-luxury-black mb-2">Henüz not yok</h3>
        <p className="text-gray-500 mb-6">Ekip üyeleri arasında iletişim kurmaya başlayın</p>
      </div>

      {/* Yeni Not Ekleme */}
      <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
        <h3 className="text-lg font-playfair text-luxury-black mb-4">Yeni Not Ekle</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
            <select className="w-full px-4 py-2 bg-white/50 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold/20">
              <option value="">Kategori seçin</option>
              <option value="designer">Grafik Tasarımcı</option>
              <option value="developer">Web Kodlayıcı</option>
              <option value="owner">Şirket Sahibi</option>
            </select>
            </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Proje</label>
            <select className="w-full px-4 py-2 bg-white/50 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold/20">
              <option value="">Proje seçin</option>
              <option value="elite">Elite Properties</option>
              <option value="maison">Maison Élégance</option>
              <option value="golden">Golden Restaurant</option>
            </select>
            </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Not</label>
            <textarea
              rows={4}
              className="w-full px-4 py-2 bg-white/50 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold/20 resize-none"
              placeholder="Notunuzu buraya yazın..."
            ></textarea>
            </div>
          <button 
            onClick={() => setShowNoteForm(true)}
            className="bg-luxury-gold text-white px-6 py-2 rounded-lg hover:bg-luxury-gold/90 transition-colors font-medium"
          >
            Not Ekle
          </button>
          </div>
        </div>
    </>
  )

  const renderOffers = () => (
    <>
      <h2 className="text-3xl font-playfair text-luxury-black mb-2">Tekliflerim</h2>
      <p className="text-gray-600 mb-8">
        Size özel hazırlanmış teklifler ve fiyatlandırmalar
      </p>

      <div className="grid gap-6">
        {/* Mevcut Teklifler */}
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
          <h3 className="text-xl font-playfair text-luxury-black mb-6 flex items-center gap-2">
            <FaFileAlt size={20} />
            Aktif Teklifler
          </h3>
          
          <div className="space-y-4">
            <div className="bg-gray-50/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-luxury-black">Premium Paket</h4>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Aktif</span>
              </div>
              <p className="text-sm text-gray-600 mb-2">Tüm hizmetleri içeren kapsamlı paket</p>
              <div className="flex items-center justify-between">
                <div className="text-lg font-semibold text-luxury-gold">₺120,000</div>
                <div className="text-xs text-gray-500">6 ay süre</div>
              </div>
            </div>
            
            <div className="bg-gray-50/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-luxury-black">Standart Paket</h4>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Beklemede</span>
              </div>
              <p className="text-sm text-gray-600 mb-2">Temel hizmetleri içeren paket</p>
              <div className="flex items-center justify-between">
                <div className="text-lg font-semibold text-luxury-gold">₺75,000</div>
                <div className="text-xs text-gray-500">4 ay süre</div>
              </div>
            </div>
          </div>
        </div>

        {/* Yeni Teklif İste */}
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
          <h3 className="text-xl font-playfair text-luxury-black mb-6 flex items-center gap-2">
            <FaPlus size={20} />
            Yeni Teklif İste
          </h3>
          
          <div className="space-y-4">
            <div className="bg-luxury-gold/10 rounded-lg p-4">
              <h4 className="font-semibold text-luxury-black mb-2">Hızlı Teklif</h4>
              <p className="text-sm text-gray-600 mb-3">Mevcut analiz sonuçlarınızla hızlı teklif alın</p>
              <button
                onClick={handleRequestOffer}
                className="bg-luxury-gold text-white px-6 py-2 rounded-lg hover:bg-luxury-gold/90 transition-colors font-medium"
              >
                Teklif Al
              </button>
            </div>
            
            <div className="bg-gray-50/50 rounded-lg p-4">
              <h4 className="font-semibold text-luxury-black mb-2">Özel Teklif</h4>
              <p className="text-sm text-gray-600 mb-3">Size özel detaylı bir teklif için formu doldurun</p>
              <button
                onClick={() => setShowProfileForm(true)}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors font-medium"
              >
                Formu Doldur
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )

  const renderMessages = () => (
    <>
      <h2 className="text-3xl font-playfair text-luxury-black mb-2">Mesajlarım</h2>
      <p className="text-gray-600 mb-8">
        Luxerram ekibi ile olan iletişiminiz
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Gelen Mesajlar */}
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
          <h3 className="text-xl font-playfair text-luxury-black mb-6 flex items-center gap-2">
            <FaComment size={20} />
            Gelen Mesajlar
          </h3>
          
          <div className="space-y-4">
            <div className="bg-gray-50/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-luxury-black">Analiz Sonuçları</h4>
                <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">Yeni</span>
              </div>
              <p className="text-sm text-gray-600">Rakip analizi tamamlandı. Sonuçları inceleyin.</p>
              <div className="mt-2 text-xs text-gray-500">2 saat önce</div>
            </div>
            
            <div className="bg-gray-50/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-luxury-black">Teklif Hazır</h4>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Okundu</span>
              </div>
              <p className="text-sm text-gray-600">Size özel teklif hazırlandı. Detayları görün.</p>
              <div className="mt-2 text-xs text-gray-500">1 gün önce</div>
            </div>
            
            <div className="bg-gray-50/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-luxury-black">Hoş Geldiniz</h4>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Okundu</span>
              </div>
              <p className="text-sm text-gray-600">Luxerram ailesine hoş geldiniz!</p>
              <div className="mt-2 text-xs text-gray-500">3 gün önce</div>
            </div>
          </div>
        </div>

        {/* Hızlı İletişim */}
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
          <h3 className="text-xl font-playfair text-luxury-black mb-6 flex items-center gap-2">
            <FaPaperPlane size={20} />
            Hızlı İletişim
          </h3>
          
          <div className="space-y-4">
            <div className="bg-luxury-gold/10 rounded-lg p-4">
              <h4 className="font-semibold text-luxury-black mb-2">WhatsApp</h4>
              <p className="text-sm text-gray-600 mb-3">Anında mesaj gönderin</p>
              <button
                onClick={() => window.open('https://wa.me/905411632505', '_blank')}
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm font-medium flex items-center gap-2"
              >
                <FaWhatsapp size={14} />
                Mesaj Gönder
              </button>
            </div>
            
            <div className="bg-gray-50/50 rounded-lg p-4">
              <h4 className="font-semibold text-luxury-black mb-2">Telefon</h4>
              <p className="text-sm text-gray-600 mb-3">Doğrudan arama yapın</p>
              <button
                onClick={() => window.open('tel:+905411632505')}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium flex items-center gap-2"
              >
                <FaPhone size={14} />
                Ara
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )

  const handleRequestOffer = async () => {
    try {
      const message = `🎯 *YENİ TEKLİF TALEBİ* - LUXERRAM

👤 *Müşteri Bilgileri:*
• Ad: ${user?.name}
• Şirket: ${profile.companyName}
• Sektör: ${profile.sector}
• Telefon: ${user?.phone || 'Belirtilmedi'}
• E-posta: ${user?.email}

🎯 *Hedefler:*
• Ciro Hedefi: ${profile.revenueGoal}
• Sosyal Medya Hedefi: ${profile.socialMediaGoal}
• Marka Bilinirliği Hedefi: ${profile.brandAwarenessGoal}

✅ *İstekler:*
• Web Sitesi: ${profile.needsWebsite ? '✅ Evet' : '❌ Hayır'}
• Sosyal Medya: ${profile.needsSocialMedia ? '✅ Evet' : '❌ Hayır'}
• Video Prodüksiyon: ${profile.needsVideoProduction ? '✅ Evet' : '❌ Hayır'}
• Tanıtım Filmi: ${profile.needsPromotionalVideo ? '✅ Evet' : '❌ Hayır'}

📝 *Notlar:*
${profile.notes || 'Belirtilmedi'}

⏰ *Talep Zamanı:* ${new Date().toLocaleString('tr-TR')}

🚀 Bu müşteri için en uygun strateji ve bütçe önerisi hazırlayın.`

      // WhatsApp web linkini aç
      const whatsappUrl = `https://wa.me/905411632505?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, '_blank')

      // Aynı zamanda API'ye de gönder (admin panel için)
      await fetch('/api/whatsapp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          phoneNumber: '905411632505' // Ajans numarası
        })
      })

      // Başarı mesajı
      alert('Teklif talebiniz başarıyla gönderildi! WhatsApp üzerinden sizinle iletişime geçeceğiz.')

    } catch (error) {
      console.error('WhatsApp gönderim hatası:', error)
      alert('Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.')
    }
  }

  const handleSplashComplete = () => {
    setShowSplash(false)
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-luxury-gold"></div>
      </div>
    )
  }

  return (
    <>
      {showSplash && <DashboardSplash onComplete={handleSplashComplete} />}
      
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 flex">
      {/* Sol Menü */}
      <motion.div
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-64 bg-white/80 backdrop-blur-xl border-r border-gray-200/50 shadow-xl"
      >
        <div className="p-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-8"
          >
            <h1 className="font-playfair text-2xl tracking-widest text-luxury-black">LUXERRAM</h1>
            <p className="text-sm text-gray-500 mt-1">Müşteri Paneli</p>
          </motion.div>

          <nav className="space-y-2">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
                onClick={() => setActiveMenu(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  activeMenu === item.id
                    ? 'bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20'
                    : 'text-gray-600 hover:bg-gray-100/50 hover:text-luxury-gold'
                }`}
              >
                <item.icon size={18} />
                <span className="font-medium">{item.label}</span>
              </motion.button>
            ))}
          </nav>
        </div>
      </motion.div>

      {/* Ana İçerik */}
      <div className="flex-1 flex flex-col">
        {/* Üst Header */}
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 px-8 py-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-luxury-gold to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">{user.name.charAt(0)}</span>
              </div>
              <div>
                <h1 className="text-2xl font-playfair text-luxury-black">
                  Merhaba, <span className="text-luxury-gold">{user.name.split(' ')[0]}</span>
                </h1>
                <p className="text-sm text-luxury-black/60">
                  {user.company}
                  {user.city && ` • ${user.city}`}
                  {user.foundedYear && ` • ${user.foundedYear}`}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="p-3 text-gray-500 hover:text-luxury-gold transition-colors">
                <FaBell size={20} />
              </button>
              
              <button
                onClick={() => setShowProfileForm(true)}
                className="flex items-center gap-2 bg-luxury-gold text-white px-6 py-3 rounded-xl font-medium hover:bg-luxury-gold/90 transition-colors shadow-lg"
              >
                <FaPlus size={16} />
                YENİ BRIEF OLUŞTUR
              </button>
              
              <button className="p-3 text-gray-500 hover:text-luxury-gold transition-colors">
                <FaSync size={20} />
              </button>
            </div>
          </div>

        </motion.header>

        {/* Ana İçerik Alanı */}
        <div className="flex-1 flex">
          {/* Sol Panel - Dinamik İçerik */}
          <div className="flex-1 p-8">
            <motion.div
              key={activeMenu}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {renderMainContent()}
            </motion.div>
          </div>

          {/* Sağ Panel - AI Asistan ve Destek */}
          <div className="w-80 bg-white/40 backdrop-blur-xl border-l border-gray-200/50 p-6">
            <div className="space-y-6">
              {/* AI Asistan */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl"
              >
                <div className="flex items-center gap-2 mb-4">
                  <FaFolder size={18} className="text-luxury-gold" />
                  <span className="font-semibold text-luxury-black">AI Asistan</span>
                </div>
                
                <p className="text-sm text-gray-600 mb-4">7/24 size yardımcı</p>

                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`p-3 rounded-xl ${
                        message.sender === 'user'
                          ? 'bg-luxury-gold/10 ml-8'
                          : 'bg-gray-100/50 mr-8'
                      }`}
                    >
                      <p className="text-sm text-gray-800">{message.text}</p>
                      <p className="text-xs text-gray-500 mt-1">{message.timestamp}</p>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="bg-gray-100/50 mr-8 p-3 rounded-xl">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Mesajınızı yazın..."
                    className="flex-1 px-3 py-2 bg-white/50 border border-gray-200/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/20"
                  />
                  <button
                    onClick={sendMessage}
                    className="p-2 bg-luxury-gold text-white rounded-lg hover:bg-luxury-gold/90 transition-colors"
                  >
                    <FaPaperPlane size={14} />
                  </button>
                </div>
              </motion.div>

              {/* Hızlı Destek */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl"
              >
                <h3 className="font-semibold text-luxury-black mb-2">Hızlı Destek</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Sorularınız mı var? Luxerram ekibi size yardımcı olmaya hazır.
                </p>

                <div className="space-y-3">
                  <button
                    onClick={() => window.open('https://wa.me/905411632505', '_blank')}
                    className="w-full flex items-center gap-3 bg-luxury-gold text-white px-4 py-3 rounded-xl font-medium hover:bg-luxury-gold/90 transition-colors shadow-lg"
                  >
                    <FaWhatsapp size={16} />
                    WhatsApp ile İletişim
                  </button>
                  
                  <button
                    onClick={() => window.open('tel:+905411632505')}
                    className="w-full flex items-center gap-3 bg-luxury-gold text-white px-4 py-3 rounded-xl font-medium hover:bg-luxury-gold/90 transition-colors shadow-lg"
                  >
                    <FaPhone size={16} />
                    Bizi Arayın
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Profil Formu Modal */}
      <AnimatePresence>
        {showProfileForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowProfileForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-playfair text-luxury-black">Profil Oluştur</h2>
                <button
                  onClick={() => setShowProfileForm(false)}
                  className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
                >
                  <FaTimes size={20} />
                </button>
              </div>

              <form onSubmit={handleProfileSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                      Firma Adı *
                    </label>
                    <input
                      type="text"
                      value={profile.companyName}
                      onChange={(e) => setProfile({ ...profile, companyName: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-white/50 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-luxury-gold/20"
                      placeholder="Firma adınız"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                      Sektör *
                    </label>
                    <select
                      value={profile.sector}
                      onChange={(e) => setProfile({ ...profile, sector: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-white/50 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-luxury-gold/20"
                    >
                      <option value="">Sektör seçin</option>
                      <option value="fashion">Moda & Lüks</option>
                      <option value="realestate">Emlak</option>
                      <option value="hospitality">Otelcilik</option>
                      <option value="automotive">Otomotiv</option>
                      <option value="food">Yiyecek & İçecek</option>
                      <option value="beauty">Güzellik & Wellness</option>
                      <option value="technology">Teknoloji</option>
                      <option value="finance">Finans</option>
                      <option value="retail">Perakende</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                      Ciro Hedefi *
                    </label>
                    <input
                      type="text"
                      value={profile.revenueGoal}
                      onChange={(e) => setProfile({ ...profile, revenueGoal: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-white/50 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-luxury-gold/20"
                      placeholder="örn: 500,000 TL aylık"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                      Sosyal Medya Hedefi *
                    </label>
                    <input
                      type="text"
                      value={profile.socialMediaGoal}
                      onChange={(e) => setProfile({ ...profile, socialMediaGoal: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-white/50 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-luxury-gold/20"
                      placeholder="örn: 10K takipçi, %5 etkileşim"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                      Marka Bilinirliği Hedefi *
                    </label>
                    <input
                      type="text"
                      value={profile.brandAwarenessGoal}
                      onChange={(e) => setProfile({ ...profile, brandAwarenessGoal: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-white/50 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-luxury-gold/20"
                      placeholder="örn: Türkiye geneli %20 bilinirlik"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    İstekler ve Notlar
                  </label>
                  <textarea
                    value={profile.notes}
                    onChange={(e) => setProfile({ ...profile, notes: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/50 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-luxury-gold/20 resize-none"
                    placeholder="Özel isteklerinizi ve notlarınızı buraya yazabilirsiniz..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-3">
                    İhtiyaçlarınız
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="flex items-center gap-3 p-3 bg-white/50 rounded-xl cursor-pointer hover:bg-white/70 transition-colors">
                      <input
                        type="checkbox"
                        checked={profile.needsWebsite}
                        onChange={(e) => setProfile({ ...profile, needsWebsite: e.target.checked })}
                        className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold/20"
                      />
                      <FaGlobe size={16} className="text-luxury-gold" />
                      <span className="text-sm">Web Sitesi</span>
                    </label>

                    <label className="flex items-center gap-3 p-3 bg-white/50 rounded-xl cursor-pointer hover:bg-white/70 transition-colors">
                      <input
                        type="checkbox"
                        checked={profile.needsSocialMedia}
                        onChange={(e) => setProfile({ ...profile, needsSocialMedia: e.target.checked })}
                        className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold/20"
                      />
                      <FaBullhorn size={16} className="text-luxury-gold" />
                      <span className="text-sm">Sosyal Medya</span>
                    </label>

                    <label className="flex items-center gap-3 p-3 bg-white/50 rounded-xl cursor-pointer hover:bg-white/70 transition-colors">
                      <input
                        type="checkbox"
                        checked={profile.needsVideoProduction}
                        onChange={(e) => setProfile({ ...profile, needsVideoProduction: e.target.checked })}
                        className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold/20"
                      />
                      <FaVideo size={16} className="text-luxury-gold" />
                      <span className="text-sm">Video Prodüksiyon</span>
                    </label>

                    <label className="flex items-center gap-3 p-3 bg-white/50 rounded-xl cursor-pointer hover:bg-white/70 transition-colors">
                      <input
                        type="checkbox"
                        checked={profile.needsPromotionalVideo}
                        onChange={(e) => setProfile({ ...profile, needsPromotionalVideo: e.target.checked })}
                        className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold/20"
                      />
                      <FaCamera size={16} className="text-luxury-gold" />
                      <span className="text-sm">Tanıtım Filmi</span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowProfileForm(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    disabled={isAnalyzing}
                    className="flex-1 px-6 py-3 bg-luxury-gold text-white rounded-xl hover:bg-luxury-gold/90 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isAnalyzing ? (
                      <>
                        <FaSpinner className="animate-spin" size={16} />
                        AI Analiz Ediyor...
                      </>
                    ) : (
                      <>
                        <FaRocket size={16} />
                        AI Brief Analizi
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Analiz Sonuçları Modal */}
      <AnimatePresence>
        {showAnalysis && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowAnalysis(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-playfair text-luxury-black">AI Brief Analiz Sonuçları</h2>
                <button
                  onClick={() => setShowAnalysis(false)}
                  className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
                >
                  <FaTimes size={20} />
                </button>
              </div>

              <div className="space-y-6">
                {/* SWOT Analizi */}
                {aiAnalysis?.swotAnalysis && (
                  <div className="bg-white/50 rounded-xl p-6 border border-gray-200/50">
                    <h3 className="text-lg font-semibold text-luxury-black mb-4 flex items-center gap-2">
                      <FaChartLine size={18} />
                      SWOT Analizi
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-green-600 mb-2">Güçlü Yanlar</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {aiAnalysis.swotAnalysis.strengths?.map((strength: string, index: number) => (
                            <li key={index}>• {strength}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-red-600 mb-2">Zayıf Yanlar</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {aiAnalysis.swotAnalysis.weaknesses?.map((weakness: string, index: number) => (
                            <li key={index}>• {weakness}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-blue-600 mb-2">Fırsatlar</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {aiAnalysis.swotAnalysis.opportunities?.map((opportunity: string, index: number) => (
                            <li key={index}>• {opportunity}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-orange-600 mb-2">Tehditler</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {aiAnalysis.swotAnalysis.threats?.map((threat: string, index: number) => (
                            <li key={index}>• {threat}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* Rakip Analizi */}
                <div className="bg-white/50 rounded-xl p-6 border border-gray-200/50">
                  <h3 className="text-lg font-semibold text-luxury-black mb-4 flex items-center gap-2">
                    <FaCrosshairs size={18} />
                    Rakip Analizi
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {aiAnalysis?.competitors?.length > 0 ? (
                      aiAnalysis.competitors.map((competitor: any, index: number) => (
                        <div key={index} className="bg-gray-50/50 rounded-lg p-4">
                          <h4 className="font-semibold text-luxury-black mb-2">{competitor.name}</h4>
                          <p className="text-sm text-gray-600 mb-2">{competitor.socialStrategy}</p>
                          <p className="text-xs text-gray-500">Takipçi: {competitor.followerCount}</p>
                          <p className="text-xs text-gray-500">Etkileşim: {competitor.engagementRate}</p>
                          {competitor.strengths && (
                            <div className="mt-2">
                              <p className="text-xs font-semibold text-green-600">Güçlü Yanlar:</p>
                              <p className="text-xs text-gray-600">{competitor.strengths.join(', ')}</p>
                            </div>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="col-span-3 text-center text-gray-500 py-8">
                        Rakip analizi yükleniyor...
                      </div>
                    )}
                  </div>
                </div>

                {/* Strateji Önerileri */}
                {aiAnalysis?.strategies && (
                  <div className="bg-white/50 rounded-xl p-6 border border-gray-200/50">
                    <h3 className="text-lg font-semibold text-luxury-black mb-4 flex items-center gap-2">
                      <FaRocket size={18} />
                      Strateji Önerileri
                    </h3>
                    <div className="space-y-4">
                      {aiAnalysis.strategies.map((strategy: any, index: number) => (
                        <div key={index} className="bg-gray-50/50 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-semibold text-luxury-black">{strategy.title}</h4>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              strategy.priority === 'Yüksek' ? 'bg-red-100 text-red-800' :
                              strategy.priority === 'Orta' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {strategy.priority}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{strategy.description}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>⏱️ {strategy.timeline}</span>
                            <span>💰 {strategy.budget}</span>
                            <span>📈 ROI: {strategy.expectedROI}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bütçe Detayı */}
                {aiAnalysis?.budgetBreakdown && (
                  <div className="bg-white/50 rounded-xl p-6 border border-gray-200/50">
                    <h3 className="text-lg font-semibold text-luxury-black mb-4 flex items-center gap-2">
                      <FaLightbulb size={18} />
                      Bütçe Detayı
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-luxury-black mb-2">Toplam Bütçe</h4>
                        <div className="text-3xl font-playfair text-luxury-gold mb-2">
                          ₺{aiAnalysis.budgetBreakdown.total?.toLocaleString() || '0'}
                        </div>
                        <p className="text-sm text-gray-600">6 aylık proje</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-luxury-black mb-2">Bütçe Dağılımı</h4>
                        <div className="space-y-2 text-sm">
                          {aiAnalysis.budgetBreakdown.website > 0 && (
                            <div className="flex justify-between">
                              <span>Web Sitesi:</span>
                              <span>₺{aiAnalysis.budgetBreakdown.website.toLocaleString()}</span>
                            </div>
                          )}
                          {aiAnalysis.budgetBreakdown.socialMedia > 0 && (
                            <div className="flex justify-between">
                              <span>Sosyal Medya:</span>
                              <span>₺{aiAnalysis.budgetBreakdown.socialMedia.toLocaleString()}</span>
                            </div>
                          )}
                          {aiAnalysis.budgetBreakdown.videoProduction > 0 && (
                            <div className="flex justify-between">
                              <span>Video Prodüksiyon:</span>
                              <span>₺{aiAnalysis.budgetBreakdown.videoProduction.toLocaleString()}</span>
                            </div>
                          )}
                          {aiAnalysis.budgetBreakdown.promotionalVideo > 0 && (
                            <div className="flex justify-between">
                              <span>Tanıtım Filmi:</span>
                              <span>₺{aiAnalysis.budgetBreakdown.promotionalVideo.toLocaleString()}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Risk Analizi */}
                {aiAnalysis?.riskAnalysis && (
                  <div className="bg-white/50 rounded-xl p-6 border border-gray-200/50">
                    <h3 className="text-lg font-semibold text-luxury-black mb-4 flex items-center gap-2">
                      <FaChartLine size={18} />
                      Risk Analizi
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <h4 className="font-semibold text-red-600 mb-2">Yüksek Risk</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {aiAnalysis.riskAnalysis.high?.map((risk: string, index: number) => (
                            <li key={index}>• {risk}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-yellow-600 mb-2">Orta Risk</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {aiAnalysis.riskAnalysis.medium?.map((risk: string, index: number) => (
                            <li key={index}>• {risk}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-600 mb-2">Düşük Risk</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {aiAnalysis.riskAnalysis.low?.map((risk: string, index: number) => (
                            <li key={index}>• {risk}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    {aiAnalysis.riskAnalysis.mitigation && (
                      <div className="mt-4">
                        <h4 className="font-semibold text-blue-600 mb-2">Risk Azaltma Stratejileri</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {aiAnalysis.riskAnalysis.mitigation.map((strategy: string, index: number) => (
                            <li key={index}>• {strategy}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setShowAnalysis(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    Kapat
                  </button>
                  <button
                    onClick={handleRequestOffer}
                    className="flex-1 px-6 py-3 bg-luxury-gold text-white rounded-xl hover:bg-luxury-gold/90 transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    <FaArrowRight size={16} />
                    Teklif Al
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form Modals */}

      {showContentForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <h3 className="text-xl font-playfair text-luxury-black mb-4">
              {editingContentId ? 'İçeriği Düzenle' : 
               selectedDate ? `${selectedDate} için İçerik Oluştur` : 'Yeni İçerik Oluştur'}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">İçerik Başlığı *</label>
                <input 
                  type="text" 
                  value={contentForm.title}
                  onChange={(e) => setContentForm({...contentForm, title: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold/20"
                  placeholder="İçerik başlığını girin"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tarih *</label>
                <input 
                  type="date" 
                  value={contentForm.date}
                  onChange={(e) => setContentForm({...contentForm, date: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Açıklama *</label>
                <textarea 
                  rows={3}
                  value={contentForm.description}
                  onChange={(e) => setContentForm({...contentForm, description: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold/20 resize-none"
                  placeholder="İçerik açıklamasını girin"
                ></textarea>
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  onClick={() => {
                    setShowContentForm(false)
                    setSelectedDate(null)
                    setEditingContentId(null)
                    setContentForm({ title: '', date: '', description: '' })
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  İptal
                </button>
                <button 
                  onClick={addContent}
                  className="flex-1 px-4 py-2 bg-luxury-gold text-white rounded-lg hover:bg-luxury-gold/90 transition-colors"
                >
                  {editingContentId ? 'Güncelle' : 'Oluştur'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}




      {showNoteForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <h3 className="text-xl font-playfair text-luxury-black mb-4">Yeni Not Ekle</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold/20">
                  <option>Genel</option>
                  <option>Proje</option>
                  <option>Toplantı</option>
                  <option>Hatırlatma</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Not</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold/20 resize-none"
                  placeholder="Notunuzu buraya yazın..."
                ></textarea>
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  onClick={() => setShowNoteForm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  İptal
                </button>
                <button 
                  onClick={addTeamNote}
                  className="flex-1 px-4 py-2 bg-luxury-gold text-white rounded-lg hover:bg-luxury-gold/90 transition-colors"
                >
                  Ekle
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* İçerik Detay Modal */}
      {showContentDetail && selectedContent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-playfair text-luxury-black">İçerik Detayı</h3>
              <button
                onClick={() => {
                  setShowContentDetail(false)
                  setSelectedContent(null)
                }}
                className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
              >
                <FaTimes size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tarih</label>
                <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-800">
                  {new Date(selectedContent.date).toLocaleDateString('tr-TR', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Başlık</label>
                <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-800">
                  {selectedContent.title}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Açıklama</label>
                <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-800 min-h-20">
                  {selectedContent.description}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Durum</label>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedContent.status === 'approved' 
                      ? 'bg-green-100 text-green-800' 
                      : selectedContent.status === 'rejected'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {selectedContent.status === 'approved' ? 'Onaylandı' : 
                     selectedContent.status === 'rejected' ? 'Reddedildi' : 'Beklemede'}
                  </span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Oluşturulma Tarihi</label>
                <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-800">
                  {new Date(selectedContent.createdAt).toLocaleString('tr-TR')}
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 pt-6">
              <button
                onClick={() => {
                  setShowContentDetail(false)
                  setSelectedContent(null)
                }}
                className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Kapat
              </button>
              
              <button
                onClick={() => editContent(selectedContent)}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
              >
                <FaCog size={14} />
                Düzenle
              </button>
              
              {selectedContent.status === 'pending' && (
                <>
                  <button
                    onClick={() => {
                      approveContent(selectedContent.id)
                      setShowContentDetail(false)
                      setSelectedContent(null)
                    }}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2"
                  >
                    <FaCheck size={14} />
                    Onayla
                  </button>
                  
                  <button
                    onClick={() => {
                      rejectContent(selectedContent.id)
                      setShowContentDetail(false)
                      setSelectedContent(null)
                    }}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                  >
                    <FaTimes size={14} />
                    Reddet
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
      </div>
    </>
  )
}