# LUXERRAM — Ultra-Luxury Creative Agency Website

A premium, minimalist website for Luxerram creative agency featuring cinematic design, AI-powered consultation widget, and lead generation capabilities.

## Features

- **Splash Screen Animation**: Elegant logo reveal on page load with Framer Motion
- **Responsive Design**: Mobile-first, fully responsive across all devices
- **AI Consultation (İştişare Assistant)**: OpenAI-powered strategic recommendations
- **Lead Management**: Admin dashboard with MongoDB integration
- **Email Notifications**: Automated email alerts for new leads
- **SEO Optimized**: Meta tags, structured data, and performance optimized
- **Modern Stack**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **AI**: OpenAI GPT-4
- **Database**: MongoDB
- **Email**: Nodemailer
- **Deployment**: Vercel/Netlify ready

## Project Structure

```
luxerram/
├── app/
│   ├── layout.tsx           # Root layout with SEO and fonts
│   ├── page.tsx              # Homepage with all sections
│   ├── globals.css           # Global styles and Tailwind
│   ├── admin/
│   │   └── page.tsx          # Admin dashboard
│   └── api/
│       ├── ai-consultation/  # AI consultation endpoint
│       ├── contact/          # Contact form endpoint
│       └── admin/            # Admin API routes
├── components/
│   ├── Splash.tsx            # Splash screen with logo animation
│   ├── Hero.tsx              # Hero section
│   ├── About.tsx             # About section
│   ├── Services.tsx          # Services grid
│   ├── Showcase.tsx          # Portfolio/work showcase
│   ├── AIConsultancy.tsx     # AI consultation widget
│   ├── Contact.tsx           # Contact form
│   ├── Footer.tsx            # Footer
│   └── Analytics.tsx         # Google Analytics integration
├── public/
│   ├── logo-black.svg        # Black logo variant
│   └── logo-white.svg        # White logo variant
└── README.md
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```bash
# OpenAI API Key
OPENAI_API_KEY=sk-your-openai-api-key-here

# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/luxerram?retryWrites=true&w=majority

# Email Configuration (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@luxerram.com
ADMIN_EMAIL=info@luxerram.com

# Admin Authentication
ADMIN_PASSWORD=your-secure-admin-password

# Site URL
NEXT_PUBLIC_SITE_URL=https://luxerram.com

# Google Analytics (Optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

### 3. Set Up MongoDB

Create a MongoDB database (free tier on MongoDB Atlas works great):
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database named `luxerram`
4. Get your connection string and add it to `.env`

The database will automatically create two collections:
- `ai_consultations` - AI consultation submissions
- `contacts` - Contact form submissions

### 4. Set Up Email (Gmail Example)

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account Settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password
3. Use this password in `SMTP_PASS` in your `.env` file

### 5. Get OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create an account or sign in
3. Navigate to API Keys section
4. Create a new API key
5. Add it to `OPENAI_API_KEY` in your `.env` file

## Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

### Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy to Netlify:
```bash
npm i -g netlify-cli
netlify deploy --prod
```

## Admin Dashboard

Access the admin dashboard at `/admin`

**Default Features:**
- View all leads (AI consultations + contact forms)
- Filter by status (new/working/closed)
- Update lead status
- Export to CSV
- View detailed lead information including AI responses

**Authentication:**
- Protected by password (set in `ADMIN_PASSWORD` env variable)
- Simple session-based auth for MVP

## Customization

### Updating Logo

Replace the placeholder logos in `/public/`:
- `logo-black.svg` - Black version (used in footer, general UI)
- `logo-white.svg` - White version (used in splash screen)

Ensure logos are SVG format for best quality and performance.

### Adding Hero Video

1. Add your video file to `/public/` (e.g., `hero-video.mp4`)
2. Uncomment the video section in `components/Hero.tsx`:

```tsx
<video
  autoPlay
  loop
  muted
  playsInline
  className="w-full h-full object-cover opacity-40"
>
  <source src="/hero-video.mp4" type="video/mp4" />
</video>
```

### Updating Project Showcase

Edit the `projects` array in `components/Showcase.tsx` with your actual projects:

```tsx
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    category: 'Category',
    image: '/projects/your-image.jpg',
    description: 'Project description...',
    results: ['Result 1', 'Result 2', 'Result 3'],
    testimonial: {
      text: 'Client testimonial...',
      author: 'Client Name',
      position: 'Client Position',
    },
  },
  // Add more projects...
]
```

### Modifying Services

Update the `services` array in `components/Services.tsx`:

```tsx
const services = [
  {
    icon: YourIcon,
    title: 'Service Name',
    description: 'Service description...',
    startingPrice: '10,000',
    features: ['Feature 1', 'Feature 2', 'Feature 3'],
  },
  // Add more services...
]
```

## Design System

### Colors

- **White**: `#FFFFFF` (Primary background)
- **Black**: `#000000` (Primary text)
- **Gold**: `#CBB26A` (Accent, CTAs, highlights)

### Typography

- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Tailwind Utility Classes

Custom classes defined in `globals.css`:

- `.btn-primary` - Gold button
- `.btn-secondary` - Outlined button
- `.section-title` - Large section heading
- `.section-subtitle` - Section description
- `.luxury-card` - Card with hover effect
- `.input-luxury` - Form input styling
- `.link-luxury` - Link with hover effect

## Performance Optimization

- **Lighthouse Score Target**: >90 desktop
- **Image Optimization**: Uses Next.js Image component
- **Font Optimization**: Google Fonts with `display: swap`
- **Code Splitting**: Automatic with Next.js App Router
- **CSS Optimization**: Tailwind purges unused styles

## SEO Features

- Comprehensive meta tags
- Open Graph tags for social sharing
- Twitter Card support
- Structured data (JSON-LD) for Organization
- Semantic HTML
- Sitemap (auto-generated by Next.js)

## Analytics

Google Analytics is integrated via the `Analytics` component. Events are automatically tracked for:
- Page views
- AI consultation submissions
- Contact form submissions

Track custom events using the `trackEvent` helper:

```tsx
import { trackEvent } from '@/components/Analytics'

trackEvent('button_click', {
  button_name: 'View Project',
  project_id: '123',
})
```

## API Endpoints

### POST `/api/ai-consultation`

Submit AI consultation request.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+90 555 123 4567",
  "company": "Company Name",
  "sector": "fashion",
  "goal": "Increase brand awareness",
  "budget": "50000",
  "problem": "Main challenge description..."
}
```

**Response:**
```json
{
  "success": true,
  "aiResponse": {
    "summary": "Strategic recommendations...",
    "campaign": "Campaign idea...",
    "budget": {
      "min": 75000,
      "max": 150000
    }
  }
}
```

### POST `/api/contact`

Submit contact form.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+90 555 123 4567",
  "company": "Company Name",
  "message": "Your message here..."
}
```

### GET `/api/admin/leads`

Get all leads (requires authentication).

**Headers:**
```
Authorization: Bearer {ADMIN_PASSWORD}
```

### PUT `/api/admin/leads`

Update lead status.

**Request Body:**
```json
{
  "leadId": "mongodb_object_id",
  "status": "working"
}
```

## Troubleshooting

### MongoDB Connection Issues

- Ensure your IP is whitelisted in MongoDB Atlas
- Check connection string format
- Verify database user has read/write permissions

### Email Not Sending

- Verify SMTP credentials
- Check if "Less secure app access" is enabled (Gmail)
- Use App Password instead of regular password
- Check spam folder

### OpenAI API Errors

- Verify API key is correct
- Check OpenAI account has credits
- Ensure you're using GPT-4 compatible API key
- Check rate limits

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Color contrast meets WCAG AA standards
- Focus indicators on interactive elements

## License

Private and confidential. All rights reserved to Luxerram.

## Support

For issues or questions:
- Email: info@luxerram.com
- Documentation: See inline code comments

## Credits

- Design & Development: Luxerram Team
- Fonts: Google Fonts (Playfair Display, Inter)
- Icons: React Icons
- AI: OpenAI GPT-4

---

**Version**: 1.0.0  
**Last Updated**: October 2025  
**Built with**: ❤️ in Ankara

