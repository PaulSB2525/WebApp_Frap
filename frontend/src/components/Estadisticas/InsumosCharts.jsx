import BarChart from "../Charts/BarChart";

export default function InsumosCharts({ data }) {
  if (!data?.utilizados?.labels?.length) {
    return <p className="text-muted">No hay datos de insumos</p>;
  }

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-semibold">Insumos más utilizados</div>
          <div className="card-body">
            <BarChart
              labels={data.utilizados.labels}
              data={data.utilizados.values}
              label="Cantidad"
              height={300}
            />
          </div>
        </div>
      </div>
    </div>
  );
}