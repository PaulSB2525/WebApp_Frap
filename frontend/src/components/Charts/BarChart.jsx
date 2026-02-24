import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function BarChart({
  labels,
  data,
  label = "Cantidad",
  backgroundColor = "rgba(52, 152, 219, 0.7)", // Tech Blue
  borderColor = "rgba(52, 152, 219, 1)",
  height = 300,
}) {
  const chartData = {
    labels,
    datasets: [
      {
        label,
        data,
        backgroundColor,
        borderColor,
        borderWidth: 1,
        borderRadius: 4, // Modern touch
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Cleaner look often doesn't need legend for single series
      },
      tooltip: {
        backgroundColor: "rgba(44, 62, 80, 0.9)",
        titleFont: { size: 13 },
        bodyFont: { size: 13 },
        padding: 10,
        cornerRadius: 4,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(0, 0, 0, 0.05)",
          drawBorder: false,
        },
        ticks: {
          font: { size: 11 },
          color: "#7F8C8D",
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: { size: 11 },
          color: "#7F8C8D",
        },
      },
    },
  };

  return (
    <div style={{ height, position: "relative" }}>
      <Bar data={chartData} options={options} />
    </div>
  );
}
