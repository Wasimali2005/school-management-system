"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsis } from "@fortawesome/free-solid-svg-icons";

export default function ExpensesChart() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/50 flex flex-col justify-between">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Expenses</h2>
        <button
          aria-label="Expenses options"
          className="text-gray-400 hover:text-gray-600 p-1"
        >
          <FontAwesomeIcon icon={faEllipsis} />
        </button>
      </div>

      {/* Monthly Figures */}
      <div className="flex justify-between text-center mb-6 border-b border-gray-100 pb-2">
        <div className="flex-1">
          <div className="text-xs text-gray-500 mb-1 font-medium">Jan 2019</div>
          <div className="font-bold text-gray-800 relative pb-2 text-sm sm:text-base">
            $ 15,000
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-green-400"></span>
          </div>
        </div>
        <div className="flex-1">
          <div className="text-xs text-gray-500 mb-1 font-medium">Feb 2019</div>
          <div className="font-bold text-gray-800 relative pb-2 text-sm sm:text-base">
            $ 10,000
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-blue-500"></span>
          </div>
        </div>
        <div className="flex-1">
          <div className="text-xs text-gray-500 mb-1 font-medium">Mar 2019</div>
          <div className="font-bold text-gray-800 relative pb-2 text-sm sm:text-base">
            $ 8,000
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-brand"></span>
          </div>
        </div>
      </div>

      {/* Bar Chart Representation with Y-Axis */}
      <div className="h-64 w-full relative flex items-end justify-center gap-6 px-6 sm:px-8">
        {/* Jan Bar */}
        <div className="relative h-full flex flex-col justify-end items-center flex-1 z-10">
          <div
            className="w-full bg-green-400 h-[80%] rounded-t-sm transition-all duration-500 hover:brightness-105"
            title="Jan 2019: $15,000"
          ></div>
        </div>

        {/* Feb Bar */}
        <div className="relative h-full flex flex-col justify-end items-center flex-1 z-10">
          <div
            className="w-full bg-blue-500 h-[65%] rounded-t-sm transition-all duration-500 hover:brightness-105"
            title="Feb 2019: $10,000"
          ></div>
        </div>

        {/* Mar Bar */}
        <div className="relative h-full flex flex-col justify-end items-center flex-1 z-10">
          <div
            className="w-full bg-brand h-[50%] rounded-t-sm transition-all duration-500 hover:brightness-105"
            title="Mar 2019: $8,000"
          ></div>
        </div>

        {/* Y-Axis Grid Lines & Labels */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-0">
          <div className="border-t border-gray-100 flex items-center h-0">
            <span className="absolute -left-1 text-[10px] text-gray-400 bg-white pr-1">150k</span>
          </div>
          <div className="border-t border-gray-100 flex items-center h-0">
            <span className="absolute -left-1 text-[10px] text-gray-400 bg-white pr-1">125k</span>
          </div>
          <div className="border-t border-gray-100 flex items-center h-0">
            <span className="absolute -left-1 text-[10px] text-gray-400 bg-white pr-1">100k</span>
          </div>
          <div className="border-t border-gray-100 flex items-center h-0">
            <span className="absolute -left-1 text-[10px] text-gray-400 bg-white pr-1">75k</span>
          </div>
          <div className="border-t border-gray-100 flex items-center h-0">
            <span className="absolute -left-1 text-[10px] text-gray-400 bg-white pr-1">50k</span>
          </div>
          <div className="border-t border-gray-100 flex items-center h-0">
            <span className="absolute -left-1 text-[10px] text-gray-400 bg-white pr-1">25k</span>
          </div>
          <div className="border-t border-gray-200 flex items-center h-0">
            <span className="absolute -left-1 text-[10px] text-gray-400 bg-white pr-1">0</span>
          </div>
        </div>
      </div>
    </div>
  );
}
