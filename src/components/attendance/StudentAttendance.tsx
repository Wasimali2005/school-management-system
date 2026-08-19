"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faCheck,
  faXmark,
  faMinus,
} from "@fortawesome/free-solid-svg-icons";

interface AttendanceStudent {
  name: string;
  records: ("present" | "absent" | "holiday")[];
}

const generateSampleAttendance = (): AttendanceStudent[] => {
  const students = [
    "Muhammad Bilal",
    "Ayesha Khan",
    "Hamza Malik",
    "Fatima Zahra",
    "Usman Ali",
    "Zainab Bibi",
    "Danish Akhtar",
    "Sana Tariq",
    "Kashif Rehman",
    "Arooj Fatima",
    "Zeeshan Haider",
    "Maryam Nawaz",
    "Saad Qureshi",
    "Hira Mani",
    "Rehan Ahmed",
  ];

  return students.map((name, idx) => {
    const records: ("present" | "absent" | "holiday")[] = [];
    for (let day = 1; day <= 30; day++) {
      // Sundays (7, 14, 21, 28)
      if (day % 7 === 0) {
        records.push("holiday");
      } else if ((idx + day) % 9 === 0 || (idx * 3 + day) % 13 === 0) {
        records.push("absent");
      } else {
        records.push("present");
      }
    }
    return { name, records };
  });
};

export default function StudentAttendance() {
  const [selectedClass, setSelectedClass] = useState("11");
  const [selectedSection, setSelectedSection] = useState("A (Jinnah)");
  const [selectedMonth, setSelectedMonth] = useState("August 2026");
  const [selectedSession, setSelectedSession] = useState("2025-2026");

  const [activeSheet, setActiveSheet] = useState({
    classNum: "11th Grade",
    section: "Section A (Jinnah)",
    month: "August 2026",
  });

  const studentsAttendance = generateSampleAttendance();
  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);

  const handleSearchAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveSheet({
      classNum: selectedClass === "11" ? "11th Grade" : `${selectedClass}th Grade`,
      section: selectedSection,
      month: selectedMonth,
    });
  };

  const handleReset = () => {
    setSelectedClass("11");
    setSelectedSection("A (Jinnah)");
    setSelectedMonth("August 2026");
    setSelectedSession("2025-2026");
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
          Student Attendance
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Attendance</span>
        </nav>
      </div>

      {/* Top Filter Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Student Attendance</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <form onSubmit={handleSearchAttendance} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Select Class
              </label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="9">9th Class (Matric)</option>
                <option value="10">10th Class (Matric)</option>
                <option value="11">11th Grade (1st Year)</option>
                <option value="12">12th Grade (2nd Year)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Select Section
              </label>
              <select
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="A (Jinnah)">Section A (Jinnah)</option>
                <option value="B (Iqbal)">Section B (Iqbal)</option>
                <option value="C (Sir Syed)">Section C (Sir Syed)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Select Month
              </label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="August 2026">August 2026</option>
                <option value="September 2026">September 2026</option>
                <option value="October 2026">October 2026</option>
                <option value="November 2026">November 2026</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Select Session
              </label>
              <select
                value={selectedSession}
                onChange={(e) => setSelectedSession(e.target.value)}
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="2025-2026">2025-2026</option>
                <option value="2026-2027">2026-2027</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <button
              type="submit"
              className="px-8 py-2.5 bg-brand hover:bg-brand-dark text-white font-bold rounded text-sm uppercase tracking-wider transition-colors shadow-xs"
            >
              Save
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-8 py-2.5 bg-sidebar hover:bg-sidebar-hover text-white font-bold rounded text-sm uppercase tracking-wider transition-colors shadow-xs"
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Bottom Card: Monthly Attendance Grid */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">
            Attendance Sheet Of {activeSheet.classNum}: {activeSheet.section}, {activeSheet.month}
          </h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 mb-4 text-xs text-gray-600">
          <div className="flex items-center gap-1.5">
            <span className="w-5 h-5 rounded bg-green-100 text-green-700 flex items-center justify-center font-bold">
              <FontAwesomeIcon icon={faCheck} className="text-xs" />
            </span>
            <span>Present</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-5 h-5 rounded bg-red-100 text-red-600 flex items-center justify-center font-bold">
              <FontAwesomeIcon icon={faXmark} className="text-xs" />
            </span>
            <span>Absent</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-5 h-5 rounded bg-gray-100 text-gray-400 flex items-center justify-center font-bold">
              <FontAwesomeIcon icon={faMinus} className="text-xs" />
            </span>
            <span>Weekend / Holiday</span>
          </div>
        </div>

        {/* Attendance Matrix Table with Horizontal Scroll */}
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-center border-collapse text-xs">
            <thead>
              <tr className="border-b border-gray-200 text-gray-600 font-bold bg-gray-50/70">
                <th className="py-3 px-4 text-left min-w-[170px] sticky left-0 bg-gray-50/90 z-10 border-r border-gray-200 shadow-2xs">
                  Students
                </th>
                {daysInMonth.map((day) => (
                  <th key={day} className="py-2.5 px-2 min-w-[28px] font-semibold text-gray-700">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {studentsAttendance.map((student, idx) => (
                <tr key={idx} className="hover:bg-gray-50/60 transition-colors">
                  <td className="py-3 px-4 text-left font-semibold text-gray-800 sticky left-0 bg-white z-10 border-r border-gray-200 shadow-2xs">
                    {student.name}
                  </td>
                  {student.records.map((status, dIdx) => (
                    <td key={dIdx} className="py-2 px-1 text-center">
                      {status === "present" && (
                        <FontAwesomeIcon icon={faCheck} className="text-[#39c781] text-xs font-black" />
                      )}
                      {status === "absent" && (
                        <FontAwesomeIcon icon={faXmark} className="text-[#ff0000] text-xs font-black" />
                      )}
                      {status === "holiday" && (
                        <span className="text-gray-400 font-bold text-xs">-</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
