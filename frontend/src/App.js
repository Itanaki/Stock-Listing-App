import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import StockListing from './components/StockListing';
import StockDetail from './components/StockDetail';
import Favorites from './components/Favorites';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import { AuthProvider } from './context/AuthContext';

function App() {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (symbol) => {
    setFavorites(prev => 
      prev.includes(symbol) 
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    );
  };

  return (
    <AuthProvider>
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
    </AuthProvider>
  );
}

export default App;
