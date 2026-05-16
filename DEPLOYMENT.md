# TaskFlow AI - Deployment Guide

This guide provides step-by-step instructions for deploying TaskFlow AI to production.

## Prerequisites
- GitHub account
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account
- [Render](https://render.com/) account (for Backend)
- [Vercel](https://vercel.com/) account (for Frontend)

---

## 1. Database Setup (MongoDB Atlas)
1. Create a new Cluster.
2. Under "Network Access", add IP `0.0.0.0/0` (or restricted IPs for better security).
3. Under "Database Access", create a user with read/write permissions.
4. Get your connection string (choose "Connect your application").
5. Replace `<password>` and `<dbname>` in the connection string.

---

## 2. Backend Deployment (Render)
1. Push your code to a GitHub repository.
2. In Render, create a new **Web Service**.
3. Connect your GitHub repository.
4. **Build Command:** `npm install`
5. **Start Command:** `npm start`
6. Add the following **Environment Variables**:
   - `PORT`: `5000` (Render handles this automatically, but good to have)
   - `MONGO_URI`: (Your MongoDB Atlas string)
   - `JWT_SECRET`: (A long random string)
   - `GEMINI_API_KEY`: (Your Google Gemini API Key)
   - `FRONTEND_URL`: (Your Vercel URL - come back here after Step 3)

---

## 3. Frontend Deployment (Vercel)
1. In Vercel, create a new **Project**.
2. Connect your GitHub repository.
3. Select the `flowai-studio-main` folder as the Root Directory.
4. **Framework Preset:** Vite
5. Add the following **Environment Variable**:
   - `VITE_API_URL`: `https://taskflow-ai-production-116c.up.railway.app/api`
6. **Build & Development Settings**:
   - Ensure **Output Directory** is set to `dist`.
7. Click **Deploy**.

---

## 4. Final Connection
Once your Vercel app is deployed:
1. Copy the Vercel URL (e.g., `https://taskflow-ai.vercel.app`).
2. Go back to Railway Dashboard -> Backend Service -> Variables.
3. Update `FRONTEND_URL` with your Vercel URL.

---

## Verification Checklist
- [ ] Signup/Login works (connected to Railway).
- [ ] AI Task Generation works (via backend).
- [ ] Drag-and-drop state persists in MongoDB.
- [ ] Analytics dashboard loads correctly.
- [ ] Refreshing any page (e.g., /dashboard) works without 404.
