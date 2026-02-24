export default function Navbar({ onToggleSidebar }) {
  return (
    <nav className="sb-topnav navbar navbar-expand navbar-light bg-white shadow-sm">
      
      {/* Sidebar Toggle */}
      <div
        className="d-flex align-items-center"
        style={{ width: "225px", paddingLeft: "1rem" }}
      >
        <button
          className="btn btn-link btn-sm order-1 order-lg-0 me-4 me-lg-0"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          style={{ color: "var(--primary-color)" }}
        >
          <i className="fas fa-bars fa-lg"></i>
        </button>
      </div>

      {/* Brand */}
      <a className="navbar-brand ps-3" href="/">
        <i className="fas fa-tree me-2 text-success"></i>
        <span className="fw-bold" style={{ color: "var(--primary-color)" }}>Mas Bosque</span>
        <span className="fw-light ms-1" style={{ color: "var(--secondary-color)" }}>Manu</span>
      </a>

      {/* Right Aligned Items (Optional: User Profile, Notifications) */}
      <ul className="navbar-nav ms-auto ms-md-0 me-3 me-lg-4">
          <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle text-muted" id="navbarDropdown" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="fas fa-user fa-fw"></i>
              </a>
              <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                  <li><a className="dropdown-item" href="#!">Configuración</a></li>
                  <li><a className="dropdown-item" href="#!">Perfil</a></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><a className="dropdown-item" href="#!">Cerrar Sesión</a></li>
              </ul>
          </li>
      </ul>
    </nav>
  );
}
