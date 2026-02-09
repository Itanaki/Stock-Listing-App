import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { userAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const SignIn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    agreeToTerms: false,
    subscribeNewsletter: false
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
      
      // Save user data to context and localStorage
      login(response.user);
      
      // Redirect to home page
      navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialSignIn = (provider) => {
    console.log(`Sign in with ${provider}`);
  };

  return (
    <Container fluid className="auth-container">
      <Row className="min-vh-100">
        <Col md={6} className="auth-form-section d-flex align-items-center justify-content-center">
          <div className="auth-form-wrapper">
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

              <Form.Group className="mb-3" controlId="agreeToTerms">
                <Form.Check
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                  label={
                    <span className="small">
                      I agree the{' '}
                      <Link to="/terms" className="text-primary">
                        Terms and Conditions
                      </Link>
                    </span>
                  }
                  required
                />
              </Form.Group>

              <Button type="submit" className="w-100 auth-button mb-3" disabled={loading}>
                {loading ? 'SIGNING IN...' : 'SIGN IN'}
              </Button>

              <div className="d-flex justify-content-between align-items-center mb-3">
                <Form.Group className="mb-0" controlId="subscribeNewsletter">
                  <Form.Check
                    type="checkbox"
                    name="subscribeNewsletter"
                    checked={formData.subscribeNewsletter}
                    onChange={handleChange}
                    label={<span className="small text-muted">Subscribe me to newsletter</span>}
                  />
                </Form.Group>
                <Link to="/forgot-password" className="small text-danger">
                  Forgot Password
                </Link>
              </div>

              <div className="social-divider my-4"></div>

              <Button
                variant="outline-secondary"
                className="w-100 mb-2 social-button"
                onClick={() => handleSocialSignIn('Google')}
              >
                <i className="bi bi-google me-2"></i>
                SIGN IN WITH GOOGLE
              </Button>

              <Button
                variant="outline-secondary"
                className="w-100 mb-3 social-button"
                onClick={() => handleSocialSignIn('Twitter')}
              >
                <i className="bi bi-twitter-x me-2"></i>
                SIGN IN WITH TWITTER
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
            <div className="auth-pattern"></div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default SignIn;
