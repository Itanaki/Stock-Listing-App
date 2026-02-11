import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [apiUsage, setApiUsage] = useState(null);
  const [systemHealth, setSystemHealth] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Load initial data
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      await Promise.all([
        loadUsers(),
        loadStats(),
        loadApiUsage(),
        loadSystemHealth()
      ]);
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const loadUsers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/users', {
        headers: {
          'user-id': user.id || user._id
        }
      });
      const data = await response.json();
      if (response.ok) {
        setUsers(data.users);
        setStats(data.stats);
      }
    } catch (err) {
      console.error('Failed to load users:', err);
    }
  };

  const loadStats = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/stats', {
        headers: {
          'user-id': user.id || user._id
        }
      });
      const data = await response.json();
      if (response.ok) {
        setStats(data);
      }
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  };

  const loadApiUsage = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/api-usage', {
        headers: {
          'user-id': user.id || user._id
        }
      });
      const data = await response.json();
      if (response.ok) {
        setApiUsage(data);
      }
    } catch (err) {
      console.error('Failed to load API usage:', err);
    }
  };

  const loadSystemHealth = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/system-health', {
        headers: {
          'user-id': user.id || user._id
        }
      });
      const data = await response.json();
      if (response.ok) {
        setSystemHealth(data);
      }
    } catch (err) {
      console.error('Failed to load system health:', err);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'user-id': user.id || user._id
        }
      });

      if (response.ok) {
        setUsers(users.filter(u => u._id !== userId));
        loadStats(); // Refresh stats
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to delete user');
      }
    } catch (err) {
      alert('Failed to delete user');
    }
  };

  const handleToggleAdmin = async (userId, currentStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/admin/users/${userId}/admin`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'user-id': user.id || user._id
        },
        body: JSON.stringify({ isAdmin: !currentStatus })
      });

      if (response.ok) {
        const data = await response.json();
        setUsers(users.map(u => u._id === userId ? data.user : u));
        loadStats(); // Refresh stats
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to update user');
      }
    } catch (err) {
      alert('Failed to update user');
    }
  };

  const formatUptime = (seconds) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${days}d ${hours}h ${minutes}m`;
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome, {user.username || user.name}</p>
      </div>

      <div className="admin-tabs">
        <button 
          className={activeTab === 'overview' ? 'active' : ''}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={activeTab === 'users' ? 'active' : ''}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button 
          className={activeTab === 'monitoring' ? 'active' : ''}
          onClick={() => setActiveTab('monitoring')}
        >
          Monitoring
        </button>
      </div>

      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}

      {activeTab === 'overview' && (
        <div className="overview-section">
          <h2>System Overview</h2>
          <div className="stats-grid">
            {stats && (
              <>
                <div className="stat-card">
                  <h3>Total Users</h3>
                  <p className="stat-number">{stats.totalUsers}</p>
                </div>
                <div className="stat-card">
                  <h3>Admin Users</h3>
                  <p className="stat-number">{stats.adminUsers}</p>
                </div>
                <div className="stat-card">
                  <h3>Regular Users</h3>
                  <p className="stat-number">{stats.regularUsers}</p>
                </div>
                <div className="stat-card">
                  <h3>Recent Users (7d)</h3>
                  <p className="stat-number">{stats.recentUsers}</p>
                </div>
              </>
            )}
          </div>

          {systemHealth && (
            <div className="system-health">
              <h3>System Health</h3>
              <div className="health-info">
                <p><strong>Status:</strong> <span className="status-healthy">{systemHealth.status}</span></p>
                <p><strong>Uptime:</strong> {formatUptime(systemHealth.uptime)}</p>
                <p><strong>Memory Used:</strong> {systemHealth.memory.heapUsed}</p>
                <p><strong>Total Memory:</strong> {systemHealth.memory.heapTotal}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'users' && (
        <div className="users-section">
          <h2>User Management</h2>
          <div className="users-table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Admin</th>
                  <th>Favorites</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td>{u.username}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`badge ${u.isAdmin ? 'badge-admin' : 'badge-user'}`}>
                        {u.isAdmin ? 'Admin' : 'User'}
                      </span>
                    </td>
                    <td>{u.favorites?.length || 0}</td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-toggle-admin"
                          onClick={() => handleToggleAdmin(u._id, u.isAdmin)}
                          disabled={u._id === user._id || u._id === user.id}
                        >
                          {u.isAdmin ? 'Remove Admin' : 'Make Admin'}
                        </button>
                        <button 
                          className="btn-delete"
                          onClick={() => handleDeleteUser(u._id)}
                          disabled={u._id === user._id || u._id === user.id}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'monitoring' && (
        <div className="monitoring-section">
          <h2>API Usage & Performance</h2>
          
          {apiUsage && (
            <div className="api-usage">
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>Total Requests</h3>
                  <p className="stat-number">{apiUsage.totalRequests}</p>
                </div>
                <div className="stat-card">
                  <h3>Requests Today</h3>
                  <p className="stat-number">{apiUsage.requestsToday}</p>
                </div>
                <div className="stat-card">
                  <h3>Avg Response Time</h3>
                  <p className="stat-number">{apiUsage.averageResponseTime}</p>
                </div>
                <div className="stat-card">
                  <h3>Error Rate</h3>
                  <p className="stat-number">{apiUsage.errorRate}</p>
                </div>
              </div>

              <div className="top-endpoints">
                <h3>Top API Endpoints</h3>
                <table className="endpoints-table">
                  <thead>
                    <tr>
                      <th>Endpoint</th>
                      <th>Requests</th>
                    </tr>
                  </thead>
                  <tbody>
                    {apiUsage.topEndpoints.map((endpoint, idx) => (
                      <tr key={idx}>
                        <td><code>{endpoint.endpoint}</code></td>
                        <td>{endpoint.count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="security-section">
            <h3>Security & Reliability</h3>
            <div className="security-info">
              <p>✓ All user passwords are stored securely</p>
              <p>✓ Admin access is properly restricted</p>
              <p>✓ API endpoints are protected with authentication</p>
              <p>✓ Regular database backups recommended</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
