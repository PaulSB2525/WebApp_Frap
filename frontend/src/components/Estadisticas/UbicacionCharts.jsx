import BarChart from "../Charts/BarChart";

export default function UbicacionCharts({ data }) {
  if (!data?.lugares?.labels?.length) {
    return <p className="text-muted">No hay datos de ubicación</p>;
  }

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-semibold">
            Atenciones por lugar
          </div>
          <div className="card-body">
            <BarChart
              labels={data.lugares.labels}
              data={data.lugares.values}
              label="Atenciones"
              height={300}
            />
          </div>
        </div>
      </div>
    </div>
  );
}