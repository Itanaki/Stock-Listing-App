import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import StockListing from './components/StockListing';
import StockDetail from './components/StockDetail';
import Favorites from './components/Favorites';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import { AuthProvider, useAuth } from './context/AuthContext';
import userAPI from './services/api';

function AppContent() {
  const { user, isAuthenticated } = useAuth();
  const [favorites, setFavorites] = useState([]);

  // Load favorites when user logs in
  useEffect(() => {
    if (isAuthenticated && user && user.id) {
      loadFavorites();
    } else {
      setFavorites([]);
    }
  }, [isAuthenticated, user]);

  const loadFavorites = async () => {
    try {
      const response = await userAPI.getFavorites(user.id);
      setFavorites(response.favorites || []);
    } catch (error) {
      console.error('Failed to load favorites:', error);
    }
  };

  const toggleFavorite = async (symbol) => {
    // Check if user is logged in
    if (!isAuthenticated || !user) {
      alert('Please log in to add favorites');
      return;
    }

    try {
      if (favorites.includes(symbol)) {
        // Remove favorite
        await userAPI.removeFavorite(user.id, symbol);
        setFavorites(prev => prev.filter(s => s !== symbol));
      } else {
        // Add favorite
        await userAPI.addFavorite(user.id, symbol);
        setFavorites(prev => [...prev, symbol]);
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
      alert('Failed to update favorite. Please try again.');
    }
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Auth routes without navbar */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/register" element={<SignUp />} />
          
          {/* Main app routes with navbar */}
          <Route path="/*" element={
            <>
              <Navbar />
              <Routes>
                <Route path="/" element={<StockListing favorites={favorites} toggleFavorite={toggleFavorite} />} />
                <Route path="/stock/:symbol" element={<StockDetail favorites={favorites} toggleFavorite={toggleFavorite} />} />
                <Route path="/favorites" element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} />} />
              </Routes>
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
