import ParamedicList from "../components/Paramedics/ParamedicList";

export default function Paramedics() {
  return (
    <div className="container-fluid px-4">
      <h1 className="mt-4">Gestión de Personal</h1>
      <ol className="breadcrumb mb-4">
        <li className="breadcrumb-item active">Paramédicos y Rescatistas</li>
      </ol>

      <div className="row">
        <div className="col-lg-12">
          <ParamedicList />
        </div>
      </div>
    </div>
  );
}
