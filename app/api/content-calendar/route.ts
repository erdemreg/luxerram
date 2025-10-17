import { NextRequest, NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'

// MongoDB bağlantısı için yardımcı fonksiyon
async function getDb() {
  const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://localhost:27017/luxerram')
  await client.connect()
  return client.db('luxerram')
}

// GET - Tüm content calendar verilerini getir
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const businessId = searchParams.get('businessId')
    
    const db = await getDb()
    const collection = db.collection('content_calendar')
    
    let query = {}
    if (businessId) {
      query = { businessId }
    }
    
    const contents = await collection.find(query).sort({ date: 1, createdAt: -1 }).toArray()
    
    return NextResponse.json({ contents })
  } catch (error) {
    console.error('Error fetching content calendar:', error)
    return NextResponse.json(
      { error: 'Failed to fetch content calendar' },
      { status: 500 }
    )
  }
}

// POST - Yeni content oluştur
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, businessId, date, status, type } = body
    
    if (!title || !businessId || !date) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }
    
    const db = await getDb()
    const collection = db.collection('content_calendar')
    
    const newContent = {
      title,
      description: description || '',
      businessId,
      date,
      status: status || 'pending',
      type: type || 'general',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    const result = await collection.insertOne(newContent)
    
    return NextResponse.json({
      success: true,
      content: {
        id: result.insertedId.toString(),
        ...newContent
      }
    })
  } catch (error) {
    console.error('Error creating content:', error)
    return NextResponse.json(
      { error: 'Failed to create content' },
      { status: 500 }
    )
  }
}

// PUT - Content güncelle
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, title, description, businessId, date, status, type } = body
    
    if (!id) {
      return NextResponse.json(
        { error: 'Content ID is required' },
        { status: 400 }
      )
    }
    
    const db = await getDb()
    const collection = db.collection('content_calendar')
    const { ObjectId } = await import('mongodb')
    
    const updateData: any = {
      updatedAt: new Date().toISOString()
    }
    
    if (title) updateData.title = title
    if (description !== undefined) updateData.description = description
    if (businessId) updateData.businessId = businessId
    if (date) updateData.date = date
    if (status) updateData.status = status
    if (type) updateData.type = type
    
    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    )
    
    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Content not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating content:', error)
    return NextResponse.json(
      { error: 'Failed to update content' },
      { status: 500 }
    )
  }
}

// DELETE - Content sil
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json(
        { error: 'Content ID is required' },
        { status: 400 }
      )
    }
    
    const db = await getDb()
    const collection = db.collection('content_calendar')
    const { ObjectId } = await import('mongodb')
    
    const result = await collection.deleteOne({ _id: new ObjectId(id) })
    
    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Content not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting content:', error)
    return NextResponse.json(
      { error: 'Failed to delete content' },
      { status: 500 }
    )
  }
}
