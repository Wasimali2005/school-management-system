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

export interface TransportRecord {
  id: string;
  routeName: string;
  vehicleNo: string;
  driverName: string;
  driverLicense: string;
  contactNumber: string;
}

export const initialTransportList: TransportRecord[] = [
  { id: "1", routeName: "Route 1: Rawalpindi Saddar to Campus", vehicleNo: "ICT-9888", driverName: "Muhammad Rafiq", driverLicense: "DLNC-025936", contactNumber: "+92 300 9856416" },
  { id: "2", routeName: "Route 2: Islamabad F-10 / G-11 to Campus", vehicleNo: "ICT-4421", driverName: "Ghulam Nabi", driverLicense: "DLNC-034120", contactNumber: "+92 321 5544332" },
  { id: "3", routeName: "Route 3: Bahria Town & DHA to Campus", vehicleNo: "ICT-7712", driverName: "Tariq Zaman", driverLicense: "DLNC-049822", contactNumber: "+92 333 4455667" },
  { id: "4", routeName: "Route 4: Gulberg Greens to Campus", vehicleNo: "ICT-1190", driverName: "Abdul Hameed", driverLicense: "DLNC-011293", contactNumber: "+92 301 7788990" },
  { id: "5", routeName: "Route 5: Satellite Town to Campus", vehicleNo: "ICT-6604", driverName: "Muhammad Asif", driverLicense: "DLNC-055194", contactNumber: "+92 345 6677889" },
  { id: "6", routeName: "Route 6: Westridge Cantt to Campus", vehicleNo: "ICT-3389", driverName: "Haji Noor Khan", driverLicense: "DLNC-067812", contactNumber: "+92 312 3344556" },
];

export default function TransportList() {
  // Form State
  const [routeName, setRouteName] = useState("");
  const [vehicleNo, setVehicleNo] = useState("");
  const [driverName, setDriverName] = useState("");
  const [driverLicense, setDriverLicense] = useState("");
  const [phone, setPhone] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Table Filter State
  const [searchRoute, setSearchRoute] = useState("");
  const [searchCar, setSearchCar] = useState("");
  const [searchPhone, setSearchPhone] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ route: "", car: "", phone: "" });

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleAddTransport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!routeName || !vehicleNo || !driverName) {
      alert("Please fill in Route Name, Vehicle Number, and Driver Name.");
      return;
    }
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleResetForm = () => {
    setRouteName("");
    setVehicleNo("");
    setDriverName("");
    setDriverLicense("");
    setPhone("");
    setIsSuccess(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilters({
      route: searchRoute.trim().toLowerCase(),
      car: searchCar.trim().toLowerCase(),
      phone: searchPhone.trim().toLowerCase(),
    });
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchRoute("");
    setSearchCar("");
    setSearchPhone("");
    setAppliedFilters({ route: "", car: "", phone: "" });
    setCurrentPage(1);
  };

  const filteredTransports = useMemo(() => {
    return initialTransportList.filter((item) => {
      const matchRoute = !appliedFilters.route || item.routeName.toLowerCase().includes(appliedFilters.route);
      const matchCar = !appliedFilters.car || item.vehicleNo.toLowerCase().includes(appliedFilters.car) || item.driverName.toLowerCase().includes(appliedFilters.car);
      const matchPhone = !appliedFilters.phone || item.contactNumber.toLowerCase().includes(appliedFilters.phone);
      return matchRoute && matchCar && matchPhone;
    });
  }, [appliedFilters]);

  const totalPages = Math.ceil(filteredTransports.length / itemsPerPage) || 1;
  const paginatedTransports = filteredTransports.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedTransports.length && paginatedTransports.length > 0) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedTransports.map((t) => t.id));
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
          Transport
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Transport</span>
        </nav>
      </div>

      {/* Top Card: Add New Transport */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Add New Transport</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Success Banner */}
        {isSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-3 shadow-xs mb-6 animate-fade-in">
            <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 text-lg" />
            <div className="text-sm">
              <span className="font-bold">Transport Registered!</span> Route{" "}
              <span className="font-semibold">{routeName}</span> with Bus{" "}
              <span className="font-semibold">{vehicleNo}</span> driven by{" "}
              <span className="font-semibold">{driverName}</span> has been saved.
            </div>
          </div>
        )}

        <form onSubmit={handleAddTransport} className="space-y-6">
          {/* Row 1: Route Name, Vehicle Number, Driver Name */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Route Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={routeName}
                onChange={(e) => setRouteName(e.target.value)}
                placeholder="e.g. Route 1: Rawalpindi Saddar to Campus"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Vehicle Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={vehicleNo}
                onChange={(e) => setVehicleNo(e.target.value)}
                placeholder="e.g. ICT-9888"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Driver Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={driverName}
                onChange={(e) => setDriverName(e.target.value)}
                placeholder="e.g. Muhammad Rafiq"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Row 2: License Number, Phone Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                License Number
              </label>
              <input
                type="text"
                value={driverLicense}
                onChange={(e) => setDriverLicense(e.target.value)}
                placeholder="e.g. DLNC-025936"
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="03001234567"
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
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

      {/* Bottom Card: All Transport Lists Table */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">All Transport Lists</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Filter Toolbar */}
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by Route ..."
            value={searchRoute}
            onChange={(e) => setSearchRoute(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Car Number / Driver..."
            value={searchCar}
            onChange={(e) => setSearchCar(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Phone ..."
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
                    checked={selectedRows.length === paginatedTransports.length && paginatedTransports.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded text-brand focus:ring-brand"
                  />
                </th>
                <th className="py-3 px-3">Route Name</th>
                <th className="py-3 px-3">Vehicle No</th>
                <th className="py-3 px-3">Driver Name</th>
                <th className="py-3 px-3">Driver License</th>
                <th className="py-3 px-3">Contact Number</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {paginatedTransports.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-400 text-sm">
                    No matching transport routes found.
                  </td>
                </tr>
              ) : (
                paginatedTransports.map((row) => {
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
                      <td className="py-3.5 px-3 font-semibold text-gray-800">{row.routeName}</td>
                      <td className="py-3.5 px-3 font-bold text-brand">{row.vehicleNo}</td>
                      <td className="py-3.5 px-3 font-medium text-gray-800">{row.driverName}</td>
                      <td className="py-3.5 px-3 text-gray-600 font-mono">{row.driverLicense}</td>
                      <td className="py-3.5 px-3 text-gray-500">{row.contactNumber}</td>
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
            Showing {(currentPage - 1) * itemsPerPage + (paginatedTransports.length > 0 ? 1 : 0)} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredTransports.length)} of {filteredTransports.length} bus routes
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
