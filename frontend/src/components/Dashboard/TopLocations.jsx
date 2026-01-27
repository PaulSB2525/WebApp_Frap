export default function TopLocations({ reports }) {
    const conteo = {};
  
    reports.forEach(r => {
      const lugar = r.lugar || "Desconocido";
      conteo[lugar] = (conteo[lugar] || 0) + 1;
    });
  
    const top = Object.entries(conteo)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
  
    return (
      <div className="card mb-4">
        <div className="card-header fw-semibold">
          📍 Lugares con más atenciones
        </div>
  
        <ul className="list-group list-group-flush">
          {top.map(([lugar, total], index) => (
            <li key={index} className="list-group-item d-flex justify-content-between">
              <span>{lugar}</span>
              <span className="badge bg-primary">{total}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }