import React, { useState, useEffect } from "react";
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
import "./Navbar.css";

const NavigationBar = ({ favoritesCount = 0 }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <Navbar 
      variant="dark" 
      expand="lg" 
      className={`modern-navbar ${scrolled ? 'scrolled' : ''}`}
      fixed="top"
    >
      <Container>
        {/* Brand */}
        <Navbar.Brand
          as={Link}
          to={user?.isAdmin ? "/admin" : "/"}
          className="d-flex align-items-center"
        >
          <i className="bi bi-graph-up-arrow brand-icon" />
          Stonks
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
                  <i className="bi bi-list-ul me-2" />
                  Stocks
                </Nav.Link>

                <Nav.Link
                  as={NavLink}
                  to="/favorites"
                  className="position-relative d-flex align-items-center"
                >
                  <i className="bi bi-star-fill me-2" />
                  Favorites
                  {favoritesCount > 0 && (
                    <Badge
                      pill
                      className="favorites-badge ms-2 position-absolute top-0 start-100 translate-middle"
                      style={{ fontSize: "0.65rem" }}
                    >
                      {favoritesCount}
                    </Badge>
                  )}
                </Nav.Link>
              </>
            )}
          </Nav>

          {/* Right actions */}
          <Nav className="align-items-center">
            {/* Theme Toggle */}
            <Button
              className="theme-toggle-btn me-2"
              onClick={toggleTheme}
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              <i className={`bi bi-${isDarkMode ? 'moon' : 'sun'}-fill theme-icon`}></i>
            </Button>

            {isAuthenticated ? (
              <Dropdown align="end">
                <Dropdown.Toggle
                  id="dropdown-basic"
                  className="user-dropdown-toggle"
                >
                  <i className="bi bi-person-circle me-2" />
                  {user?.name || "User"}
                </Dropdown.Toggle>

                <Dropdown.Menu className="modern-dropdown-menu">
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
                  className="navbar-auth-btn me-2"
                >
                  Login
                </Button>
                <Button 
                  as={Link} 
                  to="/register" 
                  className="navbar-auth-btn primary"
                >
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
