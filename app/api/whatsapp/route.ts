import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, phoneNumber } = body

    // WhatsApp Business API endpoint (örnek)
    const whatsappApiUrl = 'https://graph.facebook.com/v18.0/YOUR_PHONE_NUMBER_ID/messages'
    
    const payload = {
      messaging_product: 'whatsapp',
      to: phoneNumber || '905411632505', // Varsayılan ajans numarası
      type: 'text',
      text: {
        body: message
      }
    }

    // Gerçek WhatsApp API entegrasyonu için:
    // const response = await fetch(whatsappApiUrl, {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(payload)
    // })

    // Şimdilik console'a log yazdırıyoruz
    console.log('WhatsApp mesajı gönderildi:', {
      message,
      phoneNumber: phoneNumber || '905411632505',
      timestamp: new Date().toISOString()
    })

    return NextResponse.json({
      success: true,
      message: 'WhatsApp mesajı başarıyla gönderildi',
      data: {
        message,
        phoneNumber: phoneNumber || '905411632505',
        timestamp: new Date().toISOString()
      }
    })

  } catch (error) {
    console.error('WhatsApp API hatası:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'WhatsApp mesajı gönderilemedi',
        details: error instanceof Error ? error.message : 'Bilinmeyen hata'
      },
      { status: 500 }
    )
  }
}

// WhatsApp webhook için GET endpoint (doğrulama)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const hubMode = searchParams.get('hub.mode')
  const hubToken = searchParams.get('hub.verify_token')
  const hubChallenge = searchParams.get('hub.challenge')

  // WhatsApp webhook doğrulama
  if (hubMode === 'subscribe' && hubToken === process.env.WHATSAPP_VERIFY_TOKEN) {
    return new NextResponse(hubChallenge)
  }

  return NextResponse.json({ error: 'Geçersiz webhook doğrulaması' }, { status: 403 })
}
