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

export interface TeacherRecord {
  id: string;
  avatar: string;
  name: string;
  gender: "Male" | "Female";
  classNum: string;
  subject: string;
  section: string;
  address: string;
  phone: string;
  email?: string;
  qualification?: string;
  joiningDate?: string;
  fatherName?: string;
  motherName?: string;
  religion?: string;
  bio?: string;
}

export const initialTeachersList: TeacherRecord[] = [
  {
    id: "#T-1001",
    avatar: "/images/avatars/teacher-male.svg",
    name: "Prof. Tariq Mehmood",
    gender: "Male",
    classNum: "11, 12",
    subject: "Physics",
    section: "A, B",
    address: "Sector F-8/2, Islamabad",
    phone: "+92 300 9856416",
    email: "tariq.mehmood@akkhorschool.edu.pk",
    qualification: "Ph.D. in Physics, Quaid-i-Azam University",
    joiningDate: "07.08.2016",
    fatherName: "Mehmood Akhtar",
    motherName: "Khadija Bibi",
    religion: "Islam",
    bio: "Senior Physics Professor and Head of Science Department with over 15 years of teaching experience in higher secondary education and national science competitions.",
  },
  {
    id: "#T-1002",
    avatar: "/images/avatars/teacher-male.svg",
    name: "Dr. Kamran Ali",
    gender: "Male",
    classNum: "11, 12",
    subject: "Chemistry",
    section: "A",
    address: "DHA Phase 2, Islamabad",
    phone: "+92 321 5544332",
    email: "kamran.ali@akkhorschool.edu.pk",
    qualification: "Ph.D. Organic Chemistry",
    joiningDate: "15.01.2018",
    fatherName: "Ali Muhammad",
    motherName: "Zubaida Begum",
    religion: "Islam",
    bio: "Experienced Chemistry lecturer specializing in Organic Chemistry laboratories, college curriculum design, and Olympiad student coaching.",
  },
  {
    id: "#T-1003",
    avatar: "/images/avatars/teacher-female.svg",
    name: "Ms. Fatima Zahra",
    gender: "Female",
    classNum: "10, 11",
    subject: "Biology",
    section: "A, B",
    address: "Gulberg Greens, Islamabad",
    phone: "+92 333 4455667",
    email: "fatima.zahra@akkhorschool.edu.pk",
    qualification: "M.Phil in Molecular Biology",
    joiningDate: "10.09.2019",
    fatherName: "Zahoor Ahmed",
    motherName: "Farzana Kausar",
    religion: "Islam",
    bio: "Passionate Biology educator inspiring pre-medical students in genetics, botany, and preparing candidates for national medical college entrance tests.",
  },
  {
    id: "#T-1004",
    avatar: "/images/avatars/teacher-male.svg",
    name: "Prof. Asadullah Khan",
    gender: "Male",
    classNum: "9, 10",
    subject: "Mathematics",
    section: "A",
    address: "Blue Area, Islamabad",
    phone: "+92 301 7788990",
    email: "asadullah.khan@akkhorschool.edu.pk",
    qualification: "M.Sc Applied Mathematics",
    joiningDate: "05.02.2017",
    fatherName: "Khan Bahadur",
    motherName: "Nasreen Akhtar",
    religion: "Islam",
    bio: "Dedicated Mathematics teacher specializing in calculus, trigonometry, and analytical problem-solving for secondary classes.",
  },
  {
    id: "#T-1005",
    avatar: "/images/avatars/teacher-male.svg",
    name: "Engr. Hamza Malik",
    gender: "Male",
    classNum: "11, 12",
    subject: "Computer Science",
    section: "A",
    address: "Bahria Town, Rawalpindi",
    phone: "+92 345 6677889",
    email: "hamza.malik@akkhorschool.edu.pk",
    qualification: "MS in Computer Science, FAST NUCES",
    joiningDate: "12.08.2020",
    fatherName: "Malik Farooq",
    motherName: "Shamim Akhtar",
    religion: "Islam",
    bio: "Computer Science specialist managing the college programming lab, Python/C++ development courses, and AI robotics club.",
  },
  {
    id: "#T-1006",
    avatar: "/images/avatars/teacher-female.svg",
    name: "Ms. Zainab Bibi",
    gender: "Female",
    classNum: "9, 10, 11",
    subject: "English Literature",
    section: "A, B",
    address: "Sector I-8, Islamabad",
    phone: "+92 312 3344556",
    email: "zainab.bibi@akkhorschool.edu.pk",
    qualification: "M.A English Literature",
    joiningDate: "01.04.2021",
    fatherName: "Muhammad Riaz",
    motherName: "Sultana Bibi",
    religion: "Islam",
    bio: "English faculty lead with a focus on creative writing, speech debate coaching, and advanced grammatical communication.",
  },
  {
    id: "#T-1007",
    avatar: "/images/avatars/teacher-male.svg",
    name: "Mr. Akhtar Hussain",
    gender: "Male",
    classNum: "9, 10",
    subject: "Pakistan Studies & Urdu",
    section: "B",
    address: "Satellite Town, Rawalpindi",
    phone: "+92 300 2233445",
    email: "akhtar.hussain@akkhorschool.edu.pk",
    qualification: "M.A Pakistan Studies & History",
    joiningDate: "20.10.2015",
    fatherName: "Hussain Bakhsh",
    motherName: "Parveen Begum",
    religion: "Islam",
    bio: "Senior social sciences and language lecturer educating students on national heritage, constitutional history, and Urdu literature.",
  },
  {
    id: "#T-1008",
    avatar: "/images/avatars/teacher-female.svg",
    name: "Ms. Sana Tariq",
    gender: "Female",
    classNum: "9, 10, 11",
    subject: "Islamic Studies",
    section: "A, B",
    address: "PWD Society, Islamabad",
    phone: "+92 334 5566778",
    email: "sana.tariq@akkhorschool.edu.pk",
    qualification: "M.A Islamic Studies, International Islamic University",
    joiningDate: "18.03.2019",
    fatherName: "Tariq Rasheed",
    motherName: "Shahida Parveen",
    religion: "Islam",
    bio: "Lecturer in Islamic values, ethics, and character building, conducting student workshops and cultural seminars.",
  },
];

interface AllTeachersProps {
  onSelectTeacher?: (teacher: TeacherRecord) => void;
  onNavigateToAddTeacher?: () => void;
}

export default function AllTeachers({ onSelectTeacher }: AllTeachersProps) {
  const [searchId, setSearchId] = useState("");
  const [searchName, setSearchName] = useState("");
  const [searchPhone, setSearchPhone] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ id: "", name: "", phone: "" });

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilters({
      id: searchId.trim().toLowerCase(),
      name: searchName.trim().toLowerCase(),
      phone: searchPhone.trim().toLowerCase(),
    });
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearchId("");
    setSearchName("");
    setSearchPhone("");
    setAppliedFilters({ id: "", name: "", phone: "" });
    setCurrentPage(1);
  };

  const filteredTeachers = useMemo(() => {
    return initialTeachersList.filter((teacher) => {
      const matchId = !appliedFilters.id || teacher.id.toLowerCase().includes(appliedFilters.id);
      const matchName = !appliedFilters.name || teacher.name.toLowerCase().includes(appliedFilters.name);
      const matchPhone = !appliedFilters.phone || teacher.phone.toLowerCase().includes(appliedFilters.phone);
      return matchId && matchName && matchPhone;
    });
  }, [appliedFilters]);

  const totalPages = Math.ceil(filteredTeachers.length / itemsPerPage) || 1;
  const paginatedTeachers = filteredTeachers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedTeachers.length && paginatedTeachers.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedTeachers.map((t) => t.id));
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
          Teacher
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">All Teachers</span>
        </nav>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">All Teachers Data</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Showing {filteredTeachers.length} active faculty members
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
            placeholder="Search by ID..."
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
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
            placeholder="Search by Phone..."
            value={searchPhone}
            onChange={(e) => setSearchPhone(e.target.value)}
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
            onClick={handleReset}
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
                    checked={selectedRows.length === paginatedTeachers.length && paginatedTeachers.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">ID</th>
                <th className="py-3 px-3">Photo</th>
                <th className="py-3 px-3">Name</th>
                <th className="py-3 px-3">Gender</th>
                <th className="py-3 px-3">Class</th>
                <th className="py-3 px-3">Subject</th>
                <th className="py-3 px-3">Section</th>
                <th className="py-3 px-3">Address</th>
                <th className="py-3 px-3">Phone</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {paginatedTeachers.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-8 text-center text-gray-400 text-sm">
                    No matching teacher records found. Try adjusting your search filters.
                  </td>
                </tr>
              ) : (
                paginatedTeachers.map((row) => {
                  const isSelected = selectedRows.includes(row.id);
                  return (
                    <tr
                      key={row.id}
                      onClick={() => onSelectTeacher && onSelectTeacher(row)}
                      className={`hover:bg-gray-50/70 transition-colors cursor-pointer ${
                        isSelected ? "bg-orange-50/30" : ""
                      }`}
                    >
                      <td className="py-3.5 px-3" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelectRow(row.id)}
                          className="rounded text-brand focus:ring-brand"
                        />
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-gray-800">{row.id}</td>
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
                      <td className="py-3.5 px-3">
                        <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 rounded-full font-medium text-[11px]">
                          {row.subject}
                        </span>
                      </td>
                      <td className="py-3.5 px-3">{row.section}</td>
                      <td className="py-3.5 px-3 text-gray-500">{row.address}</td>
                      <td className="py-3.5 px-3 text-gray-500">{row.phone}</td>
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

        {/* Pagination & Summary */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-6 pt-4 border-t border-gray-100 text-xs">
          <div className="text-gray-400">
            Showing {(currentPage - 1) * itemsPerPage + (paginatedTeachers.length > 0 ? 1 : 0)} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredTeachers.length)} of {filteredTeachers.length} records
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
