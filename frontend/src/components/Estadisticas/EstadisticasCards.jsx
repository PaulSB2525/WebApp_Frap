export default function EstadisticasCards({ data }) {
    return (
      <div className="row mb-4">
        <div className="col-xl-3 col-md-6">
          <div className="card bg-primary text-white mb-4">
            <div className="card-body">
              Pacientes
              <h3>{data.totalPacientes}</h3>
            </div>
          </div>
        </div>
  
        <div className="col-xl-3 col-md-6">
          <div className="card bg-success text-white mb-4">
            <div className="card-body">
              Reportes
              <h3>{data.totalReportes}</h3>
            </div>
          </div>
        </div>
      </div>
    );
}