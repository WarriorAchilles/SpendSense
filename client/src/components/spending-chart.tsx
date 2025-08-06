import { useQuery } from "@tanstack/react-query";
import { Line } from "react-chartjs-2";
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
} from "chart.js";
import type { SpendingTrend } from "@shared/schema";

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

export default function SpendingChart() {
  const { data: spendingTrends = [] } = useQuery<SpendingTrend[]>({
    queryKey: ["/api/analytics/spending-trends"],
  });

  const chartData = {
    labels: spendingTrends.map(trend => trend.period),
    datasets: [
      {
        label: "Weekly Spending",
        data: spendingTrends.map(trend => trend.amount),
        borderColor: "hsl(207, 90%, 54%)",
        backgroundColor: "hsla(207, 90%, 54%, 0.1)",
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "hsl(207, 90%, 54%)",
        pointBorderColor: "hsl(222, 23%, 11%)",
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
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
        backgroundColor: "hsl(220, 13%, 18%)",
        titleColor: "hsl(210, 40%, 98%)",
        bodyColor: "hsl(210, 40%, 98%)",
        borderColor: "hsl(217, 19%, 27%)",
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: (context: any) => `$${context.parsed.y}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: "hsl(217, 19%, 27%)",
        },
        ticks: {
          color: "hsl(215, 13%, 65%)",
          callback: function (value: any) {
            return "$" + value;
          },
        },
      },
      x: {
        grid: {
          color: "hsl(217, 19%, 27%)",
        },
        ticks: {
          color: "hsl(215, 13%, 65%)",
        },
      },
    },
    elements: {
      point: {
        hoverBackgroundColor: "hsl(142, 71%, 45%)",
      },
    },
  };

  return (
    <div className="h-48 w-full">
      <Line data={chartData} options={options} />
    </div>
  );
}
