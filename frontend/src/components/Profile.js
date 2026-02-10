import React, { useState, useEffect } from "react";
import { Container, Card, Form, Button, Row, Col, Alert, Modal } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, setUser } = useAuth();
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
      const response = await fetch(`http://localhost:5000/api/users/${user._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const updatedUser = await response.json();
      if (response.ok) {
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setIsEditing(false);
        setMessage({ type: "success", text: "Profile updated!" });
      }
    } catch (err) { setMessage({ type: "danger", text: "Error updating profile" }); }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (pwdData.newPassword !== pwdData.confirmPassword) {
      return alert("New passwords do not match!");
    }

    try {
      const response = await fetch(`http://localhost:5000/api/users/${user._id}/password`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          oldPassword: pwdData.oldPassword,
          newPassword: pwdData.newPassword
        }),
      });
      const result = await response.json();

      if (response.ok) {
        setShowModal(false);
        setPwdData({ oldPassword: "", newPassword: "", confirmPassword: "" });
        setMessage({ type: "success", text: "Password changed successfully!" });
      } else {
        alert(result.error);
      }
    } catch (err) { alert("Error changing password"); }
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={6}>
          {message.text && <Alert variant={message.type}>{message.text}</Alert>}
          <Card className="shadow-sm border-0">
            <Card.Body className="p-4">
              <h2 className="mb-4 fw-bold">User Profile</h2>
              <Form onSubmit={handleProfileSave}>
                <Form.Group className="mb-3">
                  <Form.Label>Username</Form.Label>
                  <Form.Control 
                    name="username" 
                    value={formData.username} 
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    disabled={!isEditing}
                    style={{ backgroundColor: !isEditing ? "#e9ecef" : "#fff" }}
                  />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Email</Form.Label>
                  <Form.Control 
                    name="email" 
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    disabled={!isEditing}
                    style={{ backgroundColor: !isEditing ? "#e9ecef" : "#fff" }}
                  />
                </Form.Group>

                <div className="d-flex justify-content-between">
                  <div>
                    {!isEditing ? (
                      <Button variant="primary" onClick={() => setIsEditing(true)}>Edit Profile</Button>
                    ) : (
                      <>
                        <Button variant="success" type="submit" disabled={!isDataChanged} className="me-2">Save</Button>
                        <Button variant="secondary" onClick={() => setIsEditing(false)}>Cancel</Button>
                      </>
                    )}
                  </div>
                  <Button variant="outline-danger" onClick={() => setShowModal(true)}>Change Password</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Password Change Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Change Password</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handlePasswordChange}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Current Password</Form.Label>
              <Form.Control 
                type="password" 
                required 
                onChange={(e) => setPwdData({...pwdData, oldPassword: e.target.value})}
              />
            </Form.Group>
            <hr />
            <Form.Group className="mb-3">
              <Form.Label>New Password</Form.Label>
              <Form.Control 
                type="password" 
                required 
                onChange={(e) => setPwdData({...pwdData, newPassword: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Confirm New Password</Form.Label>
              <Form.Control 
                type="password" 
                required 
                onChange={(e) => setPwdData({...pwdData, confirmPassword: e.target.value})}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
            <Button variant="primary" type="submit">Update Password</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default Profile;