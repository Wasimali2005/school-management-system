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

export interface ParentRecord {
  id: string;
  avatar: string;
  name: string;
  gender: "Male" | "Female";
  occupation: string;
  address: string;
  phone: string;
  email: string;
  religion?: string;
  bio?: string;
  bloodGroup?: string;
  children?: string[];
}

export const initialParentsList: ParentRecord[] = [
  {
    id: "#P-1001",
    avatar: "/images/avatars/parent-male.svg",
    name: "Tariq Mehmood",
    gender: "Male",
    occupation: "Businessman",
    address: "House #14, Street 5, Sector F-8/2, Islamabad",
    phone: "+92 300 9856416",
    email: "tariq.mehmood@gmail.com",
    religion: "Islam",
    bloodGroup: "O+",
    children: ["Ayesha Khan (Class 11)", "Muhammad Bilal (Class 11)"],
    bio: "Senior corporate director and supportive guardian actively involved in college academic meetings and school development committees.",
  },
  {
    id: "#P-1002",
    avatar: "/images/avatars/parent-female.svg",
    name: "Rashida Bibi",
    gender: "Female",
    occupation: "House Wife",
    address: "House #14, Street 5, Sector F-8/2, Islamabad",
    phone: "+92 300 9856417",
    email: "rashida.bibi@gmail.com",
    religion: "Islam",
    bloodGroup: "A+",
    children: ["Ayesha Khan (Class 11)"],
    bio: "Dedicated mother encouraging children in science curricula, extracurricular debate competitions, and moral education.",
  },
  {
    id: "#P-1003",
    avatar: "/images/avatars/parent-male.svg",
    name: "Malik Farooq",
    gender: "Male",
    occupation: "Civil Engineer",
    address: "Sector B, Bahria Town, Rawalpindi",
    phone: "+92 321 5544332",
    email: "malik.farooq@yahoo.com",
    religion: "Islam",
    bloodGroup: "B+",
    children: ["Hamza Malik (Class 11)"],
    bio: "Chief Structural Engineer at NESPAK and active parent council representative for intermediate science students.",
  },
  {
    id: "#P-1004",
    avatar: "/images/avatars/parent-female.svg",
    name: "Dr. Samina Kamran",
    gender: "Female",
    occupation: "Medical Doctor",
    address: "DHA Phase 2, Islamabad",
    phone: "+92 333 4455667",
    email: "dr.samina@shifa.edu.pk",
    religion: "Islam",
    bloodGroup: "AB+",
    children: ["Fatima Zahra (Class 10)"],
    bio: "Consultant Physician at Shifa International Hospital, supporting biological science workshops and college health awareness drives.",
  },
  {
    id: "#P-1005",
    avatar: "/images/avatars/parent-male.svg",
    name: "Asadullah Khan",
    gender: "Male",
    occupation: "Banker",
    address: "Blue Area, Islamabad",
    phone: "+92 301 7788990",
    email: "asad.khan@hbl.com",
    religion: "Islam",
    bloodGroup: "O+",
    children: ["Usman Ali (Class 11)"],
    bio: "Senior Vice President at Habib Bank Limited, participating in parent advisory councils and scholarship sponsorships.",
  },
  {
    id: "#P-1006",
    avatar: "/images/avatars/parent-male.svg",
    name: "Muhammad Riaz",
    gender: "Male",
    occupation: "Software Architect",
    address: "Gulberg Greens, Islamabad",
    phone: "+92 312 3344556",
    email: "riaz.dev@techpk.com",
    religion: "Islam",
    bloodGroup: "A-",
    children: ["Zainab Bibi (Class 10)"],
    bio: "Technology executive mentoring college students in computer programming and STEM robotics initiatives.",
  },
  {
    id: "#P-1007",
    avatar: "/images/avatars/parent-male.svg",
    name: "Akhtar Hussain",
    gender: "Male",
    occupation: "Government Officer",
    address: "Satellite Town, Rawalpindi",
    phone: "+92 300 2233445",
    email: "akhtar.hussain@gov.pk",
    religion: "Islam",
    bloodGroup: "B+",
    children: ["Danish Akhtar (Class 11)"],
    bio: "Federal Government officer engaged in educational reform programs and student sports patronage.",
  },
  {
    id: "#P-1008",
    avatar: "/images/avatars/parent-female.svg",
    name: "Shahida Parveen",
    gender: "Female",
    occupation: "College Professor",
    address: "Sector I-8, Islamabad",
    phone: "+92 334 5566778",
    email: "shahida.p@qau.edu.pk",
    religion: "Islam",
    bloodGroup: "O+",
    children: ["Sana Tariq (Class 10)"],
    bio: "Associate Professor of Humanities at Quaid-i-Azam University, fostering academic reading and research culture in youth.",
  },
];

interface AllParentsProps {
  onSelectParent?: (parent: ParentRecord) => void;
  onNavigateToAddParent?: () => void;
}

export default function AllParents({ onSelectParent }: AllParentsProps) {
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

  const filteredParents = useMemo(() => {
    return initialParentsList.filter((parent) => {
      const matchId = !appliedFilters.id || parent.id.toLowerCase().includes(appliedFilters.id);
      const matchName = !appliedFilters.name || parent.name.toLowerCase().includes(appliedFilters.name);
      const matchPhone = !appliedFilters.phone || parent.phone.toLowerCase().includes(appliedFilters.phone);
      return matchId && matchName && matchPhone;
    });
  }, [appliedFilters]);

  const totalPages = Math.ceil(filteredParents.length / itemsPerPage) || 1;
  const paginatedParents = filteredParents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedParents.length && paginatedParents.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedParents.map((p) => p.id));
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
          Parents
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">All Parents</span>
        </nav>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">All Parents Data</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Showing {filteredParents.length} registered guardians and parents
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
                    checked={selectedRows.length === paginatedParents.length && paginatedParents.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">ID</th>
                <th className="py-3 px-3">Photo</th>
                <th className="py-3 px-3">Name</th>
                <th className="py-3 px-3">Gender</th>
                <th className="py-3 px-3">Occupation</th>
                <th className="py-3 px-3">Address</th>
                <th className="py-3 px-3">Phone</th>
                <th className="py-3 px-3">E-mail</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {paginatedParents.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-gray-400 text-sm">
                    No matching parent records found. Try adjusting your search filters.
                  </td>
                </tr>
              ) : (
                paginatedParents.map((row) => {
                  const isSelected = selectedRows.includes(row.id);
                  return (
                    <tr
                      key={row.id}
                      onClick={() => onSelectParent && onSelectParent(row)}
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
                      <td className="py-3.5 px-3">
                        <span className="px-2.5 py-0.5 bg-gray-100 text-gray-700 rounded-md font-medium text-[11px]">
                          {row.occupation}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-gray-500">{row.address}</td>
                      <td className="py-3.5 px-3 text-gray-500">{row.phone}</td>
                      <td className="py-3.5 px-3 text-gray-500">{row.email}</td>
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
            Showing {(currentPage - 1) * itemsPerPage + (paginatedParents.length > 0 ? 1 : 0)} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredParents.length)} of {filteredParents.length} records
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
