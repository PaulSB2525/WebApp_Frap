export default function MiniStats({ promedioEdad, porcentajeTraslado }) {
    return (
      <div className="card mb-4">
        <div className="card-header fw-semibold">
          📊 Indicadores rápidos
        </div>
  
        <div className="card-body">
          <p className="mb-2">
            🧑 Edad promedio: <strong>{promedioEdad} años</strong>
          </p>
  
          <p className="mb-0">
            🚑 Traslados: <strong>{porcentajeTraslado}%</strong>
          </p>
        </div>
      </div>
    );
  }