import { useAuth } from '../hooks/useAuth';

function Header() {
  const { user } = useAuth();

  const initials = user
    ? user.name.slice(0, 2).toUpperCase()
    : 'US';

  return (
    <header className="header">
      <span className="header-title">
        Panel de administración
      </span>

      <div className="header-profile">
        <div className="profile-avatar">
          {initials}
        </div>

        <div className="profile-information">
          <strong>{user?.name}</strong>
          <span>Taller de reparación</span>
        </div>
      </div>
    </header>
  );
}

export default Header;