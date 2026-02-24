import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

export default function LineChart({
  labels,
  data,
  label = "Tendencia",
  borderColor = "#27AE60", // Forest Green
  backgroundColor = "rgba(39, 174, 96, 0.1)", // Light Forest Green
  height = 300,
}) {
  const chartData = {
    labels,
    datasets: [
      {
        label,
        data,
        borderColor,
        backgroundColor,
        fill: true,
        tension: 0.4, // Smooth curves
        pointRadius: 4,
        pointBackgroundColor: "#fff",
        pointBorderColor: borderColor,
        pointBorderWidth: 2,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(44, 62, 80, 0.9)",
        intersect: false,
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
          color: "#7F8C8D",
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#7F8C8D",
        },
      },
    },
  };

  return (
    <div style={{ height, position: "relative" }}>
      <Line data={chartData} options={options} />
    </div>
  );
}
