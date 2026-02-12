// src/components/FavoritesManager.jsx
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import userAPI from '../services/api';
import Swal from 'sweetalert2';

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
      Swal.fire({
        title: 'Login Required',
        text: 'Please log in to add favorites',
        icon: 'info',
        confirmButtonColor: '#3085d6'
      });
      return;
    }
    
    try {
      if (favorites.includes(symbol)) {
        // 4. CHANGE: Use user._id
        await userAPI.removeFavorite(user._id, symbol);
        setFavorites((prev) => prev.filter((s) => s !== symbol));
        Swal.fire({
          title: 'Removed!',
          text: `${symbol} removed from favorites`,
          icon: 'success',
          confirmButtonColor: '#3085d6',
          timer: 1500,
          showConfirmButton: false
        });
      } else {
        // 5. CHANGE: Use user._id
        await userAPI.addFavorite(user._id, symbol);
        setFavorites((prev) => [...prev, symbol]);
        Swal.fire({
          title: 'Added!',
          text: `${symbol} added to favorites`,
          icon: 'success',
          confirmButtonColor: '#3085d6',
          timer: 1500,
          showConfirmButton: false
        });
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to update favorite. Please try again.',
        icon: 'error',
        confirmButtonColor: '#3085d6'
      });
    }
  };

  return children({ favorites, toggleFavorite });
};

export default FavoritesManager;