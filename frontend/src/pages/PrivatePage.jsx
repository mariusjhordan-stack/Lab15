import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authFetch } from '../services/authService'

function tokenExpiry() {
  try {
    const payload = localStorage.getItem('access_token').split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(payload.padEnd(Math.ceil(payload.length / 4) * 4, '='))).exp * 1000
  } catch { return 0 }
}

export default function PrivatePage() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [mensaje, setMensaje] = useState('Cargando…')
  const [segundos, setSegundos] = useState(() => Math.max(0, Math.ceil((tokenExpiry() - Date.now()) / 1000)))
  const [token, setToken] = useState(() => localStorage.getItem('access_token') ?? '')

  useEffect(() => {
    let activo = true
    authFetch('/api/privado').then(r => r.json()).then(data => { if (activo) { setMensaje(data.mensaje); setToken(localStorage.getItem('access_token') ?? '') } }).catch(error => {
      if (error.message === 'SESSION_EXPIRED') { logout(); navigate('/login', { replace: true }) }
      else if (activo) setMensaje('No se pudo cargar la respuesta del servidor.')
    })
    const timer = window.setInterval(() => setSegundos(Math.max(0, Math.ceil((tokenExpiry() - Date.now()) / 1000))), 1000)
    return () => { activo = false; window.clearInterval(timer) }
  }, [logout, navigate])

  function cerrarSesion() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <main className="private-shell">
      <header>
        <div>
          <span className="eyebrow">ÁREA PROTEGIDA</span>
          <h1>Lab 15 · Seguridad con JWT</h1>
        </div>
        <button className="secondary" onClick={cerrarSesion}>Cerrar sesión</button>
      </header>
      <section className="card welcome">
        <span className="status-dot" /> Sesión autenticada
        <h2>{mensaje}</h2>
        <p className="muted">Respuesta recibida desde <code>/api/privado</code>.</p>
      </section>
      <section className="details">
        <article className="card">
          <span className="eyebrow">VIGENCIA DEL TOKEN</span>
          <strong>{Math.floor(segundos / 60)}:{String(segundos % 60).padStart(2, '0')}</strong>
          <span className="muted">minutos restantes</span>
        </article>
        <article className="card">
          <span className="eyebrow">ACCESS TOKEN</span>
          <code className="token">{token.slice(0, 20)}...</code>
          <span className="muted">guardado en localStorage</span>
        </article>
      </section>
    </main>
  )
}
