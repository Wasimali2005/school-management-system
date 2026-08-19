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

export interface FeeCollectionRecord {
  id: string;
  avatar: string;
  name: string;
  gender: "Male" | "Female";
  classNum: string;
  section: string;
  expenseType: string;
  amount: string;
  status: "Paid" | "Unpaid";
  phone: string;
}

export const initialFeesList: FeeCollectionRecord[] = [
  { id: "#0021", avatar: "/images/avatars/student-avatar-green.svg", name: "Muhammad Bilal", gender: "Male", classNum: "11", section: "A", expenseType: "Monthly Tuition", amount: "$2,000.00", status: "Paid", phone: "+92 300 9856416" },
  { id: "#0022", avatar: "/images/avatars/student-female.svg", name: "Ayesha Khan", gender: "Female", classNum: "11", section: "A", expenseType: "Semester Exam Fee", amount: "$2,000.00", status: "Paid", phone: "+92 300 9856417" },
  { id: "#0023", avatar: "/images/avatars/student-avatar-red.svg", name: "Hamza Malik", gender: "Male", classNum: "11", section: "B", expenseType: "Transport Service", amount: "$2,000.00", status: "Paid", phone: "+92 321 5544332" },
  { id: "#0024", avatar: "/images/avatars/student-female.svg", name: "Fatima Zahra", gender: "Female", classNum: "10", section: "A", expenseType: "Science Lab Fund", amount: "$4,000.00", status: "Unpaid", phone: "+92 333 4455667" },
  { id: "#0025", avatar: "/images/avatars/student-avatar-purple.svg", name: "Usman Ali", gender: "Male", classNum: "11", section: "A", expenseType: "Monthly Tuition", amount: "$2,000.00", status: "Paid", phone: "+92 301 7788990" },
  { id: "#0026", avatar: "/images/avatars/student-female.svg", name: "Zainab Bibi", gender: "Female", classNum: "10", section: "B", expenseType: "Monthly Tuition", amount: "$2,000.00", status: "Unpaid", phone: "+92 312 3344556" },
  { id: "#0027", avatar: "/images/avatars/student-avatar-purple.svg", name: "Danish Akhtar", gender: "Male", classNum: "11", section: "B", expenseType: "Sports & Co-Curricular", amount: "$2,000.00", status: "Paid", phone: "+92 300 2233445" },
  { id: "#0028", avatar: "/images/avatars/student-avatar-red.svg", name: "Sana Tariq", gender: "Female", classNum: "10", section: "A", expenseType: "Admission Processing", amount: "$4,000.00", status: "Unpaid", phone: "+92 334 5566778" },
  { id: "#0029", avatar: "/images/avatars/student-avatar-green.svg", name: "Kashif Rehman", gender: "Male", classNum: "11", section: "A", expenseType: "Monthly Tuition", amount: "$2,000.00", status: "Paid", phone: "+92 300 8899001" },
  { id: "#0030", avatar: "/images/avatars/student-female.svg", name: "Arooj Fatima", gender: "Female", classNum: "10", section: "B", expenseType: "Monthly Tuition", amount: "$2,000.00", status: "Unpaid", phone: "+92 333 1122334" },
];

export default function FeesCollection() {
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

  const filteredFees = useMemo(() => {
    return initialFeesList.filter((fee) => {
      const matchId = !appliedFilters.id || fee.id.toLowerCase().includes(appliedFilters.id);
      const matchName = !appliedFilters.name || fee.name.toLowerCase().includes(appliedFilters.name);
      const matchPhone = !appliedFilters.phone || fee.phone.toLowerCase().includes(appliedFilters.phone);
      return matchId && matchName && matchPhone;
    });
  }, [appliedFilters]);

  const totalPages = Math.ceil(filteredFees.length / itemsPerPage) || 1;
  const paginatedFees = filteredFees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedFees.length && paginatedFees.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedFees.map((f) => f.id));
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
          Accounts
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Fees Collection</span>
        </nav>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">All Fees Collection</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Showing {filteredFees.length} student fee collection invoices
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
                    checked={selectedRows.length === paginatedFees.length && paginatedFees.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">ID</th>
                <th className="py-3 px-3">Photo</th>
                <th className="py-3 px-3">Student Name</th>
                <th className="py-3 px-3">Gender</th>
                <th className="py-3 px-3">Class</th>
                <th className="py-3 px-3">Section</th>
                <th className="py-3 px-3">Fee Type</th>
                <th className="py-3 px-3">Amount</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Phone Number</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {paginatedFees.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-8 text-center text-gray-400 text-sm">
                    No matching fee records found. Try adjusting your search filters.
                  </td>
                </tr>
              ) : (
                paginatedFees.map((row) => {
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
                      <td className="py-3.5 px-3 font-semibold text-gray-800">
                        {row.name}
                      </td>
                      <td className="py-3.5 px-3">{row.gender}</td>
                      <td className="py-3.5 px-3 font-medium">{row.classNum}th</td>
                      <td className="py-3.5 px-3">{row.section}</td>
                      <td className="py-3.5 px-3 font-medium text-gray-600">{row.expenseType}</td>
                      <td className="py-3.5 px-3 font-bold text-gray-800">{row.amount}</td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`px-3 py-1 text-white rounded-full font-bold text-[11px] shadow-2xs ${
                            row.status === "Paid" ? "bg-[#39c781]" : "bg-[#ff0000]"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-right text-gray-500">{row.phone}</td>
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
            Showing {(currentPage - 1) * itemsPerPage + (paginatedFees.length > 0 ? 1 : 0)} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredFees.length)} of {filteredFees.length} records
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
