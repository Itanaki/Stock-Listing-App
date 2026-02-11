# Admin Features Documentation

## Overview
The Stock Listing App now includes a comprehensive admin dashboard for managing users and monitoring application performance.

## Admin Features

### 1. User Management
- View all registered users
- See user details (username, email, admin status, favorites count, creation date)
- Promote/demote users to/from admin status
- Delete users (cannot delete your own account)

### 2. System Monitoring
- **Dashboard Overview**
  - Total users count
  - Admin users count
  - Regular users count
  - Recent users (last 7 days)

- **API Usage Monitoring**
  - Total API requests
  - Daily request count
  - Average response time
  - Error rate tracking
  - Top API endpoints usage

- **System Health**
  - Server uptime
  - Memory usage statistics
  - System status indicator

### 3. Security Features
- Admin-only access to dashboard
- Protected API endpoints
- User authentication verification
- Prevent self-deletion

## Setup Instructions

### Creating an Admin User

1. Navigate to the backend directory:
   ```powershell
   cd backend
   ```

2. Run the admin creation script:
   ```powershell
   node create-admin.js
   ```

3. Default admin credentials:
   - Email: `admin@admin.com`
   - Password: `admin123`
   - **Important:** Change this password immediately after first login!

### Accessing the Admin Dashboard

1. Log in with admin credentials
2. Click on your profile dropdown in the navigation bar
3. Select "Admin Dashboard"
4. You will be redirected to `/admin`

## API Endpoints

### Admin Routes (Protected)

All admin routes require the `user-id` header with a valid admin user ID.

#### Get All Users
```
GET /api/admin/users
Headers: { "user-id": "<admin-user-id>" }
Response: { users: [...], stats: {...} }
```

#### Get System Statistics
```
GET /api/admin/stats
Headers: { "user-id": "<admin-user-id>" }
Response: { totalUsers, adminUsers, regularUsers, recentUsers }
```

#### Update User Admin Status
```
PUT /api/admin/users/:id/admin
Headers: { "user-id": "<admin-user-id>", "Content-Type": "application/json" }
Body: { "isAdmin": true/false }
```

#### Delete User
```
DELETE /api/admin/users/:id
Headers: { "user-id": "<admin-user-id>" }
```

#### Get API Usage
```
GET /api/admin/api-usage
Headers: { "user-id": "<admin-user-id>" }
```

#### Get System Health
```
GET /api/admin/system-health
Headers: { "user-id": "<admin-user-id>" }
```

## Frontend Routes

- `/admin` - Admin Dashboard (requires admin authentication)

## Security Considerations

1. **Admin Access Control**
   - Only users with `isAdmin: true` can access admin routes
   - Frontend automatically redirects non-admin users
   - Backend validates admin status on every request

2. **Recommendations**
   - Change default admin password immediately
   - Regularly review user list
   - Monitor API usage for unusual patterns
   - Keep track of admin user assignments

3. **Future Enhancements**
   - Implement password hashing (bcrypt)
   - Add JWT token authentication
   - Implement rate limiting
   - Add audit logging
   - Set up automated database backups

## Troubleshooting

### Cannot access admin dashboard
- Verify you're logged in with an admin account
- Check browser console for errors
- Ensure backend server is running

### Admin user creation fails
- Check MongoDB connection
- Verify database is running
- Check for existing user with same email

### Users not loading in dashboard
- Verify admin authentication
- Check network tab for API errors
- Ensure backend routes are properly configured

## Dashboard Screenshots

The admin dashboard contains three main tabs:

1. **Overview** - System statistics and health metrics
2. **Users** - Complete user management interface
3. **Monitoring** - API usage and performance monitoring

## Notes

- The API usage metrics are currently placeholder data for demonstration
- In production, implement proper API usage tracking
- Consider implementing role-based access control (RBAC) for more granular permissions
- Add email notifications for critical events
