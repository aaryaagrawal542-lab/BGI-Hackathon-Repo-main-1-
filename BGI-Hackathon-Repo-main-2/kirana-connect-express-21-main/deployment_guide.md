# 🚀 Free Forever Deployment Guide: Kirana Connect

This guide helps you deploy the entire Hyperlocal Grocery platform for **₹0** using industry-standard free tiers.

## 1. Database: MongoDB Atlas (Free Tier)
1. Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a **Shared Cluster** (Free).
3. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere for Render).
4. Under **Database Access**, create a user/password.
5. Get your **Connection String** (SRV) and save it for the backend `.env`.

## 2. Backend: Render (Free Tier)
1. Sign up at [Render](https://render.com/).
2. Click **New +** > **Web Service**.
3. Connect your GitHub repository.
4. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. **Environment Variables**:
   - `MONGODB_URI`: (Your Atlas SRV)
   - `JWT_SECRET`: (Random long string)
   - `NODE_ENV`: `production`
   - `FRONTEND_URL`: (Your Vercel URL, set this after step 3)

## 3. Frontend: Vercel (Free Tier)
1. Sign up at [Vercel](https://vercel.com/).
2. Click **Add New** > **Project**.
3. Import your GitHub repository.
4. Settings:
   - **Framework Preset**: `Vite` (or `Other`)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. **Environment Variables**:
   - `VITE_API_URL`: (Your Render Web Service URL, e.g., `https://kirana-backend.onrender.com/api`)

## 4. Configuration Check
- Ensure `vercel.json` exists in your root for proper SPA routing.
- Ensure `cors` in `backend/src/server.ts` allows your Vercel domain.

## 5. Free Services Check
- **Maps**: OpenStreetMap + Leaflet (No API keys needed).
- **Notifications**: Firebase FCM (Standard free tier).
- **Payments**: Razorpay Test Mode (No cost, demo transactions only).
- **Images**: Unsplash/Cloudinary Free tier.

---
**Note**: Render free tier "sleeps" after 15 mins of inactivity. The first request after a break may take ~30 seconds to load. For a production startup, consider Render's $7/mo plan to avoid sleeping.
