import BarChart from "../Charts/BarChart";

export default function PersonalCharts({ data }) {
  if (!data?.paramedicos?.labels?.length) {
    return <p className="text-muted">No hay datos de personal</p>;
  }

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-semibold">
            Reportes por paramédico
          </div>
          <div className="card-body">
            <BarChart
              labels={data.paramedicos.labels}
              data={data.paramedicos.values}
              label="Reportes"
              height={320}
            />
          </div>
        </div>
      </div>
    </div>
  );
}