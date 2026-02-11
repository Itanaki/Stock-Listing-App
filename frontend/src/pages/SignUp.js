import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { userAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './Auth.css';

const SignUp = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
    setLoading(true);

    try {
      const { name, email, password } = formData;
      const response = await userAPI.register({ name, email, password });
      
      // Automatically log in the user after successful registration
      login(response.user, response.token);
      
      // Redirect to home page
      if (response.user.isAdmin) {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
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
        style={{ zIndex: 1000 }}
        title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      >
        <i className={`bi bi-${isDarkMode ? 'sun' : 'moon'}-fill`}></i>
      </Button>
      
      <Row className="min-vh-100">
        <Col md={6} className="auth-image-section d-none d-md-block order-md-1">
          <div className="auth-image-content">
            <img 
              src={`${process.env.PUBLIC_URL}/stonks-image.jpg`}
              alt="stonks"
              className="stonks-auth-image"
            />
            <div className="auth-pattern"></div>
          </div>
        </Col>

        <Col md={6} className="auth-form-section d-flex align-items-center justify-content-center order-md-2">
          <div className="auth-form-wrapper">
            <div className="text-center mb-4">
              <h1 className="display-4 fw-bold mb-0" style={{color: '#000'}}>Stonks</h1>
              <p className="text-muted small">Your Stock Trading Platform</p>
            </div>
            <h2 className="auth-title">Join Us Today</h2>
            <p className="auth-subtitle text-muted">Enter your email and password to register.</p>

            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="name">
                <Form.Label className="text-muted small">Your name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="auth-input"
                />
              </Form.Group>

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
                {loading ? 'REGISTERING...' : 'REGISTER NOW'}
              </Button>

              <div className="text-center">
                <span className="text-muted small">Already have an account? </span>
                <Link to="/signin" className="text-dark fw-bold small">
                  Sign in
                </Link>
              </div>
            </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default SignUp;
