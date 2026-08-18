"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faCalendarDays,
  faPercent,
  faAngleLeft,
} from "@fortawesome/free-solid-svg-icons";
import { faClipboard } from "@fortawesome/free-regular-svg-icons";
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

const examResultsData = [
  { id: "#0021", examName: "Monthly Assessment", subject: "Physics", grade: "A+", percent: "98.00 / 100", date: "15/08/2026" },
  { id: "#0022", examName: "Monthly Assessment", subject: "Chemistry", grade: "A+", percent: "96.00 / 100", date: "15/08/2026" },
  { id: "#0023", examName: "Monthly Assessment", subject: "Biology", grade: "A+", percent: "99.00 / 100", date: "16/08/2026" },
  { id: "#0024", examName: "Monthly Assessment", subject: "English", grade: "A", percent: "92.00 / 100", date: "17/08/2026" },
  { id: "#0025", examName: "Monthly Assessment", subject: "Urdu", grade: "A+", percent: "95.00 / 100", date: "18/08/2026" },
  { id: "#0026", examName: "Monthly Assessment", subject: "Islamic Studies", grade: "A+", percent: "97.00 / 100", date: "19/08/2026" },
  { id: "#0027", examName: "Class Test", subject: "Mathematics", grade: "A", percent: "89.00 / 100", date: "10/08/2026" },
  { id: "#0028", examName: "Class Test", subject: "Computer Science", grade: "A+", percent: "94.00 / 100", date: "08/08/2026" },
  { id: "#0029", examName: "First Semester", subject: "Pre-Medical Sciences", grade: "A+", percent: "95.50 / 100", date: "15/06/2026" },
];

export default function StudentDashboard() {
  const [searchExam, setSearchExam] = useState("");
  const [searchSubject, setSearchSubject] = useState("");
  const [searchDate, setSearchDate] = useState("");
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [selectedCalendarDay, setSelectedCalendarDay] = useState(18);

  const toggleSelectAll = () => {
    if (selectedRows.length === examResultsData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(examResultsData.map((d) => d.id));
    }
  };

  const toggleSelectRow = (id: string) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((r) => r !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  const attendanceChartData: ChartData<"doughnut"> = {
    labels: ["Present", "Absent"],
    datasets: [
      {
        data: [88.5, 11.5],
        backgroundColor: ["#2866ff", "#ff9d01"],
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  };

  const attendanceOptions: ChartOptions<"doughnut"> = {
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
          Student Portal
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Student Dashboard</span>
        </nav>
      </div>

      {/* About Me Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Student Profile</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Profile Header with Avatar & Bio */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-6 border-b border-gray-100">
          <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm ring-1 ring-cyan-100 bg-[#4dd0e1]/20">
            <Image
              src="/images/avatars/student-female.svg"
              alt="Ayesha Khan"
              width={80}
              height={80}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">Ayesha Khan</h3>
            <p className="text-sm text-gray-500 max-w-2xl leading-relaxed">
              Dedicated Pre-Medical student committed to science, biology, and maintaining top academic performance in all college examinations.
            </p>
          </div>
        </div>

        {/* Details 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3.5 pt-6 text-sm">
          {/* Column 1 */}
          <div className="space-y-3.5">
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">Full Name:</span>
              <span className="font-semibold text-gray-800">Ayesha Khan</span>
            </div>
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">Gender:</span>
              <span className="font-semibold text-gray-800">Female</span>
            </div>
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">Father Name:</span>
              <span className="font-semibold text-gray-800">Tariq Mehmood</span>
            </div>
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">Mother Name:</span>
              <span className="font-semibold text-gray-800">Rashida Bibi</span>
            </div>
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">Date Of Birth:</span>
              <span className="font-semibold text-gray-800">07.08.2008</span>
            </div>
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">Religion:</span>
              <span className="font-semibold text-gray-800">Islam</span>
            </div>
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">Father Occupation:</span>
              <span className="font-semibold text-gray-800">Software Engineer</span>
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-3.5">
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">E-Mail Address:</span>
              <span className="font-semibold text-gray-800">ayesha.khan@gmail.com</span>
            </div>
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">Admission Date:</span>
              <span className="font-semibold text-gray-800">10.08.2024</span>
            </div>
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">Class / Program:</span>
              <span className="font-semibold text-gray-800">11th Grade (Pre-Medical)</span>
            </div>
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">Section:</span>
              <span className="font-semibold text-gray-800">Section A (Jinnah)</span>
            </div>
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">Roll Number:</span>
              <span className="font-semibold text-gray-800">10005</span>
            </div>
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">Home Address:</span>
              <span className="font-semibold text-gray-800">House #14, Street 5, Sector F-8/2, Islamabad</span>
            </div>
            <div className="flex justify-between sm:justify-start">
              <span className="w-40 text-gray-400 font-normal">Contact Phone:</span>
              <span className="font-semibold text-gray-800">+92 300 9856416</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Notification */}
        <div className="bg-white rounded-lg p-6 flex items-center gap-5 shadow-sm border border-gray-100/60">
          <div className="w-14 h-14 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center text-2xl shrink-0">
            <FontAwesomeIcon icon={faClipboard} />
          </div>
          <div>
            <div className="text-xs text-gray-400 font-medium mb-1">Unread Notices</div>
            <div className="text-2xl font-bold text-gray-800">6</div>
          </div>
        </div>

        {/* Events */}
        <div className="bg-white rounded-lg p-6 flex items-center gap-5 shadow-sm border border-gray-100/60">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center text-2xl shrink-0">
            <FontAwesomeIcon icon={faCalendarDays} />
          </div>
          <div>
            <div className="text-xs text-gray-400 font-medium mb-1">Upcoming Events</div>
            <div className="text-2xl font-bold text-gray-800">3</div>
          </div>
        </div>

        {/* Attendance */}
        <div className="bg-white rounded-lg p-6 flex items-center gap-5 shadow-sm border border-gray-100/60">
          <div className="w-14 h-14 rounded-full bg-orange-50 text-brand flex items-center justify-center text-2xl shrink-0">
            <FontAwesomeIcon icon={faPercent} />
          </div>
          <div>
            <div className="text-xs text-gray-400 font-medium mb-1">Attendance Rate</div>
            <div className="text-2xl font-bold text-gray-800">88.5%</div>
          </div>
        </div>
      </div>

      {/* All Exam Results Table */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Examination Results & Grades</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Filter Toolbar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by Exam Name..."
            value={searchExam}
            onChange={(e) => setSearchExam(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Subject..."
            value={searchSubject}
            onChange={(e) => setSearchSubject(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="dd/mm/yyyy"
            value={searchDate}
            onChange={(e) => setSearchDate(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <button className="w-full py-2.5 bg-brand hover:bg-brand-dark text-white font-bold rounded text-xs uppercase tracking-wider transition-colors">
            SEARCH
          </button>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-gray-600 font-semibold text-xs">
                <th className="py-3 px-3 w-10">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === examResultsData.length}
                    onChange={toggleSelectAll}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">Roll ID</th>
                <th className="py-3 px-3">Exam Name</th>
                <th className="py-3 px-3">Subject</th>
                <th className="py-3 px-3">Grade</th>
                <th className="py-3 px-3">Marks Obtained</th>
                <th className="py-3 px-3">Exam Date</th>
                <th className="py-3 px-3 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {examResultsData.map((row) => {
                const isSelected = selectedRows.includes(row.id);
                return (
                  <tr
                    key={row.id}
                    className={`hover:bg-gray-50/60 transition-colors ${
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
                    <td className="py-3.5 px-3">{row.examName}</td>
                    <td className="py-3.5 px-3 font-medium">{row.subject}</td>
                    <td className="py-3.5 px-3">
                      <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 rounded-full font-bold text-xs">
                        {row.grade}
                      </span>
                    </td>
                    <td className="py-3.5 px-3">{row.percent}</td>
                    <td className="py-3.5 px-3 text-gray-500">{row.date}</td>
                    <td className="py-3.5 px-3 text-right text-gray-400 hover:text-gray-600 cursor-pointer">
                      <FontAwesomeIcon icon={faEllipsis} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-end items-center gap-2 mt-6 pt-4 border-t border-gray-100 text-xs">
          <button className="px-3 py-1.5 text-gray-500 hover:text-gray-800 font-medium">
            Previous
          </button>
          <button className="w-7 h-7 bg-brand text-white font-bold rounded flex items-center justify-center">
            1
          </button>
          <button className="px-3 py-1.5 text-gray-500 hover:text-gray-800 font-medium">
            Next
          </button>
        </div>
      </div>

      {/* Bottom Grid: Attendance Chart & Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Doughnut Chart */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Monthly Attendance</h2>
            <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
              <FontAwesomeIcon icon={faEllipsis} />
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center relative min-h-[220px]">
            <div className="h-48 w-48 relative">
              <Doughnut data={attendanceChartData} options={attendanceOptions} />
            </div>
          </div>
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
            <div>
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                <span className="w-3 h-1 rounded-full bg-blue-600"></span>
                <span>Present Days</span>
              </div>
              <div className="font-bold text-gray-800 text-base">88.5%</div>
            </div>
            <div className="w-px bg-gray-200 h-8"></div>
            <div className="text-right">
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-1 justify-end">
                <span className="w-3 h-1 rounded-full bg-brand"></span>
                <span>Leaves / Absent</span>
              </div>
              <div className="font-bold text-gray-800 text-base">11.5%</div>
            </div>
          </div>
        </div>

        {/* Event Calendar */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Academic Calendar</h2>
            <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
              <FontAwesomeIcon icon={faEllipsis} />
            </button>
          </div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-800 text-base">August 2026</h3>
            <div className="flex gap-1.5">
              <button className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200">
                <FontAwesomeIcon icon={faAngleLeft} className="text-xs" />
              </button>
              <button className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200">
                <FontAwesomeIcon icon={faAngleRight} className="text-xs" />
              </button>
            </div>
          </div>
          <div className="flex justify-center mb-4">
            <div className="bg-gray-100 rounded-full p-1 flex text-xs font-medium">
              <button className="px-3 py-1 text-gray-500">Day</button>
              <button className="px-3 py-1 text-gray-500">Week</button>
              <button className="px-3 py-1 bg-pink-500 text-white rounded-full font-bold shadow-xs">Month</button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2 font-bold text-gray-800">
            <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
          </div>
          <div className="grid grid-cols-7 gap-y-2.5 text-center text-sm">
            {[26, 27, 28, 29, 30, 31].map((d, i) => (
              <div key={`p-${i}`} className="text-gray-300 py-0.5">{d}</div>
            ))}
            {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
              <div key={`d-${d}`} className="py-0.5">
                {d === selectedCalendarDay ? (
                  <span className="bg-yellow-100 text-yellow-600 rounded-full w-6 h-6 mx-auto flex items-center justify-center font-bold">
                    {d}
                  </span>
                ) : (
                  <span className="text-gray-800">{d}</span>
                )}
              </div>
            ))}
            {[1, 2, 3, 4, 5].map((d, i) => (
              <div key={`n-${i}`} className="text-gray-300 py-0.5">{d}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Notifications Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Important School Notices</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>
        <div className="space-y-6">
          <div className="border-l-2 border-blue-500 pl-4">
            <span className="inline-block px-3 py-1 bg-[#2866ff] text-white text-xs font-semibold rounded-full mb-2">
              16 August, 2026
            </span>
            <h4 className="font-bold text-gray-800 text-sm mb-1">
              Mid-Term examination schedule for Pre-Medical and Pre-Engineering classes has been released.
            </h4>
            <div className="text-xs text-gray-400">Examination Department • 10 min ago</div>
          </div>
          <div className="border-l-2 border-yellow-400 pl-4">
            <span className="inline-block px-3 py-1 bg-yellow-400 text-white text-xs font-semibold rounded-full mb-2">
              14 August, 2026
            </span>
            <h4 className="font-bold text-gray-800 text-sm mb-1">
              Special assembly and debate competition on the occasion of Independence Day of Pakistan.
            </h4>
            <div className="text-xs text-gray-400">Student Affairs Wing • 2 hours ago</div>
          </div>
          <div className="border-l-2 border-pink-500 pl-4">
            <span className="inline-block px-3 py-1 bg-pink-500 text-white text-xs font-semibold rounded-full mb-2">
              10 August, 2026
            </span>
            <h4 className="font-bold text-gray-800 text-sm mb-1">
              Biology and Chemistry laboratory practical sessions will be held in Lab-02 this Thursday.
            </h4>
            <div className="text-xs text-gray-400">Science Faculty • 1 day ago</div>
          </div>
        </div>
      </div>
    </div>
  );
}
