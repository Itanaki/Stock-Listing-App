# Stock Listing App - Documentation

## Project Structure

```
stock-listing-app/
├── backend/           # Server-side code
│   ├── server.js      # Main server file
│   ├── models/        # Database schemas
│   ├── routes/        # API endpoints
│   ├── middleware/    # Authentication logic
│   └── config/        # Database connection
│
└── frontend/          # Client-side code
    └── src/
        ├── components/    # Reusable UI components
        ├── pages/         # Sign In & Sign Up pages
        ├── context/       # Authentication state
        └── services/      # API calls
```

## How It Works

### 1. User Authentication Flow
1. User signs up → [SignUp.js](frontend/src/pages/SignUp.js)
2. Credentials sent to backend → [userRoutes.js](backend/routes/userRoutes.js)
3. Password hashed and user saved → [User.js](backend/models/User.js)
4. User signs in and receives JWT token
5. Token stored in localStorage → [AuthContext.js](frontend/src/context/AuthContext.js)

### 2. Stock Listing Flow
1. User views stocks → [StockListing.js](frontend/src/components/StockListing.js)
2. Data fetched from API → [api.js](frontend/src/services/api.js)
3. User can search and filter stocks
4. Click on stock to view details → [StockDetail.js](frontend/src/components/StockDetail.js)

### 3. Favorites System
1. User adds stock to favorites → [FavoritesManager.js](frontend/src/components/FavoritesManager.js)
2. Request sent to backend with user ID
3. Favorites stored in user document → [User.js](backend/models/User.js)
4. View saved favorites → [Favorites.js](frontend/src/components/Favorites.js)

### 4. Admin Dashboard
1. Admin logs in with admin account
2. Protected route checks admin status → [ProtectedRoute.js](frontend/src/components/ProtectedRoute.js)
3. Admin can view all users → [AdminDashboard.js](frontend/src/components/AdminDashboard.js)
4. Admin can promote/demote users → [adminRoutes.js](backend/routes/adminRoutes.js)
5. Admin middleware validates permissions → [adminAuth.js](backend/middleware/adminAuth.js)

## Key Files and Their Purpose

### Backend
- **server.js** - Entry point, sets up Express server
- **config/db.js** - MongoDB connection
- **models/User.js** - User schema with password hashing
- **routes/userRoutes.js** - User sign up, sign in, profile, favorites
- **routes/adminRoutes.js** - Admin-only endpoints (user management)
- **middleware/adminAuth.js** - Checks if user is admin

### Frontend
- **App.js** - Main component with routing
- **context/AuthContext.js** - Manages user login state globally
- **services/api.js** - Centralized API calls to backend
- **pages/SignIn.js & SignUp.js** - Authentication pages
- **components/Navbar.js** - Navigation with login/logout
- **components/StockListing.js** - Main stock display page
- **components/AdminDashboard.js** - User management for admins

## API Endpoints

### User Routes (`/api/users`)
- `POST /register` - Sign up new user
- `POST /login` - Sign in user
- `GET /profile` - Get user profile (requires auth)
- `PUT /profile` - Update profile (requires auth)
- `POST /favorites/:stockId` - Add to favorites
- `DELETE /favorites/:stockId` - Remove from favorites

### Admin Routes (`/api/admin`)
- `GET /users` - Get all users (admin only)
- `GET /stats` - Get user statistics (admin only)
- `PUT /users/:userId/toggle-admin` - Promote/demote user (admin only)
- `DELETE /users/:userId` - Delete user (admin only)

## Authentication System

- Uses JWT (JSON Web Tokens) for authentication
- Token sent in `Authorization: Bearer <token>` header
- Backend verifies token using `JWT_SECRET` from environment
- Protected routes redirect unauthenticated users to sign in

## Database Schema

### User Model
```javascript
{
  username: String,
  email: String (unique),
  password: String (hashed with bcrypt),
  isAdmin: Boolean (default: false),
  favorites: Array of stock symbols,
  createdAt: Date
}
```

## Getting Started

1. Make sure MongoDB is running
2. Set up `.env` file in backend folder
3. Start backend server (runs on port 5000)
4. Start frontend server (runs on port 3000)
5. Sign up for an account
6. Admin can be created by promoting a user in the database
