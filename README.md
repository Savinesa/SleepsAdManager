# Facebook Ads Spend Tracker 📊

A beautiful web application to track your Facebook Ads spending in real-time. Built with Next.js and ready to deploy on Vercel.

## Features

- 💰 Real-time spend tracking
- 📈 Visual progress bars for spend cap
- 🔄 Auto-refresh functionality
- 📱 Responsive design
- 🔐 Secure API token handling (server-side only)

## Local Development

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
   - Copy `.env.example` to `.env.local`
   - Update with your credentials (already set in `.env.local`)

3. **Run the development server:**
```bash
npm run dev
```

4. **Open your browser:**
   - Navigate to [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```

3. **Deploy:**
```bash
vercel
```

4. **Set environment variables on Vercel:**
```bash
vercel env add FB_ACCOUNT_ID
vercel env add FB_ACCESS_TOKEN
```

5. **Deploy to production:**
```bash
vercel --prod
```

### Option 2: Deploy via GitHub + Vercel Dashboard

1. **Push your code to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Add environment variables:
     - `FB_ACCOUNT_ID`: act_766526679655387
     - `FB_ACCESS_TOKEN`: Your Facebook API token
   - Click "Deploy"

### Option 3: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/facebook-ads-tracker)

## Environment Variables

Make sure to set these in your Vercel project settings:

- `FB_ACCOUNT_ID` - Your Facebook Ad Account ID
- `FB_ACCESS_TOKEN` - Your Facebook API access token

## Security Notes

⚠️ **Important**: 
- Never commit `.env.local` to version control
- The access token is handled server-side only (API routes)
- Set environment variables in Vercel dashboard for production

## Tech Stack

- **Framework:** Next.js 14
- **Styling:** CSS Modules
- **Hosting:** Vercel
- **API:** Facebook Graph API v22.0
