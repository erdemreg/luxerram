import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  let body: any = {}
  
  try {
    body = await request.json()
    const { 
      companyName, 
      sector, 
      revenueGoal, 
      socialMediaGoal, 
      brandAwarenessGoal, 
      notes,
      needsWebsite,
      needsSocialMedia,
      needsVideoProduction,
      needsPromotionalVideo
    } = body

    // AI prompt oluştur
    const prompt = `
Sen lüks bir marka stratejisti ve pazarlama danışmanısın. Aşağıdaki şirket için detaylı bir rakip analizi ve strateji önerisi hazırla.

ŞİRKET BİLGİLERİ:
- Şirket Adı: ${companyName}
- Sektör: ${sector}
- Ciro Hedefi: ${revenueGoal} TL
- Sosyal Medya Hedefi: ${socialMediaGoal} takipçi
- Marka Bilinirliği Hedefi: %${brandAwarenessGoal}
- İhtiyaçlar: ${needsWebsite ? 'Web Sitesi, ' : ''}${needsSocialMedia ? 'Sosyal Medya, ' : ''}${needsVideoProduction ? 'Video Prodüksiyon, ' : ''}${needsPromotionalVideo ? 'Tanıtım Filmi' : ''}
- Notlar: ${notes || 'Belirtilmedi'}

GÖREV:
1. Bu sektördeki 3 ana rakibi analiz et (gerçek veya gerçekçi örnekler)
2. Her rakip için: ad, sektör, sosyal medya stratejisi, takipçi sayısı, etkileşim oranı
3. 4 spesifik strateji önerisi sun
4. Gerçekçi bütçe tahmini yap (min-max TL)
5. Proje süresi tahmin et
6. Beklenen sonuçları belirt

YANIT FORMATI (JSON):
{
  "competitors": [
    {
      "name": "Rakip Şirket Adı",
      "industry": "Sektör",
      "socialStrategy": "Sosyal medya stratejisi açıklaması",
      "followerCount": "XX bin takipçi",
      "engagementRate": "%X.X"
    }
  ],
  "budgetEstimate": {
    "min": sayı,
    "max": sayı,
    "currency": "TL"
  },
  "recommendations": [
    "Öneri 1",
    "Öneri 2",
    "Öneri 3",
    "Öneri 4"
  ],
  "estimatedDuration": "X-X ay",
  "expectedResults": {
    "brandAwareness": "%XXX",
    "socialMediaGrowth": "%XXX",
    "webTraffic": "%XXX",
    "roi": "%XXX"
  }
}

Lütfen sadece JSON formatında yanıt ver, başka açıklama ekleme.`

    // OpenAI API çağrısı
    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'Sen lüks marka stratejisti ve pazarlama danışmanısın. Premium markalara özel stratejiler geliştiriyorsun. Yanıtlarını her zaman geçerli JSON formatında ver.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
      response_format: { type: 'json_object' },
    })

    const aiResponse = JSON.parse(completion.choices[0].message.content || '{}')

    return NextResponse.json({
      success: true,
      analysis: aiResponse,
      rawResponse: completion.choices[0].message.content
    })

  } catch (error) {
    console.error('AI Analysis Error:', error)
    
    // Hata durumunda fallback mock data
    const mockAnalysis = generateMockAnalysis({
      companyName: body?.companyName,
      sector: body?.sector,
      revenueGoal: body?.revenueGoal,
      socialMediaGoal: body?.socialMediaGoal,
      brandAwarenessGoal: body?.brandAwarenessGoal,
      needsWebsite: body?.needsWebsite,
      needsSocialMedia: body?.needsSocialMedia,
      needsVideoProduction: body?.needsVideoProduction,
      needsPromotionalVideo: body?.needsPromotionalVideo
    })
    
    return NextResponse.json({
      success: true,
      analysis: mockAnalysis,
      rawResponse: 'Fallback mock data',
      warning: 'AI geçici olarak kullanılamadı, yedek veri gösteriliyor'
    })
  }
}

function generateMockAnalysis(data: any) {
  const sector = data.sector?.toLowerCase() || 'genel'
  
  // Sektöre göre farklı rakipler
  const competitorsBySector: Record<string, any[]> = {
    'teknoloji': [
      {
        name: 'TechCorp Türkiye',
        industry: 'Yazılım & Teknoloji',
        socialStrategy: 'Teknik içerik ve ürün tanıtımları odaklı',
        followerCount: '65K takipçi',
        engagementRate: '%4.2'
      },
      {
        name: 'InnovateLab',
        industry: 'Startup & İnovasyon',
        socialStrategy: 'Başarı hikayeleri ve trend analizleri',
        followerCount: '42K takipçi',
        engagementRate: '%5.8'
      },
      {
        name: 'Digital Solutions',
        industry: 'Dijital Dönüşüm',
        socialStrategy: 'Case study ve müşteri testimonialları',
        followerCount: '38K takipçi',
        engagementRate: '%3.9'
      }
    ],
    'moda': [
      {
        name: 'StyleHouse İstanbul',
        industry: 'Lüks Moda',
        socialStrategy: 'Premium fotoğraf ve lifestyle içerik',
        followerCount: '125K takipçi',
        engagementRate: '%6.5'
      },
      {
        name: 'Trendsetter',
        industry: 'Fast Fashion',
        socialStrategy: 'Hızlı trend takibi ve influencer işbirlikleri',
        followerCount: '89K takipçi',
        engagementRate: '%7.2'
      },
      {
        name: 'Elegant Boutique',
        industry: 'Butik Moda',
        socialStrategy: 'Kişiselleştirilmiş stil danışmanlığı',
        followerCount: '56K takipçi',
        engagementRate: '%8.1'
      }
    ],
    'emlak': [
      {
        name: 'Prime Real Estate',
        industry: 'Lüks Emlak',
        socialStrategy: 'Villa ve daire tanıtımları',
        followerCount: '78K takipçi',
        engagementRate: '%4.8'
      },
      {
        name: 'City Properties',
        industry: 'Şehir Emlakı',
        socialStrategy: 'Lokasyon analizleri ve yatırım tavsiyeleri',
        followerCount: '92K takipçi',
        engagementRate: '%5.3'
      },
      {
        name: 'Investment Group',
        industry: 'Emlak Yatırımı',
        socialStrategy: 'Pazar analizleri ve ROI hesaplamaları',
        followerCount: '45K takipçi',
        engagementRate: '%6.1'
      }
    ]
  }

  // Bütçe hesaplama
  let baseBudget = 50000
  if (data.needsWebsite) baseBudget += 25000
  if (data.needsSocialMedia) baseBudget += 20000
  if (data.needsVideoProduction) baseBudget += 30000
  if (data.needsPromotionalVideo) baseBudget += 40000

  const competitors = competitorsBySector[sector] || competitorsBySector['teknoloji']
  
  // Strateji önerileri
  const recommendations = [
    'Premium içerik üretimi ile marka konumlandırması',
    'Influencer işbirlikleri ve UGC stratejisi',
    'Video odaklı sosyal medya kampanyaları',
    'SEO ve web optimizasyonu'
  ]

  // Sektöre göre özel öneriler ekle
  if (sector === 'teknoloji') {
    recommendations[0] = 'Teknik blog içerikleri ve webinar serileri'
    recommendations[1] = 'Developer community engagement'
  } else if (sector === 'moda') {
    recommendations[0] = 'Fashion week coverage ve trend raporları'
    recommendations[1] = 'Stylist işbirlikleri ve lookbook çekimleri'
  } else if (sector === 'emlak') {
    recommendations[0] = 'Virtual tour ve drone çekimleri'
    recommendations[1] = 'Emlak yatırım danışmanlığı içerikleri'
  }

  return {
    competitors: competitors,
    budgetEstimate: {
      min: baseBudget,
      max: Math.round(baseBudget * 1.5),
      currency: 'TL'
    },
    recommendations: recommendations,
    estimatedDuration: data.needsVideoProduction ? '6-8 ay' : '4-6 ay',
    expectedResults: {
      brandAwareness: '%300',
      socialMediaGrowth: '%250',
      webTraffic: '%200',
      roi: '%400'
    }
  }
}

function parseAIResponse(response: string) {
  // AI yanıtını parse etmek için basit regex kullanıyoruz
  const competitors: any[] = []
  const budgetMatch = response.match(/₺(\d+)-₺(\d+)/)
  const durationMatch = response.match(/(\d+)\s*ay/)
  
  // Rakip analizi için regex
  const competitorMatches = response.match(/\*\*(.*?)\*\*[\s\S]*?Sektör: (.*?)[\s\S]*?Sosyal Medya Stratejisi: (.*?)[\s\S]*?Takipçi Sayısı: (.*?)[\s\S]*?Etkileşim Oranı: (.*?)(?=\*\*|$)/g)
  
  if (competitorMatches) {
    competitorMatches.forEach(match => {
      const lines = match.split('\n')
      const name = lines[0].replace(/\*\*/g, '').trim()
      const industry = lines.find(l => l.includes('Sektör:'))?.replace('Sektör:', '').trim() || ''
      const strategy = lines.find(l => l.includes('Sosyal Medya Stratejisi:'))?.replace('Sosyal Medya Stratejisi:', '').trim() || ''
      const followers = lines.find(l => l.includes('Takipçi Sayısı:'))?.replace('Takipçi Sayısı:', '').trim() || ''
      const engagement = lines.find(l => l.includes('Etkileşim Oranı:'))?.replace('Etkileşim Oranı:', '').trim() || ''
      
      competitors.push({
        name,
        industry,
        socialStrategy: strategy,
        followerCount: followers,
        engagementRate: engagement
      })
    })
  }

  // Strateji önerilerini çıkar
  const strategyMatch = response.match(/## STRATEJİ ÖNERİLERİ([\s\S]*?)##/)
  const strategies = []
  if (strategyMatch) {
    const strategyText = strategyMatch[1]
    const strategyLines = strategyText.split('\n').filter(line => line.trim().startsWith('1.') || line.trim().startsWith('2.') || line.trim().startsWith('3.') || line.trim().startsWith('4.'))
    strategies.push(...strategyLines.map(line => line.replace(/^\d+\.\s*/, '').trim()))
  }

  return {
    competitors: competitors.slice(0, 3), // En fazla 3 rakip
    budgetEstimate: {
      min: budgetMatch ? parseInt(budgetMatch[1]) : 50000,
      max: budgetMatch ? parseInt(budgetMatch[2]) : 150000,
      currency: 'TL'
    },
    recommendations: strategies.slice(0, 4), // En fazla 4 öneri
    estimatedDuration: durationMatch ? `${durationMatch[1]} ay` : '4-6 ay',
    expectedResults: {
      brandAwareness: '%300',
      socialMediaGrowth: '%250',
      webTraffic: '%200',
      roi: '%400'
    }
  }
}
