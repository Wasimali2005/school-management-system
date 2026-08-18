"use client";

import React, { useEffect, useRef, useState } from "react";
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
  ChartData,
  ChartOptions,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsis, faAngleDown } from "@fortawesome/free-solid-svg-icons";

// Register ChartJS plugins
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

export default function EarningsChart() {
  const [selectedDate, setSelectedDate] = useState("Jan 20, 2019");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dates = ["Jan 20, 2019", "Feb 20, 2019", "Mar 20, 2019", "Apr 20, 2019"];

  const data: ChartData<"line"> = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Total Collections",
        data: [0, 45, 18, 60, 68, 48, 90, 75],
        borderColor: "#2866ff",
        backgroundColor: "rgba(40, 102, 255, 0.85)",
        borderWidth: 0,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 5,
      },
      {
        label: "Fees Collection",
        data: [0, 48, 10, 48, 12, 68, 45, 70],
        borderColor: "#ff0000",
        backgroundColor: "rgba(255, 0, 0, 0.85)",
        borderWidth: 0,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 5,
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: "index",
        intersect: false,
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
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 25,
          color: "#8a909d",
          font: {
            family: "'Hanken Grotesk', sans-serif",
            size: 11,
          },
          callback: function (value) {
            if (value === 0) return "0";
            return `${value}k`;
          },
        },
        grid: {
          color: "#f3f4f6",
        },
        border: {
          display: false,
        },
      },
      x: {
        ticks: {
          color: "#8a909d",
          font: {
            family: "'Hanken Grotesk', sans-serif",
            size: 11,
          },
        },
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 relative border border-gray-100/50 flex flex-col justify-between">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Earnings</h2>
        <button
          aria-label="Earnings options"
          className="text-gray-400 hover:text-gray-600 p-1"
        >
          <FontAwesomeIcon icon={faEllipsis} />
        </button>
      </div>

      {/* Stats and Date Filter */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-6 sm:gap-8">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <span className="w-3 h-3 rounded-full bg-blue-500 shrink-0"></span>
              <span>Total Collections</span>
            </div>
            <div className="text-2xl font-bold text-gray-800 ml-5">$ 75,000</div>
          </div>
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <span className="w-3 h-3 rounded-full bg-red-500 shrink-0"></span>
              <span>Fees Collection</span>
            </div>
            <div className="text-2xl font-bold text-gray-800 ml-5">$ 15,000</div>
          </div>
        </div>

        {/* Date Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="text-gray-500 text-sm font-medium flex items-center gap-2 cursor-pointer hover:text-gray-800 py-1"
            aria-expanded={isDropdownOpen}
          >
            <span>{selectedDate}</span>
            <FontAwesomeIcon icon={faAngleDown} className="text-xs" />
          </button>
          {isDropdownOpen && (
            <div className="absolute right-0 mt-1 w-36 bg-white rounded-md shadow-lg py-1 z-30 border border-gray-100 text-xs">
              {dates.map((date) => (
                <button
                  key={date}
                  onClick={() => {
                    setSelectedDate(date);
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 hover:bg-gray-50 ${
                    selectedDate === date ? "font-bold text-brand" : "text-gray-700"
                  }`}
                >
                  {date}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-64 w-full relative">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
