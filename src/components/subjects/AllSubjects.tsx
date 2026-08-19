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

export interface SubjectRecord {
  id: string;
  subjectName: string;
  subjectType: string;
  classNum: string;
  date: string;
}

export const initialSubjectsList: SubjectRecord[] = [
  { id: "#0021", subjectName: "Physics (Theory & Lab)", subjectType: "Science", classNum: "11", date: "18/08/2026" },
  { id: "#0022", subjectName: "Organic Chemistry", subjectType: "Science", classNum: "12", date: "18/08/2026" },
  { id: "#0023", subjectName: "Calculus & Algebra", subjectType: "Mathematics", classNum: "11", date: "18/08/2026" },
  { id: "#0024", subjectName: "Molecular Biology", subjectType: "Science", classNum: "11", date: "18/08/2026" },
  { id: "#0025", subjectName: "Computer Programming (Python/C++)", subjectType: "Computer Science", classNum: "11", date: "18/08/2026" },
  { id: "#0026", subjectName: "English Literature & Grammar", subjectType: "Language", classNum: "10", date: "18/08/2026" },
  { id: "#0027", subjectName: "Gulistan-e-Urdu Adab", subjectType: "Language", classNum: "10", date: "18/08/2026" },
  { id: "#0028", subjectName: "Islamic Studies & Ethics", subjectType: "Religious Education", classNum: "9", date: "18/08/2026" },
  { id: "#0029", subjectName: "Pakistan Studies & History", subjectType: "Social Science", classNum: "9", date: "18/08/2026" },
];

export default function AllSubjects() {
  // Form State
  const [subjectNameInput, setSubjectNameInput] = useState("");
  const [subjectTypeInput, setSubjectTypeInput] = useState("");
  const [classNumInput, setClassNumInput] = useState("");
  const [codeInput, setCodeInput] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Table Filter State
  const [searchSubject, setSearchSubject] = useState("");
  const [searchClass, setSearchClass] = useState("");
  const [searchDate, setSearchDate] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ subject: "", classNum: "", date: "" });

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjectNameInput || !subjectTypeInput || !classNumInput) {
      alert("Please fill in Subject Name, Subject Type, and Class.");
      return;
    }
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleResetForm = () => {
    setSubjectNameInput("");
    setSubjectTypeInput("");
    setClassNumInput("");
    setCodeInput("");
    setIsSuccess(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilters({
      subject: searchSubject.trim().toLowerCase(),
      classNum: searchClass.trim().toLowerCase(),
      date: searchDate.trim().toLowerCase(),
    });
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchSubject("");
    setSearchClass("");
    setSearchDate("");
    setAppliedFilters({ subject: "", classNum: "", date: "" });
    setCurrentPage(1);
  };

  const filteredSubjects = useMemo(() => {
    return initialSubjectsList.filter((item) => {
      const matchSubject = !appliedFilters.subject || item.subjectName.toLowerCase().includes(appliedFilters.subject);
      const matchClass = !appliedFilters.classNum || item.classNum.toLowerCase().includes(appliedFilters.classNum) || item.subjectType.toLowerCase().includes(appliedFilters.classNum);
      const matchDate = !appliedFilters.date || item.date.toLowerCase().includes(appliedFilters.date);
      return matchSubject && matchClass && matchDate;
    });
  }, [appliedFilters]);

  const totalPages = Math.ceil(filteredSubjects.length / itemsPerPage) || 1;
  const paginatedSubjects = filteredSubjects.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedSubjects.length && paginatedSubjects.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedSubjects.map((s) => s.id));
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
          All Subjects
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Subjects</span>
        </nav>
      </div>

      {/* Top Card: Add New Subject */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Add New Subject</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Success Banner */}
        {isSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-3 shadow-xs mb-6 animate-fade-in">
            <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 text-lg" />
            <div className="text-sm">
              <span className="font-bold">Subject Registered!</span> Subject{" "}
              <span className="font-semibold">{subjectNameInput}</span> has been added to Class {classNumInput} curricula.
            </div>
          </div>
        )}

        <form onSubmit={handleAddSubject} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Subject Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={subjectNameInput}
                onChange={(e) => setSubjectNameInput(e.target.value)}
                placeholder="e.g. Modern Physics"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Subject Type <span className="text-red-500">*</span>
              </label>
              <select
                value={subjectTypeInput}
                onChange={(e) => setSubjectTypeInput(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select</option>
                <option value="Science">Science (Theory & Lab)</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Language">Language & Literature</option>
                <option value="Social Science">Social Science</option>
                <option value="Religious Education">Religious Education</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Select Class <span className="text-red-500">*</span>
              </label>
              <select
                value={classNumInput}
                onChange={(e) => setClassNumInput(e.target.value)}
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
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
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

      {/* Bottom Card: All Subjects Table */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">All Subjects</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Filter Toolbar */}
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by Subject Name..."
            value={searchSubject}
            onChange={(e) => setSearchSubject(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Class / Type..."
            value={searchClass}
            onChange={(e) => setSearchClass(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="dd/mm/yyyy"
            value={searchDate}
            onChange={(e) => setSearchDate(e.target.value)}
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
                    checked={selectedRows.length === paginatedSubjects.length && paginatedSubjects.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">ID</th>
                <th className="py-3 px-3">Subject Name</th>
                <th className="py-3 px-3">Subject Type</th>
                <th className="py-3 px-3">Class</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {paginatedSubjects.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-400 text-sm">
                    No matching subjects found.
                  </td>
                </tr>
              ) : (
                paginatedSubjects.map((row) => {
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
                      <td className="py-3.5 px-3 font-semibold text-gray-800">{row.id}</td>
                      <td className="py-3.5 px-3 font-semibold text-gray-800 hover:text-brand transition-colors">
                        {row.subjectName}
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 rounded-full font-medium text-[11px]">
                          {row.subjectType}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 font-medium">{row.classNum}th</td>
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
            Showing {(currentPage - 1) * itemsPerPage + (paginatedSubjects.length > 0 ? 1 : 0)} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredSubjects.length)} of {filteredSubjects.length} subjects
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
