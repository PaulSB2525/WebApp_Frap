import InventoryList from "../components/Inventory/InventoryList";

export default function Inventory() {
  return (
    <div className="container-fluid px-4">
      <h1 className="mt-4">Gestión de Inventario</h1>
      <ol className="breadcrumb mb-4">
        <li className="breadcrumb-item active">Suministros Médicos y Equipo de Rescate</li>
      </ol>

      <div className="row">
        <div className="col-lg-12">
          <InventoryList />
        </div>
      </div>
    </div>
  );
}
