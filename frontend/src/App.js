// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Profile from "./components/Profile";
import Navbar from "./components/Navbar";
import StockListing from "./components/StockListing";
import StockDetail from "./components/StockDetail";
import Favorites from "./components/Favorites";
import AdminDashboard from "./components/AdminDashboard";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import { UserOnlyRoute, AdminOnlyRoute } from "./components/ProtectedRoute";

import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import FavoritesManager from "./components/FavoritesManager";

function AppContent() {
  return (
    <Router>
      <div className="App">
        <FavoritesManager>
          {({ favorites, toggleFavorite }) => (
            <Routes>
              {/* Auth routes without navbar */}
              <Route path="/signin" element={<SignIn />} />
              <Route path="/register" element={<SignUp />} />

              {/* Main app routes with navbar */}
              <Route
                path="/*"
                element={
                  <>
                    <Navbar favoritesCount={favorites.length} />
                    <Routes>
                      <Route
                        path="/"
                        element={
                          <UserOnlyRoute>
                            <StockListing favorites={favorites} toggleFavorite={toggleFavorite} />
                          </UserOnlyRoute>
                        }
                      />
                      <Route
                        path="/stock/:symbol"
                        element={
                          <UserOnlyRoute>
                            <StockDetail favorites={favorites} toggleFavorite={toggleFavorite} />
                          </UserOnlyRoute>
                        }
                      />
                      <Route
                        path="/favorites"
                        element={
                          <UserOnlyRoute>
                            <Favorites favorites={favorites} toggleFavorite={toggleFavorite} />
                          </UserOnlyRoute>
                        }
                      />
                      
                      {/* 2. Add the Profile Route here */}
                      <Route 
                        path="/profile" 
                        element={
                          <UserOnlyRoute>
                            <Profile />
                          </UserOnlyRoute>
                        } 
                      />
                      
                      {/* Admin Dashboard Route */}
                      <Route 
                        path="/admin" 
                        element={
                          <AdminOnlyRoute>
                            <AdminDashboard />
                          </AdminOnlyRoute>
                        } 
                      />
                      
                    </Routes>
                  </>
                }
              />
            </Routes>
          )}
        </FavoritesManager>
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </AuthProvider>
  );
}
