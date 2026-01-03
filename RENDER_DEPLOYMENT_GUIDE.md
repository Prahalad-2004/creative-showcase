# 🚀 Render Deployment Guide - Step by Step

This guide will walk you through deploying your full-stack Creative Showcase application to Render.

## 📋 Prerequisites

Before starting, make sure you have:
- ✅ A Render account (sign up at [render.com](https://render.com))
- ✅ A MongoDB Atlas account (or your MongoDB connection string)
- ✅ Your project code pushed to GitHub/GitLab/Bitbucket
- ✅ Node.js installed locally (for testing)

---

## 🎯 Overview

You'll deploy **two separate services** on Render:
1. **Backend Service** (Node.js/Express API)
2. **Frontend Service** (React Static Site)

---

## 📦 Part 1: Deploy Backend (API Server)

### Step 1: Prepare Your Backend

1. **Ensure your backend is ready:**
   - Your `server/package.json` should have a `start` script
   - Your server should use environment variables for configuration

2. **Create a `.env.example` file** (already created) for reference:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_jwt_key_here
   ```

### Step 2: Push Code to GitHub

1. Initialize git (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a repository on GitHub and push:
   ```bash
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

### Step 3: Create Backend Web Service on Render

1. **Log in to Render Dashboard:**
   - Go to [dashboard.render.com](https://dashboard.render.com)
   - Sign in or create an account

2. **Create a New Web Service:**
   - Click **"New +"** button
   - Select **"Web Service"**

3. **Connect Your Repository:**
   - Connect your GitHub/GitLab/Bitbucket account if not already connected
   - Select your repository
   - Click **"Connect"**

4. **Configure the Service:**
   - **Name:** `creative-showcase-api` (or any name you prefer)
   - **Region:** Choose closest to your users (e.g., `Oregon (US West)`)
   - **Branch:** `main` (or your default branch)
   - **Root Directory:** `server` ⚠️ **IMPORTANT: Set this to `server`**
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

5. **Set Environment Variables:**
   Click on **"Environment"** tab and add:
   ```
   PORT = 5000
   MONGO_URI = your_mongodb_atlas_connection_string
   JWT_SECRET = your_very_secure_random_secret_key_here
   ```
   
   **Important Notes:**
   - Render will automatically set `PORT`, but you can keep it as 5000
   - For `MONGO_URI`, use your MongoDB Atlas connection string (format: `mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority`)
   - For `JWT_SECRET`, generate a secure random string (you can use: `openssl rand -base64 32`)

6. **Choose Plan:**
   - Select **"Free"** plan (or paid plan if needed)
   - Free plan has limitations: spins down after 15 minutes of inactivity

7. **Deploy:**
   - Click **"Create Web Service"**
   - Render will start building and deploying your backend
   - Wait for deployment to complete (usually 2-5 minutes)

8. **Get Your Backend URL:**
   - Once deployed, you'll see a URL like: `https://creative-showcase-api.onrender.com`
   - **Copy this URL** - you'll need it for the frontend!

---

## 🎨 Part 2: Deploy Frontend (React App)

### Step 1: Update Frontend API Configuration

The frontend code has been updated to use environment variables. The API URL is now configurable.

### Step 2: Create Frontend Static Site on Render

1. **In Render Dashboard, click "New +"**
   - Select **"Static Site"**

2. **Connect Repository:**
   - Select the same repository
   - Click **"Connect"**

3. **Configure the Static Site:**
   - **Name:** `creative-showcase` (or any name)
   - **Branch:** `main`
   - **Root Directory:** `client/creative-showcase` ⚠️ **IMPORTANT**
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`

4. **Set Environment Variables:**
   Click on **"Environment"** tab and add:
   ```
   VITE_API_URL = https://your-backend-url.onrender.com
   ```
   
   Replace `your-backend-url.onrender.com` with your actual backend URL from Part 1.

5. **Deploy:**
   - Click **"Create Static Site"**
   - Wait for build and deployment to complete

6. **Get Your Frontend URL:**
   - Once deployed, you'll see a URL like: `https://creative-showcase.onrender.com`
   - This is your live application URL! 🎉

---

## 🔧 Part 3: Post-Deployment Configuration

### Step 1: Update Backend CORS (if needed)

Your backend should already have CORS enabled. If you encounter CORS errors:

1. Go to your backend service on Render
2. Check the `server.js` file - it should have:
   ```javascript
   app.use(cors());
   ```

### Step 2: Test Your Deployment

1. **Test Backend:**
   - Visit: `https://your-backend-url.onrender.com/api/images/all`
   - You should see JSON data (or an empty array if no images)

2. **Test Frontend:**
   - Visit your frontend URL
   - Try signing up, logging in, and uploading images

### Step 3: Update Environment Variables (if backend URL changes)

If you redeploy the backend and get a new URL:
1. Go to your frontend static site on Render
2. Update the `VITE_API_URL` environment variable
3. Redeploy the frontend

---

## 🗄️ Part 4: MongoDB Atlas Setup (if not already done)

### Step 1: Create MongoDB Atlas Account
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account

### Step 2: Create a Cluster
1. Click **"Build a Database"**
2. Choose **"M0 FREE"** tier
3. Select a cloud provider and region
4. Click **"Create"**

### Step 3: Create Database User
1. Go to **"Database Access"**
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Create username and password (save these!)
5. Set user privileges to **"Atlas admin"** or **"Read and write to any database"**
6. Click **"Add User"**

### Step 4: Configure Network Access
1. Go to **"Network Access"**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for Render deployment)
   - Or add Render's IP ranges if you want to be more secure
4. Click **"Confirm"**

### Step 5: Get Connection String
1. Go to **"Database"** → Click **"Connect"**
2. Choose **"Connect your application"**
3. Copy the connection string
4. Replace `<password>` with your database user password
5. Replace `<dbname>` with your database name (e.g., `creative-showcase`)
6. Use this string as your `MONGO_URI` in Render

**Example:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/creative-showcase?retryWrites=true&w=majority
```

---

## 🐛 Troubleshooting

### Backend Issues

**Problem: Build fails**
- Check that `Root Directory` is set to `server`
- Verify `package.json` has a `start` script
- Check build logs in Render dashboard

**Problem: Server crashes**
- Check environment variables are set correctly
- Verify MongoDB connection string is correct
- Check server logs in Render dashboard

**Problem: CORS errors**
- Ensure `cors()` middleware is enabled in `server.js`
- Check that frontend URL is allowed (or use `cors()` without restrictions)

### Frontend Issues

**Problem: Build fails**
- Check that `Root Directory` is set to `client/creative-showcase`
- Verify `package.json` exists in that directory
- Check build logs

**Problem: API calls fail**
- Verify `VITE_API_URL` environment variable is set correctly
- Check that backend URL is accessible
- Check browser console for errors

**Problem: Images not loading**
- Verify backend is serving static files from `/uploads` route
- Check that image URLs are correct
- For production, consider using cloud storage (AWS S3, Cloudinary)

### General Issues

**Problem: Free tier spins down**
- Free tier services spin down after 15 minutes of inactivity
- First request after spin-down takes 30-60 seconds (cold start)
- Consider upgrading to paid plan for always-on service

**Problem: Environment variables not working**
- For frontend: Variables must start with `VITE_` to be accessible
- Restart/redeploy after changing environment variables
- Check variable names match exactly (case-sensitive)

---

## 📝 Quick Reference Checklist

### Backend Deployment
- [ ] Code pushed to GitHub
- [ ] Render Web Service created
- [ ] Root Directory set to `server`
- [ ] Build Command: `npm install`
- [ ] Start Command: `npm start`
- [ ] Environment variables set (PORT, MONGO_URI, JWT_SECRET)
- [ ] Backend URL copied

### Frontend Deployment
- [ ] Render Static Site created
- [ ] Root Directory set to `client/creative-showcase`
- [ ] Build Command: `npm install && npm run build`
- [ ] Publish Directory: `dist`
- [ ] VITE_API_URL environment variable set to backend URL
- [ ] Frontend deployed and accessible

### MongoDB Setup
- [ ] MongoDB Atlas account created
- [ ] Cluster created
- [ ] Database user created
- [ ] Network access configured
- [ ] Connection string obtained and added to Render

---

## 🎉 Success!

Once everything is deployed:
- Your frontend will be live at: `https://your-frontend-name.onrender.com`
- Your backend API will be at: `https://your-backend-name.onrender.com`
- Users can sign up, log in, and upload images!

---

## 💡 Pro Tips

1. **Custom Domains:** You can add custom domains in Render settings
2. **Auto-Deploy:** Render automatically deploys on git push (enabled by default)
3. **Logs:** Always check Render logs for debugging
4. **File Storage:** For production, consider using cloud storage (AWS S3, Cloudinary) instead of local file storage
5. **Environment Variables:** Keep sensitive keys secure - never commit `.env` files

---

## 📞 Need Help?

- Render Documentation: [render.com/docs](https://render.com/docs)
- Render Community: [community.render.com](https://community.render.com)
- Check your deployment logs in Render dashboard

---

**Happy Deploying! 🚀**

