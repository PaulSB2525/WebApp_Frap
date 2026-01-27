import { useEffect, useState } from "react";
import BusquedasHeader from "../components/Busquedas/BusquedasHeader";
import BusquedasFilters from "../components/Busquedas/BusquedasFilters";
import BusquedasTable from "../components/Busquedas/BusquedasTable";
import { applyFilters } from "../utils/applyFilters";
import { getReports } from "../services/reportService";

export default function Busquedas() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filters, setFilters] = useState({ searchText: "", genero: "", lugar: "", traslado: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getReports().then(r => {
      setData(r);
      setFilteredData(r);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const result = applyFilters(data, filters);
    setFilteredData(result);
  }, [filters, data]);

  if (loading) return <div>Cargando...</div>;

  return (
    <div className="container-fluid px-4">
      <BusquedasHeader />
      <BusquedasFilters filters={filters} setFilters={setFilters} />
      <BusquedasTable data={filteredData} />
    </div>
  );
}