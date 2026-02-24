import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PieChart({
  labels,
  data,
  title,
  colors = [
    "#3498DB", // Blue
    "#2ECC71", // Green
    "#E74C3C", // Red
    "#F1C40F", // Yellow
    "#9B59B6", // Purple
    "#34495E", // Dark Blue
    "#1ABC9C", // Teal
    "#E67E22", // Orange
  ],
  height = 300,
}) {
  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: colors,
        borderWidth: 2,
        borderColor: "#ffffff",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right",
        labels: {
          usePointStyle: true,
          boxWidth: 10,
          font: {
            size: 11,
          },
          color: "#7F8C8D",
        },
      },
      title: {
        display: !!title,
        text: title,
        color: "#2C3E50",
        font: { size: 14, weight: "bold" },
      },
    },
  };

  return (
    <div style={{ height, position: "relative" }}>
      <Pie data={chartData} options={options} />
    </div>
  );
}
