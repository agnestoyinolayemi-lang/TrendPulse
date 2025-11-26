# Deploying TrendHub to Netlify (Free)

## Quick Setup (5 minutes)

### Step 1: Create a GitHub account (if you don't have one)
- Go to github.com
- Sign up for free

### Step 2: Push your code to GitHub
1. Open your Replit project
2. Click "Tools" (bottom left)
3. Select "GitHub" 
4. Click "Connect to GitHub" and authorize Replit
5. Click "Create a new repository"
6. Name it "trendhub" and make it public
7. Push to GitHub

### Step 3: Deploy to Netlify
1. Go to netlify.com
2. Click "Sign Up" (choose GitHub)
3. Authorize Netlify to access your GitHub
4. Click "New site from Git"
5. Select your "trendhub" repository
6. Click "Deploy site"

That's it! Netlify will automatically build and deploy your app.

### Step 4: Get Your Live URL
After deployment completes (usually 1-2 minutes):
- Netlify gives you a URL like: `https://your-app-123456.netlify.app`
- This is your public link!

### Step 5: Submit to Google AdSense
1. Go to adsense.google.com
2. Apply and paste your Netlify URL
3. Wait for approval
4. Start earning!

---

## ⚠️ Important Note: Backend API

Your app fetches trending data from an API endpoint. When deployed to Netlify:
- The frontend will be hosted on Netlify (✅ works)
- The backend API needs to be accessible from anywhere

**Solution:** For now, the API calls will fail on Netlify because the backend isn't deployed. 

**Options:**
1. **Quick fix (recommended for now):** Keep backend running on Replit - it's free as long as your Replit is active
2. **Better long-term:** Deploy backend to Railway.app (free) - see instructions below

---

## Optional: Deploy Backend to Railway (Free)

If you want your app fully independent:

1. Go to railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your "trendhub" repository
5. Railway automatically detects Node.js project
6. Click "Deploy"
7. Go to "Settings" → "Environment"
8. Add: `NEXT_PUBLIC_API_URL=https://your-railway-url.railway.app`
9. Add that URL to your frontend in `Home.tsx`

---

## Testing Locally Before Deployment

Before pushing to GitHub, test your build:

```bash
npm run build
npm start
```

This builds everything and runs the production version locally.

---

## Troubleshooting

**"Build failed" error:**
- Check Netlify's build logs
- Most common: missing environment variables
- Add them in Netlify dashboard → Site Settings → Build & deploy → Environment

**API calls returning 404:**
- Backend not deployed or not accessible
- Update API URL in frontend if using different server

**Ads showing as "Ad Space":**
- This is normal until AdSense approves your account
- Once approved, add `VITE_ADSENSE_CLIENT_ID` to Netlify environment variables

---

## Your Netlify URL

Once deployed, share your URL anywhere! Example:
- **Google AdSense application:** Paste your Netlify URL
- **Friends/social media:** Share your live TrendHub link
- **Show potential sponsors:** Live, working trending aggregator

Good luck! 🚀
