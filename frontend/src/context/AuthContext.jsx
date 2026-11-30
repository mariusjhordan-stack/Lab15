import { createContext, useContext, useEffect, useState } from 'react';
import {
  ACCESS_KEY,
  getAccessToken,
  isTokenValid,
  login as loginService,
  logout as logoutService,
} from '../services/authService';

const AuthContext = createContext(null);

/** Proveedor de estado de autenticación sincronizado entre pestañas. */
export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    isTokenValid(getAccessToken())
  );

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === ACCESS_KEY || event.key === null) {
        setIsAuthenticated(isTokenValid(getAccessToken()));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const login = async (username, password) => {
    await loginService(username, password);
    setIsAuthenticated(true);
  };

  const logout = () => {
    logoutService();
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
