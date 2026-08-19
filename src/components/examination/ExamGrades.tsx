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

export interface GradeRecord {
  id: string;
  gradeName: string;
  gradePoint: string;
  percentFrom: string;
  percentUpto: string;
  comment: string;
}

export const initialGradeList: GradeRecord[] = [
  { id: "1", gradeName: "A+", gradePoint: "4.00", percentFrom: "90.00", percentUpto: "100.00", comment: "Outstanding Academic Distinction" },
  { id: "2", gradeName: "A", gradePoint: "3.70", percentFrom: "80.00", percentUpto: "89.99", comment: "Excellent Performance" },
  { id: "3", gradeName: "B+", gradePoint: "3.30", percentFrom: "70.00", percentUpto: "79.99", comment: "Very Good Result" },
  { id: "4", gradeName: "B", gradePoint: "3.00", percentFrom: "60.00", percentUpto: "69.99", comment: "Good Performance" },
  { id: "5", gradeName: "C+", gradePoint: "2.50", percentFrom: "50.00", percentUpto: "59.99", comment: "Above Average Progress" },
  { id: "6", gradeName: "C", gradePoint: "2.00", percentFrom: "40.00", percentUpto: "49.99", comment: "Satisfactory Pass" },
  { id: "7", gradeName: "D", gradePoint: "1.00", percentFrom: "33.00", percentUpto: "39.99", comment: "Minimum Passing Standard" },
  { id: "8", gradeName: "F", gradePoint: "0.00", percentFrom: "00.00", percentUpto: "32.99", comment: "Fail / Academic Probation" },
];

export default function ExamGrades() {
  // Form State
  const [gradeName, setGradeName] = useState("");
  const [gradePoint, setGradePoint] = useState("");
  const [percentFrom, setPercentFrom] = useState("");
  const [percentUpto, setPercentUpto] = useState("");
  const [comments, setComments] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Table Filter State
  const [searchGrade, setSearchGrade] = useState("");
  const [searchPoint, setSearchPoint] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ grade: "", point: "" });

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleAddGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradeName || !gradePoint || !percentFrom || !percentUpto) {
      alert("Please fill in Grade Name, Grade Point, and Percentage Range.");
      return;
    }
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleResetForm = () => {
    setGradeName("");
    setGradePoint("");
    setPercentFrom("");
    setPercentUpto("");
    setComments("");
    setIsSuccess(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilters({
      grade: searchGrade.trim().toLowerCase(),
      point: searchPoint.trim().toLowerCase(),
    });
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchGrade("");
    setSearchPoint("");
    setAppliedFilters({ grade: "", point: "" });
    setCurrentPage(1);
  };

  const filteredGrades = useMemo(() => {
    return initialGradeList.filter((item) => {
      const matchGrade = !appliedFilters.grade || item.gradeName.toLowerCase().includes(appliedFilters.grade);
      const matchPoint = !appliedFilters.point || item.gradePoint.toLowerCase().includes(appliedFilters.point);
      return matchGrade && matchPoint;
    });
  }, [appliedFilters]);

  const totalPages = Math.ceil(filteredGrades.length / itemsPerPage) || 1;
  const paginatedGrades = filteredGrades.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedGrades.length && paginatedGrades.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedGrades.map((g) => g.id));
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
          Examination
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Exam Grade</span>
        </nav>
      </div>

      {/* Top Card: Add New Grade */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Add New Grade</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Success Banner */}
        {isSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-3 shadow-xs mb-6 animate-fade-in">
            <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 text-lg" />
            <div className="text-sm">
              <span className="font-bold">Grade Defined!</span> Grade{" "}
              <span className="font-semibold">{gradeName}</span> (GPA {gradePoint}) has been added to the grading scale.
            </div>
          </div>
        )}

        <form onSubmit={handleAddGrade} className="space-y-6">
          {/* Row 1: Grade Name, Grade Point */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Grade Name
              </label>
              <input
                type="text"
                value={gradeName}
                onChange={(e) => setGradeName(e.target.value)}
                placeholder="e.g. A+"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Grade Point
              </label>
              <select
                value={gradePoint}
                onChange={(e) => setGradePoint(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select</option>
                <option value="4.00">4.00</option>
                <option value="3.70">3.70</option>
                <option value="3.50">3.50</option>
                <option value="3.30">3.30</option>
                <option value="3.00">3.00</option>
                <option value="2.50">2.50</option>
                <option value="2.00">2.00</option>
                <option value="1.00">1.00</option>
                <option value="0.00">0.00</option>
              </select>
            </div>
          </div>

          {/* Row 2: Percentage From, Percentage Upto */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Percentage From
              </label>
              <input
                type="text"
                value={percentFrom}
                onChange={(e) => setPercentFrom(e.target.value)}
                placeholder="90.00"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Percentage Upto
              </label>
              <input
                type="text"
                value={percentUpto}
                onChange={(e) => setPercentUpto(e.target.value)}
                placeholder="100.00"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Row 3: Comments */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">
              Comments
            </label>
            <textarea
              rows={3}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="e.g. Outstanding academic distinction in term exams"
              className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all resize-none"
            />
          </div>

          {/* Action Buttons */}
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

      {/* Bottom Card: Exam Grade Lists Table */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Exam Grade Lists</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Filter Toolbar */}
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by Grade ..."
            value={searchGrade}
            onChange={(e) => setSearchGrade(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Point ..."
            value={searchPoint}
            onChange={(e) => setSearchPoint(e.target.value)}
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
                    checked={selectedRows.length === paginatedGrades.length && paginatedGrades.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">Grade Name</th>
                <th className="py-3 px-3">Grade Point</th>
                <th className="py-3 px-3">Percent From</th>
                <th className="py-3 px-3">Percent Upto</th>
                <th className="py-3 px-3">Comment</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {paginatedGrades.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-400 text-sm">
                    No matching grading scales found.
                  </td>
                </tr>
              ) : (
                paginatedGrades.map((row) => {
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
                      <td className="py-3.5 px-3 font-bold text-gray-800 text-sm">
                        <span className="px-2 py-0.5 bg-orange-50 text-brand border border-orange-200 rounded font-bold">
                          {row.gradeName}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-gray-800">{row.gradePoint}</td>
                      <td className="py-3.5 px-3 font-medium text-gray-600">{row.percentFrom}%</td>
                      <td className="py-3.5 px-3 font-medium text-gray-600">{row.percentUpto}%</td>
                      <td className="py-3.5 px-3 text-gray-700">{row.comment}</td>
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
            Showing {(currentPage - 1) * itemsPerPage + (paginatedGrades.length > 0 ? 1 : 0)} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredGrades.length)} of {filteredGrades.length} grade definitions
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
