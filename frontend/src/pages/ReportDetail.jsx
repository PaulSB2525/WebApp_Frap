import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getReportById } from "../services/reportService";
import { generateFrapPDF } from "../services/pdfService";

export default function ReportDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const loadReport = async () => {
      setLoading(true);
      setError(null);

      const data = await getReportById(Number(id));

      if (!data) {
        setError("Reporte no encontrado");
      } else {
        setReport(data);
      }

      setLoading(false);
    };

    loadReport();
  }, [id]);

  if (loading) return <div className="container-fluid px-4 mt-4">Cargando...</div>;

  if (error) {
    return (
      <div className="container-fluid px-4 mt-4">
        <h2>{error}</h2>
        <button className="btn btn-secondary mt-3" onClick={() => navigate(-1)}>
          Volver
        </button>
      </div>
    );
  }

  if (!report) return null;

  const fecha = report.fechaHora ? new Date(report.fechaHora) : null;
  const paciente = report.paciente ?? {};
  const unidad = report.unidad ?? {};
  const signos = report.signosVitales ?? {};
  const conciencia = report.nivelConciencia ?? {};
  const insumos = report.insumos ?? [];
  const pupilas = report.pupilas ?? [];
  const lesiones = report.lesiones ?? [];
  const regiones = report.regionesAfectadas ?? [];

  return (
    <div className="container-fluid px-4">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mt-4 mb-4">
        <h1>Informe Clínico</h1>
        <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
          ← Volver
        </button>
      </div>

      {/* PACIENTE */}
      <div className="card mb-4">
        <div className="card-header">👤 Datos del paciente</div>
        <div className="card-body">
          <p><strong>Nombre:</strong> {paciente.nombre ?? "No registrado"}</p>
          <p><strong>Edad:</strong> {paciente.edad ?? "—"}</p>
          <p><strong>Género:</strong> {paciente.genero ?? "—"}</p>
          <p><strong>Fecha:</strong> {fecha ? fecha.toLocaleDateString("es-MX") : "—"}</p>
          <p>
            <strong>Hora:</strong>{" "}
            {fecha
              ? fecha.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" })
              : "—"}
          </p>
        </div>
      </div>

      {/* ATENCIÓN */}
      <div className="card mb-4">
        <div className="card-header">🚑 Datos de atención</div>
        <div className="card-body">
          <p><strong>Unidad:</strong> {unidad.numero ?? "—"}</p>
          <p><strong>Operador:</strong> {unidad.operador ?? "—"}</p>
          <p><strong>Lugar:</strong> {report.lugar ?? "—"}</p>
          <p><strong>Traslado:</strong> {report.trasladoAceptado ? "Sí" : "No"}</p>
        </div>
      </div>

      {/* SIGNOS VITALES */}
      <div className="card mb-4">
        <div className="card-header">❤️ Signos vitales</div>
        <div className="card-body">
          <p>Temperatura: {signos.temperatura ?? "—"} °C</p>
          <p>FC: {signos.fc ?? "—"} lpm</p>
          <p>FR: {signos.fr ?? "—"} rpm</p>
          <p>SpO₂: {signos.spo2 ?? "—"} %</p>
          <p>T/A: {signos.ta ?? "—"}</p>
          <p>Glucosa: {signos.glu ?? "—"} mg/dL</p>
        </div>
      </div>

      {/* NIVEL DE CONCIENCIA */}
      <div className="card mb-4">
        <div className="card-header">🧠 Nivel de conciencia (GCS)</div>
        <div className="card-body">
          <p>Ocular: {conciencia.ocular ?? "—"}</p>
          <p>Verbal: {conciencia.verbal ?? "—"}</p>
          <p>Motora: {conciencia.motora ?? "—"}</p>
          <p>Total: {conciencia.total ?? "—"}</p>
        </div>
      </div>

      {/* PUPILAS */}
      <div className="card mb-4">
        <div className="card-header">👁️ Pupilas</div>
        <div className="card-body">
          {pupilas.length ? <ul>{pupilas.map((p, i) => <li key={i}>{p}</li>)}</ul> : "No registradas"}
        </div>
      </div>

      {/* LESIONES */}
      <div className="card mb-4">
        <div className="card-header">🩹 Lesiones</div>
        <div className="card-body">
          {lesiones.length ? <ul>{lesiones.map((l, i) => <li key={i}>{l}</li>)}</ul> : "Ninguna"}
        </div>
      </div>

      {/* REGIONES AFECTADAS */}
      <div className="card mb-4">
        <div className="card-header">📍 Regiones afectadas</div>
        <div className="card-body">
          {regiones.length ? <ul>{regiones.map((r, i) => <li key={i}>{r}</li>)}</ul> : "No registradas"}
        </div>
      </div>

      {/* INSUMOS */}
      <div className="card mb-4">
        <div className="card-header">💉 Insumos</div>
        <div className="card-body">
          {insumos.length ? (
            <ul>
              {insumos.map((i) => (
                <li key={i.id ?? `${i.nombre}-${i.cantidad}`}>
                  {i.nombre} (x{i.cantidad})
                </li>
              ))}
            </ul>
          ) : (
            "Ninguno"
          )}
        </div>
      </div>

      {/* OBSERVACIONES Y RECOMENDACIONES */}
      <div className="card mb-4">
        <div className="card-header">📝 Observaciones y recomendaciones</div>
        <div className="card-body">
          <p>{report.observaciones ?? "Sin observaciones"}</p>
          <p>{report.recomendaciones ?? "Sin recomendaciones"}</p>
        </div>
      </div>

      {/* DESCARGA PDF */}
      <div className="d-flex justify-content-end mb-5">
        <button
          className="btn btn-danger btn-lg"
          onClick={() => generateFrapPDF(report)}
        >
          Descargar FRAP (PDF)
        </button>
      </div>
    </div>
  );
}