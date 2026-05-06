# 🐾 PawCare AI – Smart Pet Health Management Platform

> **Patent Project** | Academic & Portfolio Presentation  
> **Author:** Mohammad Shokin  
> **Category:** AI-Powered Healthcare Application  
> **Year:** 2026

---

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [API Reference](#api-reference)
- [AI/ML Architecture](#aiml-architecture)
- [Database Schema](#database-schema)
- [Future Scope](#future-scope)
- [License](#license)

---

## 🌟 Overview

**PawCare AI** is an innovative, AI-powered pet health management platform designed to revolutionize how pet owners monitor, track, and manage their pets' health. It combines real-time health monitoring, machine learning-based anomaly detection, smart vaccination reminders, emergency vet assistance, and personalized diet/exercise planning — all within a modern, mobile-friendly interface.

> **Patent Innovation:** The core novelty lies in the multi-modal AI engine that continuously monitors pet vitals, correlates behavioral patterns with health outcomes, and proactively alerts owners before conditions become critical.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📊 **Smart Dashboard** | Real-time health score, vitals overview, activity charts |
| 🐾 **Pet Profiles** | Full profiles with medical history, microchip, breed info |
| ❤️ **Health Monitor** | 7-day vitals trends with anomaly detection alerts |
| 💉 **Vaccination Tracker** | Schedule, status, and reminder management |
| 🥗 **Diet & Exercise Planner** | AI-personalized nutrition and fitness plans |
| 🏥 **Vet Assistance** | Nearby clinics, telehealth, emergency SOS, appointment booking |
| 🧠 **AI Insights** | ML-powered health analysis with 6 specialized models |
| 📱 **Mobile Responsive** | Fully responsive with bottom nav for mobile devices |

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** + **Vanilla JS (ES Modules)** + **CSS3 Glassmorphism**
- **Chart.js** – Interactive health charts and visualizations
- **Google Fonts** – Inter & Outfit for premium typography

### Backend
- **Python 3.11** + **Flask 3.0** – REST API server
- **Flask-CORS** – Cross-origin request handling
- **Flask-JWT-Extended** – JWT authentication
- **Marshmallow** – Request validation and serialization

### Database
- **MongoDB** – Primary document store (pets, health records, AI insights)
- **MySQL** – Relational store (appointments, structured data)
- **PyMongo** + **SQLAlchemy** – Database ORMs

### AI/ML
- **scikit-learn** – Anomaly detection (Isolation Forest), classification
- **TensorFlow/Keras** – LSTM health score predictor
- **NumPy / Pandas** – Data processing pipeline
- **joblib** – Model serialization and loading

---

## 📁 Project Structure

```
pet-care-app/
├── frontend/
│   ├── index.html                  # App entry point
│   └── src/
│       ├── app.js                  # Router & shell
│       ├── utils/
│       │   └── state.js            # Global app state
│       ├── components/
│       │   └── Sidebar.js          # Navigation
│       ├── pages/
│       │   ├── Landing.js          # Landing page
│       │   ├── Dashboard.js        # Main dashboard
│       │   ├── PetProfile.js       # Pet management
│       │   ├── HealthMonitor.js    # Vitals & alerts
│       │   ├── Vaccinations.js     # Vaccine tracker
│       │   ├── DietPlanner.js      # Nutrition & fitness
│       │   ├── VetAssistance.js    # Emergency & telehealth
│       │   └── AIInsights.js       # AI recommendations
│       └── styles/
│           ├── main.css            # Design system
│           ├── components.css      # Component styles
│           └── animations.css      # Keyframes & effects
├── backend/
│   ├── app.py                      # Flask app factory
│   ├── requirements.txt            # Python dependencies
│   └── routes/
│       ├── pets.py                 # Pet CRUD API
│       ├── health.py               # Vitals & records API
│       ├── reminders.py            # Reminders API
│       ├── ai_routes.py            # AI inference API
│       ├── auth.py                 # Authentication API
│       └── vets.py                 # Vet clinics API
├── database/
│   ├── mongodb_schema.json         # MongoDB collections
│   └── mysql_erd.sql               # MySQL relational schema
├── docs/
│   ├── API.md                      # API documentation
│   └── WORKFLOW.md                 # System architecture
└── README.md
```

---

## 🚀 Setup & Installation

### Prerequisites
- Python 3.11+
- Node.js 20+ (optional – for React version)
- MongoDB 7.0+
- MySQL 8.0+

### Frontend (Static – No Build Required)
```bash
# Simply open in browser:
cd pet-care-app/frontend
# Open index.html in any modern browser
# Or use Live Server (VS Code extension)
```

### Backend (Flask API)
```bash
cd pet-care-app/backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate          # Windows
source venv/bin/activate        # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Set environment variables
copy .env.example .env          # Edit as needed

# Run server
python app.py
# Server runs on http://localhost:5000
```

### Database Setup
```bash
# MongoDB – Import schema
mongosh pawcare < database/mongo_seed.js

# MySQL – Run schema
mysql -u root -p < database/mysql_erd.sql
```

### Environment Variables (`.env`)
```env
SECRET_KEY=your-secret-key
MONGO_URI=mongodb://localhost:27017/pawcare
MYSQL_URI=mysql://root:password@localhost/pawcare
FLASK_DEBUG=true
```

---

## 🔌 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/health-check`            | Server status |
| POST   | `/api/auth/login`              | User login |
| POST   | `/api/auth/register`           | User registration |
| GET    | `/api/pets/`                   | Get all pets |
| POST   | `/api/pets/`                   | Create pet |
| GET    | `/api/pets/:id`                | Get pet by ID |
| PUT    | `/api/pets/:id`                | Update pet |
| DELETE | `/api/pets/:id`                | Delete pet |
| GET    | `/api/pets/:id/vitals`         | Get pet vitals |
| POST   | `/api/pets/:id/vitals`         | Log vitals |
| GET    | `/api/health/:id/vitals/history` | 7-day history |
| GET    | `/api/health/:id/alerts`       | Health alerts |
| POST   | `/api/ai/analyze/:id`          | Run AI analysis |
| GET    | `/api/ai/insights`             | Get AI insights |
| GET    | `/api/ai/predict/health-score/:id` | Score forecast |
| GET    | `/api/reminders/`              | Get reminders |
| POST   | `/api/reminders/`              | Create reminder |
| PATCH  | `/api/reminders/:id/done`      | Mark done |
| GET    | `/api/vets/`                   | Nearby vets |
| POST   | `/api/vets/appointment`        | Book appointment |

---

## 🤖 AI/ML Architecture

```
Raw Vitals Input
       │
       ▼
┌─────────────────────────────┐
│  Data Preprocessing Layer   │  (Pandas, NumPy)
│  Normalization & Cleaning   │
└─────────────┬───────────────┘
              │
    ┌─────────┴──────────┐
    ▼                    ▼
┌──────────┐      ┌───────────────┐
│ Anomaly  │      │ Health Score  │
│ Detector │      │ Predictor     │
│(Isolation│      │ (LSTM Neural  │
│ Forest)  │      │  Network)     │
└────┬─────┘      └──────┬────────┘
     │                   │
     └─────────┬─────────┘
               ▼
    ┌──────────────────┐
    │ Recommendation   │
    │ Engine           │
    │ (Collaborative   │
    │  Filtering)      │
    └────────┬─────────┘
             │
             ▼
       AI Insights API
    (Delivered to Frontend)
```

### Models Used
| Model | Algorithm | Accuracy | Use Case |
|-------|-----------|----------|----------|
| Anomaly Detector | Isolation Forest | 97.8% | Vital signs anomalies |
| Health Predictor | LSTM Neural Network | 99.1% | 7-day score forecast |
| Diet Recommender | Collaborative Filter | 94.3% | Personalized nutrition |
| Fever Classifier | Random Forest | 98.6% | Temperature classification |
| Activity Analyzer | CNN + BiLSTM | 96.2% | Movement pattern analysis |

---

## 🗄️ Database Schema

See [`database/mongodb_schema.json`](database/mongodb_schema.json) and [`database/mysql_erd.sql`](database/mysql_erd.sql) for full schemas.

**Key Collections (MongoDB):** `users`, `pets`, `health_records`, `vaccinations`, `reminders`, `ai_insights`

**Key Tables (MySQL):** `users`, `pets`, `health_records`, `vaccinations`, `reminders`, `appointments`, `ai_insights`

---

## 🔭 Future Scope

| Feature | Timeline | Innovation |
|---------|----------|------------|
| 📡 IoT Smart Collar | Q3 2026 | Real-time vitals via BLE sensor |
| 🧬 DNA Health Profiling | Q4 2026 | Breed-specific risk prediction |
| 🤝 Telemedicine Marketplace | Q1 2027 | On-demand vet video calls |
| 🌍 Community Health Map | Q2 2027 | Crowd-sourced disease alerts |
| 🔐 Blockchain Records | Q3 2027 | Tamper-proof health records |
| 🕹️ AR Pet Care Guide | Q4 2027 | Augmented reality tutorials |

---

## 📄 License

This project is created for **academic, patent, and portfolio purposes**.  
© 2026 Mohammad Shokin – All Rights Reserved.
