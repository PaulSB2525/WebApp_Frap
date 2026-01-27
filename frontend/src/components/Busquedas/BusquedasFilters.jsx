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
  
        {/* Fila de Filtros */}
          {/* Búsqueda por Paciente */}
          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                placeholder="Nombre del paciente..."
                value={filters.searchText}
                onChange={(e) => setFilters({ ...filters, searchText: e.target.value })}
              />
            </div>
          </div>

          {/* Localización (Ya lo tienes, mantenlo igual) */}
          <div className="col-md-4">
            <div className="dropdown w-100">
              <button
                className={`btn w-100 text-start ${filters.lugar ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
                data-bs-toggle="dropdown"
              >
                {filters.lugar || "Localización"}
              </button>
              <div className="dropdown-menu w-100 p-2" style={{ maxHeight: "300px", overflowY: "auto" }} onClick={(e) => e.stopPropagation()}>
                {LUGARES.map((lugar) => (
                  <label key={lugar} className="dropdown-item d-flex align-items-center gap-2" style={{ cursor: "pointer" }}>
                    <input type="radio" name="lugar" checked={filters.lugar === lugar} onChange={() => setFilters({ ...filters, lugar })} />
                    {lugar}
                  </label>
                ))}
                {filters.lugar && (
                  <><div className="dropdown-divider" /><button className="btn btn-sm btn-link w-100 text-start" onClick={() => setFilters({ ...filters, lugar: "" })}>Quitar filtro</button></>
                )}
              </div>
            </div>
          </div>

          {/* Filtro: Género */}
          <div className="col-md-2">
            <div className="dropdown w-100">
              <button
                className={`btn w-100 text-start ${filters.genero ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
                data-bs-toggle="dropdown"
              >
                {filters.genero || "Género"}
              </button>
              <div className="dropdown-menu w-100 p-2" onClick={(e) => e.stopPropagation()}>
                {["Masculino", "Femenino"].map((gen) => (
                  <label key={gen} className="dropdown-item d-flex align-items-center gap-2" style={{ cursor: "pointer" }}>
                    <input type="radio" name="genero" checked={filters.genero === gen} onChange={() => setFilters({ ...filters, genero: gen })} />
                    {gen}
                  </label>
                ))}
                {filters.genero && (
                  <><div className="dropdown-divider" /><button className="btn btn-sm btn-link w-100 text-start" onClick={() => setFilters({ ...filters, genero: "" })}>Quitar filtro</button></>
                )}
              </div>
            </div>
          </div>

          {/* Filtro: Traslado */}
          <div className="col-md-2">
            <div className="dropdown w-100">
              <button
                className={`btn w-100 text-start ${filters.traslado ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
                data-bs-toggle="dropdown"
              >
                {filters.traslado ? `Traslado: ${filters.traslado}` : "Traslado"}
              </button>
              <div className="dropdown-menu w-100 p-2" onClick={(e) => e.stopPropagation()}>
                {["Si", "No"].map((opcion) => (
                  <label key={opcion} className="dropdown-item d-flex align-items-center gap-2" style={{ cursor: "pointer" }}>
                    <input type="radio" name="traslado" checked={filters.traslado === opcion} onChange={() => setFilters({ ...filters, traslado: opcion })} />
                    {opcion}
                  </label>
                ))}
                {filters.traslado && (
                  <><div className="dropdown-divider" /><button className="btn btn-sm btn-link w-100 text-start" onClick={() => setFilters({ ...filters, traslado: "" })}>Quitar filtro</button></>
                )}
              </div>
            </div>
          </div>
      </div>
    );
}