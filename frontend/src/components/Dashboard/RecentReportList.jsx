import { useNavigate } from "react-router-dom";

export default function RecentReportsList({ reports = [] }) {
  const navigate = useNavigate();

  const latest = [...reports]
    .sort((a, b) => new Date(b.fechaHora) - new Date(a.fechaHora))
    .slice(0, 10);

  return (
    <div className="card mb-4">
      <div className="card-header">
        <i className="fas fa-list me-1"></i>
        Últimos reportes registrados
      </div>

      <div className="card-body p-0">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th>Paciente</th>
              <th>Fecha</th>
              <th>Hora</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {latest.map((r) => {
              const date = new Date(r.fechaHora);
              return (
                <tr key={r.id}>
                  <td>{r.paciente.nombre || "No registrado"}</td>
                  <td>{date.toLocaleDateString("es-MX")}</td>
                  <td>
                    {date.toLocaleTimeString("es-MX", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => navigate(`/reporte/${r.id}`)}
                    >
                      Ver informe
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {latest.length === 0 && (
          <div className="p-3 text-muted">No hay reportes registrados.</div>
        )}
      </div>
    </div>
  );
}