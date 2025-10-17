import { NextResponse } from 'next/server'
import OpenAI from 'openai'
import { MongoClient } from 'mongodb'
import nodemailer from 'nodemailer'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, company, sector, goal, budget, problem } = body

    // Validate required fields
    if (!name || !email || !phone || !sector || !goal || !budget || !problem) {
      return NextResponse.json(
        { error: 'All required fields must be filled' },
        { status: 400 }
      )
    }

    // Create AI prompt
    const prompt = `You are Luxerram Assistant, an expert luxury brand strategist and marketing consultant. 

Client Information:
- Sector: ${sector}
- Goal: ${goal}
- Current Monthly Budget: ${budget} TRY
- Main Challenge: ${problem}

Provide a concise, premium-tone strategic consultation with:

1. THREE specific action items for achieving their goal
2. ONE recommended starter campaign with tactical details
3. An estimated monthly budget range in TRY for implementing your recommendations

Format your response as JSON with this structure:
{
  "summary": "Action 1: [specific recommendation]\\n\\nAction 2: [specific recommendation]\\n\\nAction 3: [specific recommendation]",
  "campaign": "[Campaign name and detailed tactical description]",
  "budget": {
    "min": [number],
    "max": [number]
  }
}

Keep the tone sophisticated, confident, and tactical. Focus on luxury brand positioning and premium market strategies.`

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'You are a luxury brand strategist providing concise, premium strategic guidance. Always respond with valid JSON.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 800,
      response_format: { type: 'json_object' },
    })

    const aiResponse = JSON.parse(completion.choices[0].message.content || '{}')

    // Save to MongoDB
    try {
      const client = await MongoClient.connect(process.env.MONGODB_URI || '')
      const db = client.db('luxerram')
      const collection = db.collection('ai_consultations')

      await collection.insertOne({
        name,
        email,
        phone,
        company,
        sector,
        goal,
        budget,
        problem,
        aiResponse,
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
            New AI Consultation Request
          </h1>
          
          <h2 style="color: #CBB26A; font-size: 18px; margin-top: 30px;">Client Information</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Name:</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Email:</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Phone:</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${phone}</td>
            </tr>
            ${company ? `<tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Company:</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${company}</td>
            </tr>` : ''}
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Sector:</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${sector}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Goal:</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${goal}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Current Budget:</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${budget} TRY</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Main Challenge:</strong></td>
              <td style="padding: 8px; border-bottom: 1px solid #eee;">${problem}</td>
            </tr>
          </table>

          <h2 style="color: #CBB26A; font-size: 18px; margin-top: 30px;">AI Generated Strategy</h2>
          <div style="background: #f9f9f9; padding: 20px; border-left: 4px solid #CBB26A; margin: 20px 0;">
            <h3 style="margin-top: 0;">Strategic Recommendations:</h3>
            <p style="white-space: pre-line;">${aiResponse.summary}</p>

            <h3>Starter Campaign:</h3>
            <p style="white-space: pre-line;">${aiResponse.campaign}</p>

            <h3>Estimated Budget Range:</h3>
            <p style="font-size: 18px; color: #CBB26A; font-weight: bold;">
              ₺${aiResponse.budget.min.toLocaleString()} - ₺${aiResponse.budget.max.toLocaleString()} / month
            </p>
          </div>

          <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 12px;">
            This is an automated notification from Luxerram AI İştişare Assistant.
          </p>
        </div>
      `

      await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: process.env.ADMIN_EMAIL,
        subject: `New AI Consultation: ${name} - ${sector}`,
        html: emailHtml,
      })
    } catch (emailError) {
      console.error('Email error:', emailError)
      // Continue even if email fails
    }

    return NextResponse.json({ success: true, aiResponse })
  } catch (error: any) {
    console.error('AI Consultation error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to process consultation' },
      { status: 500 }
    )
  }
}

