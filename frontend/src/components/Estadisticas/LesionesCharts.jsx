import BarChart from "../Charts/BarChart";
import PieChart from "../Charts/PieChart";

export default function LesionesCharts({ data }) {
  if (
    !data?.frecuentes?.labels?.length ||
    !data?.anatomia?.labels?.length
  ) {
    return <p className="text-muted">No hay datos de lesiones</p>;
  }

  return (
    <div className="row">
      <div className="col-lg-6">
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-semibold">Lesiones más frecuentes</div>
          <div className="card-body">
            <BarChart
              labels={data.frecuentes.labels}
              data={data.frecuentes.values}
              label="Casos"
              height={320}
            />
          </div>
        </div>
      </div>

      <div className="col-lg-6">
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-semibold">Regiones anatómicas</div>
          <div className="card-body">
            <PieChart
              labels={data.anatomia.labels}
              data={data.anatomia.values}
              height={320}
            />
          </div>
        </div>
      </div>
    </div>
  );
}