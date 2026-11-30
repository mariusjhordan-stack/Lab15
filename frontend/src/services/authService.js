// Servicio de sesión JWT compartido por las páginas de React.
export const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000'
const ACCESS_KEY = 'access_token'
const REFRESH_KEY = 'refresh_token'

export async function login(usuario, contraseña) {
  const response = await fetch(`${API_URL}/api/token/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: usuario, password: contraseña }),
  })
  if (!response.ok) throw new Error('LOGIN_FAILED')
  const tokens = await response.json()
  localStorage.setItem(ACCESS_KEY, tokens.access)
  localStorage.setItem(REFRESH_KEY, tokens.refresh)
  return tokens
}

export function logout() {
  localStorage.removeItem(ACCESS_KEY)
  localStorage.removeItem(REFRESH_KEY)
}

export function isTokenValid(token) {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const decoded = atob(payload.padEnd(Math.ceil(payload.length / 4) * 4, '='))
    return JSON.parse(decoded).exp * 1000 > Date.now()
  } catch {
    return false
  }
}

async function refreshAccessToken() {
  const refresh = localStorage.getItem(REFRESH_KEY)
  if (!refresh) throw new Error('SESSION_EXPIRED')
  const response = await fetch(`${API_URL}/api/token/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh }),
  })
  if (!response.ok) throw new Error('SESSION_EXPIRED')
  const data = await response.json()
  localStorage.setItem(ACCESS_KEY, data.access)
  return data.access
}

export async function authFetch(ruta, opciones = {}) {
  const send = (token) => fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers: { ...opciones.headers, Authorization: `Bearer ${token}` },
  })
  let access = localStorage.getItem(ACCESS_KEY)
  if (!access || !isTokenValid(access)) {
    try { access = await refreshAccessToken() } catch { logout(); throw new Error('SESSION_EXPIRED') }
  }
  let response = await send(access)
  if (response.status === 401) {
    try {
      access = await refreshAccessToken()
      response = await send(access)
    } catch {
      logout()
      throw new Error('SESSION_EXPIRED')
    }
  }
  if (response.status === 401) { logout(); throw new Error('SESSION_EXPIRED') }
  return response
}
