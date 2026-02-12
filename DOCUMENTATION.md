# Stock Listing App - Documentation

## Project Structure

```
stock-listing-app/
├── backend/                 # Server-side code
│   ├── server.js            # Main server file
│   ├── models/              # Database schemas
│   │   └── User.js          # User model with bcrypt
│   ├── routes/              # API endpoints
│   │   ├── userRoutes.js    # User authentication & profile
│   │   └── adminRoutes.js   # Admin management routes
│   ├── middleware/          # Authentication logic
│   │   ├── authMiddleware.js    # JWT verification
│   │   ├── adminAuth.js         # Admin check
│   │   └── rbacMiddleware.js    # Role-based access
│   └── config/              # Database connection
│       └── db.js            # MongoDB connection
│
└── frontend/                # Client-side code
    └── src/
        ├── components/      # Reusable UI components
        │   ├── AdminDashboard.js  # Admin user management
        │   ├── Favorites.js       # User favorites page
        │   ├── FavoritesManager.js # Favorites logic wrapper
        │   ├── Navbar.js          # Navigation bar
        │   ├── Profile.js         # User profile page
        │   ├── ProtectedRoute.js  # Route guard
        │   ├── StockDetail.js     # Stock details view
        │   └── StockListing.js    # Main stocks page
        ├── pages/           # Sign In & Sign Up pages
        │   ├── SignIn.js    # Login page
        │   └── SignUp.js    # Registration page
        ├── context/         # Global state management
        │   ├── AuthContext.js   # Authentication state
        │   └── ThemeContext.js  # Dark/Light mode
        ├── services/        # API calls
        │   └── api.js       # Centralized API service
        └── utils/           # Utility functions
            └── validator.js # Form validation helpers
```

## How It Works

### 1. User Authentication Flow
1. User signs up → [SignUp.js](frontend/src/pages/SignUp.js)
2. Form validation runs → [validator.js](frontend/src/utils/validator.js)
3. Credentials sent to backend → [userRoutes.js](backend/routes/userRoutes.js)
4. Password hashed and user saved → [User.js](backend/models/User.js)
5. User signs in and receives JWT token
6. Token stored in localStorage → [AuthContext.js](frontend/src/context/AuthContext.js)
7. Success/error shown via SweetAlert2 modal

### 2. Stock Listing Flow
1. User views stocks → [StockListing.js](frontend/src/components/StockListing.js)
2. Data fetched from Polygon.io API → [api.js](frontend/src/services/api.js)
3. User can search and filter stocks
4. Click on stock to view details → [StockDetail.js](frontend/src/components/StockDetail.js)
5. Charts rendered with Recharts library

### 3. Favorites System
1. User clicks heart icon to add favorite
2. Request handled by → [FavoritesManager.js](frontend/src/components/FavoritesManager.js)
3. API call sent to backend with user ID
4. Favorites stored in user document → [User.js](backend/models/User.js)
5. Toast notification confirms action (SweetAlert2)
6. View saved favorites → [Favorites.js](frontend/src/components/Favorites.js)

### 4. Admin Dashboard
1. Admin logs in with admin account
2. Protected route checks admin status → [ProtectedRoute.js](frontend/src/components/ProtectedRoute.js)
3. Admin dashboard loads → [AdminDashboard.js](frontend/src/components/AdminDashboard.js)
4. Three tabs: Overview, Users, Monitoring
5. User management with inline status indicators
6. Admin can promote/demote users → [adminRoutes.js](backend/routes/adminRoutes.js)
7. RBAC middleware validates permissions → [rbacMiddleware.js](backend/middleware/rbacMiddleware.js)

### 5. Theme System
1. Theme toggle in navbar → [Navbar.js](frontend/src/components/Navbar.js)
2. Theme state managed globally → [ThemeContext.js](frontend/src/context/ThemeContext.js)
3. Persisted in localStorage
4. All components adapt colors dynamically

## Key Files and Their Purpose

### Backend
- **server.js** - Entry point, sets up Express server with CORS
- **config/db.js** - MongoDB connection using Mongoose
- **models/User.js** - User schema with password hashing (bcrypt)
- **routes/userRoutes.js** - User registration, login, profile, favorites
- **routes/adminRoutes.js** - Admin-only endpoints (user management, stats)
- **middleware/authMiddleware.js** - JWT token verification
- **middleware/rbacMiddleware.js** - Role-based access control

### Frontend
- **App.js** - Main component with React Router
- **context/AuthContext.js** - Manages user login state globally
- **context/ThemeContext.js** - Dark/Light mode management
- **services/api.js** - Centralized API calls to backend & Polygon.io
- **pages/SignIn.js & SignUp.js** - Authentication pages with validation
- **components/Navbar.js** - Navigation with theme toggle
- **components/StockListing.js** - Main stock display with search
- **components/AdminDashboard.js** - User management for admins
- **utils/validator.js** - Form validation utilities

## API Endpoints

### User Routes (`/api/users`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Sign up new user |
| POST | `/login` | Sign in user, returns JWT |
| GET | `/:id` | Get user profile |
| PUT | `/:id` | Update user profile |
| PUT | `/:id/password` | Change password |
| GET | `/:id/favorites` | Get user favorites |
| POST | `/:id/favorites` | Add to favorites |
| DELETE | `/:id/favorites/:symbol` | Remove from favorites |

### Admin Routes (`/api/admin`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | Get all users with stats |
| GET | `/stats` | Get dashboard statistics |
| PUT | `/users/:id/admin` | Toggle admin status |
| DELETE | `/users/:id` | Delete user |
| GET | `/api-usage` | Get API usage metrics |
| GET | `/system-health` | Get system health info |

## Authentication System

- Uses JWT (JSON Web Tokens) for authentication
- Token sent in `Authorization: Bearer <token>` header
- Backend verifies token using `JWT_SECRET` from environment
- Protected routes redirect unauthenticated users to sign in
- Passwords hashed with bcrypt (salt rounds: 10)

## Database Schema

### User Model
```javascript
{
  username: String,
  email: String (unique, lowercase),
  password: String (hashed with bcrypt),
  isAdmin: Boolean (default: false),
  favorites: [String] (array of stock symbols),
  createdAt: Date,
  updatedAt: Date
}
```

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/stonks
JWT_SECRET=your_jwt_secret_key
```

### Frontend
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_POLYGON_API_KEY=your_polygon_api_key
```

## Getting Started

1. **Clone the repository**
2. **Install dependencies**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
3. **Set up environment variables** (see above)
4. **Start MongoDB** (local or Atlas connection)
5. **Start backend server**
   ```bash
   cd backend && npm run dev
   ```
6. **Start frontend server**
   ```bash
   cd frontend && npm start
   ```
7. **Access the app** at http://localhost:3000

## Admin Setup

To create an admin user:
1. Register a normal user account
2. In MongoDB, update the user document:
   ```javascript
   db.users.updateOne(
     { email: "user@email.com" },
     { $set: { isAdmin: true } }
   )
   ```
3. Or use an existing admin to promote users via the dashboard
