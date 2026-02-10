// src/components/FavoritesManager.jsx
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import userAPI from '../services/api';

const FavoritesManager = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [favorites, setFavorites] = useState([]);

  // 1. CHANGE: Use user?._id instead of user?.id
  useEffect(() => {
    if (isAuthenticated && user?._id) { 
      loadFavorites();
    } else {
      setFavorites([]);
    }
  }, [isAuthenticated, user?._id]);

  const loadFavorites = async () => {
    try {
      // 2. CHANGE: Use user._id
      const response = await userAPI.getFavorites(user._id);
      setFavorites(response.favorites || []);
    } catch (error) {
      console.error('Failed to load favorites:', error);
    }
  };

  const toggleFavorite = async (symbol) => {
    if (!isAuthenticated || !user?._id) { // 3. CHANGE: Use user._id
      alert('Please log in to add favorites');
      return;
    }
    
    try {
      if (favorites.includes(symbol)) {
        // 4. CHANGE: Use user._id
        await userAPI.removeFavorite(user._id, symbol);
        setFavorites((prev) => prev.filter((s) => s !== symbol));
      } else {
        // 5. CHANGE: Use user._id
        await userAPI.addFavorite(user._id, symbol);
        setFavorites((prev) => [...prev, symbol]);
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
      alert('Failed to update favorite. Please try again.');
    }
  };

  return children({ favorites, toggleFavorite });
};

export default FavoritesManager;