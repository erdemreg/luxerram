import { NextRequest, NextResponse } from 'next/server'
import { MongoClient, ObjectId } from 'mongodb'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/luxerram'
const MONGODB_DB = process.env.MONGODB_DB || 'luxerram'

interface Brief {
  _id?: any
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

// GET - Fetch all briefs
export async function GET(request: NextRequest) {
  try {
    const client = new MongoClient(MONGODB_URI)
    await client.connect()
    
    const db = client.db(MONGODB_DB)
    const collection = db.collection('briefs')
    
    const briefs = await collection.find({}).sort({ createdAt: -1 }).toArray()
    
    await client.close()
    
    return NextResponse.json({ success: true, briefs })
  } catch (error) {
    console.error('Error fetching briefs:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch briefs' },
      { status: 500 }
    )
  }
}

// POST - Create new brief
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const client = new MongoClient(MONGODB_URI)
    await client.connect()
    
    const db = client.db(MONGODB_DB)
    const collection = db.collection('briefs')
    
    const brief: Brief = {
      userId: body.userId,
      userName: body.userName,
      userEmail: body.userEmail,
      userCompany: body.userCompany,
      userCity: body.userCity,
      userFoundedYear: body.userFoundedYear,
      userPhone: body.userPhone,
      revenueGoal: body.revenueGoal,
      socialMediaGoal: body.socialMediaGoal,
      brandAwarenessGoal: body.brandAwarenessGoal,
      needsWebsite: body.needsWebsite,
      needsSocialMedia: body.needsSocialMedia,
      needsVideoProduction: body.needsVideoProduction,
      needsPromotionalVideo: body.needsPromotionalVideo,
      notes: body.notes,
      analysisResult: body.analysisResult,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    const result = await collection.insertOne(brief)
    
    await client.close()
    
    // Send WhatsApp notification
    await sendWhatsAppNotification(brief)
    
    return NextResponse.json({ 
      success: true, 
      briefId: result.insertedId,
      message: 'Brief created successfully' 
    })
  } catch (error) {
    console.error('Error creating brief:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create brief' },
      { status: 500 }
    )
  }
}

// PUT - Update brief status
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { briefId, status, analysisResult } = body
    
    const client = new MongoClient(MONGODB_URI)
    await client.connect()
    
    const db = client.db(MONGODB_DB)
    const collection = db.collection('briefs')
    
    const updateData: any = {
      status,
      updatedAt: new Date().toISOString()
    }
    
    if (analysisResult) {
      updateData.analysisResult = analysisResult
    }
    
    await collection.updateOne(
      { _id: briefId },
      { $set: updateData }
    )
    
    await client.close()
    
    return NextResponse.json({ success: true, message: 'Brief updated successfully' })
  } catch (error) {
    console.error('Error updating brief:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update brief' },
      { status: 500 }
    )
  }
}

// DELETE - Delete brief
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const briefId = searchParams.get('briefId')
    
    if (!briefId) {
      return NextResponse.json(
        { success: false, error: 'Brief ID is required' },
        { status: 400 }
      )
    }
    
    const client = new MongoClient(MONGODB_URI)
    await client.connect()
    
    const db = client.db(MONGODB_DB)
    const collection = db.collection('briefs')
    
    await collection.deleteOne({ _id: new ObjectId(briefId) })
    
    await client.close()
    
    return NextResponse.json({ success: true, message: 'Brief deleted successfully' })
  } catch (error) {
    console.error('Error deleting brief:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete brief' },
      { status: 500 }
    )
  }
}

// WhatsApp notification function
async function sendWhatsAppNotification(brief: Brief) {
  try {
    // In a real implementation, you would use WhatsApp Business API
    // For now, we'll simulate the notification
    const message = `
🚨 Yeni Brief Oluşturuldu!

👤 Müşteri: ${brief.userName}
🏢 Şirket: ${brief.userCompany}
📧 E-posta: ${brief.userEmail}

💰 Ciro Hedefi: ${brief.revenueGoal}
📱 Sosyal Medya Hedefi: ${brief.socialMediaGoal}
🎯 Marka Bilinirliği: ${brief.brandAwarenessGoal}

📋 Hizmetler:
${brief.needsWebsite ? '✅ Web Sitesi' : '❌ Web Sitesi'}
${brief.needsSocialMedia ? '✅ Sosyal Medya' : '❌ Sosyal Medya'}
${brief.needsVideoProduction ? '✅ Video Prodüksiyon' : '❌ Video Prodüksiyon'}
${brief.needsPromotionalVideo ? '✅ Tanıtım Filmi' : '❌ Tanıtım Filmi'}

📝 Notlar: ${brief.notes || 'Yok'}

⏰ Oluşturulma: ${new Date(brief.createdAt).toLocaleString('tr-TR')}
    `
    
    console.log('WhatsApp Notification:', message)
    
    // TODO: Implement actual WhatsApp API integration
    // Example with Twilio WhatsApp API:
    // await fetch('https://api.twilio.com/2010-04-01/Accounts/YOUR_ACCOUNT_SID/Messages.json', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': 'Basic ' + btoa('YOUR_ACCOUNT_SID:YOUR_AUTH_TOKEN'),
    //     'Content-Type': 'application/x-www-form-urlencoded',
    //   },
    //   body: new URLSearchParams({
    //     From: 'whatsapp:+14155238886',
    //     To: 'whatsapp:+905411632505', // Admin WhatsApp number
    //     Body: message
    //   })
    // })
    
  } catch (error) {
    console.error('Error sending WhatsApp notification:', error)
  }
}
