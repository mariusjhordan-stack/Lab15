import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth()
  const [usuario, setUsuario] = useState('')
  const [contraseña, setContraseña] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  if (isAuthenticated) return <Navigate to="/privado" replace />

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setCargando(true)
    try {
      await login(usuario, contraseña)
      navigate(location.state?.from?.pathname ?? '/privado', { replace: true })
    } catch {
      setError('Usuario o contraseña incorrectos')
    } finally {
      setCargando(false)
    }
  }

  return <main className="auth-shell"><section className="card login-card">
    <span className="eyebrow">TECSUP · DESARROLLO EMPRESARIAL</span>
    <h1>Lab 15 · Seguridad con JWT</h1>
    <p className="muted">Inicia sesión para acceder al área protegida.</p>
    <form onSubmit={handleSubmit}>
      <label>Usuario<input autoComplete="username" value={usuario} onChange={e => setUsuario(e.target.value)} required /></label>
      <label>Contraseña<input type="password" autoComplete="current-password" value={contraseña} onChange={e => setContraseña(e.target.value)} required /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <button disabled={cargando}>{cargando ? 'Ingresando…' : 'Iniciar sesión'}</button>
    </form>
  </section></main>
}
