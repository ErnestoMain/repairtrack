import {
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';
import PlaceholderPage from './pages/PlaceholderPage';
import LoginPage from './pages/LoginPage';

import './styles/layout.css';

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/consultation"
        element={
          <PlaceholderPage
            title="Consulta pública"
            description="Consulta el estado de tu reparación."
          />
        }
      />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route
            path="/dashboard"
            element={
              <PlaceholderPage
                title="Dashboard"
                description="Resumen general de las reparaciones del taller."
              />
            }
          />

          <Route
            path="/devices/new"
            element={
              <PlaceholderPage
                title="Registrar equipo"
                description="Registra un nuevo dispositivo para reparación."
              />
            }
          />

          <Route
            path="/orders"
            element={
              <PlaceholderPage
                title="Órdenes de reparación"
                description="Administra las órdenes de servicio del taller."
              />
            }
          />

          <Route
            path="/tracking"
            element={
              <PlaceholderPage
                title="Seguimiento"
                description="Consulta y actualiza el estado de las reparaciones."
              />
            }
          />
        </Route>
      </Route>

      <Route
        path="*"
        element={<Navigate to="/dashboard" replace />}
      />
    </Routes>
  );
}

export default App;