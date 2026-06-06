import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { io } from 'socket.io-client';

// Layout
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Pages
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Fields from './pages/Fields';
import Irrigation from './pages/Irrigation';
import Settings from './pages/Settings';

// CSS
import './index.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Default false for real app, let's make it true for easy demo if needed, but let's keep it proper.
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // Check auth
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }

    // Init Theme
    const applyTheme = () => {
      const savedTheme = localStorage.getItem('theme') || 'Dark';
      if (savedTheme === 'Light') {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    };
    applyTheme();

    window.addEventListener('themeChanged', applyTheme);

    // Init socket
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);

    return () => {
      newSocket.close();
      window.removeEventListener('themeChanged', applyTheme);
    };
  }, []);

  // Simple Private Route
  const PrivateRoute = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/login" />;
  };

  return (
    <Router>
      <div className="app-container">
        {isAuthenticated && <Sidebar />}
        <div className="main-content" style={{ padding: isAuthenticated ? '2rem' : '0' }}>
          {isAuthenticated && <Header />}
          <Routes>
            <Route 
              path="/login" 
              element={<Login setAuth={setIsAuthenticated} />} 
            />
            <Route 
              path="/" 
              element={
                <PrivateRoute>
                  <Dashboard socket={socket} />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/fields" 
              element={
                <PrivateRoute>
                  <Fields />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/irrigation" 
              element={
                <PrivateRoute>
                  <Irrigation />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/settings" 
              element={
                <PrivateRoute>
                  <Settings />
                </PrivateRoute>
              } 
            />
            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
