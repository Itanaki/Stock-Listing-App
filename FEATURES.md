# Stonks - Features & Technologies

## Application Features

### User Authentication
- **Sign Up** - Create new account with email validation
- **Sign In** - Login with email and password
- **Password Security** - Passwords hashed with bcrypt
- **JWT Tokens** - Secure session management
- **Persistent Login** - Stay logged in across browser sessions

### Stock Listing
- **Browse Stocks** - View list of available stocks
- **Search** - Find stocks by name or symbol
- **Filter** - Filter stocks by various criteria
- **Pagination** - Navigate through large stock lists
- **Real-time Data** - Stock prices from Polygon.io API

### Stock Details
- **Price Charts** - Interactive line/area charts
- **Company Info** - View company details
- **Historical Data** - Price history over time
- **Add to Favorites** - Quick favorite toggle

### Favorites System
- **Add/Remove Favorites** - One-click favorite toggle
- **Favorites Page** - View all saved stocks
- **Sync Across Devices** - Favorites saved to database
- **Quick Access** - Badge counter in navbar

### User Profile
- **View Profile** - See account information
- **Edit Username** - Update display name
- **Change Password** - Secure password update
- **Profile Avatar** - Initials-based avatar

### Admin Dashboard
- **Overview Tab** - Statistics cards with user counts
- **Users Tab** - Full user management table
- **Monitoring Tab** - API usage and system health
- **Make/Remove Admin** - Toggle admin privileges
- **Delete Users** - Remove user accounts
- **Inline Status** - Processing indicators in table

### Theme System
- **Dark Mode** - Easy on the eyes dark theme
- **Light Mode** - Clean light theme
- **Theme Toggle** - One-click switching
- **Persistent** - Remembers your preference

### UI/UX Features
- **Modal Alerts** - Beautiful confirmation dialogs
- **Toast Notifications** - Non-intrusive success messages
- **Loading States** - Spinners during data fetch
- **Responsive Design** - Works on mobile and desktop
- **Smooth Animations** - Polished transitions

---

## Technologies Used

### Frontend

| Technology | Purpose |
|------------|---------|
| **React 19** | UI library for building components |
| **React Router 7** | Client-side routing and navigation |
| **React Bootstrap** | Pre-styled UI components |
| **Bootstrap 5** | CSS framework for styling |
| **Bootstrap Icons** | Icon library |
| **Recharts** | Stock price charts and graphs |
| **SweetAlert2** | Beautiful modal alerts and confirmations |
| **Context API** | Global state management (Auth, Theme) |

### Backend

| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime for server |
| **Express.js** | Web framework for REST API |
| **MongoDB** | NoSQL database for data storage |
| **Mongoose** | MongoDB object modeling |
| **bcrypt** | Password hashing |
| **jsonwebtoken (JWT)** | Token-based authentication |
| **cors** | Cross-origin resource sharing |
| **dotenv** | Environment variable management |

### External APIs

| API | Purpose |
|-----|---------|
| **Polygon.io** | Real-time and historical stock data |

### Development Tools

| Tool | Purpose |
|------|---------|
| **npm** | Package manager |
| **nodemon** | Auto-restart server on changes |
| **VS Code** | Code editor |
| **MongoDB Compass** | Database GUI (optional) |

---

## Security Features

- **Password Hashing** - bcrypt with salt rounds
- **JWT Authentication** - Stateless token auth
- **Protected Routes** - Frontend route guards
- **RBAC** - Role-based access control (admin/user)
- **Input Validation** - Client and server-side validation
- **CORS** - Restricted cross-origin requests

---

## Architecture Patterns

- **RESTful API** - Standard HTTP methods and endpoints
- **MVC Pattern** - Models, Routes (Controllers), Views (React)
- **Context Pattern** - Global state with React Context
- **Component-Based** - Reusable React components
- **Middleware Chain** - Express middleware for auth/validation

---

## Key Libraries Breakdown

### SweetAlert2
Used for all confirmation dialogs and notifications:
- Delete confirmations with Yes/No buttons
- Success messages after operations
- Error alerts for failed actions
- Toast notifications (auto-dismiss)

### Recharts
Used for stock price visualization:
- Line charts for price trends
- Area charts with gradients
- Responsive container sizing
- Custom tooltips

### React Bootstrap
Used throughout the UI:
- Navbar with dropdown menus
- Cards for content sections
- Tables for user lists
- Modals for forms
- Badges for status indicators
- Buttons with variants

### JWT (jsonwebtoken)
Used for authentication:
- Token generation on login
- Token verification middleware
- Payload contains user ID and role
- Expires after set duration

---

## File Count Summary

| Category | Count |
|----------|-------|
| React Components | 10 |
| CSS Files | 4 |
| Context Providers | 2 |
| API Routes | 2 |
| Middleware | 3 |
| Database Models | 1 |

---

*Last Updated: February 2026*
