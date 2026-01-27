import jsPDF from "jspdf";

// 🔹 FRAP POR PÁGINA
import frapPage1 from "../assets/frap_page1.png";
import frapPage2 from "../assets/frap_page2.png";

// ================== MÁRGENES ==================
const MARGIN_LEFT = 1.20;
const MARGIN_TOP = 1.45;

// Helper para offset
const pos = (x, y) => ({
  x: x + MARGIN_LEFT,
  y: y + MARGIN_TOP,
});

export function generateFrapPDF(report) {
  try {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "cm",
      format: "letter",
      compress: true,
    });

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);

    // =================================================
    // ================== PÁGINA 1 =====================
    // =================================================
    doc.addImage(
      frapPage1,
      "PNG",
      0,
      0,
      21.59,
      27.94,
      undefined,
      "FAST" // 🔥 compresión rápida
    );

    // ===== FECHA Y HORA =====
    const fecha = new Date(report.fechaHora);

    doc.text(String(fecha.getFullYear()), pos(1.78, 1.12).x, pos(1.78, 1.12).y);
    doc.text(String(fecha.getMonth() + 1).padStart(2, "0"), pos(6.70, 1.12).x, pos(6.70, 1.12).y);
    doc.text(String(fecha.getDate()).padStart(2, "0"), pos(11.55, 1.12).x, pos(11.55, 1.12).y);
    doc.text(
      fecha.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" }),
      pos(16.33, 1.12).x,
      pos(16.33, 1.12).y
    );

    // ===== LUGAR =====
    const lugarMap = {
      "½ Mosca": [5.80, 2.40],
      "Glorieta": [5.80, 3.14],
      "Toboganes": [5.80, 3.85],
      "Hollo negro": [5.80, 4.55],
      "½ Espinazo": [5.80, 5.27],
      "Brujitas": [5.80, 5.95],
      "Obsidiana": [5.80, 6.66],

      "Mosca": [12.30, 2.40],
      "Huevona": [12.30, 3.14],
      "Toboganes Viejo": [12.30, 3.85],
      "Pinitos": [12.30, 4.55],
      "Vaca Muerta": [12.30, 5.27],
      "Pípila": [12.30, 5.95],
      "Campeón del Mundo": [12.30, 6.66],

      "Garrison": [18.65, 2.40],
      "Árbol": [18.65, 3.14],
      "Hermosisíma": [18.65, 3.85],
      "Espinazo": [18.65, 4.55],
      "Arenosas": [18.65, 5.27],
      "Geotérmica": [18.65, 5.95],
      "Pirinola": [18.65, 6.66],
    };

    if (lugarMap[report.lugar]) {
      const [x, y] = lugarMap[report.lugar];
      doc.text("X", pos(x, y).x, pos(x, y).y);
    }

    // ===== DATOS PACIENTE =====
    doc.text(report.paciente?.nombre || "", pos(3.40, 8.15).x, pos(3.40, 8.15).y);
    doc.text(String(report.paciente?.edad || ""), pos(13.13, 8.15).x, pos(13.13, 8.15).y);
    doc.text(report.paciente?.genero || "", pos(17.40, 8.15).x, pos(17.40, 8.15).y);

    // ===== ALERGIAS / PATOLOGÍAS / MEDICAMENTOS =====
    doc.text((report.alergias || "Ninguna").toString(), pos(3.40, 8.83).x, pos(3.40, 8.83).y);
    doc.text((report.patologias || "Ninguna").toString(), pos(13.10, 8.83).x, pos(13.10, 8.83).y);
    doc.text((report.medicamentos || "Ninguno").toString(), pos(3.40, 9.55).x, pos(3.40, 9.55).y);

    // ===== SIGNOS VITALES =====
    const sv = report.signosVitales || {};
    doc.text(String(sv.temperatura || ""), pos(1.80, 11.00).x, pos(1.80, 11.00).y);
    doc.text(String(sv.fc || ""), pos(5.00, 11.00).x, pos(5.00, 11.00).y);
    doc.text(String(sv.fr || ""), pos(8.24, 11.00).x, pos(8.24, 11.00).y);
    doc.text(String(sv.spo2 || ""), pos(11.55, 11.00).x, pos(11.55, 11.00).y);
    doc.text(String(sv.ta || ""), pos(14.70, 11.00).x, pos(14.70, 11.00).y);
    doc.text(String(sv.glu || ""), pos(17.95, 11.00).x, pos(17.95, 11.00).y);

    // ===== GLASGOW =====
    const marcar = (cond, x, y) =>
      cond && doc.text("X", pos(x, y).x, pos(x, y).y);
    
    const nc = report.nivelConciencia || {};
    
    // ===== MOTORA =====
    marcar(nc.motora === 6, 5.15, 13.20);
    marcar(nc.motora === 5, 5.15, 13.80);
    marcar(nc.motora === 4, 5.15, 14.55);
    marcar(nc.motora === 3, 5.15, 15.25);
    marcar(nc.motora === 2, 5.15, 15.95);
    marcar(nc.motora === 1, 5.15, 16.60);
    
    // ===== VERBAL =====
    marcar(nc.verbal === 5, 10.90, 13.20);
    marcar(nc.verbal === 4, 10.90, 13.80);
    marcar(nc.verbal === 3, 10.90, 14.55);
    marcar(nc.verbal === 2, 10.90, 15.25);
    marcar(nc.verbal === 1, 10.90, 15.95);
    
    // ===== OCULAR =====
    marcar(nc.ocular === 4, 16.60, 13.20);
    marcar(nc.ocular === 3, 16.60, 13.80);
    marcar(nc.ocular === 2, 16.60, 14.55);
    marcar(nc.ocular === 1, 16.60, 15.25);
    
    // ===== TOTAL =====
    if (nc.total !== undefined && nc.total !== null) {
      doc.text(
        String(nc.total),
        pos(18.18, 14.85).x,
        pos(18.18, 14.85).y
      );
    }

    // ===== PUPILAS =====
    const pupilas = report.pupilas || [];

    marcar(pupilas.includes("Isocóricas"), 4.30, 18.08);
    marcar(pupilas.includes("Anisocóricas"), 9.15, 18.08);
    marcar(pupilas.includes("Midriasis"), 14.00, 18.08);
    marcar(pupilas.includes("Puntiformes"), 18.75, 18.08);

    // ===== LESIONES =====
    const lesionMap = {
      "Laceración": [4.40, 19.50],
      "Luxación": [4.40, 20.20],
      "Hematoma": [4.40, 20.95],
      "Quemadura": [4.40, 21.60],
    
      "Abrasión": [9.30, 19.50],
      "Fractura": [9.30, 20.20],
      "Avulsión": [9.30, 20.95],
      "Otro": [9.00, 21.60],
    
      "Confusión": [14.15, 19.50],
      "Esguince": [14.15, 20.20],
      "Edema": [14.15, 20.95],
    
      "Síncope": [18.72, 19.50],
      "Inconsciente": [18.72, 20.20],
      "Punción": [18.72, 20.95],
    };
    
    const OTRO_POS = lesionMap["Otro"];
    
    (report.lesiones || []).forEach((lesion) => {
      const coords = lesionMap[lesion] || OTRO_POS;
    
      const [x, y] = coords;
      doc.text("X", pos(x, y).x, pos(x, y).y);
    });

    // ===== INSUMOS =====
    const insumoMap = {
      "Jabón Quirúrgico": [4.50, 23.02],
      "Algodón": [4.50, 23.74],
      "Guantes": [4.50, 24.46],
      "Gasas estériles": [9.36, 23.02],
      "Cinta de Tela": [9.36, 23.74],
      "Cubrebocas": [9.36, 24.46],
      "Vendas 5cm": [14.24, 23.02],
      "Vendas 10cm": [14.24, 23.74],
      "Vendas 20cm": [14.24, 24.46],
      "Botella de Agua": [18.76, 23.02],
      "Gel Tópico": [18.76, 23.74],
      "Parches Protectores": [18.76, 24.46],
    };

    (report.insumos || []).forEach(({ nombre, cantidad }) => {
      if (!insumoMap[nombre]) return;
    
      const [x, y] = insumoMap[nombre];
    
      doc.text(
        String(cantidad),
        pos(x, y).x,
        pos(x, y).y,
        { align: "center" }
      );
    });

    // =================================================
    // ================== PÁGINA 2 =====================
    // =================================================
    doc.addPage();
    doc.addImage(
      frapPage2,
      "PNG",
      0,
      0,
      21.59,
      27.94,
      undefined,
      "FAST"
    );

    doc.text(report.observaciones || "", pos(0.35, 1.10).x, pos(0.35, 1.10).y, { maxWidth: 8.8 });
    doc.text(report.recomendaciones || "", pos(9.95, 1.10).x, pos(9.95, 1.10).y, { maxWidth: 8.8 });

    doc.text(report.nombreRecibeAtencion || "", pos(0.35, 6.50).x, pos(0.35, 6.50).y);
    doc.text(report.nombreFirmaPaciente || "", pos(0.35, 10.00).x, pos(0.35, 10.00).y);

    doc.save(`FRAP_${report.id || "temp"}.pdf`);
  } catch (error) {
    console.error("Error al generar el PDF:", error);
    alert("Error al generar el PDF. Revisa la consola.");
  }
}