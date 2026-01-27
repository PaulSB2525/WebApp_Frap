import { useNavigate } from "react-router-dom";

export default function BusquedasTable({ data = [] }) {
  const navigate = useNavigate();

  if (!data.length) {
    return <p className="text-muted">No hay resultados</p>;
  }

  return (
    /* Contenedor con bordes redondeados y sombra suave */
    <div className="card shadow-sm border-0" style={{ borderRadius: "15px", overflow: "hidden" }}>
      <div className="table-responsive">
        <table className="table table-hover mb-0">
          <thead className="table-dark"> {/* Cambié a table-dark para que resalte más con el redondeado */}
            <tr>
              <th className="ps-4">ID</th> {/* Un poco de padding al inicio */}
              <th>Fecha</th>
              <th>Paciente</th>
              <th>Género</th>
              <th>Lugar</th>
              <th>Traslado</th>
              <th className="text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {data.map((r) => {
              const date = new Date(r.fechaHora);

              return (
                <tr key={r.id} style={{ verticalAlign: "middle" }}>
                  <td className="ps-4">{r.id}</td>
                  <td>
                    {date.toLocaleDateString("es-MX")}{" "}
                    {date.toLocaleTimeString("es-MX", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td className="fw-bold">{r.paciente.nombre || "—"}</td>
                  <td>{r.paciente.genero || "—"}</td>
                  <td>{r.lugar || "—"}</td>
                  <td>
                    <span className={`badge ${r.trasladoAceptado ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'}`}>
                        {r.trasladoAceptado ? "Sí" : "No"}
                    </span>
                  </td>
                  <td className="text-center">
                    <button
                      className="btn btn-sm btn-primary px-3"
                      onClick={() => navigate(`/reporte/${r.id}`)}
                      style={{ borderRadius: "8px" }}
                    >
                      Ver informe
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}