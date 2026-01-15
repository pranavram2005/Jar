# Backend Setup Instructions

## Prerequisites
- Node.js installed
- MongoDB Atlas account

## Setup Steps

### 1. Backend Setup
```bash
cd backend
npm install
```

### 2. Configure MongoDB Atlas
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Add your MongoDB Atlas URI to `.env`:
   ```
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
   PORT=5000
   ```

### 3. Start Backend Server
```bash
npm run dev
```
The backend will run on `http://localhost:5000`

### 4. Frontend Setup
In the root directory (jar folder):

1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Start the Next.js frontend:
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:3000`

## API Endpoints

- `GET /api/notes` - Get all notes
- `POST /api/notes` - Create a new note
- `DELETE /api/notes/:id` - Delete a note by ID
- `PUT /api/notes/:id` - Update a note by ID

## Deployment

### Backend (Railway/Render/Vercel)
1. Push code to GitHub
2. Connect your repo to hosting platform
3. Add environment variable: `MONGODB_URI`
4. Deploy

### Frontend (Vercel)
1. Push code to GitHub
2. Connect to Vercel
3. Add environment variable: `NEXT_PUBLIC_API_URL` (your backend URL)
4. Deploy

## MongoDB Atlas Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist IP addresses (0.0.0.0/0 for development)
5. Get connection string and add to `.env`
