import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import PrivatePage from './pages/PrivatePage'

export default function App() {
  return <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/privado" element={<ProtectedRoute><PrivatePage /></ProtectedRoute>} />
    <Route path="*" element={<Navigate to="/privado" replace />} />
  </Routes>
}
