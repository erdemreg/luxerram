# Deployment Guide for Luxerram

## Quick Deployment Checklist

- [ ] Set up MongoDB database
- [ ] Configure email (SMTP) settings
- [ ] Get OpenAI API key
- [ ] Set admin password
- [ ] Add environment variables to hosting platform
- [ ] Deploy to Vercel/Netlify
- [ ] Update logo files
- [ ] Test all forms and integrations
- [ ] Add Google Analytics ID (optional)
- [ ] Configure custom domain

## Detailed Steps

### 1. MongoDB Setup (5 minutes)

1. **Create Free MongoDB Atlas Account**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Sign up for free tier (512MB storage, perfect for MVP)

2. **Create Cluster**
   - Click "Build a Database"
   - Choose "FREE" shared cluster
   - Select region closest to your users (Europe for Turkey)
   - Cluster name: `luxerram-cluster`

3. **Create Database User**
   - Security → Database Access
   - Add New Database User
   - Authentication: Password
   - Username: `luxerram_admin`
   - Generate strong password and save it
   - Database User Privileges: Read and write to any database

4. **Whitelist IP Addresses**
   - Security → Network Access
   - Add IP Address
   - For development: Add your current IP
   - For production: Add `0.0.0.0/0` (allow from anywhere) or Vercel IPs

5. **Get Connection String**
   - Database → Connect
   - Connect your application
   - Choose "Node.js"
   - Copy connection string
   - Replace `<password>` with your database password
   - Replace `<dbname>` with `luxerram`
   - Example: `mongodb+srv://luxerram_admin:PASSWORD@luxerram-cluster.xxxxx.mongodb.net/luxerram?retryWrites=true&w=majority`

### 2. Email Configuration (10 minutes)

#### Option A: Gmail (Easiest)

1. **Enable 2-Factor Authentication**
   - Go to Google Account → Security
   - Enable 2-Step Verification

2. **Create App Password**
   - Security → 2-Step Verification → App passwords
   - Select app: Mail
   - Select device: Other (Custom name) → "Luxerram Website"
   - Copy the 16-character password

3. **Environment Variables**
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-16-char-app-password
   SMTP_FROM=noreply@luxerram.com
   ADMIN_EMAIL=info@luxerram.com
   ```

#### Option B: SendGrid (More Professional)

1. Sign up at https://sendgrid.com (free tier: 100 emails/day)
2. Create API key
3. Verify sender email
4. Use these settings:
   ```
   SMTP_HOST=smtp.sendgrid.net
   SMTP_PORT=587
   SMTP_USER=apikey
   SMTP_PASS=your-sendgrid-api-key
   SMTP_FROM=noreply@luxerram.com
   ADMIN_EMAIL=info@luxerram.com
   ```

### 3. OpenAI API Setup (5 minutes)

1. **Create OpenAI Account**
   - Go to https://platform.openai.com/signup
   - Complete registration

2. **Add Payment Method**
   - Billing → Payment methods
   - Add credit card (required even for free tier)
   - Set spending limit (recommended: $10-20/month for MVP)

3. **Create API Key**
   - API Keys → Create new secret key
   - Name: `Luxerram Website Production`
   - Copy key (starts with `sk-`)
   - Store securely (won't be shown again)

4. **Costs Estimate**
   - GPT-4 Turbo: ~$0.01-0.03 per consultation
   - Expected: $5-10/month for 100-500 consultations

### 4. Vercel Deployment (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Framework: Next.js (auto-detected)
   - Root directory: `./`

3. **Add Environment Variables**
   - Settings → Environment Variables
   - Add all variables from `.env`:
     ```
     OPENAI_API_KEY=sk-...
     MONGODB_URI=mongodb+srv://...
     SMTP_HOST=smtp.gmail.com
     SMTP_PORT=587
     SMTP_USER=your-email@gmail.com
     SMTP_PASS=your-app-password
     SMTP_FROM=noreply@luxerram.com
     ADMIN_EMAIL=info@luxerram.com
     ADMIN_PASSWORD=your-secure-password
     NEXT_PUBLIC_SITE_URL=https://luxerram.com
     NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
     ```

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Get deployment URL: `https://luxerram.vercel.app`

5. **Custom Domain**
   - Settings → Domains
   - Add `luxerram.com` and `www.luxerram.com`
   - Update DNS records at your domain registrar:
     - Type: A, Name: @, Value: 76.76.21.21
     - Type: CNAME, Name: www, Value: cname.vercel-dns.com

### 5. Post-Deployment Configuration

1. **Update Site URL**
   - Once custom domain is active
   - Update `NEXT_PUBLIC_SITE_URL` in Vercel environment variables
   - Redeploy: Deployments → ... → Redeploy

2. **Replace Logo Files**
   - Upload your actual logos to `/public/`
   - `logo-black.svg` and `logo-white.svg`
   - Push to GitHub (auto-deploys with Vercel)

3. **Add Hero Video** (Optional)
   - Upload video to `/public/hero-video.mp4`
   - Optimize video: < 5MB, H.264 codec, 1080p
   - Uncomment video section in `components/Hero.tsx`

4. **Update Project Showcase**
   - Add project images to `/public/projects/`
   - Update `components/Showcase.tsx` with real projects
   - Add client testimonials

5. **Google Analytics** (Optional)
   - Create GA4 property at https://analytics.google.com
   - Get Measurement ID (G-XXXXXXXXXX)
   - Add to `NEXT_PUBLIC_GA_ID` environment variable
   - Redeploy

### 6. Testing Checklist

After deployment, test:

- [ ] Homepage loads correctly with splash animation
- [ ] All sections scroll smoothly
- [ ] AI Consultation form submits successfully
- [ ] Email notification arrives at admin email
- [ ] Contact form submits successfully
- [ ] Admin dashboard login works (`/admin`)
- [ ] Admin can see and manage leads
- [ ] CSV export works
- [ ] Mobile responsive on all pages
- [ ] All links work (privacy, terms, social media)
- [ ] Logo displays correctly
- [ ] Performance: Lighthouse score > 85

### 7. Monitoring & Maintenance

**Weekly:**
- Check admin dashboard for new leads
- Respond to inquiries within 24 hours
- Monitor OpenAI API usage and costs

**Monthly:**
- Export leads to CSV for backup
- Review Google Analytics (if enabled)
- Check email deliverability
- Update content/projects as needed

**Security:**
- Change `ADMIN_PASSWORD` every 3 months
- Review MongoDB access logs
- Keep dependencies updated: `npm audit`

### Troubleshooting

**Emails not sending:**
```bash
# Test email configuration
node -e "
const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  auth: { user: 'your@email.com', pass: 'your-app-password' }
});
transporter.verify((error, success) => {
  console.log(error ? 'Error: ' + error : 'SMTP is ready');
});
"
```

**MongoDB connection fails:**
- Check IP whitelist in MongoDB Atlas
- Verify connection string format
- Test connection: MongoDB Compass with same URI

**OpenAI API errors:**
- Check API key is correct
- Verify billing is set up
- Check rate limits
- Monitor usage dashboard

**Build fails on Vercel:**
- Check build logs for specific error
- Verify all dependencies are in package.json
- Try local build: `npm run build`
- Clear Vercel cache and redeploy

### Cost Estimate

**Monthly Operating Costs (MVP):**
- MongoDB Atlas Free Tier: **$0**
- Vercel Hobby (free tier): **$0**
- OpenAI API (100-500 consultations): **$5-15**
- Email (Gmail App Password): **$0**
- Google Analytics: **$0**

**Total: $5-15/month** for MVP

**Scaling (1000+ consultations/month):**
- MongoDB Atlas M10: $57/month
- Vercel Pro: $20/month
- OpenAI API: $50-100/month
- SendGrid Pro: $20/month

**Total: ~$150-200/month**

### Support

For deployment issues:
- Vercel Support: https://vercel.com/support
- MongoDB Support: https://support.mongodb.com
- OpenAI Support: https://help.openai.com

---

**Deployment Time Estimate:**
- Setup accounts: 15 minutes
- Configure environment: 10 minutes
- First deployment: 5 minutes
- Testing & debugging: 30 minutes
- **Total: ~1 hour**

Good luck with your deployment! 🚀

