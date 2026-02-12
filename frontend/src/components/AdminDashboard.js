import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Container, Row, Col, Card, Table, Badge, Button, Nav } from 'react-bootstrap';
import Swal from 'sweetalert2';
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
  const [userStatus, setUserStatus] = useState({}); // Track status per user: { odId: 'deleting' | 'updating' | null }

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
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'Are you sure you want to delete this user?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes',
      cancelButtonText: 'No'
    });

    if (!result.isConfirmed) {
      return;
    }

    // Set inline status and close modal - user can continue working
    setUserStatus(prev => ({ ...prev, [userId]: 'deleting' }));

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
        setUserStatus(prev => ({ ...prev, [userId]: null }));
        loadStats();
        Swal.fire({
          title: 'Deleted!',
          text: 'User has been deleted successfully.',
          icon: 'success',
          confirmButtonColor: '#3085d6',
          timer: 1500,
          showConfirmButton: false
        });
      } else {
        const data = await response.json();
        setUserStatus(prev => ({ ...prev, [userId]: null }));
        Swal.fire({
          title: 'Error!',
          text: data.error || 'Failed to delete user',
          icon: 'error',
          confirmButtonColor: '#3085d6'
        });
      }
    } catch (err) {
      setUserStatus(prev => ({ ...prev, [userId]: null }));
      Swal.fire({
        title: 'Error!',
        text: 'Failed to delete user',
        icon: 'error',
        confirmButtonColor: '#3085d6'
      });
    }
  };

  const handleToggleAdmin = async (userId, currentStatus) => {
    const action = currentStatus ? 'remove admin privileges from' : 'make admin';
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: `Do you want to ${action} this user?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes',
      cancelButtonText: 'No'
    });

    if (!result.isConfirmed) {
      return;
    }

    // Set inline status and close modal - user can continue working
    const statusText = currentStatus ? 'removing-admin' : 'making-admin';
    setUserStatus(prev => ({ ...prev, [userId]: statusText }));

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
        setUserStatus(prev => ({ ...prev, [userId]: null }));
        loadStats();
        Swal.fire({
          title: 'Success!',
          text: 'User admin status updated successfully.',
          icon: 'success',
          confirmButtonColor: '#3085d6',
          timer: 1500,
          showConfirmButton: false
        });
      } else {
        const data = await response.json();
        setUserStatus(prev => ({ ...prev, [userId]: null }));
        Swal.fire({
          title: 'Error!',
          text: data.error || 'Failed to update user',
          icon: 'error',
          confirmButtonColor: '#3085d6'
        });
      }
    } catch (err) {
      setUserStatus(prev => ({ ...prev, [userId]: null }));
      Swal.fire({
        title: 'Error!',
        text: 'Failed to update user',
        icon: 'error',
        confirmButtonColor: '#3085d6'
      });
    }
  };

  const formatUptime = (seconds) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${days}d ${hours}h ${minutes}m`;
  };

  return (
    <Container 
      fluid 
      className="py-4 admin-dashboard" 
      style={{ 
        minHeight: 'calc(100vh - 56px)',
        backgroundColor: colors.background
      }}
    >
      <Container>
        {/* Header */}
        <Row className="mb-4">
          <Col>
            <h2 className="fw-bold mb-1" style={{ color: colors.text }}>
              <i className="bi bi-shield-lock me-2"></i>
              Admin Dashboard
            </h2>
            <p className="text-muted" style={{ color: colors.textMuted }}>Welcome, {user?.username || user?.name}</p>
          </Col>
        </Row>

        {/* Tabs */}
        <Row className="mb-4">
          <Col>
            <Nav variant="tabs" className="admin-tabs">
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'overview'}
                  onClick={() => setActiveTab('overview')}
                  style={{ 
                    cursor: 'pointer',
                    color: activeTab === 'overview' ? colors.text : colors.textMuted,
                    backgroundColor: activeTab === 'overview' ? colors.cardBackground : 'transparent'
                  }}
                >
                  <i className="bi bi-bar-chart me-2"></i>
                  Overview
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'users'}
                  onClick={() => setActiveTab('users')}
                  style={{ 
                    cursor: 'pointer',
                    color: activeTab === 'users' ? colors.text : colors.textMuted,
                    backgroundColor: activeTab === 'users' ? colors.cardBackground : 'transparent'
                  }}
                >
                  <i className="bi bi-people me-2"></i>
                  Users
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'monitoring'}
                  onClick={() => setActiveTab('monitoring')}
                  style={{ 
                    cursor: 'pointer',
                    color: activeTab === 'monitoring' ? colors.text : colors.textMuted,
                    backgroundColor: activeTab === 'monitoring' ? colors.cardBackground : 'transparent'
                  }}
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
                <h4 className="mb-3" style={{ color: colors.text }}>System Overview</h4>
              </Col>
            </Row>
            
            <Row className="g-3 mb-4">
              {stats && (
                <>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-primary bg-opacity-10 rounded p-3">
                              <i className="bi bi-people-fill text-primary fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small" style={{ color: colors.textMuted }}>Total Users</p>
                            <h3 className="mb-0 fw-bold" style={{ color: colors.text }}>{stats.totalUsers}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-warning bg-opacity-10 rounded p-3">
                              <i className="bi bi-shield-check text-warning fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small" style={{ color: colors.textMuted }}>Admin Users</p>
                            <h3 className="mb-0 fw-bold" style={{ color: colors.text }}>{stats.adminUsers}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-success bg-opacity-10 rounded p-3">
                              <i className="bi bi-person-check text-success fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small" style={{ color: colors.textMuted }}>Regular Users</p>
                            <h3 className="mb-0 fw-bold" style={{ color: colors.text }}>{stats.regularUsers}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-info bg-opacity-10 rounded p-3">
                              <i className="bi bi-person-plus text-info fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small" style={{ color: colors.textMuted }}>Recent (7d)</p>
                            <h3 className="mb-0 fw-bold" style={{ color: colors.text }}>{stats.recentUsers}</h3>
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
                  <Card className="border-0 shadow-sm" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                    <Card.Body>
                      <h5 className="card-title mb-3" style={{ color: colors.text }}>
                        <i className="bi bi-heart-pulse me-2"></i>
                        System Health
                      </h5>
                      <Row>
                        <Col md={3}>
                          <p className="mb-2" style={{ color: colors.text }}>
                            <strong>Status:</strong>{' '}
                            <Badge bg="success">{systemHealth.status}</Badge>
                          </p>
                        </Col>
                        <Col md={3}>
                          <p className="mb-2" style={{ color: colors.text }}>
                            <strong>Uptime:</strong> {formatUptime(systemHealth.uptime)}
                          </p>
                        </Col>
                        <Col md={3}>
                          <p className="mb-2" style={{ color: colors.text }}>
                            <strong>Memory Used:</strong> {systemHealth.memory.heapUsed}
                          </p>
                        </Col>
                        <Col md={3}>
                          <p className="mb-2" style={{ color: colors.text }}>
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
                <h4 className="mb-3" style={{ color: colors.text }}>User Management</h4>
              </Col>
            </Row>
            <Row>
              <Col>
                <Card className="border-0 shadow-sm" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                  <Card.Body className="p-0">
                    <div className="table-responsive" style={{ backgroundColor: colors.cardBackground }}>
                        <Table hover className="mb-0" style={{ backgroundColor: colors.cardBackground, color: colors.text }}>
                        <thead className="table-light" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                          <tr>
                            <th style={{ color: colors.text, backgroundColor: colors.cardBackground, borderColor: colors.border }}>Username</th>
                            <th style={{ color: colors.text, backgroundColor: colors.cardBackground, borderColor: colors.border }}>Email</th>
                            <th style={{ color: colors.text, backgroundColor: colors.cardBackground, borderColor: colors.border }}>Role</th>
                            <th style={{ color: colors.text, backgroundColor: colors.cardBackground, borderColor: colors.border }}>Status</th>
                            <th style={{ color: colors.text, backgroundColor: colors.cardBackground, borderColor: colors.border }}>Favorites</th>
                            <th style={{ color: colors.text, backgroundColor: colors.cardBackground, borderColor: colors.border }}>Created</th>
                            <th className="text-end" style={{ color: colors.text, backgroundColor: colors.cardBackground, borderColor: colors.border }}>Actions</th>
                          </tr>
                        </thead>
                        <tbody style={{ backgroundColor: colors.cardBackground }}>
                          {users.map(u => (
                            <tr key={u._id} style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                              <td className="align-middle" style={{ color: colors.text }}>
                                <i className="bi bi-person-circle me-2 text-muted" style={{ color: colors.textMuted }}></i>
                                {u.username}
                              </td>
                              <td className="align-middle" style={{ color: colors.text }}>{u.email}</td>
                              <td className="align-middle">
                                <Badge bg={u.isAdmin ? 'warning' : 'secondary'}>
                                  {u.isAdmin ? 'Admin' : 'User'}
                                </Badge>
                              </td>
                              <td className="align-middle">
                                {userStatus[u._id] === 'deleting' && (
                                  <Badge bg="danger" className="d-flex align-items-center" style={{ width: 'fit-content' }}>
                                    <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                                    Deleting...
                                  </Badge>
                                )}
                                {userStatus[u._id] === 'making-admin' && (
                                  <Badge bg="primary" className="d-flex align-items-center" style={{ width: 'fit-content' }}>
                                    <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                                    Making Admin...
                                  </Badge>
                                )}
                                {userStatus[u._id] === 'removing-admin' && (
                                  <Badge bg="info" className="d-flex align-items-center" style={{ width: 'fit-content' }}>
                                    <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                                    Removing Admin...
                                  </Badge>
                                )}
                                {!userStatus[u._id] && (
                                  <Badge bg="success">Active</Badge>
                                )}
                              </td>
                              <td className="align-middle" style={{ color: colors.text }}>{u.favorites?.length || 0}</td>
                              <td className="align-middle" style={{ color: colors.text }}>
                                {new Date(u.createdAt).toLocaleDateString()}
                              </td>
                              <td className="align-middle text-end">
                                <Button 
                                  variant="outline-primary"
                                  size="sm"
                                  className="me-2"
                                  onClick={() => handleToggleAdmin(u._id, u.isAdmin)}
                                  disabled={u._id === user._id || u._id === user.id || !!userStatus[u._id]}
                                >
                                  <i className="bi bi-shield-check me-1"></i>
                                  {u.isAdmin ? 'Remove Admin' : 'Make Admin'}
                                </Button>
                                <Button 
                                  variant="outline-danger"
                                  size="sm"
                                  onClick={() => handleDeleteUser(u._id)}
                                  disabled={u._id === user._id || u._id === user.id || !!userStatus[u._id]}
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
                <h4 className="mb-3" style={{ color: colors.text }}>API Usage & Performance</h4>
              </Col>
            </Row>
            
            {apiUsage && (
              <>
                <Row className="g-3 mb-4">
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-primary bg-opacity-10 rounded p-3">
                              <i className="bi bi-globe text-primary fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small" style={{ color: colors.textMuted }}>Total Requests</p>
                            <h3 className="mb-0 fw-bold" style={{ color: colors.text }}>{apiUsage.totalRequests}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-info bg-opacity-10 rounded p-3">
                              <i className="bi bi-calendar-check text-info fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small" style={{ color: colors.textMuted }}>Requests Today</p>
                            <h3 className="mb-0 fw-bold" style={{ color: colors.text }}>{apiUsage.requestsToday}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-success bg-opacity-10 rounded p-3">
                              <i className="bi bi-speedometer2 text-success fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small" style={{ color: colors.textMuted }}>Avg Response</p>
                            <h3 className="mb-0 fw-bold" style={{ color: colors.text }}>{apiUsage.averageResponseTime}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3}>
                    <Card className="h-100 border-0 shadow-sm" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <div className="flex-shrink-0">
                            <div className="bg-danger bg-opacity-10 rounded p-3">
                              <i className="bi bi-exclamation-triangle text-danger fs-4"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1 ms-3">
                            <p className="text-muted mb-1 small" style={{ color: colors.textMuted }}>Error Rate</p>
                            <h3 className="mb-0 fw-bold" style={{ color: colors.text }}>{apiUsage.errorRate}</h3>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                <Row className="mb-4">
                  <Col>
                    <Card className="border-0 shadow-sm" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                      <Card.Body>
                        <h5 className="card-title mb-3" style={{ color: colors.text }}>
                          <i className="bi bi-bar-chart-line me-2"></i>
                          Top API Endpoints
                        </h5>
                        <div className="table-responsive" style={{ backgroundColor: colors.cardBackground }}>
                          <Table hover className="mb-0" style={{ backgroundColor: colors.cardBackground, color: colors.text }}>
                            <thead className="table-light" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                              <tr>
                                <th style={{ color: colors.text, backgroundColor: colors.cardBackground, borderColor: colors.border }}>Endpoint</th>
                                <th className="text-end" style={{ color: colors.text, backgroundColor: colors.cardBackground, borderColor: colors.border }}>Requests</th>
                              </tr>
                            </thead>
                            <tbody style={{ backgroundColor: colors.cardBackground }}>
                              {apiUsage.topEndpoints.map((endpoint, idx) => (
                                <tr key={idx} style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                                <td style={{ color: colors.text }}>
                                  <code className="text-primary">{endpoint.endpoint}</code>
                                </td>
                                <td className="text-end" style={{ color: colors.text }}>
                                  <Badge bg="light" text="dark">{endpoint.count}</Badge>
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

            <Row>
              <Col>
                <Card className="border-0 shadow-sm" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
                  <Card.Body>
                    <h5 className="card-title mb-3" style={{ color: colors.text }}>
                      <i className="bi bi-shield-check me-2"></i>
                      Security & Reliability
                    </h5>
                    <ul className="list-unstyled mb-0">
                      <li className="mb-2" style={{ color: colors.text }}>
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        All user passwords are stored securely
                      </li>
                      <li className="mb-2" style={{ color: colors.text }}>
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        Admin access is properly restricted
                      </li>
                      <li className="mb-2" style={{ color: colors.text }}>
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        API endpoints are protected with authentication
                      </li>
                      <li className="mb-0" style={{ color: colors.text }}>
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
