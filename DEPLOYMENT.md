# Gratitude Jar - Deployment Guide

## Backend Deployment Options

### Option 1: Railway.app (Recommended)
1. Sign up at [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `PORT`: 5000
5. Set root directory to `/backend`
6. Deploy!

### Option 2: Render.com
1. Sign up at [render.com](https://render.com)
2. New → Web Service
3. Connect your GitHub repo
4. Settings:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Add environment variable: `MONGODB_URI`
6. Deploy

### Option 3: Vercel (Serverless)
Backend can also be deployed as Vercel serverless functions by converting Express routes to API routes.

## Frontend Deployment (Vercel)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Configure:
   - Framework Preset: Next.js
   - Root Directory: `.` (root)
5. Add Environment Variable:
   - `NEXT_PUBLIC_API_URL`: Your deployed backend URL (e.g., `https://your-app.railway.app/api`)
6. Deploy!

## Environment Variables Summary

### Backend (.env)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/gratitude-jar
PORT=5000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api  # For local development
# or
NEXT_PUBLIC_API_URL=https://your-backend.railway.app/api  # For production
```

## MongoDB Atlas Configuration
1. Login to MongoDB Atlas
2. Network Access → Add IP Address → Allow Access from Anywhere (0.0.0.0/0)
3. Database Access → Add New Database User
4. Get connection string from "Connect" → "Connect your application"
5. Replace `<password>` with your database user password

## Testing Deployment
After deployment, test these endpoints:
- Backend health: `https://your-backend-url.com/`
- Get notes: `https://your-backend-url.com/api/notes`
- Frontend: `https://your-frontend.vercel.app/`
