export default function Navbar({ onToggleSidebar }) {
  return (
    <nav className="sb-topnav navbar navbar-expand navbar-dark bg-dark">
      
      {/* Espacio alineado con sidebar */}
      <div
        className="d-flex align-items-center"
        style={{ width: "225px", paddingLeft: "0.8rem" }}
      >
        <button
          className="btn btn-link btn-sm d-flex align-items-center justify-content-center"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          style={{ height: "40px" }}
        >
          <i className="fas fa-bars"></i>
        </button>
      </div>

      {/* Brand */}
      <a className="navbar-brand ms-auto me-3" href="/">
        Mas Bosque Manu
      </a>
    </nav>
  );
}