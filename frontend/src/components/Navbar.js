import React from "react";
import {
  Navbar,
  Container,
  Nav,
  Button,
  Badge,
  Dropdown,
} from "react-bootstrap";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const NavigationBar = ({ favoritesCount = 0 }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        {/* Brand */}
        <Navbar.Brand
          as={Link}
          to={user?.isAdmin ? "/admin" : "/"}
          className="fw-bold d-flex align-items-center"
        >
          <i className="bi bi-graph-up-arrow me-2" />
          stonks
        </Navbar.Brand>

        {/* Mobile toggler */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          {/* Left nav */}
          <Nav className="me-auto">
            {/* Hide Stocks and Favorites for admin users */}
            {!user?.isAdmin && (
              <>
                <Nav.Link
                  as={NavLink}
                  to="/"
                  end
                  className="d-flex align-items-center"
                >
                  <i className="bi bi-list-ul me-1" />
                  stonks
                </Nav.Link>

                <Nav.Link
                  as={NavLink}
                  to="/favorites"
                  className="position-relative d-flex align-items-center"
                >
                  <i className="bi bi-star-fill me-1" />
                  Favorites
                  {favoritesCount > 0 && (
                    <Badge
                      bg="warning"
                      text="dark"
                      pill
                      className="ms-1 position-absolute top-0 start-100 translate-middle"
                      style={{ fontSize: "0.65rem" }}
                    >
                      {favoritesCount}
                    </Badge>
                  )}
                </Nav.Link>
              </>
            )}
          </Nav>

          {/* If authenticated */}
          {/* Right actions */}
          <Nav>
            {/* Theme Toggle */}
            <Button
              variant="outline-light"
              className="me-2 d-flex align-items-center"
              onClick={toggleTheme}
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              <i className={`bi bi-${isDarkMode ? 'sun' : 'moon'}-fill`}></i>
            </Button>

            {isAuthenticated ? (
              <Dropdown align="end">
                {/* This toggle gets the upgraded dark styles from your CSS */}
                <Dropdown.Toggle
                  variant="outline-light"
                  id="dropdown-basic"
                  className="d-flex align-items-center"
                >
                  <i className="bi bi-person-circle me-2" />
                  {user?.name || "User"}
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  {/* Add Admin Dashboard Link for admin users */}
                  {user?.isAdmin && (
                    <>
                      <Dropdown.Item as={Link} to="/admin">
                        <i className="bi bi-shield-lock me-2" />
                        Admin Dashboard
                      </Dropdown.Item>
                      <Dropdown.Divider />
                    </>
                  )}
                  
                  {/* Profile Settings - only for regular users */}
                  {!user?.isAdmin && (
                    <>
                      <Dropdown.Item as={Link} to="/profile">
                        <i className="bi bi-person-gear me-2" />
                        Profile Settings
                      </Dropdown.Item>
                      <Dropdown.Divider />
                    </>
                  )}

                  <Dropdown.Item onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-2" />
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              // If not authenticated, show login/register buttons
              <>
                <Button
                  as={Link}
                  to="/signin"
                  variant="outline-light"
                  className="me-2"
                >
                  Login
                </Button>
                <Button as={Link} to="/register" variant="primary">
                  Register
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
