import { NextResponse } from 'next/server'
import { MongoClient, ObjectId } from 'mongodb'

function verifyAuth(request: Request) {
  const authHeader = request.headers.get('Authorization')
  if (!authHeader) return false
  
  const password = authHeader.replace('Bearer ', '')
  return password === process.env.ADMIN_PASSWORD
}

export async function GET(request: Request) {
  try {
    if (!verifyAuth(request)) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const client = await MongoClient.connect(process.env.MONGODB_URI || '')
    const db = client.db('luxerram')
    
    // Get AI consultations
    const aiConsultations = await db.collection('ai_consultations')
      .find({})
      .sort({ createdAt: -1 })
      .toArray()
    
    // Get contact forms
    const contacts = await db.collection('contacts')
      .find({})
      .sort({ createdAt: -1 })
      .toArray()
    
    await client.close()

    // Combine and format
    const leads = [
      ...aiConsultations.map(doc => ({
        ...doc,
        _id: doc._id.toString(),
        type: 'ai_consultation' as const,
      })),
      ...contacts.map(doc => ({
        ...doc,
        _id: doc._id.toString(),
        type: 'contact' as const,
      })),
    ].sort((a, b) => new Date((b as any).createdAt).getTime() - new Date((a as any).createdAt).getTime())

    return NextResponse.json({ leads })
  } catch (error: any) {
    console.error('Error fetching leads:', error)
    return NextResponse.json(
      { error: 'Failed to fetch leads' },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    if (!verifyAuth(request)) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { leadId, status } = body

    const client = await MongoClient.connect(process.env.MONGODB_URI || '')
    const db = client.db('luxerram')
    
    // Try updating in both collections
    await db.collection('ai_consultations').updateOne(
      { _id: new ObjectId(leadId) },
      { $set: { status } }
    )
    
    await db.collection('contacts').updateOne(
      { _id: new ObjectId(leadId) },
      { $set: { status } }
    )
    
    await client.close()

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Error updating lead:', error)
    return NextResponse.json(
      { error: 'Failed to update lead' },
      { status: 500 }
    )
  }
}

