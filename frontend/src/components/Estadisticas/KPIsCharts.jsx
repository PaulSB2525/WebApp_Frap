import LineChart from "../Charts/LineChart";

export default function KPIsCharts({ data }) {
  if (!data?.tendencia?.labels?.length) {
    return <p className="text-muted">No hay datos de KPIs</p>;
  }

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-semibold">
            Tendencia mensual de emergencias
          </div>
          <div className="card-body">
            <LineChart
              labels={data.tendencia.labels}
              data={data.tendencia.values}
              label="Emergencias"
              height={320}
            />
          </div>
        </div>
      </div>
    </div>
  );
}