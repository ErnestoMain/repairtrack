import {
  LayoutDashboard,
  Smartphone,
  ClipboardList,
  History,
  Search,
  LogOut,
} from 'lucide-react';

import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const navigationItems = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Registrar equipo',
    path: '/devices/new',
    icon: Smartphone,
  },
  {
    label: 'Órdenes de reparación',
    path: '/orders',
    icon: ClipboardList,
  },
  {
    label: 'Seguimiento',
    path: '/tracking',
    icon: History,
  },
];

function Sidebar() {
  const { logout } = useAuth();
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Smartphone size={24} />
        </div>

        <div>
          <h2>RepairTrack</h2>
          <span>Gestión de reparaciones</span>
        </div>
      </div>

      <nav className="sidebar-navigation">
        <p className="navigation-label">
          Menú principal
        </p>

        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `navigation-link ${isActive ? 'active' : ''}`
            }
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}

        <div className="navigation-divider" />

        <p className="navigation-label">
          Servicios
        </p>

        <NavLink
          to="/consultation"
          className="navigation-link"
        >
          <Search size={20} />
          <span>Consulta pública</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <button
            type="button"
            className="navigation-link logout-button"
            onClick={logout}
        >
            <LogOut size={20} />
            <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;