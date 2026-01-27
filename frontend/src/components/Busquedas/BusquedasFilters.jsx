const LUGARES = [
    "½ Mosca",
    "Mosca",
    "Garrison",
    "Glorieta",
    "Huevona",
    "Árbol",
    "Toboganes",
    "Toboganes Viejo",
    "Hermosísima",
    "Hollo Negro",
    "Pinitos",
    "Espinazo",
    "½ Espinazo",
    "Vaca Muerta",
    "Arenosas",
    "Brujitas",
    "Pípila",
    "Geotérmica",
    "Obsidiana",
    "Campeón del Mundo",
    "Pirinola",
  ];
  
  export default function BusquedasFilters({ filters, setFilters }) {
    return (
      <div className="row g-3 mb-3">
  
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por nombre del paciente"
            value={filters.searchText}
            onChange={(e) =>
              setFilters({ ...filters, searchText: e.target.value })
            }
          />
        </div>

        <div className="col-md-4">
          <div className="dropdown w-100">
            <button
              className="btn btn-outline-secondary w-100 text-start"
              data-bs-toggle="dropdown"
            >
              📍 {filters.lugar || "Localización"}
            </button>
  
            <div
              className="dropdown-menu w-100 p-2"
              style={{ maxHeight: "300px", overflowY: "auto" }}
            >
              {LUGARES.map((lugar) => (
                <label
                  key={lugar}
                  className="dropdown-item d-flex align-items-center gap-2"
                  style={{ cursor: "pointer" }}
                >
                  <input
                    type="radio"
                    name="lugar"
                    checked={filters.lugar === lugar}
                    onChange={() =>
                      setFilters({ ...filters, lugar })
                    }
                  />
                  {lugar}
                </label>
              ))}
  
              {filters.lugar && (
                <>
                  <div className="dropdown-divider" />
                  <button
                    className="btn btn-sm btn-link w-100 text-start"
                    onClick={() =>
                      setFilters({ ...filters, lugar: "" })
                    }
                  >
                    Quitar filtro
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* 👤 Género */}
        <div className="col-md-4">
        <select
            className="form-select"
            value={filters.genero}
            onChange={(e) =>
            setFilters({ ...filters, genero: e.target.value })
            }
        >
            <option value="">Género</option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
        </select>
        </div>

        {/* 🚑 Traslado */}
        <div className="col-md-4">
        <select
            className="form-select"
            value={filters.traslado}
            onChange={(e) =>
            setFilters({ ...filters, traslado: e.target.value })
            }
        >
            <option value="">Traslado</option>
            <option value="Si">Sí</option>
            <option value="No">No</option>
        </select>
        </div>
      </div>
    );
}