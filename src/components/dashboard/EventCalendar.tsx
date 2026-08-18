"use client";

import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEllipsis,
  faAngleLeft,
  faAngleRight,
} from "@fortawesome/free-solid-svg-icons";

export default function EventCalendar() {
  const [viewMode, setViewMode] = useState<"Day" | "Week" | "Month">("Month");
  const [currentMonthIndex, setCurrentMonthIndex] = useState(7); // August (0-indexed)
  const [currentYear, setCurrentYear] = useState(2026);
  const [selectedDay, setSelectedDay] = useState(18);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const handlePrevMonth = () => {
    if (currentMonthIndex === 0) {
      setCurrentMonthIndex(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonthIndex((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonthIndex === 11) {
      setCurrentMonthIndex(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonthIndex((m) => m + 1);
    }
  };

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // August 2026 grid layout exactly matching the Stitch design
  const prevMonthDays = [26, 27, 28, 29, 30, 31];
  const currentMonthDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const nextMonthDays = [1, 2, 3, 4, 5];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/50 flex flex-col justify-between">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Event Calender</h2>
        <button
          aria-label="Calendar options"
          className="text-gray-400 hover:text-gray-600 p-1"
        >
          <FontAwesomeIcon icon={faEllipsis} />
        </button>
      </div>

      {/* Month & Navigation */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-gray-800 text-base">
          {months[currentMonthIndex]} {currentYear}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={handlePrevMonth}
            aria-label="Previous month"
            className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
          >
            <FontAwesomeIcon icon={faAngleLeft} className="text-xs" />
          </button>
          <button
            onClick={handleNextMonth}
            aria-label="Next month"
            className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
          >
            <FontAwesomeIcon icon={faAngleRight} className="text-xs" />
          </button>
        </div>
      </div>

      {/* View Toggle Tabs */}
      <div className="flex justify-center mb-6">
        <div className="bg-gray-100 rounded-full p-1 flex text-sm font-medium">
          {(["Day", "Week", "Month"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-4 py-1.5 rounded-full transition-all text-xs font-semibold ${
                viewMode === mode
                  ? "bg-pink-500 text-white shadow-xs"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Days of Week */}
      <div className="grid grid-cols-7 gap-1 text-center text-xs mb-3 font-bold text-gray-800">
        {daysOfWeek.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      {/* Dates Grid */}
      <div className="grid grid-cols-7 gap-y-3 gap-x-1 text-center text-sm">
        {/* Previous Month Overflow */}
        {prevMonthDays.map((day, idx) => (
          <div key={`prev-${idx}`} className="text-gray-300 select-none py-0.5">
            {day}
          </div>
        ))}

        {/* Current Month */}
        {currentMonthDays.map((day) => {
          const isSelected = day === selectedDay;
          return (
            <div key={`curr-${day}`} className="py-0.5">
              {isSelected ? (
                <button
                  onClick={() => setSelectedDay(day)}
                  className="bg-yellow-100 text-yellow-600 rounded-full w-7 h-7 mx-auto flex items-center justify-center font-bold shadow-xs hover:bg-yellow-200 transition-colors"
                >
                  {day}
                </button>
              ) : (
                <button
                  onClick={() => setSelectedDay(day)}
                  className="text-gray-800 hover:bg-gray-100 rounded-full w-7 h-7 mx-auto flex items-center justify-center transition-colors"
                >
                  {day}
                </button>
              )}
            </div>
          );
        })}

        {/* Next Month Overflow */}
        {nextMonthDays.map((day, idx) => (
          <div key={`next-${idx}`} className="text-gray-300 select-none py-0.5">
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}
