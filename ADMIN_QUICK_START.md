# Quick Start Guide for Admin Features

## How to Test the Admin Dashboard

### Step 1: Create an Admin User

Since the `create-admin.js` script is having connection issues, you can create an admin user manually through the database or by registering and then updating the database directly.

#### Option A: Use MongoDB Compass or Shell

1. Open MongoDB Compass or mongosh
2. Connect to your database: `mongodb://localhost:27017/stock-listing-app`
3. Find the `users` collection
4. Find a user or create one via the app's registration
5. Update any user to be admin:
   ```javascript
   db.users.updateOne(
     { email: "your-email@example.com" },
     { $set: { isAdmin: true } }
   )
   ```

#### Option B: Register and Manually Update

1. Go to http://localhost:3000/register
2. Create a new account (e.g., admin@test.com / password123)
3. Use MongoDB Compass to set `isAdmin: true` for that user
4. Log out and log back in

### Step 2: Access the Admin Dashboard

1. Log in with your admin credentials
2. Click on your profile dropdown (top right)
3. You'll see "Admin Dashboard" option (only visible to admins)
4. Click to access the dashboard at `/admin`

### Step 3: Explore Admin Features

#### Overview Tab
- View total users, admin users, regular users
- See recent user registrations (last 7 days)
- Check system health and uptime
- Monitor memory usage

#### Users Tab
- View all registered users
- Promote/demote users to/from admin status
- Delete users (except yourself)
- See user details: email, favorites count, creation date

#### Monitoring Tab
- View API usage statistics
- See top API endpoints
- Check error rates and response times
- Review security features

## Testing Checklist

- [ ] Admin user can access `/admin` route
- [ ] Regular user is redirected from `/admin` to home
- [ ] Admin can see user list
- [ ] Admin can promote user to admin
- [ ] Admin can demote admin to regular user
- [ ] Admin cannot delete their own account
- [ ] Admin can delete other users
- [ ] Stats display correctly
- [ ] System health shows uptime and memory
- [ ] Admin Dashboard link only shows for admin users

## Default Test Credentials

If you successfully run `create-admin.js`:
- Email: admin@admin.com
- Password: admin123

**Remember to change this password in production!**

## Troubleshooting

### "Admin access required" error
- Make sure `isAdmin: true` is set in the database
- Log out and log back in to refresh the user session

### Dashboard shows "Access Denied"
- Check browser console for errors
- Verify backend is running on port 5000
- Check that user object includes `isAdmin` field in localStorage

### Cannot see Admin Dashboard link
- Make sure you're logged in
- Verify `user.isAdmin` is `true` in localStorage
- Try logging out and back in

## API Testing with Postman/curl

Test admin endpoints:

```bash
# Get all users (admin only)
curl -H "user-id: YOUR_USER_ID" http://localhost:5000/api/admin/users

# Get stats
curl -H "user-id: YOUR_USER_ID" http://localhost:5000/api/admin/stats

# Get system health
curl -H "user-id: YOUR_USER_ID" http://localhost:5000/api/admin/system-health

# Update user admin status
curl -X PUT -H "user-id: YOUR_USER_ID" -H "Content-Type: application/json" \
  -d '{"isAdmin":true}' \
  http://localhost:5000/api/admin/users/USER_ID_TO_UPDATE/admin

# Delete user
curl -X DELETE -H "user-id: YOUR_USER_ID" \
  http://localhost:5000/api/admin/users/USER_ID_TO_DELETE
```

Replace `YOUR_USER_ID` with your actual admin user ID from MongoDB.
