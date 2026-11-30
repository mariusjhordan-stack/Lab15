import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authFetch, decodeJwtPayload, getAccessToken } from '../services/authService';

/** Página protegida que consume /api/privado y muestra el estado del token. */
export default function PrivatePage() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [mensaje, setMensaje] = useState('Cargando...');
  const [restante, setRestante] = useState('--:--');
  const token = getAccessToken() || '';
  const tokenCorto = token ? `${token.slice(0, 20)}...` : '';

  useEffect(() => {
    const cargarPrivado = async () => {
      try {
        const res = await authFetch('/api/privado');
        const data = await res.json();
        setMensaje(data.mensaje);
      } catch (err) {
        if (err.message === 'SESSION_EXPIRED') {
          logout();
          navigate('/login', { replace: true });
        } else {
          setMensaje('No se pudo conectar con el servidor.');
        }
      }
    };

    cargarPrivado();
  }, [logout, navigate]);

  useEffect(() => {
    const actualizarReloj = () => {
      const payload = decodeJwtPayload(getAccessToken());
      if (!payload?.exp) return setRestante('00:00');
      const seg = Math.max(0, Math.floor(payload.exp - Date.now() / 1000));
      const min = String(Math.floor(seg / 60)).padStart(2, '0');
      const s = String(seg % 60).padStart(2, '0');
      setRestante(`${min}:${s}`);
    };
    actualizarReloj();
    const id = setInterval(actualizarReloj, 1000);
    return () => clearInterval(id);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <main className="page-wrapper">
      <section className="card">
        <span className="badge success">Sesión activa · JWT</span>
        <h1>Zona privada</h1>
        <p className="subtitle">Contenido protegido servido desde Django REST Framework.</p>

        <div className="info-panel">
          <div className="info-row">
            <span className="info-label">Respuesta API:</span>
            <span className="info-value">{mensaje}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Tiempo restante:</span>
            <span className="info-value">{restante}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Access token:</span>
            <span className="info-value">{tokenCorto}</span>
          </div>
        </div>

        <button className="btn btn-danger" type="button" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </section>
    </main>
  );
}
