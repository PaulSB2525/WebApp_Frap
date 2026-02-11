import BarChart from "../Charts/BarChart";
import PieChart from "../Charts/PieChart";

const ANATOMY_COLORS = [
  "#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF",
  "#FF9F40", "#C9CBCF", "#E7E9ED", "#71B37C", "#EC932F",
  "#255F85", "#AC3E31", "#484848", "#DBAE58", "#202020",
  "#88CCEE", "#CC6677", "#DDCC77", "#117733", "#332288",
  "#AA4499", "#44AA99", "#999933", "#882255", "#661100",
  "#6699CC"
];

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
              colors={ANATOMY_COLORS}
              height={320}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
