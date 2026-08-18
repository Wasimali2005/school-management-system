"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

export default function StudentPromotion() {
  const [currentSession, setCurrentSession] = useState("2025-2026");
  const [promoteSession, setPromoteSession] = useState("2026-2027");
  const [fromClass, setFromClass] = useState("");
  const [toClass, setToClass] = useState("");
  const [isPromoted, setIsPromoted] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fromClass || !toClass) {
      alert("Please select both 'Promotion From Class' and 'Promotion To Class'.");
      return;
    }
    setIsPromoted(true);
  };

  const handleReset = () => {
    setCurrentSession("2025-2026");
    setPromoteSession("2026-2027");
    setFromClass("");
    setToClass("");
    setIsPromoted(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
          Students
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Student Promotion</span>
        </nav>
      </div>

      {/* Success Notification */}
      {isPromoted && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-3 shadow-xs animate-fade-in">
          <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 text-lg" />
          <div className="text-sm">
            <span className="font-bold">Promotion Successful!</span> All eligible students from{" "}
            <span className="font-semibold">{fromClass}</span> have been promoted to{" "}
            <span className="font-semibold">{toClass}</span> for Academic Session{" "}
            <span className="font-semibold">{promoteSession}</span>.
          </div>
        </div>
      )}

      {/* Main Promotion Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold text-gray-800">Search Student Promotion</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Current Session */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Current Session <span className="text-red-500">*</span>
              </label>
              <select
                value={currentSession}
                onChange={(e) => setCurrentSession(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="2025-2026">2025-2026</option>
                <option value="2024-2025">2024-2025</option>
                <option value="2026-2027">2026-2027</option>
              </select>
            </div>

            {/* Promote Session */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Promote Session <span className="text-red-500">*</span>
              </label>
              <select
                value={promoteSession}
                onChange={(e) => setPromoteSession(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="2026-2027">2026-2027</option>
                <option value="2027-2028">2027-2028</option>
                <option value="2028-2029">2028-2029</option>
              </select>
            </div>

            {/* Promotion From Class */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Promotion From Class <span className="text-red-500">*</span>
              </label>
              <select
                value={fromClass}
                onChange={(e) => setFromClass(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select *</option>
                <option value="9th Class (Matric)">9th Class (Matric)</option>
                <option value="10th Class (Matric)">10th Class (Matric)</option>
                <option value="11th Grade (1st Year)">11th Grade (1st Year)</option>
                <option value="12th Grade (2nd Year)">12th Grade (2nd Year)</option>
              </select>
            </div>

            {/* Promotion To Class */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Promotion To Class <span className="text-red-500">*</span>
              </label>
              <select
                value={toClass}
                onChange={(e) => setToClass(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select *</option>
                <option value="10th Class (Matric)">10th Class (Matric)</option>
                <option value="11th Grade (1st Year)">11th Grade (1st Year)</option>
                <option value="12th Grade (2nd Year)">12th Grade (2nd Year)</option>
                <option value="Graduated Alumni">Graduated Alumni</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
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
    </div>
  );
}
