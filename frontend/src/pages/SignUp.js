import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { userAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Swal from 'sweetalert2';
import './Auth.css';
import { validateAll, isValid, validateName, validateEmail, validatePassword } from '../utils/validator';

const SignUp = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  // NEW: field errors + touched (logic only; no style changes)
  const [fieldErrors, setFieldErrors] = useState({ name: '', email: '', password: '' });
  const [touched, setTouched] = useState({ name: false, email: false, password: false });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // normalize input values without changing styles
    let next = value;
    if (name === 'name') next = next.replace(/\s{2,}/g, ' ');
    if (name === 'email') next = next.trimStart().toLowerCase();

    setFormData(prev => ({ ...prev, [name]: next }));
    setError('');

    // live-validate only the edited field
    let msg = '';
    if (name === 'name') msg = validateName(next);
    if (name === 'email') msg = validateEmail(next);
    if (name === 'password') msg = validatePassword(next, { name: formData.name, email: formData.email });
    setFieldErrors(prev => ({ ...prev, [name]: msg }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));

    let msg = '';
    if (name === 'name') msg = validateName(formData.name);
    if (name === 'email') msg = validateEmail(formData.email);
    if (name === 'password') msg = validatePassword(formData.password, { name: formData.name, email: formData.email });
    setFieldErrors(prev => ({ ...prev, [name]: msg }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // validate all before submit
    const allErrors = validateAll(formData);
    setFieldErrors(allErrors);
    setTouched({ name: true, email: true, password: true });

    if (!isValid(allErrors)) return;

    setLoading(true);
    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password
      };
      const response = await userAPI.register(payload);

      login(response.user, response.token);
      
      // Show success modal
      await Swal.fire({
        title: 'Congratulations!',
        text: 'Your account has been created successfully!',
        icon: 'success',
        confirmButtonColor: '#3085d6',
        timer: 2000,
        showConfirmButton: false
      });
      
      navigate(response.user.isAdmin ? '/admin' : '/');
    } catch (err) {
      Swal.fire({
        title: 'Registration Failed',
        text: err?.message || 'Registration failed. Please try again.',
        icon: 'error',
        confirmButtonColor: '#3085d6'
      });
      if (err?.code === 'EMAIL_TAKEN') {
        setFieldErrors(prev => ({ ...prev, email: 'This email is already registered.' }));
        setTouched(prev => ({ ...prev, email: true }));
      }
    } finally {
      setLoading(false);
    }
  };

  const submitDisabled =
    loading ||
    !formData.name ||
    !formData.email ||
    !formData.password ||
    !isValid(fieldErrors);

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
        <Col md={6} className="auth-image-section d-none d-md-block order-md-1">
          <div className="auth-image-content">
            <img
              src={`${process.env.PUBLIC_URL}/stocks-image-light.png`}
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

            <Form noValidate onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="name">
                <Form.Label className="text-muted small">Your name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  className="auth-input"
                  isInvalid={touched.name && !!fieldErrors.name}
                />
                <Form.Control.Feedback type="invalid">
                  {touched.name ? fieldErrors.name : ''}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Label className="text-muted small">Your email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  className="auth-input"
                  isInvalid={touched.email && !!fieldErrors.email}
                />
                <Form.Control.Feedback type="invalid">
                  {touched.email ? fieldErrors.email : ''}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="password">
                <Form.Label className="text-muted small">Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  className="auth-input"
                  isInvalid={touched.password && !!fieldErrors.password}
                />
                <Form.Control.Feedback type="invalid">
                  {touched.password ? fieldErrors.password : ''}
                </Form.Control.Feedback>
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