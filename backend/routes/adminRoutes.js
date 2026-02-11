const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');
const rbacMiddleware = require('../middleware/rbacMiddleware');

// All routes require admin authentication
router.use(authMiddleware);
router.use(rbacMiddleware(['admin']));

// GET all users with detailed info (admin only)
router.get('/users', async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 });
    
    const stats = {
      totalUsers: users.length,
      adminUsers: users.filter(u => u.isAdmin).length,
      regularUsers: users.filter(u => !u.isAdmin).length,
    };
    
    res.json({ users, stats });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// GET user statistics
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const adminUsers = await User.countDocuments({ isAdmin: true });
    const regularUsers = await User.countDocuments({ isAdmin: false });
    
    // Get recent users (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentUsers = await User.countDocuments({ 
      createdAt: { $gte: sevenDaysAgo } 
    });

    res.json({
      totalUsers,
      adminUsers,
      regularUsers,
      recentUsers,
      timestamp: new Date()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// UPDATE user admin status
router.put('/users/:id/admin', async (req, res) => {
  try {
    const { isAdmin } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isAdmin },
      { new: true }
    ).select('-password');
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ message: 'User admin status updated', user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// DELETE user (admin only)
router.delete('/users/:id', async (req, res) => {
  try {
    // Prevent self-deletion
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ error: 'Cannot delete your own account' });
    }
    
    const user = await User.findByIdAndDelete(req.params.id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// GET API usage metrics (placeholder for future implementation)
router.get('/api-usage', async (req, res) => {
  try {
    // This is a placeholder. In a real application, you would track API calls
    const mockData = {
      totalRequests: Math.floor(Math.random() * 10000),
      requestsToday: Math.floor(Math.random() * 1000),
      averageResponseTime: Math.floor(Math.random() * 200) + 'ms',
      errorRate: (Math.random() * 5).toFixed(2) + '%',
      topEndpoints: [
        { endpoint: '/api/users/login', count: Math.floor(Math.random() * 500) },
        { endpoint: '/api/users/:id/favorites', count: Math.floor(Math.random() * 400) },
        { endpoint: '/api/users', count: Math.floor(Math.random() * 300) }
      ]
    };
    
    res.json(mockData);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch API usage data' });
  }
});

// GET system health metrics
router.get('/system-health', async (req, res) => {
  try {
    const memoryUsage = process.memoryUsage();
    const uptime = process.uptime();
    
    res.json({
      status: 'healthy',
      uptime: Math.floor(uptime),
      memory: {
        rss: Math.floor(memoryUsage.rss / 1024 / 1024) + ' MB',
        heapUsed: Math.floor(memoryUsage.heapUsed / 1024 / 1024) + ' MB',
        heapTotal: Math.floor(memoryUsage.heapTotal / 1024 / 1024) + ' MB'
      },
      timestamp: new Date()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch system health' });
  }
});

module.exports = router;
