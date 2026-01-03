# 🚀 Render Deployment - Quick Start

## ⚡ TL;DR - 5 Minute Setup

### 1. Backend Deployment (2 minutes)

1. Go to [dashboard.render.com](https://dashboard.render.com) → **New +** → **Web Service**
2. Connect your GitHub repo
3. Configure:
   - **Name:** `creative-showcase-api`
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add Environment Variables:
   ```
   MONGO_URI = your_mongodb_connection_string
   JWT_SECRET = your_random_secret_key
   ```
5. Deploy and **copy the backend URL**

### 2. Frontend Deployment (2 minutes)

1. **New +** → **Static Site**
2. Connect same repo
3. Configure:
   - **Name:** `creative-showcase`
   - **Root Directory:** `client/creative-showcase`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Add Environment Variable:
   ```
   VITE_API_URL = https://your-backend-url.onrender.com
   ```
5. Deploy! 🎉

### 3. Test

- Visit your frontend URL
- Sign up, log in, upload images!

---

## 📝 Environment Variables Reference

### Backend (.env in Render)
```
PORT=5000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here
```

### Frontend (Environment Variables in Render)
```
VITE_API_URL=https://your-backend-url.onrender.com
```

---

## 🔗 Full Guide

See `RENDER_DEPLOYMENT_GUIDE.md` for detailed step-by-step instructions, troubleshooting, and MongoDB Atlas setup.

---

## ⚠️ Important Notes

- **Free tier spins down** after 15 min inactivity (first request takes 30-60s)
- **Root directories** must be set correctly (`server` and `client/creative-showcase`)
- **Environment variables** must be set before deployment
- **MongoDB Atlas** must allow connections from anywhere (0.0.0.0/0)

---

**Need help?** Check the full guide or Render documentation!

