import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import NavigationBar from './components/Navbar';
import LoginModal from './components/LoginModal';
import RegisterModal from './components/RegisterModal';
import StockListing from './components/StockListing';
import StockDetail from './components/StockDetail';
import Favorites from './components/Favorites';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [favorites, setFavorites] = useState(() => {
    // Initialize from localStorage
    const saved = localStorage.getItem('stockFavorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem('stockFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (symbol) => {
    setFavorites(prevFavorites => {
      if (prevFavorites.includes(symbol)) {
        return prevFavorites.filter(fav => fav !== symbol);
      } else {
        return [...prevFavorites, symbol];
      }
    });
  };

  return (
    <Router>
      <div className="App">
        <NavigationBar 
          onShowLogin={() => setShowLogin(true)}
          onShowRegister={() => setShowRegister(true)}
          favoritesCount={favorites.length}
        />
        
        <Routes>
          <Route path="/" element={<StockListing favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/stock/:symbol" element={<StockDetail favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/favorites" element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} />} />
        </Routes>

        <LoginModal 
          show={showLogin} 
          onHide={() => setShowLogin(false)} 
        />
        <RegisterModal 
          show={showRegister} 
          onHide={() => setShowRegister(false)} 
        />

        <footer className="bg-dark text-white text-center py-3 mt-5">
          <div className="container">
            <p className="mb-0">
              <small>
                © 2026 Stock Listing App | Powered by Twelve Data API
              </small>
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
