import React from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from "chart.js";
import { ordersSummary } from "../data/mock";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function OrdersSummarySection() {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { x: { grid: { display: false } }, y: { grid: { display: false } } },
  };

  const data = {
    labels: ordersSummary.chart.labels,
    datasets: ordersSummary.chart.datasets,
  };

  const isPositive = ordersSummary.change.direction === "up";

  return (
    <div className="bg-white p-6 rounded-lg shadow flex flex-col overflow-hidden">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold">{ordersSummary.title}</h3>
          <p className="text-2xl font-bold mt-1">
            {ordersSummary.total.toLocaleString()}
          </p>
          <p
            className={`text-sm ${
              isPositive ? "text-green-500" : "text-red-500"
            }`}
          >
            {ordersSummary.change.percent}{" "}
            <span className="text-gray-500">{ordersSummary.change.label}</span>
          </p>
          <p className="text-sm text-gray-400 mt-1">{ordersSummary.period}</p>
        </div>
        <button className="text-sm border px-3 py-1 rounded hover:bg-gray-100">
          View Report
        </button>
      </div>
      <div className="flex-1 h-[150px]">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
