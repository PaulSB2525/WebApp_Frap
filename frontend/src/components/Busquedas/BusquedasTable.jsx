import { useNavigate } from "react-router-dom";

export default function BusquedasTable({ data = [] }) {
  const navigate = useNavigate();

  if (!data.length) {
    return <p className="text-muted">No hay resultados</p>;
  }

  return (
    <table className="table table-hover table-bordered">
      <thead className="table-light">
        <tr>
          <th>ID</th>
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
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>
                {date.toLocaleDateString("es-MX")}{" "}
                {date.toLocaleTimeString("es-MX", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </td>
              <td>{r.paciente.nombre || "—"}</td>
              <td>{r.paciente.genero || "—"}</td>
              <td>{r.lugar || "—"}</td>
              <td>{r.trasladoAceptado ? "Sí" : "No"}</td>
              <td className="text-center">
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
  );
}