import React from 'react';
import { Navbar, Container, Nav, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const NavigationBar = ({ onShowLogin, onShowRegister, favoritesCount = 0 }) => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          <i className="bi bi-graph-up-arrow me-2"></i>
          Stock Listing App
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              <i className="bi bi-list-ul me-1"></i>
              Stocks
            </Nav.Link>
            <Nav.Link as={Link} to="/favorites" className="position-relative">
              <i className="bi bi-star-fill me-1"></i>
              Favorites
              {favoritesCount > 0 && (
                <Badge 
                  bg="warning" 
                  text="dark" 
                  pill 
                  className="ms-1 position-absolute top-0 start-100 translate-middle"
                  style={{ fontSize: '0.65rem' }}
                >
                  {favoritesCount}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
          <Nav>
            <Button 
              variant="outline-light" 
              className="me-2" 
              onClick={onShowLogin}
            >
              Login
            </Button>
            <Button 
              variant="primary" 
              onClick={onShowRegister}
            >
              Register
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
