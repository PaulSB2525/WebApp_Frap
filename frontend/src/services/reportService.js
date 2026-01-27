const API_URL = "https://actual-issn-asus-universal.trycloudflare.com";
//No compartir

// =========================
// NORMALIZADOR DE REPORTES
// =========================
function normalizeReport(raw) {
  if (!raw) return null;

  return {
    id: raw.id_Reporte ?? raw.id,
    fechaHora: raw.fecha_hora ?? raw.fechaHora ?? null,

    paciente: {
      nombre: raw.paciente?.nombre ?? raw.nombre_paciente ?? "—",
      edad: raw.paciente?.edad ?? raw.edad ?? "—",
      genero: raw.paciente?.genero ?? "—",
    },

    unidad: {
      numero: raw.unidad?.numero ?? raw.numero_unidad ?? "—",
      operador: raw.unidad?.operador ?? raw.nombre_operador ?? "—",
    },

    lugar: raw.lugar ?? "—",
    trasladoAceptado: Boolean(raw.traslado_aceptado ?? raw.traslado),

    signosVitales: {
      temperatura: raw.signosVitales?.temperatura ?? raw.Temp ?? null,
      fc: raw.signosVitales?.fc ?? raw.FC ?? null,
      fr: raw.signosVitales?.fr ?? raw.FR ?? null,
      spo2: raw.signosVitales?.spo2 ?? raw.SpO2 ?? null,
      ta: raw.signosVitales?.ta ?? raw["T/A"] ?? "—",
      glu: raw.signosVitales?.glu ?? raw.GLU ?? null,
    },

    nivelConciencia: {
      ocular: raw.nivelConciencia?.ocular ?? raw.ocular ?? null,
      verbal: raw.nivelConciencia?.verbal ?? raw.verbal ?? null,
      motora: raw.nivelConciencia?.motora ?? raw.motora ?? null,
      total: raw.nivelConciencia?.total ?? raw.total ?? null,
    },

    pupilas: raw.pupilas ?? [],
    lesiones: raw.lesiones ?? [],
    regionesAfectadas: raw.regionesAfectadas ?? [],
    insumos: raw.insumos ?? [],
    alergias: raw.alergias ?? [],
    medicamentos: raw.medicamentos ?? [],
    patologias: raw.patologias ?? [],
    observaciones: raw.observaciones ?? "",
    recomendaciones: raw.recomendaciones ?? "",
  };
}

// =========================
// OBTENER TODOS LOS REPORTES
// =========================
export async function getReports() {
  try {
    const res = await fetch(`${API_URL}/reportes`);
    if (!res.ok) throw new Error("Error al obtener los reportes");

    const data = await res.json();
    return data.map(normalizeReport);
  } catch (error) {
    console.error(error);
    return [];
  }
}

// =========================
// OBTENER UN REPORTE POR ID (CORREGIDO)
// =========================
export async function getReportById(id) {
  try {
    console.log("Buscando reporte con id:", id); // <--- DEBUG
    const allReports = await getReports(); // buscamos dentro de todos los reportes
    const report = allReports.find(r => r.id === Number(id)); // búsqueda por id numérico
    if (!report) throw new Error("Reporte no encontrado");
    return report;
  } catch (error) {
    console.error(error);
    return null;
  }
}

// =========================
// FUNCIONES ADICIONALES (OPCIONAL)
// =========================
export async function getReportLesiones(id) {
  try {
    const res = await fetch(`${API_URL}/reportes/${id}/lesiones`);
    if (!res.ok) throw new Error("Lesiones no encontradas");
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function getReportInsumos(id) {
  try {
    const res = await fetch(`${API_URL}/reportes/${id}/insumos`);
    if (!res.ok) throw new Error("Insumos no encontrados");
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function downloadReportPDF(id) {
  try {
    const res = await fetch(`${API_URL}/reportes/${id}/pdf`);
    if (!res.ok) throw new Error("PDF no encontrado");
    const blob = await res.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error(error);
    return null;
  }
}