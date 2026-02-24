const API_URL = "https://actual-issn-asus-universal.trycloudflare.com";

/**
 * Normaliza un objeto de reporte crudo proveniente de la API a una estructura estándar.
 * @param {Object} raw - Objeto de reporte sin procesar.
 * @returns {Object|null} Objeto de reporte normalizado o null si la entrada es inválida.
 */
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

/**
 * Obtiene todos los reportes desde la API.
 * @returns {Promise<Object[]>} Promesa que resuelve a un array de reportes normalizados.
 */
export async function getReports() {
  try {
    const res = await fetch(`${API_URL}/reportes`);
    if (!res.ok) throw new Error("Error al obtener los reportes");

    const data = await res.json();
    return data.map(normalizeReport);
  } catch (error) {
    console.error("API Fallback: Usando datos de ejemplo", error);
    // Mock data for demonstration when API is offline
    const mockReports = [
      {
        id: 1,
        fecha_hora: "2023-10-01T10:00:00",
        lugar: "Zona A",
        paciente: { genero: "M", edad: 25 },
        traslado_aceptado: true,
        lesiones: ["Fractura", "Contusión"],
        insumos: [{ nombre: "Venda", cantidad: 2 }],
        unidad: { operador: "Juan" }
      },
      {
        id: 2,
        fecha_hora: "2023-10-05T14:30:00",
        lugar: "Zona B",
        paciente: { genero: "F", edad: 65 },
        traslado_aceptado: false,
        lesiones: ["Hipertensión"],
        insumos: [{ nombre: "Oxígeno", cantidad: 1 }],
        unidad: { operador: "Ana" }
      },
      {
        id: 3,
        fecha_hora: "2023-11-12T09:15:00",
        lugar: "Zona A",
        paciente: { genero: "M", edad: 40 },
        traslado_aceptado: true,
        lesiones: ["Quemadura"],
        insumos: [{ nombre: "Gel", cantidad: 1 }],
        unidad: { operador: "Juan" }
      },
       {
        id: 4,
        fecha_hora: "2023-11-20T16:45:00",
        lugar: "Zona C",
        paciente: { genero: "F", edad: 12 },
        traslado_aceptado: true,
        lesiones: ["Esguince"],
        insumos: [{ nombre: "Venda", cantidad: 1 }],
        unidad: { operador: "Pedro" }
      }
    ];
    return mockReports.map(normalizeReport);
  }
}

/**
 * Obtiene un reporte específico por su ID.
 * @param {number|string} id - El ID del reporte a buscar.
 * @returns {Promise<Object|null>} El reporte encontrado o null si no existe.
 */
export async function getReportById(id) {
  try {
    console.log("Buscando reporte con id:", id);
    const allReports = await getReports();
    const report = allReports.find(r => r.id === Number(id));
    if (!report) throw new Error("Reporte no encontrado");
    return report;
  } catch (error) {
    console.error(error);
    return null;
  }
}

/**
 * Obtiene las lesiones asociadas a un reporte.
 * @param {number|string} id - ID del reporte.
 * @returns {Promise<Object[]>} Array de lesiones.
 */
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

/**
 * Obtiene los insumos utilizados en un reporte.
 * @param {number|string} id - ID del reporte.
 * @returns {Promise<Object[]>} Array de insumos.
 */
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

/**
 * Descarga el PDF de un reporte.
 * @param {number|string} id - ID del reporte.
 * @returns {Promise<string|null>} URL del blob del PDF o null si falla.
 */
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
