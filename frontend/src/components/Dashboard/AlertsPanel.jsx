export default function AlertsPanel({ criticos, porcentajeTraslado }) {
    return (
      <div className="card mb-4 border-warning">
        <div className="card-header fw-semibold text-warning">
          Alertas del sistema
        </div>
  
        <div className="card-body">
          {criticos > 0 && (
            <p className="mb-1">⚠️ {criticos} pacientes críticos registrados</p>
          )}
  
          {porcentajeTraslado > 60 && (
            <p className="mb-1">🚨 Alta tasa de traslados</p>
          )}
  
          {criticos === 0 && porcentajeTraslado <= 60 && (
            <p className="text-muted mb-0">Sin alertas activas</p>
          )}
        </div>
      </div>
    );
  }