import { useEffect, useState } from "react";
import { getReports } from "../services/reportService";
import RecentReportsList from "../components/Dashboard/RecentReportList";
import DashboardCard from "../components/Dashboard/DashboardCard";
import AlertsPanel from "../components/Dashboard/AlertsPanel";
import TopLocations from "../components/Dashboard/TopLocations";
import MiniStats from "../components/Dashboard/MiniStats";

export default function Dashboard() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getReports().then((r) => {
      setReports(r);
      setLoading(false);
    });
  }, []);

  if (loading) return <div>Cargando...</div>;

  const totalReportes = reports.length;
  const traslados = reports.filter((r) => r.trasladoAceptado).length;
  const porcentajeTraslado =
    totalReportes > 0 ? ((traslados / totalReportes) * 100).toFixed(1) : 0;

  const criticos = reports.filter(
    (r) =>
      r.nivelConciencia.total < 13 ||
      r.signosVitales.spo2 < 90
  ).length;

  const totalEdad = reports.reduce(
    (acc, r) => acc + (r.paciente.edad ?? 0),
    0
  );

  const promedioEdad =
    totalReportes > 0 ? (totalEdad / totalReportes).toFixed(0) : "—";

  return (
    <div className="container-fluid px-4">
      <h1 className="mt-4">Dashboard Clínico</h1>

      <div className="row">
        <DashboardCard title="Total reportes" value={totalReportes} color="primary" />
        <DashboardCard title="Casos críticos" value={criticos} color="danger" />
      </div>

      <AlertsPanel criticos={criticos} porcentajeTraslado={porcentajeTraslado} />

      <div className="row">
        <div className="col-md-6">
          <TopLocations reports={reports} />
        </div>
        <div className="col-md-6">
          <MiniStats
            promedioEdad={promedioEdad}
            porcentajeTraslado={porcentajeTraslado}
          />
        </div>
      </div>

      <RecentReportsList reports={reports} />
    </div>
  );
}