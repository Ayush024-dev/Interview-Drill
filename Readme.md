# Interview Drill - AI-Powered Coding Interview Practice Platform

A full-stack web application that generates personalized coding interview questions using AI, helping developers practice and improve their technical skills.

## �� Features

- **AI-Generated Drills**: Create custom interview questions using Google's Gemini AI
- **Multiple Topics**: Support for 40+ programming languages, frameworks, and concepts
- **Difficulty Levels**: Easy, Medium, Hard, and Mixed difficulty options
- **Customizable Questions**: Generate 5-10 questions per drill
- **User Authentication**: Google OAuth integration for personalized experience
- **Progress Tracking**: Monitor your interview practice progress
- **Responsive Design**: Modern UI built with Next.js and Tailwind CSS

## 🏗️ Architecture


├── api/ # Backend API (Node.js + Express)
│ ├── controllers/ # Route controllers
│ ├── models/ # MongoDB schemas
│ ├── routes/ # API endpoints
│ ├── services/ # AI service integration
│ └── middlewares/ # Authentication & validation
├── web/ # Frontend (Next.js)
│ ├── app/ # Next.js app directory
│ ├── components/ # Reusable UI components
│ └── contexts/ # React context providers

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: Passport.js with Google OAuth
- **AI Integration**: Google Gemini AI API
- **Validation**: Zod schema validation
- **Security**: Helmet, CORS, Rate limiting

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Authentication**: NextAuth.js

## 📋 Prerequisites

- Node.js 18+ 
- MongoDB instance
- Google Gemini AI API key
- Google OAuth credentials

## ⚡ Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd upiVot
```

### 2. Backend Setup
```bash
cd api
npm install
cp .env.example .env
# Edit .env with your configuration
npm start
```

### 3. Frontend Setup
```bash
cd web
npm install
npm run dev
```

### 4. Environment Variables

#### Backend (.env)
```env
PORT=8080
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
GOOGLE_CALLBACK_URL=your_google_callback_url
JWT_SECRET=your_jwt_secret
SESSION_COOKIE_NAME=your_session_cookie_name
```
## �� API Endpoints

### Drills
- `GET /api/drills` - Get all drills
- `GET /api/drills/:id` - Get drill by ID
- `POST /api/drills/generate` - Generate new AI drill

### Authentication
- `GET /api/auth/google` - Google OAuth login
- `GET /api/auth/google/callback` - OAuth callback

### User Management
- `GET /api/me` - Get user profile
- `POST /api/attempts` - Submit drill attempt

## �� Usage

1. **Browse Drills**: View existing interview questions by topic and difficulty
2. **Generate Custom Drills**: Create personalized practice sets using AI
3. **Practice Questions**: Attempt drills and track your performance
4. **Monitor Progress**: View your learning journey and improvement areas

---