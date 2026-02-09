# Stock Listing App

A full-stack stock listing application with user authentication built using React.js for the frontend and Node.js/Express for the backend.

## Project Structure

```
stock-listing-app/
├── backend/
│   ├── data/
│   │   └── users.json          # Local JSON database
│   ├── routes/
│   │   └── userRoutes.js       # User API routes
│   ├── utils/
│   │   └── fileDb.js           # File-based database utilities
│   ├── server.js               # Express server
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── context/            # React Context (AuthContext)
│   │   ├── pages/              # Page components
│   │   ├── services/           # API services
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── README.md
```

## Tech Stack

### Frontend
- **React.js** - UI library
- **React Router** - Routing
- **React Bootstrap** - UI components
- **Context API** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **JSON file** - Local data storage

## Features

- ✅ User Registration
- ✅ User Login/Logout
- ✅ Protected Routes
- ✅ Stock Listing
- ✅ Favorites Management
- ✅ Responsive Design

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### User Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Register a new user |
| POST | `/api/users/login` | Login user |
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

## Usage

1. **Start both servers** (backend and frontend)
2. **Open your browser** and go to `http://localhost:3000`
3. **Register** a new account or **login** with existing credentials
4. **Browse stocks** and add favorites
5. **View your favorites** in the Favorites page

## Default User

The database comes with a default user:
- **Email:** rahul@gmail.com
- **Password:** password123

## Flow Diagram

```
React UI
   ↓
Express Controller
   ↓
File-based DB (users.json)
   ↓
Response to UI
```

## Future Enhancements

- [ ] Add real stock market API integration
- [ ] Implement JWT authentication
- [ ] Add password hashing (bcrypt)
- [ ] Migrate to MongoDB
- [ ] Add stock search functionality
- [ ] Add real-time stock price updates
- [ ] Add user profile management

## License

ISC

