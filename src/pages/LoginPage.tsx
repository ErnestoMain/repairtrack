import { useState } from 'react';
import type { FormEvent } from 'react';

import {
  Smartphone,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

import {
  Link,
  Navigate,
  useNavigate,
} from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';

import '../styles/login.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Completa todos los campos.');
      return;
    }

    const success = login(email, password);

    if (!success) {
      setError('Correo electrónico o contraseña incorrectos.');
      return;
    }

    navigate('/dashboard', { replace: true });
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <main className="login-page">
      <section className="login-brand-panel">
        <div className="login-brand">
          <div className="login-brand-icon">
            <Smartphone size={28} />
          </div>

          <h2>RepairTrack</h2>
        </div>

        <div className="login-brand-content">
          <h1>
            Todas tus reparaciones.
            <span>En un solo lugar.</span>
          </h1>

          <p>
            Administra, organiza y da seguimiento a los
            dispositivos de tus clientes desde una sola
            plataforma.
          </p>

          <ul className="login-features">
            <li>
              <CheckCircle2 size={20} />
              Gestión de órdenes de reparación
            </li>

            <li>
              <CheckCircle2 size={20} />
              Seguimiento de dispositivos
            </li>

            <li>
              <CheckCircle2 size={20} />
              Consulta de estado por folio
            </li>
          </ul>
        </div>

        <footer className="login-brand-footer">
          RepairTrack · Prototipo académico
        </footer>
      </section>

      <section className="login-form-panel">
        <div className="login-form-container">
          <div className="login-form-heading">
            <h2>Bienvenido</h2>

            <p>
              Ingresa tus credenciales para continuar.
            </p>
          </div>

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >
            <div className="login-field">
              <label htmlFor="email">
                Correo electrónico
              </label>

              <div className="login-input-wrapper">
                <Mail size={19} />

                <input
                  id="email"
                  type="email"
                  placeholder="admin@repairtrack.com"
                  autoComplete="username"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  required
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="password">
                Contraseña
              </label>

              <div className="login-input-wrapper">
                <LockKeyhole size={19} />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Ingresa tu contraseña"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  aria-label={
                    showPassword
                      ? 'Ocultar contraseña'
                      : 'Mostrar contraseña'
                  }
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="login-submit"
            >
              Iniciar sesión
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="demo-credentials">
            <strong>
              Credenciales de demostración
            </strong>

            <p>Correo: admin@repairtrack.com</p>
            <p>Contraseña: admin123</p>
          </div>

          <Link
            to="/consultation"
            className="login-public-link"
          >
            Consultar estado de una reparación
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;