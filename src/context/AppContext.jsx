import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import authService from '../services/authService';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [pageTitle, setPageTitle] = useState('Accueil');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // Restaurer la session au chargement
  useEffect(() => {
    const session = authService.getStoredSession();
    if (session) {
      setUser(session.user);
      setIsAuthenticated(true);
    }
  }, []);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  const login = useCallback(async (credentials) => {
    const { user: loggedUser, token } = await authService.login(credentials.email, credentials.password);
    authService.saveSession(loggedUser, token);
    setUser(loggedUser);
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback(() => {
    authService.clearSession();
    setUser(null);
    setIsAuthenticated(false);
    setPageTitle('Accueil');
  }, []);

  return (
    <AppContext.Provider
      value={{
        sidebarOpen, toggleSidebar,
        pageTitle, setPageTitle,
        isAuthenticated, user,
        login, logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
};
