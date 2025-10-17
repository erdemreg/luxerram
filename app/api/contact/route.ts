import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import nodemailer from 'nodemailer'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, company, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      )
    }

    // Save to MongoDB
    try {
      const client = await MongoClient.connect(process.env.MONGODB_URI || '')
      const db = client.db('luxerram')
      const collection = db.collection('contacts')

      await collection.insertOne({
        name,
        email,
        phone,
        company,
        message,
        createdAt: new Date(),
        status: 'new',
      })

      await client.close()
    } catch (dbError) {
      console.error('Database error:', dbError)
      // Continue even if DB fails
    }

    // Send email notification
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })

      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #000; font-size: 24px; border-bottom: 2px solid #CBB26A; padding-bottom: 10px;">
            New Contact Form Submission
          </h1>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 30px;">
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Name:</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Email:</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${email}</td>
            </tr>
            ${phone ? `<tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Phone:</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${phone}</td>
            </tr>` : ''}
            ${company ? `<tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Company:</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${company}</td>
            </tr>` : ''}
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee; vertical-align: top;"><strong>Message:</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${message}</td>
            </tr>
          </table>

          <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 12px;">
            This is an automated notification from Luxerram contact form.
          </p>
        </div>
      `

      await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: process.env.ADMIN_EMAIL,
        subject: `New Contact: ${name}`,
        html: emailHtml,
        replyTo: email,
      })
    } catch (emailError) {
      console.error('Email error:', emailError)
      // Continue even if email fails
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to submit contact form' },
      { status: 500 }
    )
  }
}

