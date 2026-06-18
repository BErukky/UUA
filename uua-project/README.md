# Universal Understanding Assistant (UUA)

A hackathon project that transforms complex documents into clear, simple explanations using **Google Gemini AI**. Built with Angular frontend and Node.js backend.

## 🚀 Features

- **AI-Powered Simplification**: Uses Google Gemini to explain complex text
- **Background Level Adaptation**: Beginner, Intermediate, or Expert explanations
- **Multi-Language Support**: English, Spanish, French, and Yoruba
- **Clean UI/UX**: Professional design with TailwindCSS and Angular Material
- **File Upload Support**: PDF, DOCX, TXT, MP3, WAV, M4A files
- **Real-time Processing**: Fast API responses with loading states

## 🛠 Tech Stack

**Frontend:**
- Angular 20+ (Standalone Components)
- TailwindCSS for styling
- Angular Material for UI components
- TypeScript
- RxJS for reactive programming

**Backend:**
- Node.js with Express
- Google Gemini API integration
- Google Cloud Speech-to-Text for audio files
- File processing (pdf-parse, mammoth)
- CORS enabled for frontend communication
- Environment-based configuration

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Google Gemini API key (get from [Google AI Studio](https://makersuite.google.com/))
- Google Cloud service account key (for audio transcription)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Edit `.env` file and add your API keys:
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent
GOOGLE_APPLICATION_CREDENTIALS=path/to/your/service-account-key.json
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:4200
```

5. Start the backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

Frontend will run on `http://localhost:4200`

## 🎯 Usage

1. **Landing Page**: Visit `http://localhost:4200` to see the welcome page
2. **Workspace**: Click "Start Simplifying" or go to `/workspace`
3. **Input Options**: 
   - Upload files (PDF, DOCX, TXT, MP3, WAV, M4A)
   - Paste complex text or use sample texts
4. **Select Level**: Choose your background level (Beginner/Intermediate/Expert)
5. **Choose Language**: Select your preferred explanation language
6. **Get Results**: Click "Simplify with AI" to get your explanation

## 🔧 Development

### Project Structure
```
uua-project/
├── backend/
│   ├── routes/          # API route handlers
│   ├── services/        # Business logic (Gemini integration)
│   ├── server.js        # Express server setup
│   └── package.json     # Backend dependencies
├── frontend/
│   ├── src/app/
│   │   ├── components/  # Angular components
│   │   ├── services/    # API services
│   │   └── app.ts       # Main app component
│   ├── tailwind.config.js
│   └── package.json     # Frontend dependencies
└── README.md
```

### API Endpoints

- `POST /api/simplify` - Simplify text with AI
- `POST /api/upload` - Upload and process files
- `GET /api/supported-formats` - Get supported file formats
- `GET /api/languages` - Get supported languages
- `GET /health` - Backend health check

### Adding New Features

1. **New Components**: Create in `frontend/src/app/components/`
2. **New API Routes**: Add to `backend/routes/`
3. **New Services**: Add to respective `services/` directories

## 🚨 Troubleshooting

### Backend Issues
- **Port 3001 in use**: Change `PORT` in `.env` file
- **Gemini API errors**: Verify your API key in `.env`
- **CORS errors**: Check `FRONTEND_URL` in `.env`

### Frontend Issues
- **Build errors**: Run `npm install` to ensure all dependencies
- **API connection**: Ensure backend is running on port 3001
- **Styling issues**: Check TailwindCSS configuration

## 📝 TODO / Future Enhancements

- [x] Implement actual Gemini API integration
- [x] Add file upload functionality (PDF, DOCX, TXT, MP3, WAV, M4A)
- [ ] Implement dark mode toggle
- [ ] Add user authentication with Google OAuth
- [ ] Save/export simplified explanations
- [ ] Add more languages
- [ ] Implement caching for repeated requests
- [ ] Add analytics and usage tracking
- [ ] Add batch file processing
- [ ] Implement file preview before processing

## 🎨 Hackathon Demo

This project is designed for hackathon presentation:
- Clean, professional UI that impresses judges
- Working demo with sample data
- Clear value proposition
- Scalable architecture for future development

## 📄 License

MIT License - feel free to use this project as a starting point for your own applications.

## 🤝 Contributing

This is a hackathon project, but contributions are welcome! Please feel free to submit issues and pull requests.

---

**Built with ❤️ for hackathon success!**