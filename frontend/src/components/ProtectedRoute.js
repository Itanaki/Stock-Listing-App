import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Component to prevent admin users from accessing regular user routes
export const UserOnlyRoute = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }
  
  // Redirect admins to their dashboard
  if (user?.isAdmin) {
    return <Navigate to="/admin" replace />;
  }
  
  return children;
};

// Component to ensure only admins can access admin routes
export const AdminOnlyRoute = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }
  
  // Redirect non-admins to home
  if (!user?.isAdmin) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};
