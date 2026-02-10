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
- MongoDB Atlas account (for database)

### Quick Start

1. **Clone the repository** (if not already done)

2. **Install all dependencies** from the root directory:
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. **Set up environment variables** (see Backend Setup below)

4. **Run both servers** (in separate terminals):
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

5. **Open your browser** and navigate to `http://localhost:3000`

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install mongodb mongoose dotenv
```

3. Create a `.env` file in the backend directory with the following variables:
```env
PORT=5000
MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/stock-listing-app?retryWrites=true&w=majority
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1d
```

**Important:** 
- You can copy `.env.example` to `.env` and update the values
- Replace `your-username`, `your-password`, and `your-cluster` with your actual MongoDB Atlas credentials
- Replace `your-secret-key` with a secure random string for JWT token generation
- Make sure NOT to commit the `.env` file to version control

4. Start the backend server:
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

## Troubleshooting

### Backend won't start
- Make sure you've created the `.env` file with correct MongoDB credentials
- Verify MongoDB Atlas cluster is accessible and your IP is whitelisted
- Check if port 5000 is already in use by another application

### Frontend won't start
- Make sure all dependencies are installed (`npm install`)
- Clear node_modules and reinstall if needed: `rm -rf node_modules && npm install`
- Check if port 3000 is already in use

### Cannot connect to database
- Verify your MongoDB URI is correct in the `.env` file
- Check your MongoDB Atlas username and password
- Ensure your IP address is whitelisted in MongoDB Atlas Network Access

## License

ISC

