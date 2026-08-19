"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";

export interface BookRecord {
  id: string;
  bookName: string;
  subject: string;
  writer: string;
  classNum: string;
  published: string;
  creatingDate: string;
}

export const initialBooksList: BookRecord[] = [
  {
    id: "#BK-1001",
    bookName: "Modern College Physics Vol 1",
    subject: "Physics",
    writer: "Prof. Tariq Mehmood",
    classNum: "11",
    published: "2024",
    creatingDate: "12.02.2026",
  },
  {
    id: "#BK-1002",
    bookName: "Higher Organic & Inorganic Chemistry",
    subject: "Chemistry",
    writer: "Dr. Kamran Ali",
    classNum: "12",
    published: "2023",
    creatingDate: "10.01.2026",
  },
  {
    id: "#BK-1003",
    bookName: "Applied Calculus & Analytical Geometry",
    subject: "Mathematics",
    writer: "Prof. Asadullah Khan",
    classNum: "11",
    published: "2024",
    creatingDate: "05.02.2026",
  },
  {
    id: "#BK-1004",
    bookName: "Molecular Biology & Human Physiology",
    subject: "Biology",
    writer: "Ms. Fatima Zahra",
    classNum: "11",
    published: "2024",
    creatingDate: "15.02.2026",
  },
  {
    id: "#BK-1005",
    bookName: "Python Programming & Data Structures",
    subject: "Computer Science",
    writer: "Engr. Hamza Malik",
    classNum: "11",
    published: "2025",
    creatingDate: "20.02.2026",
  },
  {
    id: "#BK-1006",
    bookName: "Gulistan-e-Urdu Adab (Classical Prose)",
    subject: "Urdu",
    writer: "Mr. Akhtar Hussain",
    classNum: "10",
    published: "2023",
    creatingDate: "18.01.2026",
  },
  {
    id: "#BK-1007",
    bookName: "Advanced English Grammar & Composition",
    subject: "English",
    writer: "Ms. Zainab Bibi",
    classNum: "11",
    published: "2024",
    creatingDate: "08.02.2026",
  },
  {
    id: "#BK-1008",
    bookName: "Islamic Jurisprudence & Ethics",
    subject: "Islamic Studies",
    writer: "Ms. Sana Tariq",
    classNum: "10",
    published: "2024",
    creatingDate: "14.02.2026",
  },
  {
    id: "#BK-1009",
    bookName: "Matriculation Physics Digest",
    subject: "Physics",
    writer: "Mr. Kashif Rehman",
    classNum: "9",
    published: "2023",
    creatingDate: "11.01.2026",
  },
  {
    id: "#BK-1010",
    bookName: "Pakistan Studies & Constitutional History",
    subject: "Social Science",
    writer: "Prof. Sharif-ul-Mujahid",
    classNum: "9",
    published: "2024",
    creatingDate: "03.02.2026",
  },
];

interface AllBooksProps {
  onNavigateToAddBook?: () => void;
}

export default function AllBooks({ onNavigateToAddBook }: AllBooksProps) {
  const [searchId, setSearchId] = useState("");
  const [searchName, setSearchName] = useState("");
  const [searchWriter, setSearchWriter] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ id: "", name: "", writer: "" });

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilters({
      id: searchId.trim().toLowerCase(),
      name: searchName.trim().toLowerCase(),
      writer: searchWriter.trim().toLowerCase(),
    });
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearchId("");
    setSearchName("");
    setSearchWriter("");
    setAppliedFilters({ id: "", name: "", writer: "" });
    setCurrentPage(1);
  };

  const filteredBooks = useMemo(() => {
    return initialBooksList.filter((book) => {
      const matchId = !appliedFilters.id || book.id.toLowerCase().includes(appliedFilters.id);
      const matchName = !appliedFilters.name || book.bookName.toLowerCase().includes(appliedFilters.name);
      const matchWriter = !appliedFilters.writer || book.writer.toLowerCase().includes(appliedFilters.writer) || book.subject.toLowerCase().includes(appliedFilters.writer);
      return matchId && matchName && matchWriter;
    });
  }, [appliedFilters]);

  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage) || 1;
  const paginatedBooks = filteredBooks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedBooks.length && paginatedBooks.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedBooks.map((b) => b.id));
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
          Library
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">All Library Books</span>
        </nav>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">All Books</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Showing {filteredBooks.length} cataloged library volumes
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
            placeholder="Search by Book Name..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Writer / Subject..."
            value={searchWriter}
            onChange={(e) => setSearchWriter(e.target.value)}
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
                    checked={selectedRows.length === paginatedBooks.length && paginatedBooks.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">ID</th>
                <th className="py-3 px-3">Book Name</th>
                <th className="py-3 px-3">Subject</th>
                <th className="py-3 px-3">Writer</th>
                <th className="py-3 px-3">Class</th>
                <th className="py-3 px-3">Published</th>
                <th className="py-3 px-3">Creating Date</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {paginatedBooks.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-gray-400 text-sm">
                    No matching book titles found. Try adjusting your search filters.
                  </td>
                </tr>
              ) : (
                paginatedBooks.map((row) => {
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
                        {row.bookName}
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 rounded-full font-medium text-[11px]">
                          {row.subject}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 font-medium text-gray-700">{row.writer}</td>
                      <td className="py-3.5 px-3 font-medium">{row.classNum}th</td>
                      <td className="py-3.5 px-3 text-gray-500">{row.published}</td>
                      <td className="py-3.5 px-3 text-gray-500">{row.creatingDate}</td>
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

        {/* Pagination & Summary */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-6 pt-4 border-t border-gray-100 text-xs">
          <div className="text-gray-400">
            Showing {(currentPage - 1) * itemsPerPage + (paginatedBooks.length > 0 ? 1 : 0)} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredBooks.length)} of {filteredBooks.length} books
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
