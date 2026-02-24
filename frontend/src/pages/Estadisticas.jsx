import { useEffect, useState, useMemo } from "react";

import EstadisticasHeader from "../components/Estadisticas/EstadisticasHeader";
import EstadisticasCards from "../components/Estadisticas/EstadisticasCards";
import EstadisticasCharts from "../components/Estadisticas/EstadisticasCharts";
import EstadisticasLoader from "../components/Estadisticas/EstadisticasLoader";

import { calculateEstadisticas } from "../utils/calculateEstadisticas";
import { getReports } from "../services/reportService";

export default function Estadisticas() {
  const [rawReports, setRawReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Filtros
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedZone, setSelectedZone] = useState("");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const reports = await getReports();
        setRawReports(reports);
      } catch (e) {
        console.error(e);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Obtener zonas únicas para el selector
  const uniqueZones = useMemo(() => {
    const zones = rawReports.map(r => r.lugar).filter(Boolean);
    return [...new Set(zones)].sort();
  }, [rawReports]);

  // Filtrar reportes y recalcular estadísticas
  const filteredData = useMemo(() => {
    let filtered = rawReports;

    if (startDate) {
      filtered = filtered.filter(r => new Date(r.fechaHora) >= new Date(startDate));
    }

    if (endDate) {
      filtered = filtered.filter(r => new Date(r.fechaHora) <= new Date(endDate));
    }

    if (selectedZone) {
      filtered = filtered.filter(r => r.lugar === selectedZone);
    }

    return calculateEstadisticas(filtered);
  }, [rawReports, startDate, endDate, selectedZone]);

  if (loading) return <EstadisticasLoader />;
  if (error) return <p className="text-danger p-4">Error al cargar estadísticas</p>;

  return (
    <div className="container-fluid px-4">
      <EstadisticasHeader />

      {/* Barra de Filtros */}
      <div className="card mb-4 shadow-sm border-0">
        <div className="card-body bg-white rounded">
          <div className="row g-3 align-items-end">
            <div className="col-md-3">
              <label className="form-label text-muted small fw-bold">Fecha Inicio</label>
              <input
                type="date"
                className="form-control"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label text-muted small fw-bold">Fecha Fin</label>
              <input
                type="date"
                className="form-control"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label text-muted small fw-bold">Zona del Bosque</label>
              <select
                className="form-select"
                value={selectedZone}
                onChange={(e) => setSelectedZone(e.target.value)}
              >
                <option value="">Todas las zonas</option>
                {uniqueZones.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-2 d-grid">
               <button
                className="btn btn-outline-secondary"
                onClick={() => {setStartDate(""); setEndDate(""); setSelectedZone("");}}
               >
                 Limpiar
               </button>
            </div>
          </div>
        </div>
      </div>

      <EstadisticasCards data={filteredData.cards} />
      <EstadisticasCharts data={filteredData} />
    </div>
  );
}
