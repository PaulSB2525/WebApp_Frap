import PieChart from "../Charts/PieChart";
import BarChart from "../Charts/BarChart";
import LineChart from "../Charts/LineChart";

export default function PacientesCharts({ pacientes, reportes }) {
  if (
    !pacientes?.genero?.labels?.length ||
    !pacientes?.edad?.labels?.length ||
    !reportes?.mensual?.labels?.length
  ) {
    return <p className="text-muted">No hay datos de pacientes</p>;
  }

  return (
    <div className="row">
      <div className="col-lg-6">
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-semibold">Pacientes por género</div>
          <div className="card-body">
            <PieChart
              labels={pacientes.genero.labels}
              data={pacientes.genero.values}
              height={300}
              colors={["#0d6efd", "#d63384"]}
            />
          </div>
        </div>
      </div>

      <div className="col-lg-6">
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-semibold">Rangos de edad</div>
          <div className="card-body">
            <BarChart
              labels={pacientes.edad.labels}
              data={pacientes.edad.values}
              label="Pacientes"
              height={300}
            />
          </div>
        </div>
      </div>

      <div className="col-lg-12">
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-semibold">
            Pacientes atendidos por mes
          </div>
          <div className="card-body">
            <LineChart
              labels={reportes.mensual.labels}
              data={reportes.mensual.values}
              label="Pacientes"
              height={320}
            />
          </div>
        </div>
      </div>
    </div>
  );
}