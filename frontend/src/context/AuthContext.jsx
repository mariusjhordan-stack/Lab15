import { createContext, useContext, useCallback, useEffect, useMemo, useState } from 'react'
import { isTokenValid, login as requestLogin, logout as clearTokens } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => isTokenValid(localStorage.getItem('access_token') ?? ''))

  const login = useCallback(async (usuario, contraseña) => {
    await requestLogin(usuario, contraseña)
    setIsAuthenticated(true)
  }, [])

  const logout = useCallback(() => {
    clearTokens()
    setIsAuthenticated(false)
    window.dispatchEvent(new Event('storage'))
  }, [])

  useEffect(() => {
    const syncSession = () => setIsAuthenticated(isTokenValid(localStorage.getItem('access_token') ?? ''))
    window.addEventListener('storage', syncSession)
    return () => window.removeEventListener('storage', syncSession)
  }, [])

  const value = useMemo(() => ({ isAuthenticated, login, logout }), [isAuthenticated, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
