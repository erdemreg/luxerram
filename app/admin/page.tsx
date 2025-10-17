'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaFileAlt, 
  FaDownload, 
  FaEye, 
  FaEdit, 
  FaTrash, 
  FaSearch,
  FaFilter,
  FaWhatsapp,
  FaChartBar,
  FaUsers,
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaPlay,
  FaPlus,
  FaBell,
  FaSync,
  FaFolder,
  FaList,
  FaComment,
  FaCog,
  FaSignOutAlt,
  FaUser,
  FaMoneyBillWave,
  FaBuilding,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCalendar,
  FaTimes,
  FaArrowRight,
  FaLightbulb,
  FaTrophy,
  FaStar,
  FaRocket,
  FaCrosshairs,
  FaGlobe,
  FaVideo,
  FaCamera,
  FaBullhorn,
  FaKey,
  FaStickyNote
} from 'react-icons/fa'

interface Brief {
  _id: string
  userId: string
  userName: string
  userEmail: string
  userCompany: string
  userCity?: string
  userFoundedYear?: string
  userPhone?: string
  revenueGoal: string
  socialMediaGoal: string
  brandAwarenessGoal: string
  needsWebsite: boolean
  needsSocialMedia: boolean
  needsVideoProduction: boolean
  needsPromotionalVideo: boolean
  notes: string
  analysisResult?: {
    competitors: Array<{
      name: string
      industry: string
      socialStrategy: string
      followerCount: string
      engagementRate: string
    }>
    budgetEstimate: {
      min: number
      max: number
      currency: string
    }
    recommendations: string[]
  }
  status: 'pending' | 'analyzed' | 'in-progress' | 'completed'
  createdAt: string
  updatedAt: string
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
  agreedPrice?: number
  servicesReceived?: string
  instagramUrl?: string
  website?: string
  address?: string
  notes?: string
  contractStartDate?: string
  contractEndDate?: string
}

interface Financial {
  id: string
  businessId: string
  businessName: string
  type: 'income' | 'expense'
  amount: number
  description: string
  category: string
  date: string
  createdAt: string
}

interface Message {
  id: string
  text: string
  sender: 'user' | 'admin'
  timestamp: string
  businessId?: string
}

interface Content {
  id: string
  title: string
  date: string
  description: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
  businessId?: string
}

interface Service {
  id: string
  name: string
  quantity: number
  clientId: string
  createdAt: string
  businessId?: string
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
  businessIds?: string[] // Birden fazla firma desteği (yeni format)
  businessId?: string // Tek firma desteği (eski format - geriye uyumluluk)
  tasks: string[]
  notes: string
  createdAt: string
}

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [activeMenu, setActiveMenu] = useState<string>('dashboard')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  
  // Data states
  const [briefs, setBriefs] = useState<Brief[]>([])
  const [businesses, setBusinesses] = useState<Business[]>([])
  const [financials, setFinancials] = useState<Financial[]>([])
  const [selectedFinancialsBusinessId, setSelectedFinancialsBusinessId] = useState<string>('')
  const [messages, setMessages] = useState<Message[]>([])
  const [selectedMessagesBusinessId, setSelectedMessagesBusinessId] = useState<string>('')
  const [services, setServices] = useState<Service[]>([])
  const [selectedServicesBusinessId, setSelectedServicesBusinessId] = useState<string>('')
  const [instagramAnalytics, setInstagramAnalytics] = useState<InstagramAnalytics[]>([])
  const [selectedInstagramBusinessId, setSelectedInstagramBusinessId] = useState<string>('')
  const [metaAds, setMetaAds] = useState<MetaAd[]>([])
  const [selectedMetaAdsBusinessId, setSelectedMetaAdsBusinessId] = useState<string>('')
  const [teamNotes, setTeamNotes] = useState<TeamNote[]>([])
  const [selectedTeamNotesBusinessId, setSelectedTeamNotesBusinessId] = useState<string>('')
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [editingTeamMemberId, setEditingTeamMemberId] = useState<string | null>(null)
  const [selectedGeneralAnalyticsBusinessId, setSelectedGeneralAnalyticsBusinessId] = useState<string | null>(null)
  
  // Form states
  const [showBusinessForm, setShowBusinessForm] = useState(false)
  const [showFinancialForm, setShowFinancialForm] = useState(false)
  const [showServiceForm, setShowServiceForm] = useState(false)
  const [showInstagramForm, setShowInstagramForm] = useState(false)
  const [showMetaAdsForm, setShowMetaAdsForm] = useState(false)
  const [showTeamNoteForm, setShowTeamNoteForm] = useState(false)
  const [showTeamMemberForm, setShowTeamMemberForm] = useState(false)
  const [editingBusinessId, setEditingBusinessId] = useState<string | null>(null)
  
  // Business form
  const [businessForm, setBusinessForm] = useState({
    name: '',
    owner: '',
    email: '',
    phone: '',
    city: '',
    sector: '',
    foundedYear: '',
    password: '',
    status: 'active' as 'active' | 'inactive' | 'suspended',
    agreedPrice: 0,
    servicesReceived: '',
    instagramUrl: '',
    website: '',
    address: '',
    notes: '',
    contractStartDate: '',
    contractEndDate: ''
  })
  
  // Financial form
  const [financialForm, setFinancialForm] = useState({
    businessId: '',
    type: 'income' as 'income' | 'expense',
    amount: 0,
    description: '',
    category: '',
    date: ''
  })
  
  // Service form
  const [serviceForm, setServiceForm] = useState({
    name: '',
    quantity: 0,
    businessId: ''
  })
  
  const [instagramForm, setInstagramForm] = useState({
    instagramUsername: '',
    accountOwner: '',
    businessId: ''
  })
  
  const [metaAdsForm, setMetaAdsForm] = useState({
    campaignName: '',
    platform: 'both' as 'facebook' | 'instagram' | 'both',
    budget: 0,
    businessId: ''
  })
  
  const [teamNoteForm, setTeamNoteForm] = useState({
    title: '',
    content: '',
    author: 'Admin',
    businessId: '',
    priority: 'medium' as 'low' | 'medium' | 'high'
  })
  
  const [teamMemberForm, setTeamMemberForm] = useState({
    name: '',
    position: '',
    email: '',
    phone: '',
    password: '',
    startDate: '',
    salary: 0,
    status: 'active' as 'active' | 'inactive' | 'terminated',
    businessIds: [] as string[], // Birden fazla firma seçimi
    tasks: [] as string[],
    notes: ''
  })
  
  // Messages
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  
  // Content Calendar
  const [contents, setContents] = useState<Content[]>([])
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('')
  const [showContentForm, setShowContentForm] = useState(false)
  const [showContentDetail, setShowContentDetail] = useState(false)
  const [selectedContent, setSelectedContent] = useState<Content | null>(null)
  const [editingContentId, setEditingContentId] = useState<string | null>(null)
  const [contentForm, setContentForm] = useState({
    title: '',
    date: '',
    description: '',
    businessId: ''
  })

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: FaFolder },
    { id: 'businesses', label: 'İşletmeler', icon: FaBuilding },
    { id: 'briefs', label: 'Briefler', icon: FaFileAlt },
    { id: 'content-calendar', label: 'İçerik Takvimi', icon: FaCalendarAlt },
    { id: 'services', label: 'Hizmetler', icon: FaCog },
    { id: 'financials', label: 'Finans', icon: FaMoneyBillWave },
    { id: 'messages', label: 'Mesajlar', icon: FaComment },
    { id: 'instagram-analytics', label: 'Instagram Analizleri', icon: FaCamera },
    { id: 'meta-ads', label: 'Meta Reklamlar', icon: FaBullhorn },
    { id: 'team-notes', label: 'Ekip Notları', icon: FaStickyNote },
    { id: 'team-members', label: 'Ekip Üyeleri', icon: FaUsers },
    { id: 'analytics', label: 'Genel Analizler', icon: FaChartBar },
    { id: 'settings', label: 'Ayarlar', icon: FaCog },
    { id: 'logout', label: 'Çıkış', icon: FaSignOutAlt }
  ]

  useEffect(() => {
    // Check if already authenticated
    const savedAuth = localStorage.getItem('luxerram_admin_auth')
    if (savedAuth === 'true') {
      setIsAuthenticated(true)
      loadData()
    }
    setLoading(false) // Loading'i kapat
  }, [])

  // Content calendar için gerçek zamanlı güncelleme
  useEffect(() => {
    if (!isAuthenticated) return

    const interval = setInterval(async () => {
      try {
        const response = await fetch('/api/content-calendar')
        if (response.ok) {
          const result = await response.json()
          const formattedContents = result.contents.map((content: any) => ({
            id: content._id,
            title: content.title,
            date: content.date,
            description: content.description,
            status: content.status,
            type: content.type,
            createdAt: content.createdAt,
            businessId: content.businessId
          }))
          
          // Her zaman güncelle (polling olduğu için)
          setContents(formattedContents)
          localStorage.setItem('luxerram_contents', JSON.stringify(formattedContents))
        }
      } catch (error) {
        console.error('Error polling content calendar:', error)
      }
    }, 30000) // Her 30 saniyede bir kontrol et

    return () => clearInterval(interval)
  }, [isAuthenticated])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === '17074099052Eb') {
      setIsAuthenticated(true)
      localStorage.setItem('luxerram_admin_auth', 'true')
      loadData()
    } else {
      alert('Admin şifresi hatalı!')
    }
  }

  const loadData = async () => {
    // Load businesses
    const savedBusinesses = localStorage.getItem('luxerram_businesses')
    if (savedBusinesses) setBusinesses(JSON.parse(savedBusinesses))
    
    // Load financials
    const savedFinancials = localStorage.getItem('luxerram_financials')
    if (savedFinancials) setFinancials(JSON.parse(savedFinancials))
    
    // Load messages
    const savedMessages = localStorage.getItem('luxerram_messages')
    if (savedMessages) setMessages(JSON.parse(savedMessages))
    
    // Load contents from localStorage first (fast)
    const savedContents = localStorage.getItem('luxerram_contents')
    if (savedContents) setContents(JSON.parse(savedContents))
    
    // Load contents from API in background (non-blocking)
    setTimeout(async () => {
      try {
        const response = await fetch('/api/content-calendar')
        if (response.ok) {
          const result = await response.json()
          const formattedContents = result.contents.map((content: any) => ({
            id: content._id,
            title: content.title,
            date: content.date,
            description: content.description,
            status: content.status,
            type: content.type,
            createdAt: content.createdAt,
            businessId: content.businessId
          }))
          setContents(formattedContents)
          // localStorage'ı da güncelle (fallback için)
          localStorage.setItem('luxerram_contents', JSON.stringify(formattedContents))
        }
      } catch (error) {
        console.error('Error loading content calendar:', error)
      }
    }, 100) // 100ms sonra API çağrısı yap
    
    // Load services
    const savedServices = localStorage.getItem('luxerram_services')
    if (savedServices) setServices(JSON.parse(savedServices))
    
    // Load Instagram analytics
    const savedInstagramAnalytics = localStorage.getItem('luxerram_instagram_analytics')
    if (savedInstagramAnalytics) setInstagramAnalytics(JSON.parse(savedInstagramAnalytics))
    
    // Load Meta ads
    const savedMetaAds = localStorage.getItem('luxerram_meta_ads')
    if (savedMetaAds) setMetaAds(JSON.parse(savedMetaAds))
    
    // Load Team notes
    const savedTeamNotes = localStorage.getItem('luxerram_team_notes')
    if (savedTeamNotes) setTeamNotes(JSON.parse(savedTeamNotes))
    
    // Load Team members
    const savedTeamMembers = localStorage.getItem('luxerram_team_members')
    if (savedTeamMembers) setTeamMembers(JSON.parse(savedTeamMembers))
    
    // Load briefs
    fetchBriefs()
  }

  const addBusiness = () => {
    if (!businessForm.name || !businessForm.owner || !businessForm.email || !businessForm.password) {
      alert('Lütfen tüm gerekli alanları doldurun!')
      return
    }

    if (editingBusinessId) {
      updateBusiness()
      return
    }

    const newBusiness: Business = {
      id: Date.now().toString(),
      name: businessForm.name,
      owner: businessForm.owner,
      email: businessForm.email,
      phone: businessForm.phone,
      city: businessForm.city,
      sector: businessForm.sector,
      foundedYear: businessForm.foundedYear,
      password: businessForm.password,
      status: 'active',
      createdAt: new Date().toISOString(),
      revenue: 0,
      projects: 0,
      agreedPrice: businessForm.agreedPrice,
      servicesReceived: businessForm.servicesReceived,
      instagramUrl: businessForm.instagramUrl,
      website: businessForm.website,
      address: businessForm.address,
      notes: businessForm.notes,
      contractStartDate: businessForm.contractStartDate,
      contractEndDate: businessForm.contractEndDate
    }

    const updatedBusinesses = [...businesses, newBusiness]
    setBusinesses(updatedBusinesses)
    localStorage.setItem('luxerram_businesses', JSON.stringify(updatedBusinesses))
    localStorage.setItem('luxerram_customer_password', businessForm.password)
    
    setBusinessForm({ name: '', owner: '', email: '', phone: '', city: '', sector: '', foundedYear: '', password: '', status: 'active', agreedPrice: 0, servicesReceived: '', instagramUrl: '', website: '', address: '', notes: '', contractStartDate: '', contractEndDate: '' })
    setShowBusinessForm(false)
    alert('İşletme başarıyla eklendi!')
  }

  const addFinancial = () => {
    if (!financialForm.businessId || !financialForm.amount || !financialForm.description) {
      alert('Lütfen tüm gerekli alanları doldurun!')
      return
    }

    const business = businesses.find(b => b.id === financialForm.businessId)
    const newFinancial: Financial = {
      id: Date.now().toString(),
      businessId: financialForm.businessId,
      businessName: business?.name || '',
      type: financialForm.type,
      amount: financialForm.amount,
      description: financialForm.description,
      category: financialForm.category,
      date: financialForm.date,
      createdAt: new Date().toISOString()
    }

    const updatedFinancials = [...financials, newFinancial]
    setFinancials(updatedFinancials)
    localStorage.setItem('luxerram_financials', JSON.stringify(updatedFinancials))
    
    setFinancialForm({ businessId: '', type: 'income', amount: 0, description: '', category: '', date: '' })
    setShowFinancialForm(false)
    alert('Finansal kayıt başarıyla eklendi!')
  }

  const editBusiness = (business: Business) => {
    setBusinessForm({
      name: business.name,
      owner: business.owner,
      email: business.email,
      phone: business.phone,
      city: business.city,
      sector: business.sector || '',
      foundedYear: business.foundedYear,
      password: business.password,
      status: business.status,
      agreedPrice: business.agreedPrice || 0,
      servicesReceived: business.servicesReceived || '',
      instagramUrl: business.instagramUrl || '',
      website: business.website || '',
      address: business.address || '',
      notes: business.notes || '',
      contractStartDate: business.contractStartDate || '',
      contractEndDate: business.contractEndDate || ''
    })
    setEditingBusinessId(business.id)
    setShowBusinessForm(true)
  }

  const updateBusiness = () => {
    if (!businessForm.name || !businessForm.owner || !businessForm.email || !businessForm.password) {
      alert('Lütfen tüm gerekli alanları doldurun!')
      return
    }

    const updatedBusinesses = businesses.map(business => 
      business.id === editingBusinessId 
        ? {
            ...business,
            name: businessForm.name,
            owner: businessForm.owner,
            email: businessForm.email,
            phone: businessForm.phone,
            city: businessForm.city,
            sector: businessForm.sector,
            foundedYear: businessForm.foundedYear,
            password: businessForm.password,
            status: businessForm.status,
            agreedPrice: businessForm.agreedPrice,
            servicesReceived: businessForm.servicesReceived,
            instagramUrl: businessForm.instagramUrl,
            website: businessForm.website,
            address: businessForm.address,
            notes: businessForm.notes,
            contractStartDate: businessForm.contractStartDate,
            contractEndDate: businessForm.contractEndDate
          }
        : business
    )
    
    setBusinesses(updatedBusinesses)
    localStorage.setItem('luxerram_businesses', JSON.stringify(updatedBusinesses))
    
    setBusinessForm({ name: '', owner: '', email: '', phone: '', city: '', sector: '', foundedYear: '', password: '', status: 'active', agreedPrice: 0, servicesReceived: '', instagramUrl: '', website: '', address: '', notes: '', contractStartDate: '', contractEndDate: '' })
    setEditingBusinessId(null)
    setShowBusinessForm(false)
    alert('İşletme başarıyla güncellendi!')
  }

  const deleteBusiness = (businessId: string) => {
    if (window.confirm('Bu işletmeyi silmek istediğinizden emin misiniz?')) {
      const updatedBusinesses = businesses.filter(b => b.id !== businessId)
      setBusinesses(updatedBusinesses)
      localStorage.setItem('luxerram_businesses', JSON.stringify(updatedBusinesses))
      alert('İşletme başarıyla silindi!')
    }
  }

  // Service Functions
  const addService = () => {
    if (!serviceForm.name || !serviceForm.quantity || !serviceForm.businessId) {
      alert('Lütfen tüm gerekli alanları doldurun!')
      return
    }

    const newService: Service = {
      id: Date.now().toString(),
      name: serviceForm.name,
      quantity: serviceForm.quantity,
      clientId: serviceForm.businessId,
      createdAt: new Date().toISOString(),
      businessId: serviceForm.businessId
    }

    const updatedServices = [...services, newService]
    setServices(updatedServices)
    localStorage.setItem('luxerram_services', JSON.stringify(updatedServices))
    
    setServiceForm({ name: '', quantity: 0, businessId: '' })
    setShowServiceForm(false)
    alert('Hizmet başarıyla eklendi!')
  }

  const deleteService = (serviceId: string) => {
    if (window.confirm('Bu hizmeti silmek istediğinizden emin misiniz?')) {
      const updatedServices = services.filter(s => s.id !== serviceId)
      setServices(updatedServices)
      localStorage.setItem('luxerram_services', JSON.stringify(updatedServices))
      alert('Hizmet başarıyla silindi!')
    }
  }

  // Instagram Analytics Functions
  const addInstagramAnalytics = () => {
    if (!instagramForm.instagramUsername || !instagramForm.accountOwner || !instagramForm.businessId) {
      alert('Lütfen tüm gerekli alanları doldurun!')
      return
    }

    const newAnalytics: InstagramAnalytics = {
      id: Date.now().toString(),
      instagramUsername: instagramForm.instagramUsername,
      accountOwner: instagramForm.accountOwner,
      followers: 0,
      profileVisits: 0,
      likes: 0,
      comments: 0,
      createdAt: new Date().toISOString(),
      businessId: instagramForm.businessId
    }

    const updatedAnalytics = [...instagramAnalytics, newAnalytics]
    setInstagramAnalytics(updatedAnalytics)
    localStorage.setItem('luxerram_instagram_analytics', JSON.stringify(updatedAnalytics))
    
    setInstagramForm({ instagramUsername: '', accountOwner: '', businessId: '' })
    setShowInstagramForm(false)
    alert('Instagram hesabı başarıyla eklendi!')
  }

  const deleteInstagramAnalytics = (analyticsId: string) => {
    if (window.confirm('Bu Instagram hesabını silmek istediğinizden emin misiniz?')) {
      const updatedAnalytics = instagramAnalytics.filter(a => a.id !== analyticsId)
      setInstagramAnalytics(updatedAnalytics)
      localStorage.setItem('luxerram_instagram_analytics', JSON.stringify(updatedAnalytics))
      alert('Instagram hesabı başarıyla silindi!')
    }
  }

  // Meta Ads Functions
  const addMetaAd = () => {
    if (!metaAdsForm.campaignName || !metaAdsForm.businessId || metaAdsForm.budget <= 0) {
      alert('Lütfen tüm gerekli alanları doldurun!')
      return
    }

    const newMetaAd: MetaAd = {
      id: Date.now().toString(),
      campaignName: metaAdsForm.campaignName,
      platform: metaAdsForm.platform,
      budget: metaAdsForm.budget,
      engagement: 0,
      messages: 0,
      conversions: 0,
      createdAt: new Date().toISOString(),
      businessId: metaAdsForm.businessId
    }

    const updatedMetaAds = [...metaAds, newMetaAd]
    setMetaAds(updatedMetaAds)
    localStorage.setItem('luxerram_meta_ads', JSON.stringify(updatedMetaAds))
    
    setMetaAdsForm({ campaignName: '', platform: 'both', budget: 0, businessId: '' })
    setShowMetaAdsForm(false)
    alert('Meta reklam kampanyası başarıyla oluşturuldu!')
  }

  const deleteMetaAd = (metaAdId: string) => {
    if (window.confirm('Bu kampanyayı silmek istediğinizden emin misiniz?')) {
      const updatedMetaAds = metaAds.filter(m => m.id !== metaAdId)
      setMetaAds(updatedMetaAds)
      localStorage.setItem('luxerram_meta_ads', JSON.stringify(updatedMetaAds))
      alert('Kampanya başarıyla silindi!')
    }
  }

  // Team Notes Functions
  const addTeamNote = () => {
    if (!teamNoteForm.title || !teamNoteForm.content || !teamNoteForm.businessId) {
      alert('Lütfen tüm gerekli alanları doldurun!')
      return
    }

    const newTeamNote: TeamNote = {
      id: Date.now().toString(),
      title: teamNoteForm.title,
      content: teamNoteForm.content,
      author: teamNoteForm.author,
      businessId: teamNoteForm.businessId,
      createdAt: new Date().toISOString(),
      priority: teamNoteForm.priority
    }

    const updatedTeamNotes = [...teamNotes, newTeamNote]
    setTeamNotes(updatedTeamNotes)
    localStorage.setItem('luxerram_team_notes', JSON.stringify(updatedTeamNotes))
    
    setTeamNoteForm({ title: '', content: '', author: 'Admin', businessId: '', priority: 'medium' })
    setShowTeamNoteForm(false)
    alert('Ekip notu başarıyla eklendi!')
  }

  const deleteTeamNote = (noteId: string) => {
    if (window.confirm('Bu notu silmek istediğinizden emin misiniz?')) {
      const updatedTeamNotes = teamNotes.filter(n => n.id !== noteId)
      setTeamNotes(updatedTeamNotes)
      localStorage.setItem('luxerram_team_notes', JSON.stringify(updatedTeamNotes))
      alert('Not başarıyla silindi!')
    }
  }

  const addTeamMember = () => {
    if (!teamMemberForm.name || !teamMemberForm.position || !teamMemberForm.businessIds.length || !teamMemberForm.password) {
      alert('Lütfen tüm gerekli alanları doldurun!')
      return
    }

    const newTeamMember: TeamMember = {
      id: Date.now().toString(),
      name: teamMemberForm.name,
      position: teamMemberForm.position,
      email: teamMemberForm.email,
      phone: teamMemberForm.phone,
      password: teamMemberForm.password,
      startDate: teamMemberForm.startDate,
      salary: teamMemberForm.salary,
      status: teamMemberForm.status,
      businessIds: teamMemberForm.businessIds,
      tasks: teamMemberForm.tasks,
      notes: teamMemberForm.notes,
      createdAt: new Date().toISOString()
    }

    const updated = [...teamMembers, newTeamMember]
    setTeamMembers(updated)
    localStorage.setItem('luxerram_team_members', JSON.stringify(updated))
    
    setTeamMemberForm({
      name: '',
      position: '',
      email: '',
      phone: '',
      password: '',
      startDate: '',
      salary: 0,
      status: 'active' as 'active' | 'inactive' | 'terminated',
      businessIds: [] as string[],
      tasks: [] as string[],
      notes: ''
    })
    setShowTeamMemberForm(false)
    alert('Ekip üyesi başarıyla eklendi!')
  }

  const editTeamMember = (id: string) => {
    const member = teamMembers.find(m => m.id === id)
    if (member) {
      setEditingTeamMemberId(id)
      setTeamMemberForm({
        name: member.name,
        position: member.position,
        email: member.email,
        phone: member.phone,
        password: member.password,
        startDate: member.startDate,
        salary: member.salary,
        status: member.status,
        businessIds: member.businessIds || (member.businessId ? [member.businessId] : []),
        tasks: member.tasks,
        notes: member.notes
      })
      setShowTeamMemberForm(true)
    }
  }

  const updateTeamMember = () => {
    if (!teamMemberForm.name || !teamMemberForm.position || !teamMemberForm.businessIds.length || !teamMemberForm.password) {
      alert('Lütfen tüm gerekli alanları doldurun!')
      return
    }

    const updated = teamMembers.map(member => 
      member.id === editingTeamMemberId 
        ? { ...member, ...teamMemberForm }
        : member
    )
    
    setTeamMembers(updated)
    localStorage.setItem('luxerram_team_members', JSON.stringify(updated))
    
    setTeamMemberForm({
      name: '',
      position: '',
      email: '',
      phone: '',
      password: '',
      startDate: '',
      salary: 0,
      status: 'active' as 'active' | 'inactive' | 'terminated',
      businessIds: [] as string[],
      tasks: [] as string[],
      notes: ''
    })
    
    setEditingTeamMemberId(null)
    setShowTeamMemberForm(false)
    alert('Ekip üyesi başarıyla güncellendi!')
  }

  const deleteTeamMember = (id: string) => {
    if (window.confirm('Bu ekip üyesini silmek istediğinizden emin misiniz?')) {
      const updated = teamMembers.filter(member => member.id !== id)
      setTeamMembers(updated)
      localStorage.setItem('luxerram_team_members', JSON.stringify(updated))
      alert('Ekip üyesi başarıyla silindi!')
    }
  }

  // Content Calendar Functions
  const handleDateClick = (day: number) => {
    if (!selectedBusinessId) {
      alert('Lütfen önce bir işletme seçin!')
      return
    }
    
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth() + 1
    const dateString = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
    
    setSelectedDate(dateString)
    setContentForm(prev => ({ ...prev, date: dateString, businessId: selectedBusinessId }))
    setShowContentForm(true)
  }

  const getContentForDay = (day: number) => {
    const currentYear = currentDate.getFullYear()
    const currentMonth = currentDate.getMonth() + 1
    const dayKey = `${currentYear}-${currentMonth.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
    
    const dayContents = contents.filter(content => content.date === dayKey && content.businessId === selectedBusinessId)
    if (dayContents.length === 0) return null
    
    return {
      count: dayContents.length,
      contents: dayContents
    }
  }

  const addContent = async () => {
    if (!contentForm.title || !contentForm.date || !contentForm.description || !contentForm.businessId) {
      alert('Lütfen tüm gerekli alanları doldurun!')
      return
    }

    if (editingContentId) {
      updateContent()
      return
    }

    try {
      const response = await fetch('/api/content-calendar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
      title: contentForm.title,
      date: contentForm.date,
      description: contentForm.description,
          businessId: contentForm.businessId,
      status: 'pending',
          type: 'general'
        })
      })

      if (response.ok) {
        const result = await response.json()
        const updatedContents = [...contents, result.content]
        setContents(updatedContents)
        
        // localStorage'ı da güncelle (fallback için)
        localStorage.setItem('luxerram_contents', JSON.stringify(updatedContents))
        
        setContentForm({ title: '', date: '', description: '', businessId: '' })
        setSelectedDate(null)
      } else {
        // API başarısız, localStorage'a kaydet
        const newContent = {
          id: Date.now().toString(),
          title: contentForm.title,
          date: contentForm.date,
          description: contentForm.description,
          status: 'pending' as const,
          type: 'general' as const,
      createdAt: new Date().toISOString(),
      businessId: contentForm.businessId
    }

    const updatedContents = [...contents, newContent]
    setContents(updatedContents)
    localStorage.setItem('luxerram_contents', JSON.stringify(updatedContents))
    
    setContentForm({ title: '', date: '', description: '', businessId: '' })
    setSelectedDate(null)
      }
    } catch (error) {
      console.error('Error adding content:', error)
      // API başarısız, localStorage'a kaydet
      const newContent = {
        id: Date.now().toString(),
        title: contentForm.title,
        date: contentForm.date,
        description: contentForm.description,
        status: 'pending' as const,
        type: 'general' as const,
        createdAt: new Date().toISOString(),
        businessId: contentForm.businessId
      }
      
      const updatedContents = [...contents, newContent]
      setContents(updatedContents)
      localStorage.setItem('luxerram_contents', JSON.stringify(updatedContents))
      
      setContentForm({ title: '', date: '', description: '', businessId: '' })
      setSelectedDate(null)
    }
    setShowContentForm(false)
    alert('İçerik başarıyla eklendi!')
  }

  const deleteContent = async (contentId: string) => {
    if (!confirm('Bu içeriği silmek istediğinizden emin misiniz?')) {
      return
    }

    try {
      const response = await fetch(`/api/content-calendar?id=${contentId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        // API başarılı, state'i güncelle
        const updatedContents = contents.filter(content => content.id !== contentId)
        setContents(updatedContents)
        localStorage.setItem('luxerram_contents', JSON.stringify(updatedContents))
      } else {
        // API başarısız, localStorage'dan sil
        const updatedContents = contents.filter(content => content.id !== contentId)
        setContents(updatedContents)
        localStorage.setItem('luxerram_contents', JSON.stringify(updatedContents))
      }
    } catch (error) {
      console.error('Error deleting content:', error)
      // API başarısız, localStorage'dan sil
      const updatedContents = contents.filter(content => content.id !== contentId)
      setContents(updatedContents)
      localStorage.setItem('luxerram_contents', JSON.stringify(updatedContents))
    }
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
    
    setContentForm({ title: '', date: '', description: '', businessId: '' })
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

  const editContent = (content: Content) => {
    setContentForm({
      title: content.title,
      date: content.date,
      description: content.description,
      businessId: content.businessId || ''
    })
    setEditingContentId(content.id)
    setShowContentDetail(false)
    setShowContentForm(true)
  }

  const handleContentClick = (content: Content) => {
    setSelectedContent(content)
    setShowContentDetail(true)
  }

  const navigateMonth = (direction: 'prev' | 'next' | 'today') => {
    const newDate = new Date(currentDate)
    
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1)
    } else if (direction === 'next') {
      newDate.setMonth(newDate.getMonth() + 1)
    } else {
      newDate.setTime(Date.now())
    }
    
    setCurrentDate(newDate)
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
        <div key={`empty-${i}`} className="min-h-16 sm:min-h-20 border border-gray-200 rounded-lg p-1 sm:p-2"></div>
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
              <div className="text-xs sm:text-xs text-luxury-gold font-medium mb-1">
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

        <p className="text-gray-500 text-sm mt-4 text-center">
          İçerik eklemek için takvimdeki günlere tıklayın
        </p>
              </div>
    )
  }

  const fetchBriefs = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/admin/briefs')
      const data = await response.json()
      
      if (data.success) {
        setBriefs(data.briefs)
      }
    } catch (error) {
      console.error('Error fetching briefs:', error)
    } finally {
      setLoading(false)
    }
  }

  const renderMainContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return renderDashboard()
      case 'businesses':
        return renderBusinesses()
      case 'briefs':
        return renderBriefs()
      case 'content-calendar':
        return renderContentCalendar()
      case 'services':
        return renderServices()
      case 'instagram-analytics':
        return renderInstagramAnalytics()
      case 'meta-ads':
        return renderMetaAds()
      case 'team-notes':
        return renderTeamNotes()
      case 'team-members':
        return renderTeamMembers()
      case 'financials':
        return renderFinancials()
      case 'messages':
        return renderMessages()
      case 'analytics':
        return renderAnalytics()
      case 'settings':
        return renderSettings()
      default:
        return renderDashboard()
    }
  }

  const renderDashboard = () => (
    <>
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-playfair text-luxury-black mb-2">Admin Dashboard</h2>
      <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base">
        Genel sistem durumu ve önemli metrikler
      </p>

      {/* Özet Kartları */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
        >
          <div className="flex items-center justify-between">
              <div>
              <p className="text-xs sm:text-sm text-gray-500">Toplam İşletme</p>
              <p className="text-lg sm:text-xl lg:text-2xl font-playfair text-luxury-gold">{businesses.length}</p>
              </div>
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
              <FaBuilding size={20} className="text-blue-500" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
        >
          <div className="flex items-center justify-between">
              <div>
              <p className="text-xs sm:text-sm text-gray-500">Toplam Gelir</p>
              <p className="text-lg sm:text-xl lg:text-2xl font-playfair text-luxury-gold">
                ₺{businesses.reduce((sum, b) => sum + (b.agreedPrice || 0), 0).toLocaleString()}
              </p>
              </div>
            <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
              <FaMoneyBillWave size={20} className="text-green-500" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
        >
          <div className="flex items-center justify-between">
              <div>
              <p className="text-xs sm:text-sm text-gray-500">Toplam Gider</p>
              <p className="text-lg sm:text-xl lg:text-2xl font-playfair text-red-600">
                ₺{teamMembers.filter(m => m.status === 'active').reduce((sum, m) => sum + (m.salary || 0), 0).toLocaleString()}
              </p>
              </div>
            <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center">
              <FaMoneyBillWave size={20} className="text-red-500" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
        >
          <div className="flex items-center justify-between">
              <div>
              <p className="text-xs sm:text-sm text-gray-500">Net Kar</p>
              <p className={`text-lg sm:text-xl lg:text-2xl font-playfair ${
                (businesses.reduce((sum, b) => sum + (b.agreedPrice || 0), 0) - 
                 teamMembers.filter(m => m.status === 'active').reduce((sum, m) => sum + (m.salary || 0), 0)) >= 0 
                ? 'text-luxury-gold' : 'text-red-600'
              }`}>
                ₺{(businesses.reduce((sum, b) => sum + (b.agreedPrice || 0), 0) - 
                   teamMembers.filter(m => m.status === 'active').reduce((sum, m) => sum + (m.salary || 0), 0)).toLocaleString()}
              </p>
              </div>
            <div className="w-12 h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
              <FaChartBar size={20} className="text-luxury-gold" />
            </div>
          </div>
        </motion.div>
          </div>

      {/* Son Aktiviteler */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
        >
          <h3 className="text-lg font-playfair text-luxury-black mb-4 flex items-center gap-2">
            <FaBuilding size={18} />
            Son Eklenen İşletmeler
          </h3>
          <div className="space-y-3">
            {businesses.slice(-3).map((business) => (
              <div key={business.id} className="flex items-center justify-between p-3 bg-white/50 rounded-lg">
              <div>
                  <p className="font-medium text-luxury-black">{business.name}</p>
                  <p className="text-sm text-gray-500">{business.owner}</p>
              </div>
                <span className="text-xs text-gray-500">
                  {new Date(business.createdAt).toLocaleDateString('tr-TR')}
                </span>
            </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
        >
          <h3 className="text-lg font-playfair text-luxury-black mb-4 flex items-center gap-2">
            <FaMoneyBillWave size={18} />
            Son Finansal İşlemler
          </h3>
          <div className="space-y-3">
            {financials.slice(-3).map((financial) => (
              <div key={financial.id} className="flex items-center justify-between p-3 bg-white/50 rounded-lg">
              <div>
                  <p className="font-medium text-luxury-black">{financial.businessName}</p>
                  <p className="text-sm text-gray-500">{financial.description}</p>
              </div>
                <div className="text-right">
                  <p className={`font-medium ${financial.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                    {financial.type === 'income' ? '+' : '-'}₺{financial.amount.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(financial.date).toLocaleDateString('tr-TR')}
                  </p>
            </div>
          </div>
            ))}
        </div>
        </motion.div>
      </div>
    </>
  )

  const renderBusinesses = () => (
    <>
      <div className="flex justify-between items-center mb-8">
              <div>
          <h2 className="text-3xl font-playfair text-luxury-black mb-2">İşletmeler</h2>
          <p className="text-gray-600">Kayıtlı işletmeleri yönetin</p>
              </div>
                        <button
          onClick={() => setShowBusinessForm(true)}
          className="btn-primary flex items-center gap-2"
                        >
          <FaPlus size={16} />
          Yeni İşletme
                        </button>
            </div>
            
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {businesses.map((business) => (
          <motion.div
            key={business.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
                  <FaBuilding size={24} className="text-luxury-gold" />
              </div>
              <div>
                  <h3 className="text-xl font-playfair text-luxury-black mb-1">{business.name}</h3>
                  <p className="text-gray-600 text-sm">{business.owner}</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-2 ${
                    business.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : business.status === 'inactive'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {business.status === 'active' ? 'Aktif' : 
                     business.status === 'inactive' ? 'Pasif' : 'Askıya Alındı'}
                  </span>
              </div>
            </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => editBusiness(business)}
                  className="p-2 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                  title="İşletmeyi Düzenle"
                >
                  <FaEdit size={16} />
                </button>
                <button
                  onClick={() => deleteBusiness(business.id)}
                  className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                  title="İşletmeyi Sil"
                >
                  <FaTrash size={16} />
                </button>
          </div>
        </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <FaEnvelope size={14} className="text-luxury-gold" />
                  <span className="truncate">{business.email}</span>
              </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <FaPhone size={14} className="text-luxury-gold" />
                  <span>{business.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <FaMapMarkerAlt size={14} className="text-luxury-gold" />
                  <span>{business.city}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <FaCalendar size={14} className="text-luxury-gold" />
                  <span>{business.foundedYear}</span>
                </div>
                {business.sector && (
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <FaBuilding size={14} className="text-luxury-gold" />
                    <span>{business.sector}</span>
                  </div>
                )}
            </div>
            
              {/* Right Column */}
              <div className="space-y-3">
                {business.instagramUrl && (
                  <div className="flex items-center gap-3">
                    <FaCamera size={14} className="text-pink-500" />
                    <a 
                      href={business.instagramUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-pink-600 hover:text-pink-800 truncate"
                    >
                      Instagram Profili
                    </a>
            </div>
                )}
                {business.website && (
                  <div className="flex items-center gap-3">
                    <FaGlobe size={14} className="text-blue-500" />
                    <a 
                      href={business.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:text-blue-800 truncate"
                    >
                      Website
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <FaKey size={14} className="text-gray-400" />
                  <span>Şifre: {business.password}</span>
                </div>
          </div>
        </div>

            {/* Special Info Section */}
            {(business.agreedPrice && business.agreedPrice > 0) || business.servicesReceived ? (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {business.agreedPrice && business.agreedPrice > 0 && (
                    <div className="p-4 bg-luxury-gold/10 rounded-xl">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-luxury-black">Anlaşılan Fiyat</span>
                        <span className="text-xl font-bold text-luxury-gold">₺{business.agreedPrice.toLocaleString()}</span>
          </div>
                    </div>
                  )}
                  {business.servicesReceived && (
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <span className="text-xs font-medium text-gray-500 block mb-2">Alınan Hizmetler</span>
                      <p className="text-sm text-gray-700 line-clamp-2">{business.servicesReceived}</p>
                    </div>
                  )}
                </div>
              </div>
            ) : null}

            {/* Contract Dates */}
            {(business.contractStartDate || business.contractEndDate) && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  {business.contractStartDate && (
                    <div className="flex items-center gap-2">
                      <FaCalendar size={12} className="text-green-500" />
                      <span>Başlangıç: {new Date(business.contractStartDate).toLocaleDateString('tr-TR')}</span>
                    </div>
                  )}
                  {business.contractEndDate && (
                    <div className="flex items-center gap-2">
                      <FaCalendar size={12} className="text-red-500" />
                      <span>Bitiş: {new Date(business.contractEndDate).toLocaleDateString('tr-TR')}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Notes */}
            {business.notes && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <span className="text-xs font-medium text-gray-500 block mb-2">Notlar</span>
                <p className="text-sm text-gray-700 bg-blue-50 p-3 rounded-lg line-clamp-2">{business.notes}</p>
                      </div>
            )}
          </motion.div>
                ))}
                      </div>
    </>
  )

  const renderBriefs = () => (
    <>
      <div className="flex justify-between items-center mb-8">
              <div>
          <h2 className="text-3xl font-playfair text-luxury-black mb-2">Briefler</h2>
          <p className="text-gray-600">Müşteri brieflerini görüntüleyin</p>
              </div>
          </div>

      <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-luxury-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaFileAlt className="text-luxury-gold" size={32} />
          </div>
          <h3 className="text-xl font-playfair text-luxury-black mb-2">Brief Bulunamadı</h3>
              <p className="text-luxury-black/60">
            Henüz hiç brief oluşturulmamış.
              </p>
        </div>
        </div>
    </>
  )

  const renderFinancials = () => (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-playfair text-luxury-black mb-2">Finans</h2>
          <p className="text-gray-600">Finansal işlemleri yönetin</p>
        </div>
        <button
          onClick={() => {
            setFinancialForm(prev => ({ ...prev, businessId: selectedFinancialsBusinessId }))
            setShowFinancialForm(true)
          }}
          className="btn-primary flex items-center gap-2"
          disabled={!selectedFinancialsBusinessId}
        >
          <FaPlus size={16} />
          Yeni İşlem
        </button>
      </div>

      {/* Business Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-luxury-black/70 mb-2">
          İşletme Seçin *
        </label>
        <select
          value={selectedFinancialsBusinessId}
          onChange={(e) => setSelectedFinancialsBusinessId(e.target.value)}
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
            
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedFinancialsBusinessId && financials.filter(f => f.businessId === selectedFinancialsBusinessId).length > 0 ? (
          financials
            .filter(f => f.businessId === selectedFinancialsBusinessId)
            .map((financial) => (
          <motion.div
            key={financial.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                financial.type === 'income' ? 'bg-green-500/10' : 'bg-red-500/10'
              }`}>
                <FaMoneyBillWave size={20} className={financial.type === 'income' ? 'text-green-500' : 'text-red-500'} />
            </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                financial.type === 'income' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {financial.type === 'income' ? 'Gelir' : 'Gider'}
                        </span>
                      </div>
            
            <h3 className="text-lg font-playfair text-luxury-black mb-2">{financial.businessName}</h3>
            <p className="text-gray-600 mb-4">{financial.description}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Tutar:</span>
                <span className={`font-medium ${financial.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {financial.type === 'income' ? '+' : '-'}₺{financial.amount.toLocaleString()}
                </span>
        </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Kategori:</span>
                <span className="text-sm text-gray-600">{financial.category}</span>
                  </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Tarih:</span>
                <span className="text-sm text-gray-600">
                  {new Date(financial.date).toLocaleDateString('tr-TR')}
                </span>
              </div>
            </div>
          </motion.div>
            ))
        ) : (
          <div className="col-span-full text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaMoneyBillWave size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-playfair text-luxury-black mb-2">
              {selectedFinancialsBusinessId ? 'Bu işletme için finansal işlem yok' : 'İşletme seçin'}
            </h3>
            <p className="text-gray-500 mb-6">
              {selectedFinancialsBusinessId 
                ? 'Bu işletme için henüz finansal işlem eklenmemiş' 
                : 'Finansal işlemleri görüntülemek için bir işletme seçin'}
            </p>
            {selectedFinancialsBusinessId && (
              <button
                onClick={() => {
                  setFinancialForm(prev => ({ ...prev, businessId: selectedFinancialsBusinessId }))
                  setShowFinancialForm(true)
                }}
                className="btn-primary flex items-center gap-2 mx-auto"
              >
                <FaPlus size={16} />
                İlk İşlemi Ekle
              </button>
            )}
          </div>
        )}
      </div>
    </>
  )

  const renderMessages = () => (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-playfair text-luxury-black mb-2">Mesajlar</h2>
          <p className="text-gray-600">Müşteri mesajlarını görüntüleyin</p>
        </div>
      </div>

      {/* Business Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-luxury-black/70 mb-2">
          İşletme Seçin *
        </label>
        <select
          value={selectedMessagesBusinessId}
          onChange={(e) => setSelectedMessagesBusinessId(e.target.value)}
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

      {selectedMessagesBusinessId ? (
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-luxury-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaComment className="text-luxury-gold" size={32} />
            </div>
            <h3 className="text-xl font-playfair text-luxury-black mb-2">Mesaj Bulunamadı</h3>
            <p className="text-luxury-black/60">
              Bu işletme için henüz mesaj gönderilmemiş.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaComment className="text-gray-400" size={32} />
            </div>
            <h3 className="text-xl font-playfair text-luxury-black mb-2">İşletme Seçin</h3>
            <p className="text-gray-500">
              Mesajları görüntülemek için bir işletme seçin.
            </p>
          </div>
        </div>
      )}
    </>
  )

  const renderAnalytics = () => (
    <>
      <div className="flex justify-between items-center mb-8">
                      <div>
          <h2 className="text-3xl font-playfair text-luxury-black mb-2">Genel Analizler</h2>
          <p className="text-gray-600">Sistem analizleri ve raporlar</p>
                      </div>
                      </div>

      {/* Business Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-luxury-black/70 mb-2">
          İşletme Seçin (Opsiyonel)
        </label>
        <select
          value={selectedGeneralAnalyticsBusinessId || ''}
          onChange={(e) => setSelectedGeneralAnalyticsBusinessId(e.target.value || null)}
          className="w-full max-w-md px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
        >
          <option value="">Tüm İşletmeler</option>
          {businesses.map((business) => (
            <option key={business.id} value={business.id}>
              {business.name}
            </option>
          ))}
        </select>
                      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
          <h3 className="text-lg font-playfair text-luxury-black mb-4">
            Gelir Analizi {selectedGeneralAnalyticsBusinessId && `- ${businesses.find(b => b.id === selectedGeneralAnalyticsBusinessId)?.name}`}
          </h3>
          <div className="space-y-4">
            {(() => {
              // Gelir hesaplama - Firmalardan alınan ödemeler (agreedPrice)
              const filteredBusinesses = selectedGeneralAnalyticsBusinessId 
                ? businesses.filter(b => b.id === selectedGeneralAnalyticsBusinessId)
                : businesses;
              
              const totalIncome = filteredBusinesses.reduce((sum, business) => {
                return sum + (business.agreedPrice || 0);
              }, 0);
              
              // Gider hesaplama - Çalışan maaşları
              const filteredTeamMembers = selectedGeneralAnalyticsBusinessId
                ? teamMembers.filter(member => 
                    (member.businessIds && member.businessIds.includes(selectedGeneralAnalyticsBusinessId)) ||
                    (member.businessId === selectedGeneralAnalyticsBusinessId)
                  )
                : teamMembers;
              
              const totalExpense = filteredTeamMembers.reduce((sum, member) => {
                // Sadece aktif çalışanların maaşını hesapla
                return member.status === 'active' ? sum + (member.salary || 0) : sum;
              }, 0);
              
              // Net kar hesaplama
              const netProfit = totalIncome - totalExpense;
              
              return (
                <>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Toplam Gelir:</span>
              <span className="text-2xl font-bold text-green-600">
                      ₺{totalIncome.toLocaleString()}
                        </span>
                      </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Toplam Gider:</span>
              <span className="text-2xl font-bold text-red-600">
                      ₺{totalExpense.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Net Kar:</span>
                    <span className={`text-2xl font-bold ${netProfit >= 0 ? 'text-luxury-gold' : 'text-red-600'}`}>
                      ₺{netProfit.toLocaleString()}
              </span>
            </div>
                </>
              );
            })()}
                </div>
              </div>

        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
          <h3 className="text-lg font-playfair text-luxury-black mb-4">
            İşletme İstatistikleri {selectedGeneralAnalyticsBusinessId && `- ${businesses.find(b => b.id === selectedGeneralAnalyticsBusinessId)?.name}`}
          </h3>
                <div className="space-y-4">
            {selectedGeneralAnalyticsBusinessId ? (
              (() => {
                const selectedBusiness = businesses.find(b => b.id === selectedGeneralAnalyticsBusinessId);
                return selectedBusiness ? (
                  <>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">İşletme Adı:</span>
                      <span className="text-lg font-bold text-luxury-gold">{selectedBusiness.name}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Durum:</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        selectedBusiness.status === 'active' ? 'bg-green-100 text-green-800' :
                        selectedBusiness.status === 'inactive' ? 'bg-gray-100 text-gray-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {selectedBusiness.status === 'active' ? 'Aktif' :
                         selectedBusiness.status === 'inactive' ? 'Pasif' : 'Askıya Alınmış'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Anlaşma Tutarı:</span>
                      <span className="text-lg font-bold text-green-600">₺{(selectedBusiness.agreedPrice || 0).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Çalışan Sayısı:</span>
                      <span className="text-lg font-bold text-luxury-gold">
                        {teamMembers.filter(member => 
                          (member.businessIds && member.businessIds.includes(selectedBusiness.id)) ||
                          (member.businessId === selectedBusiness.id)
                        ).length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Aktif Çalışan:</span>
                      <span className="text-lg font-bold text-green-600">
                        {teamMembers.filter(member => 
                          ((member.businessIds && member.businessIds.includes(selectedBusiness.id)) ||
                           (member.businessId === selectedBusiness.id)) && 
                          member.status === 'active'
                        ).length}
                      </span>
                    </div>
                  </>
                ) : null;
              })()
            ) : (
              <>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Toplam İşletme:</span>
              <span className="text-2xl font-bold text-luxury-gold">{businesses.length}</span>
                  </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Aktif İşletme:</span>
              <span className="text-2xl font-bold text-green-600">
                {businesses.filter(b => b.status === 'active').length}
              </span>
                  </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Toplam Gelir:</span>
              <span className="text-2xl font-bold text-green-600">
                ₺{businesses.reduce((sum, b) => sum + (b.agreedPrice || 0), 0).toLocaleString()}
              </span>
                  </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Toplam Gider:</span>
                  <span className="text-2xl font-bold text-red-600">
                    ₺{teamMembers.filter(m => m.status === 'active').reduce((sum, m) => sum + (m.salary || 0), 0).toLocaleString()}
                  </span>
                </div>
              </>
            )}
                </div>
              </div>
      </div>
    </>
  )

  const renderContentCalendar = () => (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-playfair text-luxury-black mb-2">İçerik Takvimi</h2>
          <p className="text-gray-600">AI ile oluşturulan içerikleri planlayın ve onay durumlarını takip edin</p>
        </div>
        <button
          onClick={() => setShowContentForm(true)}
          className="btn-primary flex items-center gap-2"
          disabled={!selectedBusinessId}
        >
          <FaPlus size={16} />
          Yeni İçerik
        </button>
      </div>

      {/* Business Selection */}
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

      {/* Calendar */}
      {renderCalendar()}

      {/* Content List */}
      {selectedBusinessId && contents.filter(c => c.businessId === selectedBusinessId).length > 0 && (
        <div className="mt-8 bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
          <h3 className="text-lg font-playfair text-luxury-black mb-4 flex items-center gap-2">
            <FaCalendarAlt size={18} />
            İçerik Listesi - {businesses.find(b => b.id === selectedBusinessId)?.name}
          </h3>
          <div className="space-y-3">
            {contents
              .filter(c => c.businessId === selectedBusinessId)
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .map((content) => (
                <div
                  key={content.id}
                  className="flex items-center justify-between p-3 bg-white/50 rounded-lg hover:bg-luxury-gold/10 transition-colors border border-gray-200/50"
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
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleContentClick(content)
                      }}
                      className="p-1 hover:bg-gray-200 rounded transition-colors"
                      title="Detayları Görüntüle"
                    >
                      <FaArrowRight size={12} className="text-gray-400" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteContent(content.id)
                      }}
                      className="p-1 hover:bg-red-100 rounded transition-colors"
                      title="İçeriği Sil"
                    >
                      <FaTrash size={12} className="text-red-500" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </>
  )

  const renderServices = () => (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-playfair text-luxury-black mb-2">Hizmetler</h2>
          <p className="text-gray-600">Müşteri hizmetlerini yönetin</p>
        </div>
        <button
          onClick={() => {
            setServiceForm(prev => ({ ...prev, businessId: selectedServicesBusinessId }))
            setShowServiceForm(true)
          }}
          className="btn-primary flex items-center gap-2"
          disabled={!selectedServicesBusinessId}
        >
          <FaPlus size={16} />
          Yeni Hizmet
        </button>
      </div>

      {/* Business Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-luxury-black/70 mb-2">
          İşletme Seçin *
        </label>
        <select
          value={selectedServicesBusinessId}
          onChange={(e) => setSelectedServicesBusinessId(e.target.value)}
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedServicesBusinessId && services.filter(s => s.clientId === selectedServicesBusinessId).length > 0 ? (
          services
            .filter(s => s.clientId === selectedServicesBusinessId)
            .map((service) => (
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
              <button
                onClick={() => deleteService(service.id)}
                className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                title="Hizmeti Sil"
              >
                <FaTrash size={16} />
              </button>
            </div>
            
            <h3 className="text-lg font-playfair text-luxury-black mb-2">{service.name}</h3>
            <p className="text-gray-600 mb-4">Miktar: {service.quantity}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Tarih:</span>
                <span className="text-sm text-gray-600">
                  {new Date(service.createdAt).toLocaleDateString('tr-TR')}
                </span>
              </div>
            </div>
          </motion.div>
            ))
        ) : (
          <div className="col-span-full text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaCog size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-playfair text-luxury-black mb-2">
              {selectedServicesBusinessId ? 'Bu işletme için hizmet yok' : 'İşletme seçin'}
            </h3>
            <p className="text-gray-500 mb-6">
              {selectedServicesBusinessId 
                ? 'Bu işletme için henüz hizmet eklenmemiş' 
                : 'Hizmetleri görüntülemek için bir işletme seçin'}
            </p>
            {selectedServicesBusinessId && (
              <button
                onClick={() => {
                  setServiceForm(prev => ({ ...prev, businessId: selectedServicesBusinessId }))
                  setShowServiceForm(true)
                }}
                className="btn-primary flex items-center gap-2 mx-auto"
              >
                <FaPlus size={16} />
                İlk Hizmeti Ekle
              </button>
            )}
          </div>
        )}
      </div>
    </>
  )

  const renderInstagramAnalytics = () => (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-playfair text-luxury-black mb-2">Instagram Analizleri</h2>
          <p className="text-gray-600">Instagram hesaplarını yönetin</p>
        </div>
                        <button
          onClick={() => setShowInstagramForm(true)}
          className="btn-primary flex items-center gap-2"
          disabled={!selectedInstagramBusinessId}
        >
          <FaPlus size={16} />
          Yeni Hesap
        </button>
      </div>

      {/* Business Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-luxury-black/70 mb-2">
          İşletme Seçin *
        </label>
        <select
          value={selectedInstagramBusinessId}
          onChange={(e) => setSelectedInstagramBusinessId(e.target.value)}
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedInstagramBusinessId && instagramAnalytics.filter(a => a.businessId === selectedInstagramBusinessId).length > 0 ? (
          instagramAnalytics
            .filter(a => a.businessId === selectedInstagramBusinessId)
            .map((analytics) => (
          <motion.div
            key={analytics.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
                <FaCamera size={20} className="text-luxury-gold" />
              </div>
              <button
                onClick={() => deleteInstagramAnalytics(analytics.id)}
                className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                title="Hesabı Sil"
                        >
                          <FaTrash size={16} />
                        </button>
                      </div>
            
            <h3 className="text-lg font-playfair text-luxury-black mb-2">@{analytics.instagramUsername}</h3>
            <p className="text-gray-600 mb-4">Sahip: {analytics.accountOwner}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Takipçi:</span>
                <span className="text-sm text-gray-600">{analytics.followers.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Beğeni:</span>
                <span className="text-sm text-gray-600">{analytics.likes.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Yorum:</span>
                <span className="text-sm text-gray-600">{analytics.comments.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Tarih:</span>
                <span className="text-sm text-gray-600">
                  {new Date(analytics.createdAt).toLocaleDateString('tr-TR')}
                </span>
              </div>
            </div>
          </motion.div>
            ))
        ) : (
          <div className="col-span-full text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaCamera size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-playfair text-luxury-black mb-2">
              {selectedInstagramBusinessId ? 'Bu işletme için Instagram hesabı yok' : 'İşletme seçin'}
            </h3>
            <p className="text-gray-500 mb-6">
              {selectedInstagramBusinessId 
                ? 'Bu işletme için henüz Instagram hesabı eklenmemiş' 
                : 'Instagram hesaplarını görüntülemek için bir işletme seçin'}
            </p>
            {selectedInstagramBusinessId && (
              <button
                onClick={() => setShowInstagramForm(true)}
                className="btn-primary flex items-center gap-2 mx-auto"
              >
                <FaPlus size={16} />
                İlk Hesabı Ekle
              </button>
            )}
          </div>
        )}
          </div>
    </>
  )

  const renderMetaAds = () => (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-playfair text-luxury-black mb-2">Meta Reklamlar</h2>
          <p className="text-gray-600">Meta reklam kampanyalarını yönetin</p>
        </div>
        <button
          onClick={() => setShowMetaAdsForm(true)}
          className="btn-primary flex items-center gap-2"
          disabled={!selectedMetaAdsBusinessId}
        >
          <FaPlus size={16} />
          Yeni Kampanya
        </button>
      </div>

      {/* Business Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-luxury-black/70 mb-2">
          İşletme Seçin *
        </label>
        <select
          value={selectedMetaAdsBusinessId}
          onChange={(e) => setSelectedMetaAdsBusinessId(e.target.value)}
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedMetaAdsBusinessId && metaAds.filter(m => m.businessId === selectedMetaAdsBusinessId).length > 0 ? (
          metaAds
            .filter(m => m.businessId === selectedMetaAdsBusinessId)
            .map((metaAd) => (
          <motion.div
            key={metaAd.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
                <FaBullhorn size={20} className="text-luxury-gold" />
              </div>
              <button
                onClick={() => deleteMetaAd(metaAd.id)}
                className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                title="Kampanyayı Sil"
              >
                <FaTrash size={16} />
              </button>
            </div>
            
            <h3 className="text-lg font-playfair text-luxury-black mb-2">{metaAd.campaignName}</h3>
            <p className="text-gray-600 mb-4">Platform: {metaAd.platform === 'both' ? 'Facebook & Instagram' : metaAd.platform}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Bütçe:</span>
                <span className="text-sm text-gray-600">₺{metaAd.budget.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Etkileşim:</span>
                <span className="text-sm text-gray-600">{metaAd.engagement.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Mesaj:</span>
                <span className="text-sm text-gray-600">{metaAd.messages.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Dönüşüm:</span>
                <span className="text-sm text-gray-600">{metaAd.conversions.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Tarih:</span>
                <span className="text-sm text-gray-600">
                  {new Date(metaAd.createdAt).toLocaleDateString('tr-TR')}
                </span>
              </div>
            </div>
          </motion.div>
            ))
        ) : (
          <div className="col-span-full text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaBullhorn size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-playfair text-luxury-black mb-2">
              {selectedMetaAdsBusinessId ? 'Bu işletme için Meta reklam kampanyası yok' : 'İşletme seçin'}
            </h3>
            <p className="text-gray-500 mb-6">
              {selectedMetaAdsBusinessId 
                ? 'Bu işletme için henüz Meta reklam kampanyası eklenmemiş' 
                : 'Meta reklam kampanyalarını görüntülemek için bir işletme seçin'}
            </p>
            {selectedMetaAdsBusinessId && (
              <button
                onClick={() => setShowMetaAdsForm(true)}
                className="btn-primary flex items-center gap-2 mx-auto"
              >
                <FaPlus size={16} />
                İlk Kampanyayı Ekle
              </button>
            )}
          </div>
        )}
      </div>
    </>
  )

  const renderTeamNotes = () => (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-playfair text-luxury-black mb-2">Ekip Notları</h2>
          <p className="text-gray-600">Müşteriler için ekip notlarını yönetin</p>
        </div>
        <button
          onClick={() => setShowTeamNoteForm(true)}
          className="btn-primary flex items-center gap-2"
          disabled={!selectedTeamNotesBusinessId}
        >
          <FaPlus size={16} />
          Yeni Not
        </button>
      </div>

      {/* Business Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-luxury-black/70 mb-2">
          İşletme Seçin *
        </label>
        <select
          value={selectedTeamNotesBusinessId}
          onChange={(e) => setSelectedTeamNotesBusinessId(e.target.value)}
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedTeamNotesBusinessId && teamNotes.filter(n => n.businessId === selectedTeamNotesBusinessId).length > 0 ? (
          teamNotes
            .filter(n => n.businessId === selectedTeamNotesBusinessId)
            .map((note) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                note.priority === 'high' ? 'bg-red-100' :
                note.priority === 'medium' ? 'bg-yellow-100' : 'bg-green-100'
              }`}>
                <FaStickyNote 
                  size={20} 
                  className={
                    note.priority === 'high' ? 'text-red-600' :
                    note.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'
                  } 
                />
              </div>
              <button
                onClick={() => deleteTeamNote(note.id)}
                className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                title="Notu Sil"
              >
                <FaTrash size={16} />
              </button>
            </div>
            
            <h3 className="text-lg font-playfair text-luxury-black mb-2">{note.title}</h3>
            <p className="text-gray-600 mb-4 line-clamp-3">{note.content}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Yazar:</span>
                <span className="text-sm text-gray-600">{note.author}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">İşletme:</span>
                <span className="text-sm text-gray-600">
                  {businesses.find(b => b.id === note.businessId)?.name || 'Bilinmeyen'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Öncelik:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  note.priority === 'high' ? 'bg-red-100 text-red-800' :
                  note.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                }`}>
                  {note.priority === 'high' ? 'Yüksek' :
                   note.priority === 'medium' ? 'Orta' : 'Düşük'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Tarih:</span>
                <span className="text-sm text-gray-600">
                  {new Date(note.createdAt).toLocaleDateString('tr-TR')}
                </span>
              </div>
            </div>
          </motion.div>
            ))
        ) : (
          <div className="col-span-full text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaStickyNote size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-playfair text-luxury-black mb-2">
              {selectedTeamNotesBusinessId ? 'Bu işletme için ekip notu yok' : 'İşletme seçin'}
            </h3>
            <p className="text-gray-500 mb-6">
              {selectedTeamNotesBusinessId 
                ? 'Bu işletme için henüz ekip notu eklenmemiş' 
                : 'Ekip notlarını görüntülemek için bir işletme seçin'}
            </p>
            {selectedTeamNotesBusinessId && (
              <button
                onClick={() => setShowTeamNoteForm(true)}
                className="btn-primary flex items-center gap-2 mx-auto"
              >
                <FaPlus size={16} />
                İlk Notu Ekle
              </button>
            )}
          </div>
        )}
      </div>
    </>
  )

  const renderTeamMembers = () => (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-playfair text-luxury-black mb-2">Ekip Üyeleri</h2>
          <p className="text-gray-600">Çalışanları yönetin ve takip edin</p>
        </div>
        <button
          onClick={() => setShowTeamMemberForm(true)}
          className="btn-primary flex items-center gap-2"
        >
          <FaPlus size={16} />
          Yeni Üye
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.length > 0 ? (
          teamMembers.map((member) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-200/50 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                member.status === 'active' ? 'bg-green-100' :
                member.status === 'inactive' ? 'bg-yellow-100' : 'bg-red-100'
              }`}>
                <FaUsers 
                  size={20} 
                  className={
                    member.status === 'active' ? 'text-green-600' :
                    member.status === 'inactive' ? 'text-yellow-600' : 'text-red-600'
                  } 
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => editTeamMember(member.id)}
                  className="p-2 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Üyeyi Düzenle"
                >
                  <FaEdit size={16} />
                </button>
                <button
                  onClick={() => deleteTeamMember(member.id)}
                  className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                  title="Üyeyi Sil"
                >
                  <FaTrash size={16} />
                </button>
              </div>
            </div>
            
            <h3 className="text-lg font-playfair text-luxury-black mb-2">{member.name}</h3>
            <p className="text-gray-600 mb-2">{member.position}</p>
            <div className="mb-4">
              <span className="text-sm text-gray-500 block mb-1">Çalıştığı Firmalar:</span>
              <div className="space-y-1">
                {(member.businessIds || [member.businessId]).filter(Boolean).map((businessId, index) => {
                  const business = businesses.find(b => b.id === businessId)
                  return (
                    <div key={index} className="text-sm text-luxury-gold font-medium bg-luxury-gold/10 px-2 py-1 rounded">
                      {business?.name || 'Bilinmeyen İşletme'}
                    </div>
                  )
                })}
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Email:</span>
                <span className="text-sm text-gray-600">{member.email}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Telefon:</span>
                <span className="text-sm text-gray-600">{member.phone}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">İşe Başlama:</span>
                <span className="text-sm text-gray-600">
                  {new Date(member.startDate).toLocaleDateString('tr-TR')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Maaş:</span>
                <span className="text-sm text-gray-600">₺{member.salary.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Durum:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  member.status === 'active' ? 'bg-green-100 text-green-800' :
                  member.status === 'inactive' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                }`}>
                  {member.status === 'active' ? 'Aktif' :
                   member.status === 'inactive' ? 'Pasif' : 'İşten Ayrıldı'}
                </span>
              </div>
              {member.tasks.length > 0 && (
                <div className="mt-3">
                  <span className="text-sm text-gray-500 block mb-1">Görevler:</span>
                  <div className="space-y-1">
                    {member.tasks.map((task, index) => (
                      <div key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                        • {task}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {member.notes && (
                <div className="mt-3">
                  <span className="text-sm text-gray-500 block mb-1">Notlar:</span>
                  <p className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
                    {member.notes}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
            ))
        ) : (
          <div className="col-span-full text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaUsers size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-playfair text-luxury-black mb-2">
              Henüz ekip üyesi yok
            </h3>
            <p className="text-gray-500 mb-6">
              Sisteme henüz ekip üyesi eklenmemiş. İlk ekip üyesini eklemek için aşağıdaki butona tıklayın.
            </p>
            <button
              onClick={() => setShowTeamMemberForm(true)}
              className="btn-primary flex items-center gap-2 mx-auto"
            >
              <FaPlus size={16} />
              İlk Üyeyi Ekle
            </button>
          </div>
        )}
      </div>
    </>
  )

  const renderSettings = () => (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-playfair text-luxury-black mb-2">Ayarlar</h2>
          <p className="text-gray-600">Sistem ayarlarını yönetin</p>
        </div>
      </div>

      <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 shadow-xl">
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-luxury-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaCog className="text-luxury-gold" size={32} />
              </div>
          <h3 className="text-xl font-playfair text-luxury-black mb-2">Ayarlar</h3>
              <p className="text-luxury-black/60">
            Sistem ayarları burada görüntülenecek.
          </p>
        </div>
      </div>
    </>
  )

  const handleMenuClick = (menuId: string) => {
    if (menuId === 'logout') {
      setIsAuthenticated(false)
      localStorage.removeItem('luxerram_admin_auth')
    } else {
      setActiveMenu(menuId)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-luxury-white flex items-center justify-center">
        <div className="bg-white rounded-2xl p-8 w-full max-w-md mx-4 shadow-xl border border-luxury-black/10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-playfair text-luxury-black mb-2">
              Admin Giriş
            </h1>
            <p className="text-luxury-black/60">
              Admin paneline erişmek için şifrenizi girin
              </p>
            </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                Admin Şifresi
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              </div>
            </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-luxury-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-luxury-gold"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-luxury-white">
      {/* Header */}
      <header className="bg-luxury-white border-b border-luxury-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
              <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-playfair text-luxury-black mb-1 sm:mb-2 truncate">
                Admin Panel
              </h1>
              <p className="text-luxury-black/60 text-sm sm:text-base hidden sm:block">
                Sistem yönetimi ve müşteri takibi
                    </p>
                  </div>
            
            <div className="flex items-center gap-2 sm:gap-4">
                {/* Mobile menu button */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <FaList size={20} />
                </button>
                
                <button
                onClick={loadData}
                className="btn-secondary flex items-center gap-1 sm:gap-2 text-xs sm:text-sm px-2 sm:px-4 py-2"
                >
                <FaSync size={14} className="sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Yenile</span>
                </button>
              </div>
            </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`w-64 bg-white/60 backdrop-blur-xl border-r border-gray-200/50 min-h-screen fixed lg:relative z-50 lg:z-auto transform transition-transform duration-300 ease-in-out ${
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
            
            <ul className="space-y-1 lg:space-y-2">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      handleMenuClick(item.id)
                      setIsMobileMenuOpen(false) // Close mobile menu on selection
                    }}
                    className={`w-full flex items-center gap-3 px-3 lg:px-4 py-2 lg:py-3 rounded-lg transition-colors text-sm lg:text-base ${
                      activeMenu === item.id
                        ? 'bg-luxury-gold text-white'
                        : 'text-luxury-black/70 hover:bg-luxury-gold/10 hover:text-luxury-gold'
                    }`}
                  >
                    <item.icon size={16} className="lg:w-5 lg:h-5" />
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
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

      {/* Business Form Modal */}
      {showBusinessForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-playfair text-luxury-black">
                {editingBusinessId ? 'İşletmeyi Düzenle' : 'Yeni İşletme Ekle'}
              </h3>
              <button
                onClick={() => {
                  setShowBusinessForm(false)
                  setEditingBusinessId(null)
                  setBusinessForm({ name: '', owner: '', email: '', phone: '', city: '', sector: '', foundedYear: '', password: '', status: 'active', agreedPrice: 0, servicesReceived: '', instagramUrl: '', website: '', address: '', notes: '', contractStartDate: '', contractEndDate: '' })
                }}
                className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
              >
                <FaTimes size={20} />
              </button>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); addBusiness(); }} className="space-y-6">
              {/* İlk Satır - Temel Bilgiler */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    İşletme Adı *
                  </label>
                  <input
                    type="text"
                    value={businessForm.name}
                    onChange={(e) => setBusinessForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="İşletme adı"
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                    required
                  />
                  </div>

                  <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Sahip Adı *
                  </label>
                  <input
                    type="text"
                    value={businessForm.owner}
                    onChange={(e) => setBusinessForm(prev => ({ ...prev, owner: e.target.value }))}
                    placeholder="Sahip adı"
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                    required
                  />
                  </div>
              </div>

              {/* İkinci Satır - İletişim */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    E-posta *
                  </label>
                  <input
                    type="email"
                    value={businessForm.email}
                    onChange={(e) => setBusinessForm(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="E-posta adresi"
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                    required
                  />
                  </div>

                  <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    value={businessForm.phone}
                    onChange={(e) => setBusinessForm(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="Telefon numarası"
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  />
                  </div>

                <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Şehir
                  </label>
                  <input
                    type="text"
                    value={businessForm.city}
                    onChange={(e) => setBusinessForm(prev => ({ ...prev, city: e.target.value }))}
                    placeholder="Şehir"
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  />
                </div>
              </div>

              {/* Üçüncü Satır - Sektör ve Kuruluş */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Sektör
                  </label>
                  <input
                    type="text"
                    value={businessForm.sector}
                    onChange={(e) => setBusinessForm(prev => ({ ...prev, sector: e.target.value }))}
                    placeholder="Sektör"
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  />
                </div>

                  <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Kuruluş Yılı
                  </label>
                  <input
                    type="text"
                    value={businessForm.foundedYear}
                    onChange={(e) => setBusinessForm(prev => ({ ...prev, foundedYear: e.target.value }))}
                    placeholder="Kuruluş yılı"
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  />
                  </div>
              </div>

              {/* Dördüncü Satır - Fiyat ve Şifre */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Anlaşılan Fiyat (₺)
                  </label>
                  <input
                    type="number"
                    value={businessForm.agreedPrice}
                    onChange={(e) => setBusinessForm(prev => ({ ...prev, agreedPrice: Number(e.target.value) }))}
                    placeholder="Anlaşılan fiyat"
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  />
                  </div>

                  <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Şifre *
                  </label>
                  <input
                    type="password"
                    value={businessForm.password}
                    onChange={(e) => setBusinessForm(prev => ({ ...prev, password: e.target.value }))}
                    placeholder="Müşteri şifresi"
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                    required
                  />
                  </div>
                </div>

              {/* Beşinci Satır - Sosyal Medya */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Instagram Adresi
                  </label>
                  <input
                    type="url"
                    value={businessForm.instagramUrl}
                    onChange={(e) => setBusinessForm(prev => ({ ...prev, instagramUrl: e.target.value }))}
                    placeholder="https://instagram.com/kullaniciadi"
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  />
              </div>

              <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Website
                  </label>
                  <input
                    type="url"
                    value={businessForm.website}
                    onChange={(e) => setBusinessForm(prev => ({ ...prev, website: e.target.value }))}
                    placeholder="https://website.com"
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  />
                  </div>
                  </div>

              {/* Altıncı Satır - Sözleşme Tarihleri */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Sözleşme Başlangıç
                  </label>
                  <input
                    type="date"
                    value={businessForm.contractStartDate}
                    onChange={(e) => setBusinessForm(prev => ({ ...prev, contractStartDate: e.target.value }))}
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  />
                  </div>
                <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Sözleşme Bitiş
                  </label>
                  <input
                    type="date"
                    value={businessForm.contractEndDate}
                    onChange={(e) => setBusinessForm(prev => ({ ...prev, contractEndDate: e.target.value }))}
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  />
                  </div>
                </div>

              {/* Yedinci Satır - Adres */}
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Adres
                </label>
                <textarea
                  value={businessForm.address}
                  onChange={(e) => setBusinessForm(prev => ({ ...prev, address: e.target.value }))}
                  placeholder="Detaylı adres bilgisi"
                  rows={2}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent resize-none"
                />
              </div>

              {/* Sekizinci Satır - Hizmetler */}
                <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Alınan Hizmetler
                </label>
                <textarea
                  value={businessForm.servicesReceived}
                  onChange={(e) => setBusinessForm(prev => ({ ...prev, servicesReceived: e.target.value }))}
                  placeholder="Alınan hizmetleri açıklayın"
                  rows={2}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent resize-none"
                />
              </div>

              {/* Dokuzuncu Satır - Notlar */}
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Notlar
                </label>
                <textarea
                  value={businessForm.notes}
                  onChange={(e) => setBusinessForm(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="İşletme hakkında önemli notlar"
                  rows={2}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent resize-none"
                />
              </div>

              <div className="flex gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowBusinessForm(false)
                    setEditingBusinessId(null)
                    setBusinessForm({ name: '', owner: '', email: '', phone: '', city: '', sector: '', foundedYear: '', password: '', status: 'active', agreedPrice: 0, servicesReceived: '', instagramUrl: '', website: '', address: '', notes: '', contractStartDate: '', contractEndDate: '' })
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-luxury-gold text-white rounded-lg hover:bg-luxury-gold/90 transition-colors"
                >
                  {editingBusinessId ? 'Güncelle' : 'Ekle'}
                </button>
                  </div>
            </form>
                  </div>
                </div>
              )}

      {/* Financial Form Modal */}
      {showFinancialForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-playfair text-luxury-black">Yeni Finansal İşlem</h3>
              <button
                onClick={() => setShowFinancialForm(false)}
                className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
              >
                <FaTimes size={20} />
              </button>
              </div>

            <form onSubmit={(e) => { e.preventDefault(); addFinancial(); }} className="space-y-4">
                <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  İşletme *
                </label>
                <select
                  value={financialForm.businessId}
                  onChange={(e) => setFinancialForm(prev => ({ ...prev, businessId: e.target.value }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                >
                  <option value="">İşletme seçin</option>
                  {businesses.map((business) => (
                    <option key={business.id} value={business.id}>
                      {business.name}
                    </option>
                  ))}
                </select>
                  </div>
              
                  <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  İşlem Türü *
                </label>
                <select
                  value={financialForm.type}
                  onChange={(e) => setFinancialForm(prev => ({ ...prev, type: e.target.value as 'income' | 'expense' }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                >
                  <option value="income">Gelir</option>
                  <option value="expense">Gider</option>
                </select>
                  </div>
              
                  <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Tutar *
                </label>
                <input
                  type="number"
                  value={financialForm.amount}
                  onChange={(e) => setFinancialForm(prev => ({ ...prev, amount: Number(e.target.value) }))}
                  placeholder="Tutar"
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                />
                  </div>
              
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Açıklama *
                </label>
                <input
                  type="text"
                  value={financialForm.description}
                  onChange={(e) => setFinancialForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Açıklama"
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                />
                </div>
              
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Kategori
                </label>
                <input
                  type="text"
                  value={financialForm.category}
                  onChange={(e) => setFinancialForm(prev => ({ ...prev, category: e.target.value }))}
                  placeholder="Kategori"
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Tarih
                </label>
                <input
                  type="date"
                  value={financialForm.date}
                  onChange={(e) => setFinancialForm(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                />
                  </div>
              
              <div className="flex gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => setShowFinancialForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-luxury-gold text-white rounded-lg hover:bg-luxury-gold/90 transition-colors"
                >
                  Ekle
                </button>
                  </div>
            </form>
                  </div>
                </div>
              )}

      {/* Content Form Modal */}
      {showContentForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-4 sm:p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-playfair text-luxury-black">
                {editingContentId ? 'İçeriği Düzenle' : 
                 selectedDate ? `${selectedDate} için İçerik Oluştur` : 'Yeni İçerik Oluştur'}
              </h3>
              <button
                onClick={() => {
                  setShowContentForm(false)
                  setSelectedDate(null)
                  setEditingContentId(null)
                  setContentForm({ title: '', date: '', description: '', businessId: '' })
                }}
                className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
              >
                <FaTimes size={20} />
              </button>
                </div>
            
            <form onSubmit={(e) => { e.preventDefault(); addContent(); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  İşletme *
                </label>
                <select
                  value={contentForm.businessId}
                  onChange={(e) => setContentForm(prev => ({ ...prev, businessId: e.target.value }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                >
                  <option value="">İşletme seçin</option>
                  {businesses.map((business) => (
                    <option key={business.id} value={business.id}>
                      {business.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Başlık *
                </label>
                <input
                  type="text"
                  value={contentForm.title}
                  onChange={(e) => setContentForm(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="İçerik başlığı"
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                />
              </div>

                  <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Tarih *
                </label>
                <input
                  type="date"
                  value={contentForm.date}
                  onChange={(e) => setContentForm(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                />
                </div>

                <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Açıklama *
                </label>
                <textarea
                  value={contentForm.description}
                  onChange={(e) => setContentForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="İçerik açıklaması"
                  rows={4}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                />
              </div>
              
              <div className="flex gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowContentForm(false)
                    setSelectedDate(null)
                    setEditingContentId(null)
                    setContentForm({ title: '', date: '', description: '', businessId: '' })
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-luxury-gold text-white rounded-lg hover:bg-luxury-gold/90 transition-colors"
                >
                  {editingContentId ? 'Güncelle' : 'Ekle'}
                </button>
              </div>
            </form>
                  </div>
                </div>
              )}

      {/* Content Detail Modal */}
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
                <p className="text-sm text-gray-500">Tarih</p>
                <p className="font-medium text-luxury-black">
                  {new Date(selectedContent.date).toLocaleDateString('tr-TR')}
                    </p>
                  </div>
              
                  <div>
                <p className="text-sm text-gray-500">Başlık</p>
                <p className="font-medium text-luxury-black">{selectedContent.title}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500">Açıklama</p>
                <p className="text-luxury-black bg-gray-50 p-3 rounded-lg">
                  {selectedContent.description}
                    </p>
                  </div>
              
                  <div>
                <p className="text-sm text-gray-500">Durum</p>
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
              
              <div>
                <p className="text-sm text-gray-500">Oluşturulma Tarihi</p>
                    <p className="text-luxury-black">
                  {new Date(selectedContent.createdAt).toLocaleString('tr-TR')}
                    </p>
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
                <FaEdit size={14} />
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
                    <FaCheckCircle size={14} />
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

      {/* Service Form Modal */}
      {showServiceForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-playfair text-luxury-black">Yeni Hizmet Ekle</h3>
              <button
                onClick={() => setShowServiceForm(false)}
                className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
              >
                <FaTimes size={20} />
              </button>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); addService(); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Hizmet Adı *
                </label>
                <input
                  type="text"
                  value={serviceForm.name}
                  onChange={(e) => setServiceForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Hizmet adı"
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  İşletme *
                </label>
                <select
                  value={serviceForm.businessId}
                  onChange={(e) => setServiceForm(prev => ({ ...prev, businessId: e.target.value }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                >
                  <option value="">İşletme seçin</option>
                  {businesses.map((business) => (
                    <option key={business.id} value={business.id}>
                      {business.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Miktar *
                </label>
                <input
                  type="number"
                  value={serviceForm.quantity}
                  onChange={(e) => setServiceForm(prev => ({ ...prev, quantity: Number(e.target.value) }))}
                  placeholder="Miktar"
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                />
              </div>
              
              <div className="flex gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => setShowServiceForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-luxury-gold text-white rounded-lg hover:bg-luxury-gold/90 transition-colors"
                >
                  Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Instagram Analytics Form Modal */}
      {showInstagramForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-playfair text-luxury-black">Yeni Instagram Hesabı Ekle</h3>
              <button
                onClick={() => setShowInstagramForm(false)}
                className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
              >
                <FaTimes size={20} />
              </button>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); addInstagramAnalytics(); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Instagram Kullanıcı Adı *
                </label>
                <input
                  type="text"
                  value={instagramForm.instagramUsername}
                  onChange={(e) => setInstagramForm(prev => ({ ...prev, instagramUsername: e.target.value }))}
                  placeholder="@kullaniciadi"
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Hesap Sahibi *
                </label>
                <input
                  type="text"
                  value={instagramForm.accountOwner}
                  onChange={(e) => setInstagramForm(prev => ({ ...prev, accountOwner: e.target.value }))}
                  placeholder="Hesap sahibinin adı"
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  İşletme *
                </label>
                <select
                  value={instagramForm.businessId}
                  onChange={(e) => setInstagramForm(prev => ({ ...prev, businessId: e.target.value }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                >
                  <option value="">İşletme seçin</option>
                  {businesses.map((business) => (
                    <option key={business.id} value={business.id}>
                      {business.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => setShowInstagramForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-luxury-gold text-white rounded-lg hover:bg-luxury-gold/90 transition-colors"
                >
                  Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Meta Ads Form Modal */}
      {showMetaAdsForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-playfair text-luxury-black">Yeni Meta Reklam Kampanyası</h3>
              <button
                onClick={() => setShowMetaAdsForm(false)}
                className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
              >
                <FaTimes size={20} />
              </button>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); addMetaAd(); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Kampanya Adı *
                </label>
                <input
                  type="text"
                  value={metaAdsForm.campaignName}
                  onChange={(e) => setMetaAdsForm(prev => ({ ...prev, campaignName: e.target.value }))}
                  placeholder="Kampanya adı"
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Platform *
                </label>
                <select
                  value={metaAdsForm.platform}
                  onChange={(e) => setMetaAdsForm(prev => ({ ...prev, platform: e.target.value as 'facebook' | 'instagram' | 'both' }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                >
                  <option value="facebook">Facebook</option>
                  <option value="instagram">Instagram</option>
                  <option value="both">Her İkisi</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Günlük Bütçe (₺) *
                </label>
                <input
                  type="number"
                  value={metaAdsForm.budget}
                  onChange={(e) => setMetaAdsForm(prev => ({ ...prev, budget: Number(e.target.value) }))}
                  placeholder="Günlük bütçe"
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  İşletme *
                </label>
                <select
                  value={metaAdsForm.businessId}
                  onChange={(e) => setMetaAdsForm(prev => ({ ...prev, businessId: e.target.value }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                >
                  <option value="">İşletme seçin</option>
                  {businesses.map((business) => (
                    <option key={business.id} value={business.id}>
                      {business.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => setShowMetaAdsForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-luxury-gold text-white rounded-lg hover:bg-luxury-gold/90 transition-colors"
                >
                  Oluştur
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Team Note Form Modal */}
      {showTeamNoteForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-playfair text-luxury-black">Yeni Ekip Notu</h3>
              <button
                onClick={() => setShowTeamNoteForm(false)}
                className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
              >
                <FaTimes size={20} />
              </button>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); addTeamNote(); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Başlık *
                </label>
                <input
                  type="text"
                  value={teamNoteForm.title}
                  onChange={(e) => setTeamNoteForm(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Not başlığı"
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  İşletme *
                </label>
                <select
                  value={teamNoteForm.businessId}
                  onChange={(e) => setTeamNoteForm(prev => ({ ...prev, businessId: e.target.value }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                >
                  <option value="">İşletme seçin</option>
                  {businesses.map((business) => (
                    <option key={business.id} value={business.id}>
                      {business.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Öncelik *
                </label>
                <select
                  value={teamNoteForm.priority}
                  onChange={(e) => setTeamNoteForm(prev => ({ ...prev, priority: e.target.value as 'low' | 'medium' | 'high' }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  required
                >
                  <option value="low">Düşük</option>
                  <option value="medium">Orta</option>
                  <option value="high">Yüksek</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  İçerik *
                </label>
                <textarea
                  value={teamNoteForm.content}
                  onChange={(e) => setTeamNoteForm(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Not içeriğini yazın"
                  rows={4}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent resize-none"
                  required
                />
              </div>
              
              <div className="flex gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => setShowTeamNoteForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-luxury-gold text-white rounded-lg hover:bg-luxury-gold/90 transition-colors"
                >
                  Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Team Member Form Modal */}
      {showTeamMemberForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-4 sm:p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-playfair text-luxury-black">
                {editingTeamMemberId ? 'Ekip Üyesi Düzenle' : 'Yeni Ekip Üyesi'}
              </h3>
              <button
                onClick={() => {
                  setShowTeamMemberForm(false)
                  setEditingTeamMemberId(null)
                  setTeamMemberForm({
                    name: '',
                    position: '',
                    email: '',
                    phone: '',
                    password: '',
                    startDate: '',
                    salary: 0,
                    status: 'active' as 'active' | 'inactive' | 'terminated',
                    businessIds: [] as string[],
                    tasks: [] as string[],
                    notes: ''
                  })
                }}
                className="p-2 text-gray-500 hover:text-luxury-gold transition-colors"
              >
                <FaTimes size={20} />
              </button>
            </div>

            <form onSubmit={(e) => { 
              e.preventDefault(); 
              editingTeamMemberId ? updateTeamMember() : addTeamMember(); 
            }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Çalıştığı Firmalar *
                </label>
                <div className="space-y-2 max-h-32 overflow-y-auto border border-luxury-black/20 rounded-lg p-3">
                  {businesses.map((business) => (
                    <label key={business.id} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={teamMemberForm.businessIds.includes(business.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setTeamMemberForm(prev => ({
                              ...prev,
                              businessIds: [...prev.businessIds, business.id]
                            }))
                          } else {
                            setTeamMemberForm(prev => ({
                              ...prev,
                              businessIds: prev.businessIds.filter(id => id !== business.id)
                            }))
                          }
                        }}
                        className="w-4 h-4 text-luxury-gold bg-gray-100 border-gray-300 rounded focus:ring-luxury-gold focus:ring-2"
                      />
                      <span className="text-sm text-gray-700">{business.name}</span>
                    </label>
                  ))}
                </div>
                {teamMemberForm.businessIds.length === 0 && (
                  <p className="text-red-500 text-xs mt-1">En az bir firma seçmelisiniz</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Ad Soyad *
                </label>
                <input
                  type="text"
                  value={teamMemberForm.name}
                  onChange={(e) => setTeamMemberForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  placeholder="Çalışanın adı soyadı"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Pozisyon *
                </label>
                <input
                  type="text"
                  value={teamMemberForm.position}
                  onChange={(e) => setTeamMemberForm(prev => ({ ...prev, position: e.target.value }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  placeholder="Örn: Grafik Tasarımcı, Sosyal Medya Uzmanı"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={teamMemberForm.email}
                    onChange={(e) => setTeamMemberForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                    placeholder="ornek@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    value={teamMemberForm.phone}
                    onChange={(e) => setTeamMemberForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                    placeholder="+90 555 123 45 67"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Şifre *
                </label>
                <input
                  type="password"
                  value={teamMemberForm.password}
                  onChange={(e) => setTeamMemberForm(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  placeholder="Çalışan giriş şifresi"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    İşe Başlama Tarihi *
                  </label>
                  <input
                    type="date"
                    value={teamMemberForm.startDate}
                    onChange={(e) => setTeamMemberForm(prev => ({ ...prev, startDate: e.target.value }))}
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                    Maaş (₺)
                  </label>
                  <input
                    type="number"
                    value={teamMemberForm.salary}
                    onChange={(e) => setTeamMemberForm(prev => ({ ...prev, salary: Number(e.target.value) }))}
                    className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                    placeholder="0"
                    min="0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Durum
                </label>
                <select
                  value={teamMemberForm.status}
                  onChange={(e) => setTeamMemberForm(prev => ({ ...prev, status: e.target.value as 'active' | 'inactive' | 'terminated' }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                >
                  <option value="active">Aktif</option>
                  <option value="inactive">Pasif</option>
                  <option value="terminated">İşten Ayrıldı</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Görevler (Virgülle ayırın)
                </label>
                <textarea
                  value={teamMemberForm.tasks.join(', ')}
                  onChange={(e) => setTeamMemberForm(prev => ({ 
                    ...prev, 
                    tasks: e.target.value.split(',').map(task => task.trim()).filter(task => task)
                  }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  placeholder="Grafik tasarım, Sosyal medya yönetimi, İçerik üretimi"
                  rows={2}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-luxury-black/70 mb-2">
                  Notlar
                </label>
                <textarea
                  value={teamMemberForm.notes}
                  onChange={(e) => setTeamMemberForm(prev => ({ ...prev, notes: e.target.value }))}
                  className="w-full px-4 py-3 border border-luxury-black/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  placeholder="Ek notlar ve bilgiler..."
                  rows={3}
                />
              </div>

              <div className="flex gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => setShowTeamMemberForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-luxury-gold text-white rounded-lg hover:bg-luxury-gold/90 transition-colors"
                >
                  {editingTeamMemberId ? 'Güncelle' : 'Ekip Üyesi Ekle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}