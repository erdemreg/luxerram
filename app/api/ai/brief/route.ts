import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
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

    // AI Brief Analizi için prompt
    const prompt = `
Sen Luxerram'ın lüks marka stratejisti ve pazarlama danışmanısın. Aşağıdaki brief bilgilerini analiz edip kapsamlı strateji önerisi hazırla.

BRIEF BİLGİLERİ:
- Şirket: ${companyName}
- Sektör: ${sector}
- Ciro Hedefi: ${revenueGoal}
- Sosyal Medya Hedefi: ${socialMediaGoal}
- Marka Bilinirliği Hedefi: %${brandAwarenessGoal}
- İhtiyaçlar: ${needsWebsite ? 'Web Sitesi, ' : ''}${needsSocialMedia ? 'Sosyal Medya, ' : ''}${needsVideoProduction ? 'Video Prodüksiyon, ' : ''}${needsPromotionalVideo ? 'Tanıtım Filmi' : ''}
- Notlar: ${notes || 'Belirtilmedi'}

GÖREV:
1. Bu brief'i analiz et ve SWOT analizi yap
2. Rakip analizi için 3 ana rakip belirle
3. 5 ana strateji önerisi sun
4. Detaylı bütçe tahmini yap
5. Proje timeline'ı oluştur
6. Beklenen ROI hesapla
7. Risk analizi yap

YANIT FORMATI (JSON):
{
  "swotAnalysis": {
    "strengths": ["Güçlü yan 1", "Güçlü yan 2", "Güçlü yan 3"],
    "weaknesses": ["Zayıf yan 1", "Zayıf yan 2"],
    "opportunities": ["Fırsat 1", "Fırsat 2", "Fırsat 3"],
    "threats": ["Tehdit 1", "Tehdit 2"]
  },
  "competitors": [
    {
      "name": "Rakip 1",
      "industry": "Sektör",
      "socialStrategy": "Strateji açıklaması",
      "followerCount": "XX bin",
      "engagementRate": "%X.X",
      "strengths": ["Güçlü yan"],
      "weaknesses": ["Zayıf yan"]
    }
  ],
  "strategies": [
    {
      "title": "Strateji Başlığı",
      "description": "Detaylı açıklama",
      "priority": "Yüksek/Orta/Düşük",
      "timeline": "X ay",
      "budget": "₺XX,XXX",
      "expectedROI": "%XXX"
    }
  ],
  "budgetBreakdown": {
    "total": 0,
    "website": 0,
    "socialMedia": 0,
    "videoProduction": 0,
    "promotionalVideo": 0,
    "marketing": 0,
    "other": 0
  },
  "timeline": {
    "phase1": "İlk 2 ay - Analiz ve Planlama",
    "phase2": "3-4 ay - Uygulama",
    "phase3": "5-6 ay - Optimizasyon",
    "totalDuration": "6 ay"
  },
  "expectedResults": {
    "brandAwareness": "%XXX",
    "socialMediaGrowth": "%XXX",
    "webTraffic": "%XXX",
    "leadGeneration": "%XXX",
    "roi": "%XXX"
  },
  "riskAnalysis": {
    "high": ["Yüksek risk 1", "Yüksek risk 2"],
    "medium": ["Orta risk 1", "Orta risk 2"],
    "low": ["Düşük risk 1"],
    "mitigation": ["Risk azaltma stratejisi 1", "Risk azaltma stratejisi 2"]
  },
  "recommendations": [
    "Öneri 1",
    "Öneri 2",
    "Öneri 3",
    "Öneri 4",
    "Öneri 5"
  ]
}

Lütfen sadece JSON formatında yanıt ver.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'Sen Luxerram\'ın lüks marka stratejisti ve pazarlama danışmanısın. Brief analizi yapıyor, SWOT analizi, rakip analizi, strateji önerileri ve bütçe tahmini sunuyorsun. Yanıtlarını her zaman geçerli JSON formatında ver.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 3000,
      response_format: { type: 'json_object' },
    })

    const aiResponse = JSON.parse(completion.choices[0].message.content || '{}')

    return NextResponse.json({
      success: true,
      analysis: aiResponse,
      rawResponse: completion.choices[0].message.content
    })

  } catch (error) {
    console.error('AI Brief Analysis Error:', error)
    
    return NextResponse.json({
      success: false,
      error: 'AI brief analizi gerçekleştirilemedi',
      message: 'Üzgünüm, şu anda teknik bir sorun yaşıyorum. Lütfen daha sonra tekrar deneyin.'
    })
  }
}


