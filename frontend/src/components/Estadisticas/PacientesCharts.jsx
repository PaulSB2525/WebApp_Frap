import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function PacientesCharts({ pacientes, reportes }) {
  const [lineData, setLineData] = useState({ datasets: [] });
  const [barData, setBarData] = useState({ datasets: [] });
  const [pieData, setPieData] = useState({ datasets: [] });

  // Common Options
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        titleColor: "#1f2937",
        bodyColor: "#1f2937",
        borderColor: "#e5e7eb",
        borderWidth: 1,
        cornerRadius: 8,
        padding: 10,
        titleFont: { size: 14, weight: "bold" },
        bodyFont: { size: 13 },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#6c757d", font: { size: 12 } },
      },
      y: {
        grid: { color: "#f0f0f0", borderDash: [0] },
        ticks: { color: "#6c757d", font: { size: 12 } },
        beginAtZero: true,
      },
    },
  };

  // Pie Options (No scales)
  const pieOptions = {
    ...commonOptions,
    scales: {}, // Remove scales for Pie
    plugins: {
      ...commonOptions.plugins,
      legend: {
        display: true,
        position: "bottom",
        labels: { usePointStyle: true, padding: 20 },
      },
    },
  };

  useEffect(() => {
    // 1. Line Chart Data (Pacientes por mes)
    if (reportes?.mensual?.labels) {
      setLineData({
        labels: reportes.mensual.labels,
        datasets: [
          {
            label: "Pacientes",
            data: reportes.mensual.values,
            borderColor: "#198754", // Bootstrap Success (Green) or similar
            backgroundColor: (context) => {
              const chart = context.chart;
              const { ctx, chartArea } = chart;
              if (!chartArea) return null;
              const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
              gradient.addColorStop(0, "rgba(25, 135, 84, 0.0)");
              gradient.addColorStop(1, "rgba(25, 135, 84, 0.25)");
              return gradient;
            },
            tension: 0.4,
            fill: true,
            pointBackgroundColor: "#fff",
            pointBorderColor: "#198754",
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
            borderWidth: 3,
          },
        ],
      });
    }

    // 2. Bar Chart Data (Edad)
    if (pacientes?.edad?.labels) {
      setBarData({
        labels: pacientes.edad.labels,
        datasets: [
          {
            label: "Pacientes",
            data: pacientes.edad.values,
            backgroundColor: "#0dcaf0", // Cyan/Info
            hoverBackgroundColor: "#0aa2c0",
            borderRadius: 6,
            barThickness: 40,
          },
        ],
      });
    }

    // 3. Pie Chart Data (Genero)
    if (pacientes?.genero?.labels) {
      setPieData({
        labels: pacientes.genero.labels,
        datasets: [
          {
            data: pacientes.genero.values,
            backgroundColor: ["#3b82f6", "#ec4899", "#a855f7"], // Blue, Pink, Purple
            borderWidth: 2,
            borderColor: "#ffffff",
            hoverOffset: 4,
          },
        ],
      });
    }
  }, [pacientes, reportes]);

  if (
    !pacientes?.genero?.labels?.length ||
    !pacientes?.edad?.labels?.length ||
    !reportes?.mensual?.labels?.length
  ) {
    return <p className="text-muted">No hay datos de pacientes</p>;
  }

  return (
    <div className="row g-4">
      {/* Pie Chart: Género */}
      <div className="col-lg-6">
        <div className="card mb-4 shadow border-0 rounded-4 h-100">
          <div className="card-header bg-white border-bottom-0 pt-4 px-4">
            <h5 className="fw-bold text-dark mb-0">Pacientes por género</h5>
          </div>
          <div className="card-body px-4 pb-4">
            <div style={{ height: "300px" }}>
              <Pie data={pieData} options={pieOptions} />
            </div>
          </div>
        </div>
      </div>

      {/* Bar Chart: Edad */}
      <div className="col-lg-6">
        <div className="card mb-4 shadow border-0 rounded-4 h-100">
          <div className="card-header bg-white border-bottom-0 pt-4 px-4">
            <h5 className="fw-bold text-dark mb-0">Rangos de edad</h5>
          </div>
          <div className="card-body px-4 pb-4">
            <div style={{ height: "300px" }}>
              <Bar data={barData} options={commonOptions} />
            </div>
          </div>
        </div>
      </div>

      {/* Line Chart: Mensual */}
      <div className="col-lg-12">
        <div className="card mb-4 shadow border-0 rounded-4">
          <div className="card-header bg-white border-bottom-0 pt-4 px-4">
            <h5 className="fw-bold text-dark mb-0">Pacientes atendidos por mes</h5>
          </div>
          <div className="card-body px-4 pb-4">
            <div style={{ height: "350px" }}>
              <Line data={lineData} options={commonOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
