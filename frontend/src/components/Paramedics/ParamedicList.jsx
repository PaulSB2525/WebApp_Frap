import { useState, useEffect } from "react";
import { getParamedics, updateParamedicStatus } from "../../services/paramedicService";

export default function ParamedicList() {
  const [paramedics, setParamedics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const data = await getParamedics();
      setParamedics(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(id, newStatus) {
    try {
      await updateParamedicStatus(id, newStatus);
      loadData(); // Recargar datos
    } catch (error) {
      alert("Error al actualizar estado");
    }
  }

  if (loading) return <div className="text-center p-5">Cargando...</div>;

  return (
    <div className="card mb-4">
      <div className="card-header">
        <i className="fas fa-user-md me-1"></i>
        Personal de Emergencias
      </div>
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Estado</th>
                <th>Ubicación</th>
                <th>Contacto</th>
                <th>Certificaciones</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {paramedics.map((p) => (
                <tr key={p.id}>
                  <td>
                    <span className="badge bg-secondary">{p.badgeNumber}</span>
                  </td>
                  <td className="fw-bold">{p.name}</td>
                  <td>
                    <span
                      className={`badge ${
                        p.status === "Disponible"
                          ? "bg-success"
                          : p.status === "En Servicio"
                          ? "bg-warning text-dark"
                          : "bg-danger"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td>{p.location}</td>
                  <td>
                    <a href={`tel:${p.contact}`} className="text-decoration-none">
                      <i className="fas fa-phone-alt me-1"></i>
                      {p.contact}
                    </a>
                  </td>
                  <td>
                    {p.certifications.map((cert, idx) => (
                      <span key={idx} className="badge bg-light text-dark border me-1">
                        {cert}
                      </span>
                    ))}
                  </td>
                  <td>
                    <div className="btn-group btn-group-sm">
                      <button
                        className="btn btn-outline-success"
                        onClick={() => handleStatusChange(p.id, "Disponible")}
                        disabled={p.status === "Disponible"}
                        title="Marcar Disponible"
                      >
                        <i className="fas fa-check"></i>
                      </button>
                      <button
                        className="btn btn-outline-warning"
                        onClick={() => handleStatusChange(p.id, "En Servicio")}
                        disabled={p.status === "En Servicio"}
                        title="Marcar En Servicio"
                      >
                        <i className="fas fa-ambulance"></i>
                      </button>
                      <button
                        className="btn btn-outline-danger"
                        onClick={() => handleStatusChange(p.id, "Fuera de Servicio")}
                        disabled={p.status === "Fuera de Servicio"}
                        title="Marcar Fuera de Servicio"
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
