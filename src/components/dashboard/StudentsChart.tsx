"use client";

import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsis } from "@fortawesome/free-solid-svg-icons";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function StudentsChart() {
  const data: ChartData<"doughnut"> = {
    labels: ["Female Students", "Male Students"],
    datasets: [
      {
        data: [45000, 105000],
        backgroundColor: ["#2866ff", "#ff9d01"],
        borderWidth: 0,
        hoverOffset: 6,
      },
    ],
  };

  const options: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#042954",
        titleFont: {
          family: "'Hanken Grotesk', sans-serif",
          size: 12,
        },
        bodyFont: {
          family: "'Hanken Grotesk', sans-serif",
          size: 12,
        },
        padding: 10,
        cornerRadius: 6,
        callbacks: {
          label: function (context) {
            const val = context.raw as number;
            return ` ${context.label}: ${val.toLocaleString()}`;
          },
        },
      },
    },
    layout: {
      padding: 10,
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 flex flex-col justify-between border border-gray-100/50">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Students</h2>
        <button
          aria-label="Students options"
          className="text-gray-400 hover:text-gray-600 p-1"
        >
          <FontAwesomeIcon icon={faEllipsis} />
        </button>
      </div>

      {/* Doughnut Chart */}
      <div className="flex-1 flex flex-col items-center justify-center relative min-h-[220px]">
        <div className="h-52 w-52 relative">
          <Doughnut data={data} options={options} />
        </div>
      </div>

      {/* Legend / Breakdown Footer */}
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
        <div>
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
            <span className="w-4 h-1 rounded-full bg-blue-600"></span>
            <span>Female Students</span>
          </div>
          <div className="font-bold text-gray-800 text-base">45,000</div>
        </div>

        <div className="w-px bg-gray-200 h-8"></div>

        <div className="text-right">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-1 justify-end">
            <span className="w-4 h-1 rounded-full bg-brand"></span>
            <span>Male Students</span>
          </div>
          <div className="font-bold text-gray-800 text-base">1,05,000</div>
        </div>
      </div>
    </div>
  );
}
