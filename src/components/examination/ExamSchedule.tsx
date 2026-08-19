"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faRotateRight,
  faCheckCircle,
  faCalendarDays,
  faClock,
} from "@fortawesome/free-solid-svg-icons";

export interface ExamScheduleRecord {
  id: string;
  examName: string;
  subject: string;
  classNum: string;
  section: string;
  time: string;
  date: string;
}

export const initialExamSchedules: ExamScheduleRecord[] = [
  { id: "#EX-01", examName: "Midterm Assessment 2026", subject: "Physics (Theory)", classNum: "11", section: "A", time: "09.00 am - 12.00 pm", date: "20/08/2026" },
  { id: "#EX-02", examName: "Midterm Assessment 2026", subject: "Organic Chemistry", classNum: "11", section: "A", time: "09.00 am - 12.00 pm", date: "22/08/2026" },
  { id: "#EX-03", examName: "Midterm Assessment 2026", subject: "Calculus & Algebra", classNum: "11", section: "A", time: "09.00 am - 12.00 pm", date: "24/08/2026" },
  { id: "#EX-04", examName: "Midterm Assessment 2026", subject: "Molecular Biology", classNum: "11", section: "B", time: "09.00 am - 12.00 pm", date: "26/08/2026" },
  { id: "#EX-05", examName: "Midterm Assessment 2026", subject: "Computer Science", classNum: "11", section: "A", time: "09.00 am - 12.00 pm", date: "28/08/2026" },
  { id: "#EX-06", examName: "Matric Board Pre-Exam 2026", subject: "English Literature", classNum: "10", section: "A", time: "10.00 am - 01.00 pm", date: "21/08/2026" },
  { id: "#EX-07", examName: "Matric Board Pre-Exam 2026", subject: "Urdu Compulsory", classNum: "10", section: "A", time: "10.00 am - 01.00 pm", date: "23/08/2026" },
  { id: "#EX-08", examName: "Matric Board Pre-Exam 2026", subject: "Islamic Studies & Ethics", classNum: "10", section: "B", time: "10.00 am - 01.00 pm", date: "25/08/2026" },
  { id: "#EX-09", examName: "9th Annual Assessment 2026", subject: "Pakistan Studies", classNum: "9", section: "A", time: "09.00 am - 12.00 pm", date: "27/08/2026" },
];

export default function ExamSchedule() {
  // Form State
  const [examName, setExamName] = useState("");
  const [subjectType, setSubjectType] = useState("");
  const [classNum, setClassNum] = useState("");
  const [section, setSection] = useState("");
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Table Filter State
  const [searchExam, setSearchExam] = useState("");
  const [searchSubject, setSearchSubject] = useState("");
  const [searchDate, setSearchDate] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ exam: "", subject: "", date: "" });

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!examName || !subjectType || !classNum) {
      alert("Please fill in Exam Name, Subject Type, and Class.");
      return;
    }
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleResetForm = () => {
    setExamName("");
    setSubjectType("");
    setClassNum("");
    setSection("");
    setTime("");
    setDate("");
    setIsSuccess(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilters({
      exam: searchExam.trim().toLowerCase(),
      subject: searchSubject.trim().toLowerCase(),
      date: searchDate.trim().toLowerCase(),
    });
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchExam("");
    setSearchSubject("");
    setSearchDate("");
    setAppliedFilters({ exam: "", subject: "", date: "" });
    setCurrentPage(1);
  };

  const filteredExams = useMemo(() => {
    return initialExamSchedules.filter((item) => {
      const matchExam = !appliedFilters.exam || item.examName.toLowerCase().includes(appliedFilters.exam);
      const matchSubject = !appliedFilters.subject || item.subject.toLowerCase().includes(appliedFilters.subject) || item.classNum.toLowerCase().includes(appliedFilters.subject);
      const matchDate = !appliedFilters.date || item.date.toLowerCase().includes(appliedFilters.date);
      return matchExam && matchSubject && matchDate;
    });
  }, [appliedFilters]);

  const totalPages = Math.ceil(filteredExams.length / itemsPerPage) || 1;
  const paginatedExams = filteredExams.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedExams.length && paginatedExams.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedExams.map((e) => e.id));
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
          <span className="text-brand font-medium">Exam Schedule</span>
        </nav>
      </div>

      {/* Top Card: Add New Exam */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Add New Exam</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Success Banner */}
        {isSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-3 shadow-xs mb-6 animate-fade-in">
            <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 text-lg" />
            <div className="text-sm">
              <span className="font-bold">Exam Scheduled!</span>{" "}
              <span className="font-semibold">{examName}</span> for Class {classNum}th has been saved.
            </div>
          </div>
        )}

        <form onSubmit={handleAddExam} className="space-y-6">
          {/* Row 1: Exam Name, Subject Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Exam Name
              </label>
              <input
                type="text"
                value={examName}
                onChange={(e) => setExamName(e.target.value)}
                placeholder="e.g. Midterm Examination 2026"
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
                <option value="Physics">Physics (Theory & Lab)</option>
                <option value="Chemistry">Chemistry (Organic & Inorganic)</option>
                <option value="Mathematics">Mathematics (Calculus)</option>
                <option value="Biology">Biology (Botany & Zoology)</option>
                <option value="Computer Science">Computer Science</option>
                <option value="English">English Literature</option>
                <option value="Urdu">Urdu Adab</option>
                <option value="Islamic Studies">Islamic Studies</option>
              </select>
            </div>
          </div>

          {/* Row 2: Select Class, Select Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                Select Section
              </label>
              <select
                value={section}
                onChange={(e) => setSection(e.target.value)}
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select</option>
                <option value="A (Jinnah)">Section A (Jinnah)</option>
                <option value="B (Iqbal)">Section B (Iqbal)</option>
                <option value="C (Sir Syed)">Section C (Sir Syed)</option>
              </select>
            </div>
          </div>

          {/* Row 3: Select Time, Select Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Select Time
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="09:00 am - 12:00 pm"
                  className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
                />
                <FontAwesomeIcon
                  icon={faClock}
                  className="absolute right-3.5 top-3.5 text-gray-400 pointer-events-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Select Date
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="dd/mm/yyyy"
                  className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
                />
                <FontAwesomeIcon
                  icon={faCalendarDays}
                  className="absolute right-3.5 top-3.5 text-gray-400 pointer-events-none"
                />
              </div>
            </div>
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

      {/* Bottom Card: All Exam Schedule Table */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">All Exam Schedule</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Filter Toolbar */}
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by Exam ..."
            value={searchExam}
            onChange={(e) => setSearchExam(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Subject ..."
            value={searchSubject}
            onChange={(e) => setSearchSubject(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Date (dd/mm/yyyy)..."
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
                    checked={selectedRows.length === paginatedExams.length && paginatedExams.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">Exam Name</th>
                <th className="py-3 px-3">Subject</th>
                <th className="py-3 px-3">Class</th>
                <th className="py-3 px-3">Section</th>
                <th className="py-3 px-3">Time</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {paginatedExams.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-gray-400 text-sm">
                    No matching examination schedules found.
                  </td>
                </tr>
              ) : (
                paginatedExams.map((row) => {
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
                      <td className="py-3.5 px-3 font-semibold text-gray-800">{row.examName}</td>
                      <td className="py-3.5 px-3 font-semibold text-brand">{row.subject}</td>
                      <td className="py-3.5 px-3 font-medium">{row.classNum}th</td>
                      <td className="py-3.5 px-3">{row.section}</td>
                      <td className="py-3.5 px-3 text-gray-700 font-medium">{row.time}</td>
                      <td className="py-3.5 px-3 text-gray-500 font-medium">{row.date}</td>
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
            Showing {(currentPage - 1) * itemsPerPage + (paginatedExams.length > 0 ? 1 : 0)} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredExams.length)} of {filteredExams.length} exam papers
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
