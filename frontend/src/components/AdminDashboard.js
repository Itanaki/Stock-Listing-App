import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Container, Row, Col, Card, Table, Badge, Button, Nav } from 'react-bootstrap';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const { colors } = useTheme();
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
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/users', {
        headers: {
          'Authorization': `Bearer ${token}`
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
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/stats', {
        headers: {
          'Authorization': `Bearer ${token}`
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
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/api-usage', {
        headers: {
          'Authorization': `Bearer ${token}`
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
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/system-health', {
        headers: {
          'Authorization': `Bearer ${token}`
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
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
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
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/users/${userId}/admin`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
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
    <Container fluid className="py-4" style={{ minHeight: 'calc(100vh - 56px)' }}>
      <Container>
        {/* Header */}
        <Row className="mb-4">
          <Col>
            <h2 className="fw-bold mb-1">
              <i className="bi bi-shield-lock me-2"></i>
              Admin Dashboard
            </h2>
            <p className="text-muted">Welcome, {user?.username || user?.name}</p>
          </Col>
        </Row>

        {/* Tabs */}
        <Row className="mb-4">
          <Col>
            <Nav variant="tabs">
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'overview'}
                  onClick={() => setActiveTab('overview')}
                  style={{ cursor: 'pointer' }}
                >
                  <i className="bi bi-bar-chart me-2"></i>
                  Overview
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'users'}
                  onClick={() => setActiveTab('users')}
                  style={{ cursor: 'pointer' }}
                >
                  <i className="bi bi-people me-2"></i>
                  Users
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'monitoring'}
                  onClick={() => setActiveTab('monitoring')}
                  style={{ cursor: 'pointer' }}
                >
                  <i className="bi bi-activity me-2"></i>
                  Monitoring
                </Nav.Link>
              </Nav.Item>
            </Nav>
          </Col>
        </Row>

        {loading && (
          <Row>
            <Col className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </Col>
          </Row>
        )}
        
        {error && (
          <Row>
            <Col>
              <div className="alert alert-danger">{error}</div>
            </Col>
          </Row>
        )}

        {/* Overview Tab */}
        {activeTab === 'overview' && !loading && (
          <>
            <Row className="mb-4">
              <Col>
                <h4 className="mb-3">System Overview</h4>
              </Col>
            </Row>
            
            <Row className="g-3 mb-4">
              {stats && (
                <>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm">
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-primary bg-opacity-10 rounded p-3">
                              <i className="bi bi-people-fill text-primary fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small">Total Users</p>
                            <h3 className="mb-0 fw-bold">{stats.totalUsers}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm">
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-warning bg-opacity-10 rounded p-3">
                              <i className="bi bi-shield-check text-warning fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small">Admin Users</p>
                            <h3 className="mb-0 fw-bold">{stats.adminUsers}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm">
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-success bg-opacity-10 rounded p-3">
                              <i className="bi bi-person-check text-success fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small">Regular Users</p>
                            <h3 className="mb-0 fw-bold">{stats.regularUsers}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm">
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-info bg-opacity-10 rounded p-3">
                              <i className="bi bi-person-plus text-info fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small">Recent (7d)</p>
                            <h3 className="mb-0 fw-bold">{stats.recentUsers}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </>
              )}
            </Row>

            {systemHealth && (
              <Row>
                <Col>
                  <Card className="border-0 shadow-sm">
                    <Card.Body>
                      <h5 className="card-title mb-3">
                        <i className="bi bi-heart-pulse me-2"></i>
                        System Health
                      </h5>
                      <Row>
                        <Col md={3}>
                          <p className="mb-2">
                            <strong>Status:</strong>{' '}
                            <Badge bg="success">{systemHealth.status}</Badge>
                          </p>
                        </Col>
                        <Col md={3}>
                          <p className="mb-2">
                            <strong>Uptime:</strong> {formatUptime(systemHealth.uptime)}
                          </p>
                        </Col>
                        <Col md={3}>
                          <p className="mb-2">
                            <strong>Memory Used:</strong> {systemHealth.memory.heapUsed}
                          </p>
                        </Col>
                        <Col md={3}>
                          <p className="mb-2">
                            <strong>Total Memory:</strong> {systemHealth.memory.heapTotal}
                          </p>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            )}
          </>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && !loading && (
          <>
            <Row className="mb-3">
              <Col>
                <h4 className="mb-3">User Management</h4>
              </Col>
            </Row>
            <Row>
              <Col>
                <Card className="border-0 shadow-sm">
                  <Card.Body className="p-0">
                    <div className="table-responsive">
                      <Table hover className="mb-0">
                        <thead className="table-light">
                          <tr>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Favorites</th>
                            <th>Created</th>
                            <th className="text-end">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {users.map(u => (
                            <tr key={u._id}>
                              <td className="align-middle">
                                <i className="bi bi-person-circle me-2 text-muted"></i>
                                {u.username}
                              </td>
                              <td className="align-middle">{u.email}</td>
                              <td className="align-middle">
                                <Badge bg={u.isAdmin ? 'warning' : 'secondary'}>
                                  {u.isAdmin ? 'Admin' : 'User'}
                                </Badge>
                              </td>
                              <td className="align-middle">{u.favorites?.length || 0}</td>
                              <td className="align-middle">
                                {new Date(u.createdAt).toLocaleDateString()}
                              </td>
                              <td className="align-middle text-end">
                                <Button 
                                  variant="outline-primary"
                                  size="sm"
                                  className="me-2"
                                  onClick={() => handleToggleAdmin(u._id, u.isAdmin)}
                                  disabled={u._id === user._id || u._id === user.id}
                                >
                                  <i className="bi bi-shield-check me-1"></i>
                                  {u.isAdmin ? 'Remove Admin' : 'Make Admin'}
                                </Button>
                                <Button 
                                  variant="outline-danger"
                                  size="sm"
                                  onClick={() => handleDeleteUser(u._id)}
                                  disabled={u._id === user._id || u._id === user.id}
                                >
                                  <i className="bi bi-trash me-1"></i>
                                  Delete
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </>
        )}

        {/* Monitoring Tab */}
        {activeTab === 'monitoring' && !loading && (
          <>
            <Row className="mb-3">
              <Col>
                <h4 className="mb-3">API Usage & Performance</h4>
              </Col>
            </Row>
            
            {apiUsage && (
              <>
                <Row className="g-3 mb-4">
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm">
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-primary bg-opacity-10 rounded p-3">
                              <i className="bi bi-globe text-primary fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small">Total Requests</p>
                            <h3 className="mb-0 fw-bold">{apiUsage.totalRequests}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm">
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-info bg-opacity-10 rounded p-3">
                              <i className="bi bi-calendar-check text-info fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small">Requests Today</p>
                            <h3 className="mb-0 fw-bold">{apiUsage.requestsToday}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm">
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-success bg-opacity-10 rounded p-3">
                              <i className="bi bi-speedometer2 text-success fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small">Avg Response</p>
                            <h3 className="mb-0 fw-bold">{apiUsage.averageResponseTime}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm">
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-danger bg-opacity-10 rounded p-3">
                              <i className="bi bi-exclamation-triangle text-danger fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small">Error Rate</p>
                            <h3 className="mb-0 fw-bold">{apiUsage.errorRate}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                <Row className="mb-4">
                  <Col>
                    <Card className="border-0 shadow-sm">
                      <Card.Body>
                        <h5 className="card-title mb-3">
                          <i className="bi bi-bar-chart-line me-2"></i>
                          Top API Endpoints
                        </h5>
                        <Table hover className="mb-0">
                          <thead className="table-light">
                            <tr>
                              <th>Endpoint</th>
                              <th className="text-end">Requests</th>
                            </tr>
                          </thead>
                          <tbody>
                            {apiUsage.topEndpoints.map((endpoint, idx) => (
                              <tr key={idx}>
                                <td>
                                  <code className="text-primary">{endpoint.endpoint}</code>
                                </td>
                                <td className="text-end">
                                  <Badge bg="light" text="dark">{endpoint.count}</Badge>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </>
            )}

            <Row>
              <Col>
                <Card className="border-0 shadow-sm">
                  <Card.Body>
                    <h5 className="card-title mb-3">
                      <i className="bi bi-shield-check me-2"></i>
                      Security & Reliability
                    </h5>
                    <ul className="list-unstyled mb-0">
                      <li className="mb-2">
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        All user passwords are stored securely
                      </li>
                      <li className="mb-2">
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        Admin access is properly restricted
                      </li>
                      <li className="mb-2">
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        API endpoints are protected with authentication
                      </li>
                      <li className="mb-0">
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        Regular database backups recommended
                      </li>
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </>
        )}
      </Container>
    </Container>
  );
};

export default AdminDashboard;
