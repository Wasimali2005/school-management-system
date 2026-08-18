"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faMoneyBillWave,
  faGraduationCap,
  faFileInvoiceDollar,
} from "@fortawesome/free-solid-svg-icons";
import { faClipboard } from "@fortawesome/free-regular-svg-icons";

const expensesData = [
  { id: "#INV-1021", expense: "Monthly Tuition Fee", amount: "$150.00", status: "Paid", email: "accounts@akkhorschool.edu.pk", date: "10/08/2026" },
  { id: "#INV-1022", expense: "First Semester Exam Fee", amount: "$350.00", status: "Due", email: "accounts@akkhorschool.edu.pk", date: "12/08/2026" },
  { id: "#INV-1023", expense: "School Transport Service", amount: "$80.00", status: "Paid", email: "transport@akkhorschool.edu.pk", date: "05/08/2026" },
  { id: "#INV-1024", expense: "Science Lab Practical Fee", amount: "$120.00", status: "Due", email: "accounts@akkhorschool.edu.pk", date: "15/08/2026" },
  { id: "#INV-1025", expense: "Library & Sports Fund", amount: "$50.00", status: "Paid", email: "accounts@akkhorschool.edu.pk", date: "01/08/2026" },
  { id: "#INV-1026", expense: "Annual Magazine & Uniform", amount: "$180.00", status: "Due", email: "accounts@akkhorschool.edu.pk", date: "18/08/2026" },
  { id: "#INV-1027", expense: "Computer Lab Maintenance", amount: "$60.00", status: "Paid", email: "accounts@akkhorschool.edu.pk", date: "02/08/2026" },
];

const examResultsData = [
  { id: "#RES-01", examName: "Monthly Assessment", subject: "Physics", classNum: "11th", roll: "10005", grade: "A+" },
  { id: "#RES-02", examName: "Monthly Assessment", subject: "Chemistry", classNum: "11th", roll: "10005", grade: "A+" },
  { id: "#RES-03", examName: "Monthly Assessment", subject: "Biology", classNum: "11th", roll: "10005", grade: "A+" },
  { id: "#RES-04", examName: "Monthly Assessment", subject: "Mathematics", classNum: "9th", roll: "10205", grade: "A" },
  { id: "#RES-05", examName: "Monthly Assessment", subject: "Computer Science", classNum: "9th", roll: "10205", grade: "A+" },
  { id: "#RES-06", examName: "Monthly Assessment", subject: "English Literature", classNum: "11th", roll: "10005", grade: "A" },
  { id: "#RES-07", examName: "Monthly Assessment", subject: "Urdu Grammar", classNum: "9th", roll: "10205", grade: "A" },
  { id: "#RES-08", examName: "Monthly Assessment", subject: "Pakistan Studies", classNum: "9th", roll: "10205", grade: "A" },
  { id: "#RES-09", examName: "First Semester Exam", subject: "General Science", classNum: "9th", roll: "10205", grade: "A+" },
];

export default function ParentsDashboard() {
  const [selectedExpensesRows, setSelectedExpensesRows] = useState<string[]>([]);
  const [selectedExamRows, setSelectedExamRows] = useState<string[]>([]);

  const toggleAllExpenses = () => {
    if (selectedExpensesRows.length === expensesData.length) {
      setSelectedExpensesRows([]);
    } else {
      setSelectedExpensesRows(expensesData.map((e) => e.id));
    }
  };

  const toggleAllExams = () => {
    if (selectedExamRows.length === examResultsData.length) {
      setSelectedExamRows([]);
    } else {
      setSelectedExamRows(examResultsData.map((e) => e.id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
          Parents Portal
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Parents Dashboard</span>
        </nav>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Due Fees */}
        <div className="bg-white rounded-lg p-6 flex items-center gap-5 shadow-sm border border-gray-100/60">
          <div className="w-14 h-14 rounded-full bg-red-50 text-red-500 flex items-center justify-center text-2xl shrink-0">
            <FontAwesomeIcon icon={faFileInvoiceDollar} />
          </div>
          <div>
            <div className="text-xs text-gray-400 font-medium mb-1">Due School Fees</div>
            <div className="text-2xl font-bold text-gray-800">$650</div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-lg p-6 flex items-center gap-5 shadow-sm border border-gray-100/60">
          <div className="w-14 h-14 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center text-2xl shrink-0">
            <FontAwesomeIcon icon={faClipboard} />
          </div>
          <div>
            <div className="text-xs text-gray-400 font-medium mb-1">School Notices</div>
            <div className="text-2xl font-bold text-gray-800">12</div>
          </div>
        </div>

        {/* Result */}
        <div className="bg-white rounded-lg p-6 flex items-center gap-5 shadow-sm border border-gray-100/60">
          <div className="w-14 h-14 rounded-full bg-yellow-50 text-brand flex items-center justify-center text-2xl shrink-0">
            <FontAwesomeIcon icon={faGraduationCap} />
          </div>
          <div>
            <div className="text-xs text-gray-400 font-medium mb-1">Passed Exams</div>
            <div className="text-2xl font-bold text-gray-800">16</div>
          </div>
        </div>

        {/* Expenses */}
        <div className="bg-white rounded-lg p-6 flex items-center gap-5 shadow-sm border border-gray-100/60">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center text-2xl shrink-0">
            <FontAwesomeIcon icon={faMoneyBillWave} />
          </div>
          <div>
            <div className="text-xs text-gray-400 font-medium mb-1">Total Fee Paid</div>
            <div className="text-2xl font-bold text-gray-800">$4,850</div>
          </div>
        </div>
      </div>

      {/* My Kids Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Enrolled Children</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Kid 1: Ayesha Khan */}
          <div className="flex flex-col sm:flex-row items-start gap-6 p-4 rounded-lg bg-gray-50/50 border border-gray-100">
            <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm ring-1 ring-cyan-100 bg-[#4dd0e1]/20">
              <Image
                src="/images/avatars/student-female.svg"
                alt="Ayesha Khan"
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1.5 text-sm flex-1">
              <div className="flex justify-between"><span className="text-gray-400">Student Name:</span> <span className="font-semibold text-gray-800">Ayesha Khan</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Gender:</span> <span className="font-medium text-gray-700">Female</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Class / Grade:</span> <span className="font-medium text-gray-700">11th (Pre-Medical)</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Roll Number:</span> <span className="font-medium text-gray-700">10005</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Section:</span> <span className="font-medium text-gray-700">A (Jinnah)</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Student ID:</span> <span className="font-medium text-gray-700">#AK-2024-021</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Admission Date:</span> <span className="font-medium text-gray-700">10.08.2024</span></div>
            </div>
          </div>

          {/* Kid 2: Muhammad Ali */}
          <div className="flex flex-col sm:flex-row items-start gap-6 p-4 rounded-lg bg-gray-50/50 border border-gray-100">
            <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm ring-1 ring-cyan-100 bg-[#4dd0e1]/20">
              <Image
                src="/images/avatars/student-male.svg"
                alt="Muhammad Ali"
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1.5 text-sm flex-1">
              <div className="flex justify-between"><span className="text-gray-400">Student Name:</span> <span className="font-semibold text-gray-800">Muhammad Ali</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Gender:</span> <span className="font-medium text-gray-700">Male</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Class / Grade:</span> <span className="font-medium text-gray-700">9th (Computer Science)</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Roll Number:</span> <span className="font-medium text-gray-700">10205</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Section:</span> <span className="font-medium text-gray-700">B (Iqbal)</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Student ID:</span> <span className="font-medium text-gray-700">#AK-2025-045</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Admission Date:</span> <span className="font-medium text-gray-700">12.08.2025</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* All Expenses Table */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Fee Invoices & Payments</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <input
            type="text"
            placeholder="Search invoice number..."
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by fee type..."
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="dd/mm/yyyy"
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <button className="w-full py-2.5 bg-brand hover:bg-brand-dark text-white font-bold rounded text-xs uppercase tracking-wider transition-colors">
            SEARCH
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-gray-600 font-semibold text-xs">
                <th className="py-3 px-3 w-10">
                  <input
                    type="checkbox"
                    checked={selectedExpensesRows.length === expensesData.length}
                    onChange={toggleAllExpenses}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">Invoice ID</th>
                <th className="py-3 px-3">Fee Type</th>
                <th className="py-3 px-3">Amount</th>
                <th className="py-3 px-3">Payment Status</th>
                <th className="py-3 px-3">Accounts E-Mail</th>
                <th className="py-3 px-3">Due Date</th>
                <th className="py-3 px-3 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {expensesData.map((row) => {
                const isSelected = selectedExpensesRows.includes(row.id);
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
                        onChange={() => {
                          if (isSelected) {
                            setSelectedExpensesRows(selectedExpensesRows.filter((r) => r !== row.id));
                          } else {
                            setSelectedExpensesRows([...selectedExpensesRows, row.id]);
                          }
                        }}
                        className="rounded text-brand focus:ring-brand"
                      />
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-gray-800">{row.id}</td>
                    <td className="py-3.5 px-3">{row.expense}</td>
                    <td className="py-3.5 px-3 font-semibold text-gray-800">{row.amount}</td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full text-white ${
                          row.status === "Paid" ? "bg-[#39c781]" : "bg-[#ff0000]"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-gray-500">{row.email}</td>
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
          <button className="px-3 py-1.5 text-gray-500 hover:text-gray-800 font-medium">Previous</button>
          <button className="w-7 h-7 bg-brand text-white font-bold rounded flex items-center justify-center">1</button>
          <button className="px-3 py-1.5 text-gray-500 hover:text-gray-800 font-medium">Next</button>
        </div>
      </div>

      {/* Bottom Row: Notifications (Left) + All Exam Results (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Notifications (1 Col) */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-sm p-6 border border-gray-100/60 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">School Notices</h2>
              <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
                <FontAwesomeIcon icon={faEllipsis} />
              </button>
            </div>
            <div className="space-y-5 overflow-y-auto max-h-[400px] notice-scrollbar pr-2">
              <div className="border-l-2 border-blue-500 pl-4">
                <span className="inline-block px-3 py-0.5 bg-[#2866ff] text-white text-xs font-semibold rounded-full mb-1.5">
                  16 August, 2026
                </span>
                <h4 className="font-bold text-gray-800 text-sm mb-1">
                  Parent-Teacher Meeting (PTM) for 9th and 11th grade will be held on Saturday from 9 AM to 1 PM.
                </h4>
                <div className="text-xs text-gray-400">Principal Office • 10 min ago</div>
              </div>
              <div className="border-l-2 border-yellow-400 pl-4">
                <span className="inline-block px-3 py-0.5 bg-yellow-400 text-white text-xs font-semibold rounded-full mb-1.5">
                  14 August, 2026
                </span>
                <h4 className="font-bold text-gray-800 text-sm mb-1">
                  School transport routes have been updated for the upcoming autumn academic session.
                </h4>
                <div className="text-xs text-gray-400">Transport Department • 2 hours ago</div>
              </div>
              <div className="border-l-2 border-pink-500 pl-4">
                <span className="inline-block px-3 py-0.5 bg-pink-500 text-white text-xs font-semibold rounded-full mb-1.5">
                  10 August, 2026
                </span>
                <h4 className="font-bold text-gray-800 text-sm mb-1">
                  Online fee voucher payment gateway is now active on JazzCash, EasyPaisa, and 1Link banks.
                </h4>
                <div className="text-xs text-gray-400">Accounts Wing • 1 day ago</div>
              </div>
            </div>
          </div>
        </div>

        {/* All Exam Results (2 Cols) */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Children Academic Performance</h2>
            <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
              <FontAwesomeIcon icon={faEllipsis} />
            </button>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <input
              type="text"
              placeholder="Search by exam..."
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded text-xs placeholder-gray-400 focus:outline-none focus:border-brand"
            />
            <input
              type="text"
              placeholder="Search by subject..."
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded text-xs placeholder-gray-400 focus:outline-none focus:border-brand"
            />
            <button className="w-full py-2 bg-brand hover:bg-brand-dark text-white font-bold rounded text-xs uppercase tracking-wider transition-colors">
              SEARCH
            </button>
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-gray-100 text-gray-600 font-semibold">
                  <th className="py-2.5 px-2 w-8">
                    <input
                      type="checkbox"
                      checked={selectedExamRows.length === examResultsData.length}
                      onChange={toggleAllExams}
                      className="rounded text-brand focus:ring-brand"
                    />
                  </th>
                  <th className="py-2.5 px-2">ID</th>
                  <th className="py-2.5 px-2">Exam Title</th>
                  <th className="py-2.5 px-2">Subject</th>
                  <th className="py-2.5 px-2">Class</th>
                  <th className="py-2.5 px-2">Roll No</th>
                  <th className="py-2.5 px-2">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-gray-700">
                {examResultsData.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50/60">
                    <td className="py-2.5 px-2">
                      <input
                        type="checkbox"
                        checked={selectedExamRows.includes(row.id)}
                        onChange={() => {
                          if (selectedExamRows.includes(row.id)) {
                            setSelectedExamRows(selectedExamRows.filter((r) => r !== row.id));
                          } else {
                            setSelectedExamRows([...selectedExamRows, row.id]);
                          }
                        }}
                        className="rounded text-brand focus:ring-brand"
                      />
                    </td>
                    <td className="py-2.5 px-2 font-semibold text-gray-800">{row.id}</td>
                    <td className="py-2.5 px-2">{row.examName}</td>
                    <td className="py-2.5 px-2">{row.subject}</td>
                    <td className="py-2.5 px-2">{row.classNum}</td>
                    <td className="py-2.5 px-2">{row.roll}</td>
                    <td className="py-2.5 px-2 font-semibold text-blue-600">{row.grade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end items-center gap-2 mt-4 pt-3 border-t border-gray-100 text-xs">
            <button className="px-2 py-1 text-gray-500 hover:text-gray-800 font-medium">Previous</button>
            <button className="w-6 h-6 bg-brand text-white font-bold rounded flex items-center justify-center text-xs">1</button>
            <button className="px-2 py-1 text-gray-500 hover:text-gray-800 font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
