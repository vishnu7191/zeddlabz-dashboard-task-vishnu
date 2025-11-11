import React from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { orderTimeData } from "../data/mock";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function OrderTimeSection() {
  const data = {
    labels: orderTimeData.segments.map((s) => s.label),
    datasets: [
      {
        data: orderTimeData.segments.map((s) => s.value),
        backgroundColor: orderTimeData.segments.map((s) => s.color),
        borderWidth: 0,
        cutout: "70%", // thicker ring to match Figma
        hoverOffset: 6,
      },
    ],
  };

  const options = {
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1e1b4b", // dark tooltip background
        titleColor: "#ffffff",
        bodyColor: "#ffffff",
        bodyFont: { size: 12 },
        displayColors: false,
        callbacks: {
          title: (context) => context[0].label,
          label: (context) => {
            const label = context.label || "";
            if (label === "Afternoon") return "1pm – 4pm";
            if (label === "Evening") return "6pm – 9pm";
            if (label === "Morning") return "9am – 12pm";
            return "";
          },
          afterLabel: () =>
            `${orderTimeData.totalOrders.toLocaleString()} orders`,
        },
      },
    },
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow flex flex-col justify-between">
      {/* Header */}
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            {orderTimeData.title}
          </h3>
          <p className="text-sm text-gray-400">{orderTimeData.period}</p>
        </div>
        <button className="text-sm border px-3 py-1 rounded hover:bg-gray-100">
          View Report
        </button>
      </div>

      {/* Chart and Center Label */}
      <div className="flex flex-col items-center flex-1 justify-center mt-2">
        <div className="relative w-44 h-44">
          <Doughnut data={data} options={options} />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-gray-700 font-semibold text-base">
              {orderTimeData.totalOrders.toLocaleString()}
            </span>
            <span className="text-xs text-gray-400">orders</span>
          </div>
        </div>

        {/* Custom legend under chart */}
        <div className="flex justify-center mt-4 text-sm">
          {orderTimeData.segments.map((s, i) => (
            <div
              key={i}
              className="flex items-center mx-3 text-gray-600"
            >
              <span
                className="w-2.5 h-2.5 rounded-full mr-2"
                style={{ backgroundColor: s.color }}
              ></span>
              <span className="text-gray-700 mr-1">{s.label}</span>
              <span className="text-gray-400">{s.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
