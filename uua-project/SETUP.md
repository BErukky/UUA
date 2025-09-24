# Quick Setup Guide for UUA

## 🚀 Quick Start (5 minutes)

### Step 1: Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 2: Environment Setup

1. Copy the environment template:
```bash
cd backend
cp .env.example .env
```

2. **IMPORTANT**: Edit `.env` and add your Gemini API key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

> **Get Gemini API Key**: Visit [Google AI Studio](https://makersuite.google.com/) to get your free API key

### Step 3: Start Both Servers

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```
✅ Backend running on `http://localhost:3001`

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```
✅ Frontend running on `http://localhost:4200`

### Step 4: Test the Application

1. Open `http://localhost:4200` in your browser
2. Click "Start Simplifying"
3. Try the sample texts or paste your own
4. Select your background level
5. Click "Simplify with AI"

## 📦 NPM Packages to Install

### Backend Dependencies
```bash
npm install express cors dotenv multer helmet
npm install --save-dev nodemon
```

### Frontend Dependencies
```bash
npm install @angular/animations @angular/cdk @angular/material
npm install --save-dev tailwindcss postcss autoprefixer
```

## 🔧 Development Mode

- Backend auto-restarts with `nodemon`
- Frontend hot-reloads with Angular CLI
- Both support live development

## ⚡ Production Build

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:**
```bash
cd backend
npm start
```

## 🚨 Common Issues

1. **Port conflicts**: Change ports in `.env` (backend) or `angular.json` (frontend)
2. **Missing API key**: App works with mock data, but add real key for Gemini
3. **CORS errors**: Ensure backend is running before frontend

---

**You're ready to demo! 🎉**