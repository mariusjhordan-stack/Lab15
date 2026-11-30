const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000';

export const ACCESS_KEY = 'access_token';
export const REFRESH_KEY = 'refresh_token';

/** Decodifica el payload de un JWT (base64url con relleno). */
export function decodeJwtPayload(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    return JSON.parse(atob(padded));
  } catch {
    return null;
  }
}

/** Verifica que el token tenga formato válido y no haya expirado. */
export function isTokenValid(token) {
  const payload = decodeJwtPayload(token);
  if (!payload || typeof payload.exp !== 'number') return false;
  return payload.exp * 1000 > Date.now();
}

export function getAccessToken() {
  return localStorage.getItem(ACCESS_KEY);
}

/** Inicia sesión en /api/token/ y guarda access y refresh en localStorage. */
export async function login(username, password) {
  const res = await fetch(`${API_URL}/api/token/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) {
    throw new Error('Credenciales inválidas');
  }

  const data = await res.json();
  localStorage.setItem(ACCESS_KEY, data.access);
  localStorage.setItem(REFRESH_KEY, data.refresh);
  return data;
}

/** Elimina los tokens de localStorage. */
export function logout() {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

/** Envía peticiones autenticadas y renueva una vez si recibe 401. */
export async function authFetch(ruta, opciones = {}) {
  const sendRequest = (token) => {
    const headers = new Headers(opciones.headers || {});
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return fetch(`${API_URL}${ruta}`, { ...opciones, headers });
  };

  let res = await sendRequest(getAccessToken());
  if (res.status !== 401) return res;

  const refresh = localStorage.getItem(REFRESH_KEY);
  if (!refresh) {
    logout();
    throw new Error('SESSION_EXPIRED');
  }

  const refreshRes = await fetch(`${API_URL}/api/token/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh }),
  });

  if (!refreshRes.ok) {
    logout();
    throw new Error('SESSION_EXPIRED');
  }

  const { access } = await refreshRes.json();
  localStorage.setItem(ACCESS_KEY, access);
  res = await sendRequest(access);

  if (res.status === 401) {
    logout();
    throw new Error('SESSION_EXPIRED');
  }
  return res;
}
