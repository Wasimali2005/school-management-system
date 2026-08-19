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

export interface HostelRoomRecord {
  id: string;
  hostelName: string;
  roomNo: string;
  roomType: string;
  noOfBed: string;
  costPerBed: string;
}

export const initialHostelRooms: HostelRoomRecord[] = [
  { id: "1", hostelName: "Jinnah Boys Hostel - Block A", roomNo: "HT-3006", roomType: "Big", noOfBed: "03", costPerBed: "$50.00" },
  { id: "2", hostelName: "Jinnah Boys Hostel - Block A", roomNo: "HT-3007", roomType: "Big", noOfBed: "03", costPerBed: "$50.00" },
  { id: "3", hostelName: "Iqbal Hall - Block B", roomNo: "HT-5016", roomType: "Medium", noOfBed: "04", costPerBed: "$40.00" },
  { id: "4", hostelName: "Iqbal Hall - Block B", roomNo: "HT-5017", roomType: "Medium", noOfBed: "04", costPerBed: "$40.00" },
  { id: "5", hostelName: "Fatima Jinnah Girls Wing", roomNo: "HT-4016", roomType: "Small", noOfBed: "02", costPerBed: "$60.00" },
  { id: "6", hostelName: "Fatima Jinnah Girls Wing", roomNo: "HT-4017", roomType: "Small", noOfBed: "02", costPerBed: "$60.00" },
  { id: "7", hostelName: "Sir Syed Executive Hall", roomNo: "HT-1002", roomType: "Deluxe Suite", noOfBed: "01", costPerBed: "$100.00" },
  { id: "8", hostelName: "Liaquat Hall Resident", roomNo: "HT-2011", roomType: "Big", noOfBed: "03", costPerBed: "$50.00" },
];

export default function HostelList() {
  // Form State
  const [hostelName, setHostelName] = useState("");
  const [roomNo, setRoomNo] = useState("");
  const [roomType, setRoomType] = useState("");
  const [noOfBed, setNoOfBed] = useState("");
  const [costPerBed, setCostPerBed] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Table Filter State
  const [searchHostel, setSearchHostel] = useState("");
  const [searchRoom, setSearchRoom] = useState("");
  const [searchBed, setSearchBed] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ hostel: "", room: "", bed: "" });

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleAddRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hostelName || !roomNo || !roomType || !noOfBed) {
      alert("Please fill in Hostel Name, Room Number, Room Type, and Number of Beds.");
      return;
    }
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleResetForm = () => {
    setHostelName("");
    setRoomNo("");
    setRoomType("");
    setNoOfBed("");
    setCostPerBed("");
    setIsSuccess(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilters({
      hostel: searchHostel.trim().toLowerCase(),
      room: searchRoom.trim().toLowerCase(),
      bed: searchBed.trim().toLowerCase(),
    });
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchHostel("");
    setSearchRoom("");
    setSearchBed("");
    setAppliedFilters({ hostel: "", room: "", bed: "" });
    setCurrentPage(1);
  };

  const filteredRooms = useMemo(() => {
    return initialHostelRooms.filter((item) => {
      const matchHostel = !appliedFilters.hostel || item.hostelName.toLowerCase().includes(appliedFilters.hostel);
      const matchRoom = !appliedFilters.room || item.roomNo.toLowerCase().includes(appliedFilters.room);
      const matchBed = !appliedFilters.bed || item.noOfBed.toLowerCase().includes(appliedFilters.bed) || item.roomType.toLowerCase().includes(appliedFilters.bed);
      return matchHostel && matchRoom && matchBed;
    });
  }, [appliedFilters]);

  const totalPages = Math.ceil(filteredRooms.length / itemsPerPage) || 1;
  const paginatedRooms = filteredRooms.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedRooms.length && paginatedRooms.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedRooms.map((r) => r.id));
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
          Hostel List
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Hostel</span>
        </nav>
      </div>

      {/* Top Card: Add New Room */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Add New Room</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Success Banner */}
        {isSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-3 shadow-xs mb-6 animate-fade-in">
            <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 text-lg" />
            <div className="text-sm">
              <span className="font-bold">Room Registered!</span> Room{" "}
              <span className="font-semibold">{roomNo}</span> in{" "}
              <span className="font-semibold">{hostelName}</span> has been logged.
            </div>
          </div>
        )}

        <form onSubmit={handleAddRoom} className="space-y-6">
          {/* Row 1: Hostel Name, Room Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Hostel Name
              </label>
              <input
                type="text"
                value={hostelName}
                onChange={(e) => setHostelName(e.target.value)}
                placeholder="e.g. Jinnah Boys Hostel - Block A"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Room Number
              </label>
              <input
                type="text"
                value={roomNo}
                onChange={(e) => setRoomNo(e.target.value)}
                placeholder="e.g. HT-3006"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Row 2: Room Type, Number Of Bed */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Room Type
              </label>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select</option>
                <option value="Big">Big (3-4 Persons)</option>
                <option value="Medium">Medium (2-3 Persons)</option>
                <option value="Small">Small (2 Persons)</option>
                <option value="Deluxe Suite">Deluxe Single Suite</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Number Of Bed
              </label>
              <select
                value={noOfBed}
                onChange={(e) => setNoOfBed(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select</option>
                <option value="01">01 Bed</option>
                <option value="02">02 Beds</option>
                <option value="03">03 Beds</option>
                <option value="04">04 Beds</option>
              </select>
            </div>
          </div>

          {/* Row 3: Cost Per Bed */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">
              Cost Per Bed
            </label>
            <input
              type="text"
              value={costPerBed}
              onChange={(e) => setCostPerBed(e.target.value)}
              placeholder="$50.00 / Rs. 15,000"
              className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
            />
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

      {/* Bottom Card: Hostel Room Lists Table */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Hostel Room Lists</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Filter Toolbar */}
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by Hostel ..."
            value={searchHostel}
            onChange={(e) => setSearchHostel(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Room No..."
            value={searchRoom}
            onChange={(e) => setSearchRoom(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Bed Count..."
            value={searchBed}
            onChange={(e) => setSearchBed(e.target.value)}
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
                    checked={selectedRows.length === paginatedRooms.length && paginatedRooms.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">Hostel Name</th>
                <th className="py-3 px-3">Room No</th>
                <th className="py-3 px-3">Room Type</th>
                <th className="py-3 px-3">No Of Bed</th>
                <th className="py-3 px-3">Cost Per Bed</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {paginatedRooms.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-400 text-sm">
                    No matching hostel rooms found.
                  </td>
                </tr>
              ) : (
                paginatedRooms.map((row) => {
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
                      <td className="py-3.5 px-3 font-semibold text-gray-800">{row.hostelName}</td>
                      <td className="py-3.5 px-3 font-bold text-brand">{row.roomNo}</td>
                      <td className="py-3.5 px-3">
                        <span className="px-2.5 py-0.5 bg-gray-100 text-gray-800 rounded-full font-medium text-[11px]">
                          {row.roomType}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 font-medium text-gray-700">{row.noOfBed}</td>
                      <td className="py-3.5 px-3 font-bold text-gray-800">{row.costPerBed}</td>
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
            Showing {(currentPage - 1) * itemsPerPage + (paginatedRooms.length > 0 ? 1 : 0)} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredRooms.length)} of {filteredRooms.length} residential rooms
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
