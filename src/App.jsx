import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import { ThemeProvider } from './context/ThemeContext';
import AppRoutes from './routes/AppRoutes';
import Login from './pages/Login';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/900.css';
import '@fontsource/open-sans/400.css';
import '@fontsource/open-sans/500.css';
import '@fontsource/open-sans/600.css';
import './styles/globalStyles.css';

const PrivateRoutes = () => {
  const { isAuthenticated } = useAppContext();
  return isAuthenticated ? <AppRoutes /> : <Navigate to="/login" replace />;
};

const PublicRoute = () => {
  const { isAuthenticated } = useAppContext();
  return isAuthenticated ? <Navigate to="/" replace /> : <Login />;
};

const App = () => (
  <ThemeProvider>
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route path="/login" element={<PublicRoute />} />
          <Route path="/*" element={<PrivateRoutes />} />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
