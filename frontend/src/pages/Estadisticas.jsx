import { useEffect, useState } from "react";

import EstadisticasHeader from "../components/Estadisticas/EstadisticasHeader";
import EstadisticasCards from "../components/Estadisticas/EstadisticasCards";
import EstadisticasCharts from "../components/Estadisticas/EstadisticasCharts";
import EstadisticasLoader from "../components/Estadisticas/EstadisticasLoader";

import { calculateEstadisticas } from "../utils/calculateEstadisticas";
import { getReports } from "../services/reportService"; // <-- traemos datos del backend

export default function Estadisticas() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // 🔹 Traemos los reportes del backend
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const reports = await getReports(); // obtenemos los datos reales
        console.log("REPORTES DEL BACKEND:", reports); // debug
        const estadisticas = calculateEstadisticas(reports); // calculamos KPIs
        setData(estadisticas);
      } catch (e) {
        console.error(e);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <EstadisticasLoader />;
  if (error || !data)
    return <p className="text-danger">Error al cargar estadísticas</p>;

  return (
    <div className="container-fluid px-4">
      <EstadisticasHeader />
      <EstadisticasCards data={data.cards} />
      <EstadisticasCharts data={data} />
    </div>
  );
}