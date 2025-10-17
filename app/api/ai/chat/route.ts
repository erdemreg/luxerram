import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, userProfile } = body

    if (!message) {
      return NextResponse.json(
        { success: false, error: 'Mesaj gerekli' },
        { status: 400 }
      )
    }

    // Kullanıcı profil bilgilerini prompt'a dahil et
    const profileContext = userProfile ? `
Kullanıcı Profili:
- Ad: ${userProfile.name || 'Belirtilmedi'}
- Şirket: ${userProfile.company || 'Belirtilmedi'}
- Sektör: ${userProfile.sector || 'Belirtilmedi'}
- Ciro Hedefi: ${userProfile.goals?.revenue || 'Belirtilmedi'}
- Sosyal Medya Hedefi: ${userProfile.goals?.socialMedia || 'Belirtilmedi'}
- Marka Bilinirliği Hedefi: ${userProfile.goals?.brandAwareness || 'Belirtilmedi'}
` : ''

    const prompt = `Sen Luxerram'ın sosyal medya stratejisti ve pazarlama danışmanısın. Profesyonel ama samimi konuşuyorsun.

${profileContext}

Kullanıcı Mesajı: ${message}

Görevin:
- Mesajı analiz et ve detaylı değerlendirme yap
- Sosyal medya, pazarlama, marka stratejisi konularında uzman tavsiyeleri ver
- Profil bilgilerini göz önünde bulundur
- Kısa ama kapsamlı yanıt ver (max 40 kelime)
- Profesyonel ama samimi ton kullan
- Analiz ve öneriler sun

Yanıt ver:`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'Sen Luxerram\'ın sosyal medya stratejisti ve pazarlama danışmanısın. Profesyonel ama samimi konuşuyorsun. Analiz yapıyor, öneriler sunuyorsun. Kısa ama kapsamlı yanıtlar veriyorsun (max 40 kelime).'
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 120,
    })

    const aiMessage = completion.choices[0].message.content || 'Üzgünüm, şu anda yanıt veremiyorum.'

    return NextResponse.json({
      success: true,
      message: aiMessage
    })

  } catch (error) {
    console.error('AI Chat Error:', error)
    
    return NextResponse.json({
      success: false,
      error: 'AI yanıtı alınamadı',
      message: 'Üzgünüm, şu anda teknik bir sorun yaşıyorum. Lütfen daha sonra tekrar deneyin.'
    })
  }
}
