import BarChart from "../Charts/BarChart";
import PieChart from "../Charts/PieChart";

export default function ReportesCharts({ data }) {
  if (
    !data?.mensual?.labels?.length ||
    !data?.traslado?.labels?.length ||
    !data?.firmas?.labels?.length
  ) {
    return <p className="text-muted">No hay datos de reportes</p>;
  }

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-semibold">Reportes por mes</div>
          <div className="card-body">
            <BarChart
              labels={data.mensual.labels}
              data={data.mensual.values}
              label="Reportes"
              height={300}
            />
          </div>
        </div>
      </div>

      <div className="col-lg-6">
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-semibold">Traslados</div>
          <div className="card-body">
            <PieChart
              labels={data.traslado.labels}
              data={data.traslado.values}
              height={280}
              colors={["#198754", "#dc3545"]}
            />
          </div>
        </div>
      </div>

      <div className="col-lg-6">
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-semibold">Firmas completas</div>
          <div className="card-body">
            <PieChart
              labels={data.firmas.labels}
              data={data.firmas.values}
              height={280}
              colors={["#0d6efd", "#adb5bd"]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}