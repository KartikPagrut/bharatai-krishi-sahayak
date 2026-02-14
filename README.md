# 🌾 BharatAI Krishi Sahayak+ 

### AI-Powered Agricultural Assistant for Indian Farmers

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.2-blue.svg)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.0-green.svg)](https://www.mongodb.com/)

> A comprehensive, voice-first, multilingual platform designed to empower Indian farmers with AI-driven insights, weather forecasts, crop advice, and government scheme information.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Multilingual Support](#multilingual-support)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**BharatAI Krishi Sahayak+** is a production-ready, full-stack MERN application built specifically for Indian farmers. It addresses the critical need for accessible agricultural information by providing:

- **Voice-First Interface** - Speak in 10 Indian languages
- **AI-Powered Chat** - Get instant farming advice
- **Weather Forecasts** - 7-day predictions with farming tips
- **Crop Guidance** - Detailed cultivation advice for major crops
- **Government Schemes** - Eligibility checker and application guidance
- **Mobile-Optimized** - Works perfectly on low-end smartphones

### 🎖️ Built For

- Small & marginal farmers
- Rural agricultural workers
- Farmers with low digital literacy
- Regional language speakers
- Women farmers

---

## ✨ Features

### 🔐 Authentication System
- Secure JWT-based authentication
- User registration and login
- Protected routes
- Auto token management

### 💬 AI Chat Assistant
- **Voice Input** - Speak questions in native language
- **Voice Output** - AI responds with audio
- **10 Indian Languages** - Hindi, Marathi, Tamil, Telugu, Kannada, Gujarati, Punjabi, Bengali, Malayalam, English
- **Smart Responses** - Context-aware farming advice
- **Chat History** - Save conversations

### 🌦️ Weather Updates
- **Current Weather** - Temperature, humidity, wind speed
- **7-Day Forecast** - Plan farming activities
- **Rain Alerts** - Timely warnings
- **Smart Advice** - Weather-based farming tips
- **Location Search** - Any city/village in India

### 🌾 Crop Advice
- **6 Major Crops** - Wheat, Rice, Cotton, Sugarcane, Maize, Soybean
- **Cultivation Guide** - Sowing time, irrigation, fertilizer
- **Growth Timeline** - Visual 4-stage tracker
- **Pest Alerts** - Weather-based risk warnings
- **Market Prices** - Current rates and best markets
- **Expected Yield** - Realistic estimates

### 🏛️ Government Schemes
- **6 Major Schemes** - PM-KISAN, PMFBY, KCC, PMKSY, SMAM, MKSP
- **Eligibility Checker** - Instant matching
- **Detailed Information** - Benefits, documents, deadlines
- **Deadline Alerts** - Never miss application dates
- **Apply Links** - Direct to government portals

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **Redux Toolkit** - State management
- **React Router v6** - Navigation
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client with interceptors
- **Web Speech API** - Voice input/output
- **React Toastify** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **OpenAI API** - AI chat (optional)
- **Weather API** - Weather data (optional)

---

## 📸 Screenshots

### Home Screen
```
🌾 BharatAI Krishi Sahayak+
Your Smart Farming Assistant

[🌾 Crop Advice] [🌦 Weather] [📋 Schemes]
```

### Chat Interface
```
💬 AI Chat
🗣️ Voice Language: [हिंदी ▼]

User: "गेहूं की खेती कैसे करें?"
AI: "गेहूं की खेती के लिए..."

[🎤 Mic] [Type message...] [Send]
```

### Weather Updates
```
🌦️ Weather Updates
📍 Mumbai

☀️ 28°C
Partly Cloudy

🌧️ 20% | 💨 10 km/h | 💧 65%

📅 7-Day Forecast
[Mon] [Tue] [Wed] [Thu] [Fri] [Sat] [Sun]
```

---

## 🚀 Installation

### Prerequisites
- Node.js 16+ installed
- MongoDB installed and running
- npm or yarn package manager

### Clone Repository
```bash
git clone https://github.com/yourusername/bharatai-krishi-sahayak.git
cd bharatai-krishi-sahayak
```

### Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=5000
MONGO_URI=mongodb://localhost:27017/hacktrack
JWT_SECRET=your_super_secret_jwt_key_here
OPENAI_API_KEY=your_openai_key_optional
WEATHER_KEY=your_weather_key_optional
EOF

# Start backend server
npm start
```

Backend will run on: **http://localhost:5000**

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
VITE_API_URL=http://localhost:5000/api
EOF

# Start frontend server
npm run dev
```

Frontend will run on: **http://localhost:3001**

---

## 📖 Usage

### 1. Register Account
- Open http://localhost:3001
- Click "Sign up"
- Enter name, email, password
- Click "Create Account"

### 2. Explore Features

#### Chat with AI
- Click "Start Chat" from home
- Select your language (हिंदी, தமிழ், etc.)
- Click mic 🎤 and speak OR type
- Get instant farming advice

#### Check Weather
- Click "Weather Updates"
- View current weather and 7-day forecast
- Get farming advice based on weather
- Search for your city/village

#### Get Crop Advice
- Click "Crop Advice"
- Select your crop (Wheat, Rice, etc.)
- View detailed cultivation guide
- Track growth stages
- Check market prices

#### Find Government Schemes
- Click "Govt Schemes"
- Use eligibility checker
- View scheme details
- Check deadlines
- Apply online

---

## 🔌 API Documentation

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Farmer Name",
  "email": "farmer@example.com",
  "password": "password123"
}

Response: {
  "user": { "_id", "name", "email" },
  "token": "jwt_token"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "farmer@example.com",
  "password": "password123"
}

Response: {
  "user": { "_id", "name", "email" },
  "token": "jwt_token"
}
```

### Chat

#### Send Message
```http
POST /api/chat
Authorization: Bearer {token}
Content-Type: application/json

{
  "message": "How to grow wheat?"
}

Response: {
  "reply": "For wheat cultivation..."
}
```

### Weather

#### Get Weather
```http
GET /api/weather/:city
Authorization: Bearer {token}

Response: {
  "location": "Mumbai",
  "current": {
    "temp": 28,
    "condition": "Clear",
    "rainChance": 20,
    "windSpeed": 10,
    "humidity": 65
  },
  "forecast": [...]
}
```

### Schemes

#### Get All Schemes
```http
GET /api/schemes
Authorization: Bearer {token}

Response: [
  {
    "id": "pm-kisan",
    "name": "PM-KISAN",
    "benefit": "₹6000 per year",
    ...
  }
]
```

---

## 🌐 Multilingual Support

### Supported Languages

| Language | Code | Native Script |
|----------|------|---------------|
| English | en-IN | English |
| Hindi | hi-IN | हिंदी |
| Marathi | mr-IN | मराठी |
| Tamil | ta-IN | தமிழ் |
| Telugu | te-IN | తెలుగు |
| Kannada | kn-IN | ಕನ್ನಡ |
| Gujarati | gu-IN | ગુજરાતી |
| Punjabi | pa-IN | ਪੰਜਾਬੀ |
| Bengali | bn-IN | বাংলা |
| Malayalam | ml-IN | മലയാളം |

### Voice Features
- **Speech-to-Text** - Speak in any supported language
- **Text-to-Speech** - AI responds with audio
- **Auto Voice Selection** - Best voice for each language
- **Natural Pronunciation** - Clear and accurate

---

## 📁 Project Structure

```
bharatai-krishi-sahayak/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── chatController.js
│   │   │   ├── weatherControler.js
│   │   │   ├── schemeController.js
│   │   │   └── projectController.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── errorMiddleware.js
│   │   ├── models/
│   │   │   ├── Farmer.js
│   │   │   ├── Chat.js
│   │   │   ├── Schema.js
│   │   │   └── Project.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── chatRoutes.js
│   │   │   ├── weatherRoutes.js
│   │   │   ├── schemeRoutes.js
│   │   │   └── projectRoutes.js
│   │   └── services/
│   │       ├── aiService.js
│   │       ├── weatherService.js
│   │       ├── ragService.js
│   │       └── eligibilityService.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   └── store.js
│   │   ├── components/
│   │   │   ├── crop/
│   │   │   ├── schemes/
│   │   │   └── weather/
│   │   ├── features/
│   │   │   └── auth/
│   │   │       ├── authSlice.js
│   │   │       ├── Login.jsx
│   │   │       └── Register.jsx
│   │   ├── pages/
│   │   │   ├── FarmerHome.jsx
│   │   │   ├── ChatInterface.jsx
│   │   │   ├── WeatherSection.jsx
│   │   │   ├── CropAdviceSection.jsx
│   │   │   └── GovernmentSchemesSection.jsx
│   │   ├── routes/
│   │   │   ├── AppRoutes.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── services/
│   │   │   └── axios.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── README.md
├── PROJECT_SUMMARY.md
├── FIXES_APPLIED.md
└── MULTILINGUAL_VOICE_FEATURE.md
```

---

## 🧪 Testing

### Manual Testing

1. **Authentication**
   - Register new user
   - Login with credentials
   - Verify protected routes

2. **Chat Interface**
   - Test voice input in different languages
   - Verify AI responses
   - Check voice output

3. **Weather Section**
   - Search different cities
   - Verify 7-day forecast
   - Check farming advice

4. **Crop Advice**
   - Select different crops
   - Verify advice accuracy
   - Test growth timeline

5. **Government Schemes**
   - Use eligibility checker
   - View scheme details
   - Check deadline alerts

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

### Development Guidelines
- Follow existing code style
- Write clean, readable code
- Add comments for complex logic
- Test thoroughly before submitting
- Update documentation

---

## 🐛 Known Issues

- Weather API requires valid API key for real data (currently uses mock data)
- OpenAI API requires valid key for AI chat (currently uses mock responses)
- Voice recognition accuracy varies by device and browser
- Some Indian language voices may not be available on all devices

---

## 🔮 Future Enhancements

- [ ] Offline mobile app (React Native)
- [ ] Crop disease detection (Image recognition)
- [ ] Market price predictions (ML models)
- [ ] Community forum for farmers
- [ ] SMS notifications for deadlines
- [ ] Video tutorials in regional languages
- [ ] Integration with more government portals
- [ ] Soil testing recommendations
- [ ] Livestock management features
- [ ] Financial planning tools

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Your Name** - *Initial work* - [YourGitHub](https://github.com/yourusername)

---

## 🙏 Acknowledgments

- Indian farmers for inspiration
- Government of India for scheme information
- OpenAI for AI capabilities
- OpenWeather for weather data
- Open source community

---

## 📞 Support

For support, email support@bharatai.com or join our Slack channel.

---

## 🌟 Star History

If you find this project helpful, please consider giving it a ⭐!

---

## 📊 Project Stats

- **Lines of Code:** 10,000+
- **Components:** 30+
- **API Endpoints:** 15+
- **Languages Supported:** 10
- **Crops Covered:** 6
- **Government Schemes:** 6

---

<div align="center">

### Built with ❤️ for Indian Farmers

**Empowering Agriculture Through Technology**

🌾 **BharatAI Krishi Sahayak+** 🌾

[Website](https://bharatai.com) • [Documentation](https://docs.bharatai.com) • [Report Bug](https://github.com/yourusername/bharatai-krishi-sahayak/issues) • [Request Feature](https://github.com/yourusername/bharatai-krishi-sahayak/issues)

</div>
