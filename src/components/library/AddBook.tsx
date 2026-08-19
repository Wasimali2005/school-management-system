"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faCheckCircle,
  faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";

export interface BookFormData {
  bookName: string;
  subject: string;
  writer: string;
  classNum: string;
  idNo: string;
  publishingDate: string;
  uploadDate: string;
}

const initialBookForm: BookFormData = {
  bookName: "",
  subject: "",
  writer: "",
  classNum: "",
  idNo: "",
  publishingDate: "",
  uploadDate: "18.08.2026",
};

export default function AddBook() {
  const [formData, setFormData] = useState<BookFormData>(initialBookForm);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.bookName || !formData.subject || !formData.writer || !formData.classNum) {
      alert("Please fill in all required fields (Book Name, Subject, Writer, and Class).");
      return;
    }
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleReset = () => {
    setFormData(initialBookForm);
    setIsSuccess(false);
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
          <span className="text-brand font-medium">Add New Book</span>
        </nav>
      </div>

      {/* Success Banner */}
      {isSuccess && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-3 shadow-xs animate-fade-in">
          <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 text-lg" />
          <div className="text-sm">
            <span className="font-bold">Book Registered!</span> Book{" "}
            <span className="font-semibold">{formData.bookName}</span> by{" "}
            <span className="font-semibold">{formData.writer}</span> has been cataloged into the library inventory.
          </div>
        </div>
      )}

      {/* Main Form Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold text-gray-800">Add New Book</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Row 1: Book Name, Subject, Writer Name, Class */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Book Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="bookName"
                value={formData.bookName}
                onChange={handleChange}
                placeholder="e.g. Modern College Physics"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Subject <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. Physics / Chemistry"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Writter Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="writer"
                value={formData.writer}
                onChange={handleChange}
                placeholder="e.g. Prof. Tariq Mehmood"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Class <span className="text-red-500">*</span>
              </label>
              <select
                name="classNum"
                value={formData.classNum}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select Class *</option>
                <option value="9">9th Class (Matric)</option>
                <option value="10">10th Class (Matric)</option>
                <option value="11">11th Grade (1st Year)</option>
                <option value="12">12th Grade (2nd Year)</option>
                <option value="General">General Reference</option>
              </select>
            </div>
          </div>

          {/* Row 2: ID No, Publishing Date, Upload Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                ID No
              </label>
              <input
                type="text"
                name="idNo"
                value={formData.idNo}
                onChange={handleChange}
                placeholder="e.g. BK-10025"
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Publishing Date <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="publishingDate"
                value={formData.publishingDate}
                onChange={handleChange}
                placeholder="e.g. 2024"
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Uploade Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="uploadDate"
                  value={formData.uploadDate}
                  onChange={handleChange}
                  placeholder="dd/mm/yyyy"
                  className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
                />
                <FontAwesomeIcon
                  icon={faCalendarDays}
                  className="absolute right-3.5 top-3.5 text-gray-400 pointer-events-none"
                />
              </div>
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
              onClick={handleReset}
              className="px-8 py-3 bg-sidebar hover:bg-sidebar-hover text-white font-bold rounded text-sm uppercase tracking-wider transition-colors shadow-xs"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
