import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div id="layoutSidenav_nav">
      <nav className="sb-sidenav accordion sb-sidenav-dark" id="sidenavAccordion">
        <div className="sb-sidenav-menu">
          <div className="nav">

            <div className="sb-sidenav-menu-heading">Principal</div>

            <Link className="nav-link" to="/">
              <div className="sb-nav-link-icon">
                <i className="fas fa-tachometer-alt"></i>
              </div>
              Dashboard Principal
            </Link>

            <div className="sb-sidenav-menu-heading">Secundario</div>

            <Link className="nav-link" to="/Busquedas">
              <div className="sb-nav-link-icon">
                <i className="fas fa-table"></i>
              </div>
              Busquedas
            </Link>

            <Link className="nav-link" to="/Estadisticas">
              <div className="sb-nav-link-icon">
                <i className="fas fa-chart-area"></i>
              </div>
              Estadisticas
            </Link>

            <div className="sb-sidenav-menu-heading">Gestión</div>

            <Link className="nav-link" to="/paramedicos">
              <div className="sb-nav-link-icon">
                <i className="fas fa-user-nurse"></i>
              </div>
              Paramédicos
            </Link>

            <Link className="nav-link" to="/inventario">
              <div className="sb-nav-link-icon">
                <i className="fas fa-boxes"></i>
              </div>
              Inventario
            </Link>

          </div>
        </div>
      </nav>
    </div>
  );
}