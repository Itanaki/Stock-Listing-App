// Script to create an admin user
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/stock-listing-app';

async function createAdminUser() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if admin user already exists
    const existingAdmin = await User.findOne({ email: 'admin@admin.com' });
    if (existingAdmin) {
      console.log('Admin user already exists!');
      console.log('Email: admin@admin.com');
      console.log('Updating to admin status...');
      existingAdmin.isAdmin = true;
      await existingAdmin.save();
      console.log('Admin status updated successfully!');
    } else {
      // Create new admin user
      const adminUser = new User({
        username: 'Admin',
        email: 'admin@admin.com',
        password: 'admin123', // Note: In production, this should be hashed
        isAdmin: true,
        favorites: []
      });

      await adminUser.save();
      console.log('Admin user created successfully!');
      console.log('Email: admin@admin.com');
      console.log('Password: admin123');
      console.log('Please change the password after first login!');
    }

    await mongoose.disconnect();
    console.log('Done!');
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  }
}

createAdminUser();
