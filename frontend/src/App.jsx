import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import PrivatePage from './pages/PrivatePage';

/** Enrutamiento principal de la aplicación. */
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/privado"
            element={
              <ProtectedRoute>
                <PrivatePage />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/privado" replace />} />
          <Route path="*" element={<Navigate to="/privado" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
