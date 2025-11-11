import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
import { revenueData } from "../data/mock";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function RevenueSection() {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { borderDash: [4, 4] } },
    },
  };

  const data = {
    labels: revenueData.chart.labels,
    datasets: revenueData.chart.datasets,
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow flex flex-col overflow-hidden">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold">{revenueData.title}</h3>
          <p className="text-2xl font-bold mt-1">{revenueData.total}</p>
          <p className="text-sm text-green-500">
            {revenueData.change.percent}{" "}
            <span className="text-gray-500">{revenueData.change.label}</span>
          </p>
          <p className="text-sm text-gray-400 mt-1">{revenueData.period}</p>
        </div>
        <button className="text-sm border px-3 py-1 rounded hover:bg-gray-100">View Report</button>
      </div>
      <div className="flex-1 h-[200px]">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
