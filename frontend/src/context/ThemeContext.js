import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check localStorage for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark';
  });

  useEffect(() => {
    // Update localStorage when theme changes
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    
    // Update body class for global styling
    document.body.className = isDarkMode ? 'dark-mode' : 'light-mode';
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const theme = {
    isDarkMode,
    toggleTheme,
    colors: {
      // Background colors
      background: isDarkMode ? '#121212' : '#f8f9fa',
      cardBackground: isDarkMode ? '#1e1e1e' : '#ffffff',
      chartBackground: isDarkMode ? '#1a1a1a' : '#ffffff',
      
      // Text colors
      text: isDarkMode ? '#ffffff' : '#212529',
      textMuted: isDarkMode ? '#adb5bd' : '#6c757d',
      
      // Border colors
      border: isDarkMode ? '#333' : '#dee2e6',
      
      // Grid colors
      grid: isDarkMode ? '#333' : '#e0e0e0',
      
      // Navbar
      navbarBg: isDarkMode ? '#1e1e1e' : '#212529',
      navbarText: '#ffffff',
      
      // Chart colors
      chartAxis: isDarkMode ? '#999' : '#666',
      chartTooltipBg: isDarkMode ? '#2a2a2a' : '#fff',
      chartTooltipBorder: isDarkMode ? '#444' : '#ccc',
      chartTooltipText: isDarkMode ? '#fff' : '#000',
    }
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};
