import React, { useState, useEffect } from "react";
import { Container, Card, Form, Button, Row, Col, Alert, Modal, InputGroup } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import Swal from 'sweetalert2';

const Profile = () => {
  const { user, setUser } = useAuth();
  const { colors } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // Profile Form State
  const [formData, setFormData] = useState({ username: "", email: "" });
  
  // Password Modal State
  const [pwdData, setPwdData] = useState({ oldPassword: "", newPassword: "", confirmPassword: "" });

  useEffect(() => {
    if (user) {
      setFormData({ username: user.username || "", email: user.email || "" });
    }
  }, [user]);

  const isDataChanged = formData.username !== (user?.username || "") || formData.email !== (user?.email || "");

  const handleProfileSave = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/users/${user._id}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });
      const updatedUser = await response.json();
      if (response.ok) {
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setIsEditing(false);
        Swal.fire({
          title: 'Success!',
          text: 'Profile updated successfully!',
          icon: 'success',
          confirmButtonColor: '#3085d6'
        });
      }
    } catch (err) {
      Swal.fire({
        title: 'Error!',
        text: 'Error updating profile',
        icon: 'error',
        confirmButtonColor: '#3085d6'
      });
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (pwdData.newPassword !== pwdData.confirmPassword) {
      return Swal.fire({
        title: 'Error!',
        text: 'New passwords do not match!',
        icon: 'error',
        confirmButtonColor: '#3085d6'
      });
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/users/${user._id}/password`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          oldPassword: pwdData.oldPassword,
          newPassword: pwdData.newPassword
        }),
      });
      const result = await response.json();

      if (response.ok) {
        setShowModal(false);
        setPwdData({ oldPassword: "", newPassword: "", confirmPassword: "" });
        Swal.fire({
          title: 'Success!',
          text: 'Password changed successfully!',
          icon: 'success',
          confirmButtonColor: '#3085d6'
        });
      } else {
        Swal.fire({
          title: 'Error!',
          text: result.error,
          icon: 'error',
          confirmButtonColor: '#3085d6'
        });
      }
    } catch (err) {
      Swal.fire({
        title: 'Error!',
        text: 'Error changing password',
        icon: 'error',
        confirmButtonColor: '#3085d6'
      });
    }
  };

  const getInitials = (username) => {
    return username ? username.substring(0, 2).toUpperCase() : "U";
  };

  return (
    <Container fluid className="py-4" style={{ backgroundColor: colors.background, minHeight: '100vh' }}>
      <Container className="py-4">
        <Row className="justify-content-center">
          <Col lg={8} xl={7}>
            {/* Page Header */}
            <div className="mb-4">
              <h2 className="fw-bold mb-1" style={{ color: colors.text }}>My Profile</h2>
              <p className="text-muted" style={{ color: colors.textMuted }}>Manage your account information and settings</p>
            </div>

            {message.text && (
              <Alert 
                variant={message.type} 
                dismissible 
                onClose={() => setMessage({ type: "", text: "" })}
                className="shadow-sm border-0"
              >
                <i className={`bi bi-${message.type === 'success' ? 'check-circle' : 'exclamation-circle'} me-2`}></i>
                {message.text}
              </Alert>
            )}

            {/* Profile Card */}
            <Card className="shadow-sm border-0 mb-4" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
              <Card.Body className="p-4">
                {/* Profile Header with Avatar */}
                <div className="d-flex align-items-center mb-4 pb-4 border-bottom" style={{ borderColor: colors.border }}>
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center me-3"
                    style={{
                      width: '80px',
                      height: '80px',
                      backgroundColor: colors.isDarkMode ? '#2a3f5f' : '#e7f3ff',
                      fontSize: '1.75rem',
                      fontWeight: '600',
                      color: '#0d6efd'
                    }}
                  >
                    {getInitials(user?.username)}
                  </div>
                  <div className="flex-grow-1">
                    <h4 className="mb-1 fw-bold" style={{ color: colors.text }}>{user?.username}</h4>
                    <p className="text-muted mb-0" style={{ color: colors.textMuted }}>
                      <i className="bi bi-envelope me-2"></i>
                      {user?.email}
                    </p>
                  </div>
                  {!isEditing && (
                    <Button 
                      variant="outline-primary" 
                      onClick={() => setIsEditing(true)}
                      className="rounded-pill px-3"
                    >
                      <i className="bi bi-pencil me-2"></i>
                      Edit Profile
                    </Button>
                  )}
                </div>

                {/* Profile Form */}
                <Form onSubmit={handleProfileSave}>
                  <h6 className="fw-bold mb-3 text-uppercase text-muted" style={{ fontSize: '0.85rem', color: colors.textMuted }}>
                    <i className="bi bi-person-circle me-2"></i>
                    Account Information
                  </h6>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-500 small" style={{ color: colors.text }}>Username</Form.Label>
                        <InputGroup>
                          <InputGroup.Text style={{ backgroundColor: colors.cardBackground, borderColor: colors.border, color: colors.text }}>
                            <i className="bi bi-person"></i>
                          </InputGroup.Text>
                          <Form.Control 
                            name="username" 
                            value={formData.username} 
                            onChange={(e) => setFormData({...formData, username: e.target.value})}
                            disabled={!isEditing}
                            style={{ 
                              backgroundColor: !isEditing ? colors.background : colors.cardBackground,
                              color: colors.text,
                              borderColor: colors.border
                            }}
                            placeholder="Enter username"
                          />
                        </InputGroup>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-500 small" style={{ color: colors.text }}>Email Address</Form.Label>
                        <InputGroup>
                          <InputGroup.Text style={{ backgroundColor: colors.cardBackground, borderColor: colors.border, color: colors.text }}>
                            <i className="bi bi-envelope"></i>
                          </InputGroup.Text>
                          <Form.Control 
                            name="email" 
                            type="email"
                            value={formData.email} 
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            disabled={!isEditing}
                            style={{ 
                              backgroundColor: !isEditing ? colors.background : colors.cardBackground,
                              color: colors.text,
                              borderColor: colors.border
                            }}
                            placeholder="Enter email"
                          />
                        </InputGroup>
                      </Form.Group>
                    </Col>
                  </Row>

                  {isEditing && (
                    <div className="d-flex gap-2 mt-4 pt-3 border-top" style={{ borderColor: colors.border }}>
                      <Button 
                        variant="primary" 
                        type="submit" 
                        disabled={!isDataChanged}
                        className="px-4"
                      >
                        <i className="bi bi-check-lg me-2"></i>
                        Save Changes
                      </Button>
                      <Button 
                        variant="outline-secondary" 
                        onClick={() => {
                          setIsEditing(false);
                          setFormData({ username: user?.username || "", email: user?.email || "" });
                        }}
                        className="px-4"
                      >
                        <i className="bi bi-x-lg me-2"></i>
                        Cancel
                      </Button>
                    </div>
                  )}
                </Form>
              </Card.Body>
            </Card>

            {/* Security Card */}
            <Card className="shadow-sm border-0" style={{ backgroundColor: colors.cardBackground, borderColor: colors.border }}>
              <Card.Body className="p-4">
                <h6 className="fw-bold mb-3 text-uppercase text-muted" style={{ fontSize: '0.85rem', color: colors.textMuted }}>
                  <i className="bi bi-shield-lock me-2"></i>
                  Security Settings
                </h6>
                <div className="d-flex justify-content-between align-items-center p-3 rounded" style={{ backgroundColor: colors.background }}>
                  <div>
                    <h6 className="mb-1 fw-bold" style={{ color: colors.text }}>Password</h6>
                    <p className="text-muted mb-0 small" style={{ color: colors.textMuted }}>Update your password to keep your account secure</p>
                  </div>
                  <Button 
                    variant="outline-primary" 
                    onClick={() => setShowModal(true)}
                    className="rounded-pill px-3"
                  >
                    <i className="bi bi-key me-2"></i>
                    Change Password
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Enhanced Password Change Modal */}
      <Modal 
        show={showModal} 
        onHide={() => setShowModal(false)} 
        centered
        className="profile-modal"
        contentClassName={colors.isDarkMode ? 'bg-dark text-light' : ''}
      >
        <Modal.Header closeButton className="border-0 pb-0" style={{ backgroundColor: colors.cardBackground, color: colors.text }}>
          <Modal.Title className="fw-bold" style={{ color: colors.text }}>
            <i className="bi bi-shield-lock me-2 text-primary"></i>
            Change Password
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handlePasswordChange}>
          <Modal.Body className="px-4 pb-4" style={{ backgroundColor: colors.cardBackground }}>
            <p className="text-muted small mb-4" style={{ color: colors.textMuted }}>
              Please enter your current password and choose a new secure password.
            </p>
            
            <Form.Group className="mb-3">
              <Form.Label className="fw-500 small" style={{ color: colors.text }}>Current Password</Form.Label>
              <InputGroup>
                <InputGroup.Text style={{ backgroundColor: colors.cardBackground, borderColor: colors.border, color: colors.text }}>
                  <i className="bi bi-lock"></i>
                </InputGroup.Text>
                <Form.Control 
                  type="password" 
                  required 
                  placeholder="Enter current password"
                  onChange={(e) => setPwdData({...pwdData, oldPassword: e.target.value})}
                  value={pwdData.oldPassword}
                  style={{ backgroundColor: colors.cardBackground, color: colors.text, borderColor: colors.border }}
                />
              </InputGroup>
            </Form.Group>

            <div className="border-top my-4" style={{ borderColor: colors.border }}></div>

            <Form.Group className="mb-3">
              <Form.Label className="fw-500 small" style={{ color: colors.text }}>New Password</Form.Label>
              <InputGroup>
                <InputGroup.Text style={{ backgroundColor: colors.cardBackground, borderColor: colors.border, color: colors.text }}>
                  <i className="bi bi-key"></i>
                </InputGroup.Text>
                <Form.Control 
                  type="password" 
                  required 
                  placeholder="Enter new password"
                  onChange={(e) => setPwdData({...pwdData, newPassword: e.target.value})}
                  value={pwdData.newPassword}
                  style={{ backgroundColor: colors.cardBackground, color: colors.text, borderColor: colors.border }}
                />
              </InputGroup>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-500 small" style={{ color: colors.text }}>Confirm New Password</Form.Label>
              <InputGroup>
                <InputGroup.Text style={{ backgroundColor: colors.cardBackground, borderColor: colors.border, color: colors.text }}>
                  <i className="bi bi-check-circle"></i>
                </InputGroup.Text>
                <Form.Control 
                  type="password" 
                  required 
                  placeholder="Confirm new password"
                  onChange={(e) => setPwdData({...pwdData, confirmPassword: e.target.value})}
                  value={pwdData.confirmPassword}
                  style={{ backgroundColor: colors.cardBackground, color: colors.text, borderColor: colors.border }}
                />
              </InputGroup>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer className="border-0 px-4 pb-4 pt-0" style={{ backgroundColor: colors.cardBackground }}>
            <Button 
              variant="outline-secondary" 
              onClick={() => {
                setShowModal(false);
                setPwdData({ oldPassword: "", newPassword: "", confirmPassword: "" });
              }}
              className="px-4"
            >
              Cancel
            </Button>
            <Button 
              variant="primary" 
              type="submit"
              className="px-4"
            >
              <i className="bi bi-check-lg me-2"></i>
              Update Password
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default Profile;