function Header() {
  return (
    <header className="header">
      <span className="header-title">
        Panel de administración
      </span>

      <div className="header-profile">
        <div className="profile-avatar">
          AD
        </div>

        <div className="profile-information">
          <strong>Administrador</strong>
          <span>Taller de reparación</span>
        </div>
      </div>
    </header>
  );
}

export default Header;