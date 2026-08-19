"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faRotateRight,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

export interface RoutineRecord {
  id: string;
  day: string;
  classNum: string;
  subject: string;
  section: string;
  teacher: string;
  time: string;
  date: string;
}

export const initialRoutinesList: RoutineRecord[] = [
  { id: "#RT-01", day: "Monday", classNum: "11", subject: "Physics", section: "A", teacher: "Prof. Tariq Mehmood", time: "10.00 am - 11.00 am", date: "18/08/2026" },
  { id: "#RT-02", day: "Monday", classNum: "11", subject: "Chemistry", section: "A", teacher: "Dr. Kamran Ali", time: "11.00 am - 12.00 pm", date: "18/08/2026" },
  { id: "#RT-03", day: "Tuesday", classNum: "11", subject: "Computer Science", section: "A", teacher: "Engr. Hamza Malik", time: "10.00 am - 11.00 am", date: "19/08/2026" },
  { id: "#RT-04", day: "Tuesday", classNum: "11", subject: "Biology", section: "B", teacher: "Ms. Fatima Zahra", time: "11.00 am - 12.00 pm", date: "19/08/2026" },
  { id: "#RT-05", day: "Wednesday", classNum: "10", subject: "Mathematics", section: "A", teacher: "Prof. Asadullah Khan", time: "10.00 am - 11.00 am", date: "20/08/2026" },
  { id: "#RT-06", day: "Wednesday", classNum: "10", subject: "English Literature", section: "B", teacher: "Ms. Zainab Bibi", time: "11.00 am - 12.00 pm", date: "20/08/2026" },
  { id: "#RT-07", day: "Thursday", classNum: "9", subject: "Urdu Adab", section: "A", teacher: "Mr. Akhtar Hussain", time: "10.00 am - 11.00 am", date: "21/08/2026" },
  { id: "#RT-08", day: "Friday", classNum: "11", subject: "Physics Lab Practical", section: "A", teacher: "Prof. Tariq Mehmood", time: "09.00 am - 11.00 am", date: "22/08/2026" },
  { id: "#RT-09", day: "Saturday", classNum: "10", subject: "Islamic Studies", section: "A", teacher: "Ms. Sana Tariq", time: "10.00 am - 11.00 am", date: "23/08/2026" },
];

export default function ClassRoutine() {
  // Form State
  const [subjectName, setSubjectName] = useState("");
  const [subjectType, setSubjectType] = useState("");
  const [classNum, setClassNum] = useState("");
  const [code, setCode] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Filter State
  const [searchDay, setSearchDay] = useState("");
  const [searchClass, setSearchClass] = useState("");
  const [searchSection, setSearchSection] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ day: "", classNum: "", section: "" });

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleAddRoutine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjectName || !subjectType || !classNum) {
      alert("Please fill in Subject Name, Subject Type, and Class.");
      return;
    }
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleResetForm = () => {
    setSubjectName("");
    setSubjectType("");
    setClassNum("");
    setCode("");
    setIsSuccess(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilters({
      day: searchDay.trim().toLowerCase(),
      classNum: searchClass.trim().toLowerCase(),
      section: searchSection.trim().toLowerCase(),
    });
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchDay("");
    setSearchClass("");
    setSearchSection("");
    setAppliedFilters({ day: "", classNum: "", section: "" });
    setCurrentPage(1);
  };

  const filteredRoutines = useMemo(() => {
    return initialRoutinesList.filter((item) => {
      const matchDay = !appliedFilters.day || item.day.toLowerCase().includes(appliedFilters.day);
      const matchClass = !appliedFilters.classNum || item.classNum.toLowerCase().includes(appliedFilters.classNum) || item.subject.toLowerCase().includes(appliedFilters.classNum);
      const matchSection = !appliedFilters.section || item.section.toLowerCase().includes(appliedFilters.section);
      return matchDay && matchClass && matchSection;
    });
  }, [appliedFilters]);

  const totalPages = Math.ceil(filteredRoutines.length / itemsPerPage) || 1;
  const paginatedRoutines = filteredRoutines.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedRoutines.length && paginatedRoutines.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedRoutines.map((r) => r.id));
    }
  };

  const toggleSelectRow = (id: string) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((r) => r !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
          Class Routine
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Routine</span>
        </nav>
      </div>

      {/* Top Card: Add Class Routine */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Add Class Routine</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Success Banner */}
        {isSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-3 shadow-xs mb-6 animate-fade-in">
            <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 text-lg" />
            <div className="text-sm">
              <span className="font-bold">Routine Added!</span> Timetable slot for{" "}
              <span className="font-semibold">{subjectName}</span> (Class {classNum}th) has been scheduled.
            </div>
          </div>
        )}

        <form onSubmit={handleAddRoutine} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Subject Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                placeholder="e.g. Physics"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Subject Type <span className="text-red-500">*</span>
              </label>
              <select
                value={subjectType}
                onChange={(e) => setSubjectType(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select</option>
                <option value="Theory">Theory Lecture</option>
                <option value="Lab Practical">Laboratory Practical</option>
                <option value="Tutorial">Tutorial / Discussion</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Select Class <span className="text-red-500">*</span>
              </label>
              <select
                value={classNum}
                onChange={(e) => setClassNum(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select</option>
                <option value="9">9th Class (Matric)</option>
                <option value="10">10th Class (Matric)</option>
                <option value="11">11th Grade (1st Year)</option>
                <option value="12">12th Grade (2nd Year)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Select Code
              </label>
              <select
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select</option>
                <option value="PHY-101">PHY-101 (Physics)</option>
                <option value="CHM-102">CHM-102 (Chemistry)</option>
                <option value="MTH-103">MTH-103 (Mathematics)</option>
                <option value="BIO-104">BIO-104 (Biology)</option>
                <option value="CS-105">CS-105 (Computer Science)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <button
              type="submit"
              className="px-8 py-3 bg-brand hover:bg-brand-dark text-white font-bold rounded text-sm uppercase tracking-wider transition-colors shadow-xs"
            >
              Save
            </button>
            <button
              type="button"
              onClick={handleResetForm}
              className="px-8 py-3 bg-sidebar hover:bg-sidebar-hover text-white font-bold rounded text-sm uppercase tracking-wider transition-colors shadow-xs"
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Bottom Card: Class Routine Table */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Class Routine</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Filter Toolbar */}
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by Day..."
            value={searchDay}
            onChange={(e) => setSearchDay(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Class / Subject..."
            value={searchClass}
            onChange={(e) => setSearchClass(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Section..."
            value={searchSection}
            onChange={(e) => setSearchSection(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <button
            type="submit"
            className="w-full py-2.5 bg-brand hover:bg-brand-dark text-white font-bold rounded text-xs uppercase tracking-wider transition-colors shadow-xs"
          >
            SEARCH
          </button>
          <button
            type="button"
            onClick={handleResetFilters}
            className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
          >
            <FontAwesomeIcon icon={faRotateRight} className="text-xs" />
            <span>Reset</span>
          </button>
        </form>

        {/* Table */}
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-gray-100 text-gray-600 font-semibold uppercase tracking-wider text-[11px]">
                <th className="py-3 px-3 w-8">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === paginatedRoutines.length && paginatedRoutines.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">Day</th>
                <th className="py-3 px-3">Class</th>
                <th className="py-3 px-3">Subject</th>
                <th className="py-3 px-3">Section</th>
                <th className="py-3 px-3">Teacher</th>
                <th className="py-3 px-3">Time</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {paginatedRoutines.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-gray-400 text-sm">
                    No matching routine entries found.
                  </td>
                </tr>
              ) : (
                paginatedRoutines.map((row) => {
                  const isSelected = selectedRows.includes(row.id);
                  return (
                    <tr
                      key={row.id}
                      className={`hover:bg-gray-50/70 transition-colors ${
                        isSelected ? "bg-orange-50/30" : ""
                      }`}
                    >
                      <td className="py-3.5 px-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelectRow(row.id)}
                          className="rounded text-brand focus:ring-brand"
                        />
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-gray-800">{row.day}</td>
                      <td className="py-3.5 px-3 font-medium">{row.classNum}th</td>
                      <td className="py-3.5 px-3 font-semibold text-gray-800">{row.subject}</td>
                      <td className="py-3.5 px-3">{row.section}</td>
                      <td className="py-3.5 px-3 text-gray-700 font-medium">{row.teacher}</td>
                      <td className="py-3.5 px-3 text-gray-600 font-medium">{row.time}</td>
                      <td className="py-3.5 px-3 text-gray-500">{row.date}</td>
                      <td className="py-3.5 px-3 text-right text-gray-400 hover:text-gray-600">
                        <FontAwesomeIcon icon={faEllipsis} />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-6 pt-4 border-t border-gray-100 text-xs">
          <div className="text-gray-400">
            Showing {(currentPage - 1) * itemsPerPage + (paginatedRoutines.length > 0 ? 1 : 0)} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredRoutines.length)} of {filteredRoutines.length} routine slots
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className={`px-3 py-1.5 font-medium rounded ${
                currentPage === 1 ? "text-gray-300 cursor-not-allowed" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`w-7 h-7 font-bold rounded flex items-center justify-center transition-colors ${
                  currentPage === pageNum ? "bg-brand text-white shadow-xs" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {pageNum}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`px-3 py-1.5 font-medium rounded ${
                currentPage === totalPages ? "text-gray-300 cursor-not-allowed" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
