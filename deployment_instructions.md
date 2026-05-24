# 🚀 Deployment Guide: Render (Backend) & Vercel (Frontend)

This guide provides step-by-step instructions to deploy your full-stack Smart Embassy application to the cloud so you can share the link with others!

---

## 📦 Architecture Recap
* **Backend API**: Deployed on **Render** (Node.js/Express service).
* **Frontend UI**: Deployed on **Vercel** (Vite/React single page app).

---

## 🗄️ Part 1: Deploy the Backend on Render

1. **Sign Up**: Go to [Render](https://render.com) and create a free account.
2. **Create New Web Service**:
   * Click **New** -> **Web Service**.
   * Link your GitHub repository.
3. **Configure Service Settings**:
   * **Name**: `smart-embassy-api` (or similar).
   * **Root Directory**: `backend`
   * **Language/Runtime**: `Node`
   * **Build Command**: `npm install`
   * **Start Command**: `npm start` (which executes `node server.js`).
4. **Configure Environment Variables**:
   Click on the **Environment** tab in Render and add:
   * `MONGO_URI` = `mongodb+srv://smartadmin:Smart123%40@cluster0.kbtdfm1.mongodb.net/smartembassy?retryWrites=true&w=majority`
   * `JWT_SECRET` = `mysecretkey` (or a random secure string)
5. **Deploy**: Click **Create Web Service**. 
   *Render will build your API and give you a public URL (e.g. `https://smart-embassy-api.onrender.com`). Copy this URL!*

---

## 🎨 Part 2: Deploy the Frontend on Vercel

1. **Sign Up**: Go to [Vercel](https://vercel.com) and sign up using your GitHub account.
2. **Import Project**:
   * Click **Add New** -> **Project**.
   * Import your GitHub repository.
3. **Configure Framework Settings**:
   * **Framework Preset**: `Vite` (Vercel detects this automatically).
   * **Root Directory**: `frontend`
   * **Build Command**: `npm run build`
   * **Output Directory**: `dist`
4. **Configure Environment Variables**:
   Under **Environment Variables**, add:
   * **Key**: `VITE_API_URL`
   * **Value**: Your live Render backend URL (e.g. `https://smart-embassy-api.onrender.com`)
     *(Note: Do not include a trailing slash at the end of the URL!)*
5. **Deploy**: Click **Deploy**.
   *Vercel will compile your React/Tailwind build and output a public live link (e.g. `https://gulf-sri-lankan-smart-embassy.vercel.app`)!*

---

## 💡 Pro Tips for Production Stability
* **Routing Support**: I have added a `vercel.json` file in your `frontend` directory. This tells Vercel's edge router to handle React Router dynamically, so if someone refreshes the page on `/dashboard` or `/admin`, they won't get a 404 error.
* **Axios Base URL**: The frontend is configured in `main.jsx` to dynamically switch between local proxies (development) and your Render endpoint (production) automatically using `import.meta.env.VITE_API_URL`.
