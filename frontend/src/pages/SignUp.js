import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { userAPI } from '../services/api';
import './Auth.css';

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    agreeToTerms: false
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
      await userAPI.register({ name, email, password });
      
      // Redirect to sign in page after successful registration
      navigate('/signin', { state: { message: 'Registration successful! Please sign in.' } });
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialSignIn = (provider) => {
    console.log(`Sign up with ${provider}`);
  };

  return (
    <Container fluid className="auth-container">
      <Row className="min-vh-100">
        <Col md={6} className="auth-image-section d-none d-md-block order-md-1">
          <div className="auth-image-content">
            <div className="auth-pattern"></div>
          </div>
        </Col>

        <Col md={6} className="auth-form-section d-flex align-items-center justify-content-center order-md-2">
          <div className="auth-form-wrapper">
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

              <Form.Group className="mb-4" controlId="agreeToTerms">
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
                {loading ? 'REGISTERING...' : 'REGISTER NOW'}
              </Button>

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
