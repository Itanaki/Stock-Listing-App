# Quick Start Guide

## 🚀 Running the Application

### Option 1: Run Both Servers Separately (Recommended for Development)

1. **Terminal 1 - Backend Server:**
   ```bash
   cd backend
   npm run dev
   ```
   Backend runs on: http://localhost:5000

2. **Terminal 2 - Frontend Server:**
   ```bash
   cd frontend
   npm start
   ```
   Frontend runs on: http://localhost:3000

### Option 2: Run Both Servers Concurrently (Coming Soon)

> To use this option, first install concurrently in the root:
```bash
npm install
npm run dev
```

---

## 📁 Project Structure Overview

```
stock-listing-app/
├── 📂 backend/               # Express.js Backend
│   ├── 📂 data/             # JSON database
│   │   └── users.json       # User data
│   ├── 📂 routes/           # API routes
│   │   └── userRoutes.js    # User endpoints
│   ├── 📂 utils/            # Helper functions
│   │   └── fileDb.js        # DB operations
│   ├── server.js            # Express server
│   └── package.json
│
├── 📂 frontend/              # React Frontend
│   ├── 📂 src/
│   │   ├── 📂 components/   # Reusable components
│   │   ├── 📂 context/      # Auth context
│   │   ├── 📂 pages/        # Page components
│   │   ├── 📂 services/     # API services
│   │   └── App.js           # Main app component
│   └── package.json
│
└── README.md                 # Main documentation
```

---

## 🔑 Test Credentials

**Default User:**
- Email: `rahul@gmail.com`
- Password: `password123`

---

## 🛠️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Create new user |
| POST | `/api/users/login` | Authenticate user |
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

---

## ✅ Features Implemented

- ✅ User Registration with validation
- ✅ User Login/Logout
- ✅ Authentication state management (Context API)
- ✅ Protected routes
- ✅ Stock listing display
- ✅ Favorites functionality
- ✅ Responsive design with React Bootstrap
- ✅ RESTful API with Express
- ✅ File-based database (JSON)

---

## 🔧 Tech Stack

**Frontend:**
- React 18
- React Router v6
- React Bootstrap
- Context API for state management

**Backend:**
- Node.js
- Express.js
- CORS
- Nodemon (dev)

---

## 📝 Notes

- The backend uses a local JSON file as a database
- Passwords are stored in plain text (for development only)
- For production, implement:
  - JWT authentication
  - Password hashing (bcrypt)
  - MongoDB or PostgreSQL
  - Environment variables

---

## 🐛 Troubleshooting

**Port already in use:**
```bash
# Kill process on port 3000 (Frontend)
npx kill-port 3000

# Kill process on port 5000 (Backend)
npx kill-port 5000
```

**CORS errors:**
- Make sure backend is running on port 5000
- Check that CORS is enabled in backend/server.js

**Module not found:**
```bash
# Reinstall dependencies
cd backend && npm install
cd ../frontend && npm install
```

---

Happy Coding! 🎉
