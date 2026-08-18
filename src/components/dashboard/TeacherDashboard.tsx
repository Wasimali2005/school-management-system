"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faGraduationCap,
  faMoneyBillWave,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { faClipboardList } from "@fortawesome/free-solid-svg-icons";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const studentsData = [
  { roll: "#10001", avatar: "/images/avatars/student-avatar-green.svg", name: "Muhammad Bilal", gender: "Male", classNum: "11", section: "A", parents: "Tariq Mehmood", address: "Sector G-10, Islamabad", dob: "14/08/2008" },
  { roll: "#10005", avatar: "/images/avatars/student-female.svg", name: "Ayesha Khan", gender: "Female", classNum: "11", section: "A", parents: "Tariq Mehmood", address: "Sector F-8/2, Islamabad", dob: "07/08/2008" },
  { roll: "#10008", avatar: "/images/avatars/student-avatar-red.svg", name: "Hamza Malik", gender: "Male", classNum: "11", section: "B", parents: "Malik Farooq", address: "Bahria Town, Rawalpindi", dob: "22/11/2008" },
  { roll: "#10012", avatar: "/images/avatars/student-female.svg", name: "Fatima Zahra", gender: "Female", classNum: "10", section: "A", parents: "Dr. Kamran Ali", address: "DHA Phase 2, Islamabad", dob: "05/03/2009" },
  { roll: "#10015", avatar: "/images/avatars/student-avatar-purple.svg", name: "Usman Ali", gender: "Male", classNum: "11", section: "A", parents: "Asadullah Khan", address: "Blue Area, Islamabad", dob: "19/07/2008" },
  { roll: "#10019", avatar: "/images/avatars/student-female.svg", name: "Zainab Bibi", gender: "Female", classNum: "10", section: "B", parents: "Muhammad Riaz", address: "Gulberg Greens, Islamabad", dob: "11/09/2009" },
  { roll: "#10022", avatar: "/images/avatars/student-avatar-purple.svg", name: "Danish Akhtar", gender: "Male", classNum: "11", section: "B", parents: "Akhtar Hussain", address: "Satellite Town, Rawalpindi", dob: "28/01/2008" },
  { roll: "#10025", avatar: "/images/avatars/student-avatar-red.svg", name: "Sana Tariq", gender: "Female", classNum: "10", section: "A", parents: "Tariq Rasheed", address: "Sector I-8, Islamabad", dob: "16/04/2009" },
  { roll: "#10028", avatar: "/images/avatars/student-avatar-green.svg", name: "Kashif Rehman", gender: "Male", classNum: "11", section: "A", parents: "Abdul Rehman", address: "PWD Society, Islamabad", dob: "09/12/2008" },
  { roll: "#10032", avatar: "/images/avatars/student-female.svg", name: "Arooj Fatima", gender: "Female", classNum: "10", section: "B", parents: "Ghulam Abbas", address: "Westridge, Rawalpindi", dob: "30/10/2009" },
];

export default function TeacherDashboard() {
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [searchRoll, setSearchRoll] = useState("");
  const [searchName, setSearchName] = useState("");
  const [searchClass, setSearchClass] = useState("");

  const toggleSelectAll = () => {
    if (selectedRows.length === studentsData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(studentsData.map((s) => s.roll));
    }
  };

  const toggleSelectRow = (roll: string) => {
    if (selectedRows.includes(roll)) {
      setSelectedRows(selectedRows.filter((r) => r !== roll));
    } else {
      setSelectedRows([...selectedRows, roll]);
    }
  };

  // Students Chart: Female (10,500), Male (24,500)
  const studentsChartData: ChartData<"doughnut"> = {
    labels: ["Female Students", "Male Students"],
    datasets: [
      {
        data: [10500, 24500],
        backgroundColor: ["#2866ff", "#ff9d01"],
        borderWidth: 0,
        hoverOffset: 6,
      },
    ],
  };

  const studentsOptions: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#042954",
        padding: 8,
        cornerRadius: 6,
      },
    },
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
          Faculty Portal
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Teacher Dashboard</span>
        </nav>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Students */}
        <div className="bg-white rounded-lg p-6 flex flex-col items-center justify-center text-center shadow-sm border border-gray-100/60">
          <div className="w-14 h-14 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center text-2xl mb-3">
            <FontAwesomeIcon icon={faUsers} />
          </div>
          <div className="text-2xl font-bold text-gray-800 tracking-tight">35,000</div>
          <div className="text-xs text-gray-400 font-medium mt-1">Total Enrolled Students</div>
        </div>

        {/* Total Exams */}
        <div className="bg-white rounded-lg p-6 flex flex-col items-center justify-center text-center shadow-sm border border-gray-100/60">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center text-2xl mb-3">
            <FontAwesomeIcon icon={faClipboardList} />
          </div>
          <div className="text-2xl font-bold text-gray-800 tracking-tight">19,050</div>
          <div className="text-xs text-gray-400 font-medium mt-1">Completed Exams</div>
        </div>

        {/* Graduate Students */}
        <div className="bg-white rounded-lg p-6 flex flex-col items-center justify-center text-center shadow-sm border border-gray-100/60">
          <div className="w-14 h-14 rounded-full bg-yellow-50 text-brand flex items-center justify-center text-2xl mb-3">
            <FontAwesomeIcon icon={faGraduationCap} />
          </div>
          <div className="text-2xl font-bold text-gray-800 tracking-tight">23,890</div>
          <div className="text-xs text-gray-400 font-medium mt-1">Graduated Students</div>
        </div>

        {/* Total Income */}
        <div className="bg-white rounded-lg p-6 flex flex-col items-center justify-center text-center shadow-sm border border-gray-100/60">
          <div className="w-14 h-14 rounded-full bg-red-50 text-red-500 flex items-center justify-center text-2xl mb-3">
            <FontAwesomeIcon icon={faMoneyBillWave} />
          </div>
          <div className="text-2xl font-bold text-gray-800 tracking-tight">$2,102,050</div>
          <div className="text-xs text-gray-400 font-medium mt-1">Faculty Salary & Funds</div>
        </div>
      </div>

      {/* Middle Row: Students Chart (Left) + Notifications (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Students Doughnut */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Student Gender Ratio</h2>
            <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
              <FontAwesomeIcon icon={faEllipsis} />
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center relative min-h-[220px]">
            <div className="h-48 w-48 relative">
              <Doughnut data={studentsChartData} options={studentsOptions} />
            </div>
          </div>
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
            <div>
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                <span className="w-4 h-1 rounded-full bg-blue-600"></span>
                <span>Female Students</span>
              </div>
              <div className="font-bold text-gray-800 text-base">10,500 (30%)</div>
            </div>
            <div className="w-px bg-gray-200 h-8"></div>
            <div className="text-right">
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-1 justify-end">
                <span className="w-4 h-1 rounded-full bg-brand"></span>
                <span>Male Students</span>
              </div>
              <div className="font-bold text-gray-800 text-base">24,500 (70%)</div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Faculty Notices</h2>
            <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
              <FontAwesomeIcon icon={faEllipsis} />
            </button>
          </div>
          <div className="space-y-5 overflow-y-auto max-h-[300px] notice-scrollbar pr-2">
            <div className="border-l-2 border-blue-500 pl-4">
              <span className="inline-block px-3 py-0.5 bg-[#2866ff] text-white text-xs font-semibold rounded-full mb-1.5">
                16 August, 2026
              </span>
              <h4 className="font-bold text-gray-800 text-sm mb-1">
                All class teachers are requested to submit weekly attendance reports by Friday afternoon.
              </h4>
              <div className="text-xs text-gray-400">Vice Principal Office • 15 min ago</div>
            </div>
            <div className="border-l-2 border-yellow-400 pl-4">
              <span className="inline-block px-3 py-0.5 bg-yellow-400 text-white text-xs font-semibold rounded-full mb-1.5">
                14 August, 2026
              </span>
              <h4 className="font-bold text-gray-800 text-sm mb-1">
                Annual Teacher Training Workshop on Digital Learning Systems scheduled for next Saturday.
              </h4>
              <div className="text-xs text-gray-400">Academic Dean • 2 hours ago</div>
            </div>
            <div className="border-l-2 border-pink-500 pl-4">
              <span className="inline-block px-3 py-0.5 bg-pink-500 text-white text-xs font-semibold rounded-full mb-1.5">
                10 August, 2026
              </span>
              <h4 className="font-bold text-gray-800 text-sm mb-1">
                Submission deadline for Mid-Term examination question papers is Monday, 25th August.
              </h4>
              <div className="text-xs text-gray-400">Controller of Examinations • 1 day ago</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: My Students Table */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Assigned Students List</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by Roll No..."
            value={searchRoll}
            onChange={(e) => setSearchRoll(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Student Name..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Class / Grade..."
            value={searchClass}
            onChange={(e) => setSearchClass(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <button className="w-full py-2.5 bg-brand hover:bg-brand-dark text-white font-bold rounded text-xs uppercase tracking-wider transition-colors">
            SEARCH
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-gray-100 text-gray-600 font-semibold">
                <th className="py-3 px-3 w-8">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === studentsData.length}
                    onChange={toggleSelectAll}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">Roll No</th>
                <th className="py-3 px-3">Photo</th>
                <th className="py-3 px-3">Student Name</th>
                <th className="py-3 px-3">Gender</th>
                <th className="py-3 px-3">Class</th>
                <th className="py-3 px-3">Section</th>
                <th className="py-3 px-3">Guardian Name</th>
                <th className="py-3 px-3">City / Address</th>
                <th className="py-3 px-3">Date Of Birth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {studentsData.map((row, idx) => {
                const isSelected = selectedRows.includes(row.roll);
                return (
                  <tr
                    key={`${row.roll}-${idx}`}
                    className={`hover:bg-gray-50/60 transition-colors ${
                      isSelected ? "bg-orange-50/30" : ""
                    }`}
                  >
                    <td className="py-3 px-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelectRow(row.roll)}
                        className="rounded text-brand focus:ring-brand"
                      />
                    </td>
                    <td className="py-3 px-3 font-semibold text-gray-800">{row.roll}</td>
                    <td className="py-3 px-3">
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
                    <td className="py-3 px-3 font-semibold text-gray-800">{row.name}</td>
                    <td className="py-3 px-3">{row.gender}</td>
                    <td className="py-3 px-3">{row.classNum}th</td>
                    <td className="py-3 px-3">{row.section}</td>
                    <td className="py-3 px-3">{row.parents}</td>
                    <td className="py-3 px-3 text-gray-500">{row.address}</td>
                    <td className="py-3 px-3 text-gray-500">{row.dob}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-end items-center gap-2 mt-6 pt-4 border-t border-gray-100 text-xs">
          <button className="px-3 py-1.5 text-gray-500 hover:text-gray-800 font-medium">Previous</button>
          <button className="w-7 h-7 bg-brand text-white font-bold rounded flex items-center justify-center">1</button>
          <button className="px-3 py-1.5 text-gray-500 hover:text-gray-800 font-medium">Next</button>
        </div>
      </div>
    </div>
  );
}
