# Quick Start Guide

Get Luxerram running locally in 5 minutes.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Text editor (VS Code recommended)

## Step-by-Step Setup

### 1. Install Dependencies (2 min)

```bash
cd luxerram
npm install
```

This installs all required packages:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- OpenAI SDK
- MongoDB driver
- Nodemailer

### 2. Set Up Environment Variables (1 min)

Create `.env` file in the root directory:

```bash
# For quick local testing (optional services)
OPENAI_API_KEY=sk-test
MONGODB_URI=mongodb://localhost:27017/luxerram
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=test@example.com
SMTP_PASS=testpass
SMTP_FROM=noreply@luxerram.com
ADMIN_EMAIL=info@luxerram.com
ADMIN_PASSWORD=admin123
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**Note**: The site will run without real API keys, but AI consultation and emails won't work until you add valid credentials.

### 3. Run Development Server (30 sec)

```bash
npm run dev
```

Open browser to: **http://localhost:3000**

### 4. Test the Site (1 min)

✅ **What Works Without Setup:**
- Homepage with splash animation
- All sections (Hero, About, Services, Showcase)
- Navigation and scroll
- UI interactions and animations
- Privacy and Terms pages

⚠️ **What Needs API Keys:**
- AI İştişare consultation (needs OpenAI key)
- Contact form email (needs SMTP)
- Admin dashboard lead storage (needs MongoDB)

## Next Steps

### For Full Functionality

1. **Get OpenAI API Key** (5 min)
   - Sign up at https://platform.openai.com
   - Create API key
   - Add to `.env` as `OPENAI_API_KEY`

2. **Set Up MongoDB** (5 min)
   - Free tier: https://www.mongodb.com/cloud/atlas
   - Get connection string
   - Add to `.env` as `MONGODB_URI`

3. **Configure Email** (5 min)
   - Use Gmail with App Password
   - Guide in `DEPLOYMENT.md`

### Customize Content

1. **Replace Logos**
   - Add your SVG logos to `/public/`
   - `logo-black.svg` and `logo-white.svg`

2. **Update Services**
   - Edit `components/Services.tsx`
   - Modify services array with your offerings

3. **Add Projects**
   - Edit `components/Showcase.tsx`
   - Add your portfolio projects

4. **Hero Video** (Optional)
   - Add video to `/public/hero-video.mp4`
   - Uncomment video code in `components/Hero.tsx`

## Project Structure Overview

```
luxerram/
├── app/
│   ├── page.tsx              ← Homepage
│   ├── admin/page.tsx        ← Admin dashboard
│   ├── api/                  ← API endpoints
│   └── layout.tsx            ← Root layout
├── components/
│   ├── Splash.tsx            ← Logo animation
│   ├── Hero.tsx              ← Hero section
│   ├── Services.tsx          ← Services grid
│   ├── AIConsultancy.tsx     ← AI widget
│   └── ...
├── public/
│   └── logo-*.svg            ← Logo files
└── tailwind.config.ts        ← Design tokens
```

## Development Tips

### Hot Reload
Changes to files automatically refresh the browser. No restart needed.

### View Components Individually
To test a specific component, temporarily modify `app/page.tsx`:

```tsx
// Test just the splash screen
export default function Home() {
  return <Splash onComplete={() => {}} />
}
```

### Check for Errors
Open browser DevTools (F12) → Console tab to see any errors.

### Responsive Testing
- Chrome DevTools: F12 → Toggle device toolbar (Ctrl+Shift+M)
- Test on actual mobile device via network IP

## Common Issues

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json .next
npm install
```

### TypeScript Errors
Most errors auto-fix on save. If not:
```bash
# Check all errors
npm run build
```

## Admin Dashboard

Access at: **http://localhost:3000/admin**

Default password (set in `.env`): `admin123`

Features:
- View all leads
- Filter by status
- Export to CSV
- Update lead status

## Building for Production

```bash
# Create optimized build
npm run build

# Test production build locally
npm start
```

## Learn More

- **Full Documentation**: See `README.md`
- **Deployment Guide**: See `DEPLOYMENT.md`
- **Design System**: See `STYLE_GUIDE.md`
- **Next.js Docs**: https://nextjs.org/docs

## Get Help

Stuck? Check:
1. Browser console for errors
2. Terminal for build errors
3. `README.md` for detailed setup
4. `DEPLOYMENT.md` for production issues

## Performance Check

After making changes, check performance:

```bash
# Build and analyze
npm run build

# Look for:
# ✓ All pages under 200KB
# ✓ Build time under 60 seconds
# ✓ No errors or warnings
```

Use Lighthouse in Chrome DevTools for full audit.

---

**Estimated Setup Time**: 5-10 minutes (basic) | 30 minutes (full production)

**Next Steps**: Once running locally, see `DEPLOYMENT.md` to deploy to production.

Happy building! 🚀

