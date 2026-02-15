# 🚀 Deployment Guide - NGO Transparency System

This guide covers multiple deployment options for your application.

## 🎯 Recommended Options

### Option 1: **Vercel + Render** (Recommended - Easiest)
- **Frontend:** Vercel (Free tier available)
- **Backend:** Render (Free tier available)
- **Best for:** Quick deployment, GitHub integration

### Option 2: **Netlify + Railway**
- **Frontend:** Netlify (Free tier available)
- **Backend:** Railway (Paid, very reliable)

### Option 3: **Heroku** (Classic choice)
- **Full-stack:** Both frontend and backend
- **Note:** Heroku free tier ended, but very affordable paid plans

### Option 4: **AWS** (Production-ready)
- **Frontend:** S3 + CloudFront
- **Backend:** EC2 or Elastic Beanstalk
- **Best for:** Enterprise/scalable solutions

---

## 📱 Option 1: Vercel + Render (RECOMMENDED)

### Part 1A: Deploy Frontend to Vercel

#### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Click "Sign Up"
3. Connect your GitHub account
4. Authorize Vercel

#### Step 2: Deploy Frontend
1. Click "New Project"
2. Select your GitHub repository: `Decentralized-cryptographic-system-for-NGO`
3. Configure:
   - **Framework Preset:** Vite
   - **Root Directory:** `./frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click "Deploy"
5. Wait for deployment (usually < 2 minutes)

#### Step 3: Get Your Frontend URL
After deployment, Vercel gives you a URL like:
```
https://your-app.vercel.app
```

---

### Part 1B: Deploy Backend to Render

#### Step 1: Create Render Account
1. Go to https://render.com
2. Click "Sign Up"
3. Connect your GitHub account

#### Step 2: Create Web Service
1. Click "New +"
2. Select "Web Service"
3. Connect to your GitHub repo
4. Configure:
   - **Name:** `ngo-transparency-api`
   - **Environment:** `Python 3`
   - **Build Command:** `pip install -r backend/requirements.txt`
   - **Start Command:** `cd backend && python app.py`
   - **Root Directory:** `.`

#### Step 3: Add Environment Variables
1. In Render settings, add variables:
   ```
   FLASK_ENV = production
   PORT = 10000
   ```

#### Step 4: Get Backend URL
After deployment (2-3 minutes):
```
https://ngo-transparency-api.onrender.com
```

#### Step 5: Update Frontend Environment
1. Go back to Vercel
2. Go to Settings → Environment Variables
3. Add:
   ```
   VITE_API_URL=https://ngo-transparency-api.onrender.com
   ```
4. Redeploy the frontend

---

## 🌐 Option 2: Netlify + Railway

### Part 2A: Deploy Frontend to Netlify

#### Step 1: Create Netlify Account
1. Go to https://netlify.com
2. Click "Sign up"
3. Choose "GitHub"
4. Authorize Netlify

#### Step 2: Connect Repository
1. Click "Add new site"
2. Select "Import an existing project"
3. Choose GitHub
4. Select your repository

#### Step 3: Configure Build
1. **Base directory:** `frontend`
2. **Build command:** `npm run build`
3. **Publish directory:** `dist`
4. Click "Deploy site"

#### Step 4: Get Frontend URL
```
https://your-site-name.netlify.app
```

---

### Part 2B: Deploy Backend to Railway

#### Step 1: Create Railway Account
1. Go to https://railway.app
2. Sign up with GitHub
3. Connect your GitHub account

#### Step 2: Create New Project
1. Click "New Project"
2. Select "GitHub Repo"
3. Choose your repository
4. Select `Add service from GitHub repo`

#### Step 3: Configure
1. **Start command:** `cd backend && python app.py`
2. **Python version:** `3.10`
3. **Port:** `5000` (or Railway's assigned port)

#### Step 4: Add Variables
Railway → Variables:
```
FLASK_ENV=production
```

#### Step 5: Get Backend URL
Railway provides a public domain automatically

---

## 🔧 Option 3: Deploy Using Docker (Advanced)

Create a `Dockerfile` for your backend:

```dockerfile
FROM python:3.10-slim

WORKDIR /app

COPY backend/requirements.txt .
RUN pip install -r requirements.txt

COPY backend/ .

EXPOSE 5000

CMD ["python", "app.py"]
```

Then deploy to any Docker-supporting platform:
- **Heroku:** `heroku container:push web && heroku container:release web`
- **Railway:** Automatic Docker detection
- **Google Cloud Run:** `gcloud run deploy`

---

## 🔗 Environment Variables

### Frontend (.env.production)
```
VITE_API_URL=https://your-backend-url.com
```

### Backend (.env)
```
FLASK_ENV=production
CORS_ORIGINS=https://your-frontend-url.com
PORT=5000
```

---

## 📋 Deployment Checklist

Before deploying, verify:

- [ ] Backend API works locally
- [ ] Frontend builds without errors: `npm run build`
- [ ] Environment variables are set correctly
- [ ] GitHub repository is up to date
- [ ] All dependencies listed in requirements.txt
- [ ] All npm packages in package.json

---

## 🧪 Test Deployment

After deployment:

1. **Test Frontend:**
   - Open your Vercel/Netlify URL
   - Check all pages load
   - Verify responsive design on mobile

2. **Test Backend API:**
   ```bash
   curl https://your-backend-url/donations
   ```

3. **Test Integration:**
   - Login to admin panel
   - Add a test donation
   - Verify it appears in dashboard

---

## 📊 Comparison Table

| Platform | Frontend | Backend | Free Tier | Cold Starts | Best For |
|----------|----------|---------|-----------|-------------|----------|
| **Vercel** | ✅ | ✅ | Limited | Fast | Frontend |
| **Netlify** | ✅ | Limited | Yes | Fast | Frontend |
| **Render** | ✅ | ✅ | Yes | Slow | Quick start |
| **Railway** | ✅ | ✅ | Limited | Fast | Both |
| **Heroku** | ✅ | ✅ | No | Fast | Production |
| **AWS** | ✅ | ✅ | No | Varies | Scale |

---

## 🆘 Troubleshooting

### Frontend not connecting to backend
- Check CORS settings in Flask
- Verify API_URL environment variable
- Check browser console for errors

### Backend returns 503 error
- Check Render/Railway logs
- Verify Python dependencies installed
- Check Flask app.py syntax

### Deployment fails
- Check build logs
- Verify all files are committed to GitHub
- Ensure requirements.txt/package.json exist
- Check file permissions

### Cold start delays
- Use paid tiers for better performance
- Consider containers with keepalive
- Use cron jobs to prevent sleep

---

## 💡 Quick Start: Vercel + Render

**Total time: ~10 minutes**

1. Push code to GitHub ✅ (Already done!)
2. Create Vercel account → Deploy frontend (2 min)
3. Create Render account → Deploy backend (3 min)
4. Add env variables → Redeploy (2 min)
5. Test → Done! ✅

---

## 🔐 Security Checklist

- [ ] HTTPS enabled (all platforms provide this)
- [ ] Environment variables not hardcoded
- [ ] CORS properly configured
- [ ] Database credentials in env vars
- [ ] Rate limiting on API endpoints
- [ ] Input validation on forms

---

## 📈 Monitoring & Logs

### Vercel
- Logs: Settings → Function Logs
- Analytics: Insights tab

### Render
- Logs: Logs tab on dashboard
- Metrics: Metrics section

### Railway
- Logs: Deployments tab
- Metrics: Analytics section

---

## 🚀 Next Steps

1. **Choose a deployment option** (Vercel + Render recommended)
2. **Follow the setup steps** for your chosen platforms
3. **Test the deployment** thoroughly
4. **Monitor performance** and logs
5. **Set up CI/CD** for automatic deployments on push

---

## 📞 Support Resources

- **Vercel Docs:** https://vercel.com/docs
- **Render Docs:** https://render.com/docs
- **Netlify Docs:** https://docs.netlify.com
- **Railway Docs:** https://docs.railway.app
- **Flask Deployment:** https://flask.palletsprojects.com/deployment/

---

**Happy deploying! 🎉**
