export function calculateEstadisticas(reports = []) {

  const countBy = (arr, keyFn) =>
    arr.reduce((acc, item) => {
      const key = keyFn(item);
      if (!key) return acc;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

  const ageRange = (edad) => {
    if (edad <= 18) return "0-18";
    if (edad <= 35) return "19-35";
    if (edad <= 60) return "36-60";
    return "60+";
  };

  // =========================
  // CARDS
  // =========================
  const totalPacientes = reports.length;
  const totalReportes = reports.length;

  const totalLesiones = reports.reduce(
    (acc, r) => acc + (r.lesiones?.length || 0),
    0
  );

  const totalInsumos = reports.reduce(
    (acc, r) =>
      acc +
      (r.insumos?.reduce((s, i) => s + (i.cantidad || 0), 0) || 0),
    0
  );

  // =========================
  // PACIENTES
  // =========================
  const generoCount = countBy(
    reports,
    r => r.paciente?.genero
  );

  const edadCount = countBy(
    reports,
    r => ageRange(r.paciente?.edad ?? 0)
  );

  // =========================
  // REPORTES
  // =========================
  const mensualCount = countBy(
    reports,
    r => {
      const d = new Date(r.fechaHora);
      return isNaN(d)
        ? null
        : d.toLocaleString("es-MX", { month: "short" });
    }
  );

  const trasladoCount = {
    Sí: reports.filter(r => r.trasladoAceptado).length,
    No: reports.filter(r => !r.trasladoAceptado).length,
  };

  const firmasCount = {
    Completas: reports.filter(
      r => r.firmas?.paciente && r.firmas?.operador
    ).length,
    Incompletas: reports.filter(
      r => !(r.firmas?.paciente && r.firmas?.operador)
    ).length,
  };

  // =========================
  // LESIONES
  // =========================
  const todasLesiones = reports.flatMap(r => r.lesiones || []);

  const lesionesFrecuentes = countBy(
    todasLesiones,
    l => l
  );

  const todasRegiones = reports.flatMap(
    r => r.regionesAfectadas || []
  );

  const lesionesAnatomia = countBy(
    todasRegiones,
    r => r
  );

  // =========================
  // INSUMOS
  // =========================
  const insumosCount = {};
  reports.forEach(r => {
    r.insumos?.forEach(i => {
      insumosCount[i.nombre] =
        (insumosCount[i.nombre] || 0) + (i.cantidad || 0);
    });
  });

  // =========================
  // PERSONAL
  // =========================
  const paramedicosCount = countBy(
    reports,
    r => r.unidad?.operador
  );

  // =========================
  // UBICACIÓN
  // =========================
  const ubicacionCount = countBy(
    reports,
    r => r.lugar
  );

  // =========================
  // OUTPUT FINAL (SHAPE EXACTO)
  // =========================
  return {
    cards: {
      totalPacientes,
      totalReportes,
      totalLesiones,
      totalInsumos,
    },

    pacientes: {
      genero: {
        labels: Object.keys(generoCount),
        values: Object.values(generoCount),
      },
      edad: {
        labels: Object.keys(edadCount),
        values: Object.values(edadCount),
      },
    },

    reportes: {
      mensual: {
        labels: Object.keys(mensualCount),
        values: Object.values(mensualCount),
      },
      traslado: {
        labels: ["Sí", "No"],
        values: [trasladoCount.Sí, trasladoCount.No],
      },
      firmas: {
        labels: ["Completas", "Incompletas"],
        values: [firmasCount.Completas, firmasCount.Incompletas],
      },
    },

    lesiones: {
      frecuentes: {
        labels: Object.keys(lesionesFrecuentes),
        values: Object.values(lesionesFrecuentes),
      },
      anatomia: {
        labels: Object.keys(lesionesAnatomia),
        values: Object.values(lesionesAnatomia),
      },
    },

    insumos: {
      utilizados: {
        labels: Object.keys(insumosCount),
        values: Object.values(insumosCount),
      },
    },

    personal: {
      paramedicos: {
        labels: Object.keys(paramedicosCount),
        values: Object.values(paramedicosCount),
      },
    },

    ubicacion: {
      lugares: {
        labels: Object.keys(ubicacionCount),
        values: Object.values(ubicacionCount),
      },
    },

    kpis: {
      tendencia: {
        labels: Object.keys(mensualCount),
        values: Object.values(mensualCount),
      },
    },
  };
}