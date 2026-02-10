// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import StockListing from "./components/StockListing";
import StockDetail from "./components/StockDetail";
import Favorites from "./components/Favorites";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

import { AuthProvider } from "./context/AuthContext";
import FavoritesManager from "./components/FavoritesManager";

function AppContent() {
  return (
    <Router>
      <div className="App">
        {/* Use FavoritesManager to supply favorites + toggleFavorite */}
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
                    {/* Show count on the navbar if you want */}
                    <Navbar favoritesCount={favorites.length} />

                    {/* Nested routes rendered under the navbar */}
                    <Routes>
                      <Route
                        path="/"
                        element={
                          <StockListing
                            favorites={favorites}
                            toggleFavorite={toggleFavorite}
                          />
                        }
                      />
                      <Route
                        path="/stock/:symbol"
                        element={
                          <StockDetail
                            favorites={favorites}
                            toggleFavorite={toggleFavorite}
                          />
                        }
                      />
                      <Route
                        path="/favorites"
                        element={
                          <Favorites
                            favorites={favorites}
                            toggleFavorite={toggleFavorite}
                          />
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
      <AppContent />
    </AuthProvider>
  );
}
