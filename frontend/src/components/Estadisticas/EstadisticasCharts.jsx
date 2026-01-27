import EstadisticasSection from "./EstadisticasSection";

import PacientesCharts from "./PacientesCharts";
import ReportesCharts from "./ReportesCharts";
import LesionesCharts from "./LesionesCharts";
import InsumosCharts from "./InsumosCharts";
import PersonalCharts from "./PersonalCharts";
import UbicacionCharts from "./UbicacionCharts";
import KPIsCharts from "./KPIsCharts";

export default function EstadisticasCharts({ data }) {
  if (!data) return null;

  return (
    <>
      <EstadisticasSection
        title="Pacientes"
        description="Distribución demográfica y evolución de pacientes atendidos."
      >
        <PacientesCharts
          pacientes={data.pacientes}
          reportes={data.reportes}
        />
      </EstadisticasSection>

      <EstadisticasSection
        title="Reportes de atención"
        description="Análisis temporal de reportes y traslados registrados."
      >
        <ReportesCharts data={data.reportes} />
      </EstadisticasSection>

      <EstadisticasSection
        title="Lesiones e insumos"
        description="Tipos de lesiones más frecuentes y recursos utilizados en la atención."
      >
        <LesionesCharts data={data.lesiones} />
        <InsumosCharts data={data.insumos} />
      </EstadisticasSection>

      <EstadisticasSection
        title="Personal operativo"
        description="Carga de trabajo del personal de atención prehospitalaria."
      >
        <PersonalCharts data={data.personal} />
      </EstadisticasSection>

      <EstadisticasSection
        title="Distribución geográfica"
        description="Zonas con mayor número de atenciones registradas."
      >
        <UbicacionCharts data={data.ubicacion} />
      </EstadisticasSection>

      <EstadisticasSection
        title="Indicadores clave"
        description="Tendencias generales y métricas clave del sistema."
      >
        <KPIsCharts data={data.kpis} />
      </EstadisticasSection>
    </>
  );
}