import React, { useRef, useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function KPIsCharts({ data }) {
  const chartRef = useRef(null);
  const [chartData, setChartData] = useState({ datasets: [] });

  useEffect(() => {
    if (data?.tendencia?.labels && data?.tendencia?.values) {
       setChartData({
        labels: data.tendencia.labels,
        datasets: [
          {
            label: 'Emergencias',
            data: data.tendencia.values,
            borderColor: '#0d6efd', // Bootstrap primary
            backgroundColor: (context) => {
              const chart = context.chart;
              const { ctx, chartArea } = chart;
              if (!chartArea) return null;

              const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
              gradient.addColorStop(0, 'rgba(13, 110, 253, 0.0)'); // Transparente abajo
              gradient.addColorStop(1, 'rgba(13, 110, 253, 0.25)'); // Color arriba
              return gradient;
            },
            tension: 0.4,
            fill: true,
            pointBackgroundColor: '#fff',
            pointBorderColor: '#0d6efd',
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
            borderWidth: 3,
          },
        ],
      });
    }
  }, [data]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1f2937',
        bodyColor: '#1f2937',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 10,
        displayColors: false,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 13 },
        callbacks: {
          label: (context) => ` ${context.parsed.y} Emergencias`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: '#6c757d',
          font: { size: 12 },
        },
      },
      y: {
        grid: {
          color: '#f0f0f0',
          borderDash: [0], // Solid light lines
        },
        ticks: {
          color: '#6c757d',
          font: { size: 12 },
        },
        beginAtZero: true,
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
  };

  if (!data?.tendencia?.labels?.length) {
    return <p className="text-muted">No hay datos de KPIs</p>;
  }

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="card mb-4 shadow border-0 rounded-4">
          <div className="card-header bg-white border-bottom-0 pt-4 px-4">
            <h5 className="fw-bold text-dark mb-0">Tendencia mensual de emergencias</h5>
          </div>
          <div className="card-body px-4 pb-4">
            <div style={{ height: '350px' }}>
              <Line ref={chartRef} data={chartData} options={options} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
