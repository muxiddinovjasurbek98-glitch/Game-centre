import React, { useState, useEffect } from 'react';
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ErrorBoundary from './src/components/ErrorBoundary.tsx';
import Home from './src/pages/Home.tsx';
import Auth from './src/pages/Auth.tsx';
import Dashboard from './src/pages/Dashboard.tsx';
import Discover from './src/pages/Discover.tsx';
import Library from './src/pages/Library.tsx';
import NotFound from './src/pages/NotFound.tsx';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const storedAuth = localStorage.getItem('gamevault_auth');
    if (storedAuth) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleAuthSuccess = (email: string, password: string) => {
    localStorage.setItem('gamevault_auth', JSON.stringify({ email, timestamp: Date.now() }));
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('gamevault_auth');
    setIsAuthenticated(false);
  };

  return (
    <ErrorBoundary>
      <Theme appearance="inherit" radius="large" scaling="100%">
        <Router>
          <Routes>
            <Route
              path="/"
              element={<Home isAuthenticated={isAuthenticated} onLogout={handleLogout} />}
            />
            <Route
              path="/auth"
              element={
                <Auth
                  isAuthenticated={isAuthenticated}
                  onLogout={handleLogout}
                  onAuthSuccess={handleAuthSuccess}
                />
              }
            />
            <Route
              path="/dashboard"
              element={
                isAuthenticated ? (
                  <Dashboard isAuthenticated={isAuthenticated} onLogout={handleLogout} />
                ) : (
                  <Navigate to="/auth" replace />
                )
              }
            />
            <Route
              path="/discover"
              element={<Discover isAuthenticated={isAuthenticated} onLogout={handleLogout} />}
            />
            <Route
              path="/library"
              element={
                isAuthenticated ? (
                  <Library isAuthenticated={isAuthenticated} onLogout={handleLogout} />
                ) : (
                  <Navigate to="/auth" replace />
                )
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            newestOnTop
            closeOnClick
            pauseOnHover
            theme="light"
          />
        </Router>
      </Theme>
    </ErrorBoundary>
  );
};

export default App;