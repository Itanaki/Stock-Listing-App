import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { userAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Swal from 'sweetalert2';
import './Auth.css';

const SignIn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Display success message from registration
    if (location.state?.message) {
      setSuccessMessage(location.state.message);
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    setError(''); // Clear error on input change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      const { email, password } = formData;
      const response = await userAPI.login({ email, password });
      
      // Save user data and token to context and localStorage
      login(response.user, response.token);
      
      // Show success modal
      await Swal.fire({
        title: 'Welcome!',
        text: `Successfully signed in as ${response.user.name || response.user.email}`,
        icon: 'success',
        confirmButtonColor: '#3085d6',
        timer: 1500,
        showConfirmButton: false
      });
      
      // Redirect based on user role
      if (response.user.isAdmin) {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      Swal.fire({
        title: 'Login Failed',
        text: err.message || 'Login failed. Please try again.',
        icon: 'error',
        confirmButtonColor: '#3085d6'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid className="auth-container">
      {/* Theme Toggle Button */}
      <Button
        variant="outline-secondary"
        className="position-absolute top-0 end-0 m-3"
        onClick={toggleTheme}
        style={{ zIndex: 1000, width: '42px', height: '42px', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      >
        <i className={`bi bi-${isDarkMode ? 'moon' : 'sun'}-fill theme-icon`}></i>
      </Button>
      
      <Row className="min-vh-100">
        <Col md={6} className="auth-form-section d-flex align-items-center justify-content-center">
          <div className="auth-form-wrapper">
            <div className="text-center mb-4">
              <h1 className="display-4 fw-bold mb-0" style={{color: '#000'}}>Stonks</h1>
              <p className="text-muted small">Your Stock Trading Platform</p>
            </div>
            <h2 className="auth-title">Sign In</h2>
            <p className="auth-subtitle text-muted">Enter your email and password to Sign In.</p>

            {successMessage && <Alert variant="success">{successMessage}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="email">
                <Form.Label className="text-muted small">Your email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="auth-input"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="password">
                <Form.Label className="text-muted small">Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="auth-input"
                />
              </Form.Group>

              <Button type="submit" className="w-100 auth-button mb-3" disabled={loading}>
                {loading ? 'SIGNING IN...' : 'SIGN IN'}
              </Button>

              <div className="text-center">
                <span className="text-muted small">Not registered? </span>
                <Link to="/register" className="text-dark fw-bold small">
                  Create account
                </Link>
              </div>
            </Form>
          </div>
        </Col>

        <Col md={6} className="auth-image-section d-none d-md-block">
          <div className="auth-image-content">
            <img 
              src={`${process.env.PUBLIC_URL}/stocks-image-light.png`}
              alt="stonks"
              className="stonks-auth-image"
            />
            <div className="auth-pattern"></div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default SignIn;
