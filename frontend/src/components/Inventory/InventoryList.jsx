import { useState, useEffect } from "react";
import { getInventory, updateStock } from "../../services/inventoryService";

export default function InventoryList() {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const data = await getInventory();
      setInventory(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleUseItem(id, quantity = 1) {
    if (!window.confirm(`¿Confirmas que se usó ${quantity} unidad(es)?`)) return;

    try {
      await updateStock(id, quantity);
      loadData();
    } catch (error) {
      alert(error.message);
    }
  }

  if (loading) return <div className="text-center p-5">Cargando...</div>;

  return (
    <div className="card mb-4">
      <div className="card-header">
        <i className="fas fa-boxes me-1"></i>
        Inventario de Suministros
      </div>
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Stock Actual</th>
                <th>Unidad</th>
                <th>Última Act.</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td className="fw-bold">{item.name}</td>
                  <td>
                    <span className="badge bg-light text-dark border">
                      {item.category}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        item.quantity < 5
                          ? "bg-danger"
                          : item.quantity < 15
                          ? "bg-warning text-dark"
                          : "bg-success"
                      }`}
                      style={{ fontSize: "1rem" }}
                    >
                      {item.quantity}
                    </span>
                  </td>
                  <td>{item.unit}</td>
                  <td>{item.lastUpdated}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleUseItem(item.id)}
                      title="Registrar Uso (-1)"
                      disabled={item.quantity === 0}
                    >
                      <i className="fas fa-minus-circle me-1"></i> Usar 1
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
