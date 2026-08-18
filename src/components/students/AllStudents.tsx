"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";

export interface StudentRecord {
  roll: string;
  avatar: string;
  name: string;
  gender: "Male" | "Female";
  classNum: string;
  section: string;
  parents: string;
  address: string;
  dob: string;
}

export const initialStudentsList: StudentRecord[] = [
  { roll: "#10001", avatar: "/images/avatars/student-avatar-green.svg", name: "Muhammad Bilal", gender: "Male", classNum: "11", section: "A", parents: "Tariq Mehmood", address: "Sector G-10, Islamabad", dob: "14/08/2008" },
  { roll: "#10002", avatar: "/images/avatars/student-avatar-red.svg", name: "Hamza Malik", gender: "Male", classNum: "11", section: "B", parents: "Malik Farooq", address: "Bahria Town, Rawalpindi", dob: "22/11/2008" },
  { roll: "#10003", avatar: "/images/avatars/student-female.svg", name: "Ayesha Khan", gender: "Female", classNum: "11", section: "A", parents: "Tariq Mehmood", address: "Sector F-8/2, Islamabad", dob: "07/08/2008" },
  { roll: "#10004", avatar: "/images/avatars/student-female.svg", name: "Fatima Zahra", gender: "Female", classNum: "10", section: "A", parents: "Dr. Kamran Ali", address: "DHA Phase 2, Islamabad", dob: "05/03/2009" },
  { roll: "#10005", avatar: "/images/avatars/student-avatar-purple.svg", name: "Usman Ali", gender: "Male", classNum: "11", section: "A", parents: "Asadullah Khan", address: "Blue Area, Islamabad", dob: "19/07/2008" },
  { roll: "#10006", avatar: "/images/avatars/student-female.svg", name: "Zainab Bibi", gender: "Female", classNum: "10", section: "B", parents: "Muhammad Riaz", address: "Gulberg Greens, Islamabad", dob: "11/09/2009" },
  { roll: "#10007", avatar: "/images/avatars/student-avatar-purple.svg", name: "Danish Akhtar", gender: "Male", classNum: "11", section: "B", parents: "Akhtar Hussain", address: "Satellite Town, Rawalpindi", dob: "28/01/2008" },
  { roll: "#10008", avatar: "/images/avatars/student-avatar-red.svg", name: "Sana Tariq", gender: "Female", classNum: "10", section: "A", parents: "Tariq Rasheed", address: "Sector I-8, Islamabad", dob: "16/04/2009" },
  { roll: "#10009", avatar: "/images/avatars/student-avatar-green.svg", name: "Kashif Rehman", gender: "Male", classNum: "11", section: "A", parents: "Abdul Rehman", address: "PWD Society, Islamabad", dob: "09/12/2008" },
  { roll: "#10010", avatar: "/images/avatars/student-female.svg", name: "Arooj Fatima", gender: "Female", classNum: "10", section: "B", parents: "Ghulam Abbas", address: "Westridge, Rawalpindi", dob: "30/10/2009" },
  { roll: "#10011", avatar: "/images/avatars/student-avatar-green.svg", name: "Zeeshan Haider", gender: "Male", classNum: "9", section: "A", parents: "Haider Ali", address: "Model Town, Lahore", dob: "18/02/2010" },
  { roll: "#10012", avatar: "/images/avatars/student-female.svg", name: "Maryam Nawaz", gender: "Female", classNum: "9", section: "B", parents: "Nawaz Qureshi", address: "Gulshan-e-Iqbal, Karachi", dob: "25/06/2010" },
  { roll: "#10013", avatar: "/images/avatars/student-avatar-purple.svg", name: "Saad Qureshi", gender: "Male", classNum: "12", section: "A", parents: "Qureshi Sahib", address: "F-10/3, Islamabad", dob: "12/01/2007" },
  { roll: "#10014", avatar: "/images/avatars/student-female.svg", name: "Hira Mani", gender: "Female", classNum: "12", section: "B", parents: "Mani Farooqi", address: "Cantt, Lahore", dob: "04/09/2007" },
  { roll: "#10015", avatar: "/images/avatars/student-avatar-red.svg", name: "Rehan Ahmed", gender: "Male", classNum: "9", section: "A", parents: "Ahmed Raza", address: "University Road, Peshawar", dob: "15/05/2010" },
];

interface AllStudentsProps {
  onSelectStudent?: (student: StudentRecord) => void;
  onNavigateToAdmission?: () => void;
}

export default function AllStudents({ onSelectStudent }: AllStudentsProps) {
  const [searchRoll, setSearchRoll] = useState("");
  const [searchName, setSearchName] = useState("");
  const [searchClass, setSearchClass] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ roll: "", name: "", classNum: "" });

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilters({
      roll: searchRoll.trim().toLowerCase(),
      name: searchName.trim().toLowerCase(),
      classNum: searchClass.trim().toLowerCase(),
    });
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchRoll("");
    setSearchName("");
    setSearchClass("");
    setAppliedFilters({ roll: "", name: "", classNum: "" });
    setCurrentPage(1);
  };

  const filteredStudents = useMemo(() => {
    return initialStudentsList.filter((student) => {
      const matchRoll = !appliedFilters.roll || student.roll.toLowerCase().includes(appliedFilters.roll);
      const matchName = !appliedFilters.name || student.name.toLowerCase().includes(appliedFilters.name);
      const matchClass = !appliedFilters.classNum || student.classNum.toLowerCase().includes(appliedFilters.classNum);
      return matchRoll && matchName && matchClass;
    });
  }, [appliedFilters]);

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage) || 1;
  const paginatedStudents = filteredStudents.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedStudents.length && paginatedStudents.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedStudents.map((s) => s.roll));
    }
  };

  const toggleSelectRow = (roll: string) => {
    if (selectedRows.includes(roll)) {
      setSelectedRows(selectedRows.filter((r) => r !== roll));
    } else {
      setSelectedRows([...selectedRows, roll]);
    }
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
          <span className="text-brand font-medium">All Students</span>
        </nav>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">All Students Data</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Showing {filteredStudents.length} enrolled students in total
            </p>
          </div>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Filter Toolbar */}
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by Roll..."
            value={searchRoll}
            onChange={(e) => setSearchRoll(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Name..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Class..."
            value={searchClass}
            onChange={(e) => setSearchClass(e.target.value)}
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

        {/* Table Container */}
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-gray-100 text-gray-600 font-semibold uppercase tracking-wider text-[11px]">
                <th className="py-3 px-3 w-8">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === paginatedStudents.length && paginatedStudents.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">Roll</th>
                <th className="py-3 px-3">Photo</th>
                <th className="py-3 px-3">Name</th>
                <th className="py-3 px-3">Gender</th>
                <th className="py-3 px-3">Class</th>
                <th className="py-3 px-3">Section</th>
                <th className="py-3 px-3">Parents</th>
                <th className="py-3 px-3">Address</th>
                <th className="py-3 px-3">Date Of Birth</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {paginatedStudents.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-8 text-center text-gray-400 text-sm">
                    No matching student records found. Try adjusting your search filters.
                  </td>
                </tr>
              ) : (
                paginatedStudents.map((row) => {
                  const isSelected = selectedRows.includes(row.roll);
                  return (
                    <tr
                      key={row.roll}
                      onClick={() => onSelectStudent && onSelectStudent(row)}
                      className={`hover:bg-gray-50/70 transition-colors cursor-pointer ${
                        isSelected ? "bg-orange-50/30" : ""
                      }`}
                    >
                      <td className="py-3.5 px-3" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelectRow(row.roll)}
                          className="rounded text-brand focus:ring-brand"
                        />
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-gray-800">{row.roll}</td>
                      <td className="py-3.5 px-3">
                        <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-gray-200">
                          <Image
                            src={row.avatar}
                            alt={row.name}
                            width={32}
                            height={32}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-gray-800 hover:text-brand transition-colors">
                        {row.name}
                      </td>
                      <td className="py-3.5 px-3">{row.gender}</td>
                      <td className="py-3.5 px-3 font-medium">{row.classNum}th</td>
                      <td className="py-3.5 px-3">{row.section}</td>
                      <td className="py-3.5 px-3">{row.parents}</td>
                      <td className="py-3.5 px-3 text-gray-500">{row.address}</td>
                      <td className="py-3.5 px-3 text-gray-500">{row.dob}</td>
                      <td className="py-3.5 px-3 text-right text-gray-400 hover:text-gray-600" onClick={(e) => e.stopPropagation()}>
                        <FontAwesomeIcon icon={faEllipsis} />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination & Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-6 pt-4 border-t border-gray-100 text-xs">
          <div className="text-gray-400">
            Showing {(currentPage - 1) * itemsPerPage + (paginatedStudents.length > 0 ? 1 : 0)} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredStudents.length)} of {filteredStudents.length} records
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
