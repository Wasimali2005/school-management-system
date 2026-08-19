"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faRotateRight,
  faCheckCircle,
  faUser,
  faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";

export interface NoticeItem {
  id: string;
  dateStr: string;
  badgeColor: "cyan" | "yellow" | "pink";
  title: string;
  details: string;
  postedBy: string;
  timeAgo: string;
}

export const initialNotices: NoticeItem[] = [
  {
    id: "1",
    dateStr: "18 August, 2026",
    badgeColor: "cyan",
    title: "Annual Independence Day Celebrations & Science Exhibition 2026",
    details: "All faculty members and students are cordially invited to participate in the upcoming campus Science & Tech Fair. Project registration is open till 25th August at the Physics & CS Labs.",
    postedBy: "Prof. Tariq Mehmood",
    timeAgo: "5 min ago",
  },
  {
    id: "2",
    dateStr: "16 August, 2026",
    badgeColor: "yellow",
    title: "Midterm Examination Schedule for Higher Secondary (Classes 11th & 12th)",
    details: "The official date sheet for the First Term Examination 2026 has been published. Students can collect their stamped roll number slips from the academic controller's desk.",
    postedBy: "Dr. Kamran Ali",
    timeAgo: "20 min ago",
  },
  {
    id: "3",
    dateStr: "14 August, 2026",
    badgeColor: "pink",
    title: "Hostel Boarding & Transport Dues Clearance Notice for Fall 2026",
    details: "Students residing in college hostels and utilizing campus transport buses are requested to clear all pending dues before 30th August to prevent any service interruption.",
    postedBy: "Accounts Department",
    timeAgo: "2 hours ago",
  },
  {
    id: "4",
    dateStr: "12 August, 2026",
    badgeColor: "cyan",
    title: "Inter-Collegiate Cricket & Badminton Sports Gala 2026",
    details: "Trials for the college cricket, football, and badminton squads will be conducted at the main sports complex starting next Monday under the supervision of the sports director.",
    postedBy: "Sports Directorate",
    timeAgo: "1 day ago",
  },
  {
    id: "5",
    dateStr: "10 August, 2026",
    badgeColor: "yellow",
    title: "Parent-Teacher Council Meeting Schedule for Matric & Intermediate",
    details: "The quarterly parent-teacher alignment meeting will be held on Saturday from 09:00 AM to 01:00 PM. All guardians are requested to attend for academic progress review.",
    postedBy: "Principal Office",
    timeAgo: "2 days ago",
  },
  {
    id: "6",
    dateStr: "08 August, 2026",
    badgeColor: "pink",
    title: "Campus Digital Library & Research Repository Access Update",
    details: "The digital library portal is now fully synchronized with national research journals. Students can obtain their individual login credentials directly from the central library desk.",
    postedBy: "Librarian Office",
    timeAgo: "4 days ago",
  },
];

export default function NoticeBoard() {
  // Form State
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [postedBy, setPostedBy] = useState("");
  const [date, setDate] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Filter State
  const [searchDate, setSearchDate] = useState("");
  const [searchTitle, setSearchTitle] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ date: "", title: "" });

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !details || !postedBy) {
      alert("Please fill in Title, Details, and Posted By.");
      return;
    }
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleResetForm = () => {
    setTitle("");
    setDetails("");
    setPostedBy("");
    setDate("");
    setIsSuccess(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilters({
      date: searchDate.trim().toLowerCase(),
      title: searchTitle.trim().toLowerCase(),
    });
  };

  const handleResetFilters = () => {
    setSearchDate("");
    setSearchTitle("");
    setAppliedFilters({ date: "", title: "" });
  };

  const filteredNotices = useMemo(() => {
    return initialNotices.filter((item) => {
      const matchDate = !appliedFilters.date || item.dateStr.toLowerCase().includes(appliedFilters.date);
      const matchTitle = !appliedFilters.title || item.title.toLowerCase().includes(appliedFilters.title) || item.details.toLowerCase().includes(appliedFilters.title) || item.postedBy.toLowerCase().includes(appliedFilters.title);
      return matchDate && matchTitle;
    });
  }, [appliedFilters]);

  const getBadgeClasses = (color: "cyan" | "yellow" | "pink") => {
    switch (color) {
      case "cyan":
        return "bg-[#40dfcd] text-white";
      case "yellow":
        return "bg-[#ffa001] text-white";
      case "pink":
        return "bg-[#f939a1] text-white";
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
          Notice Board
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Notice</span>
        </nav>
      </div>

      {/* Top Card: Create A Notice */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Create A Notice</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Success Banner */}
        {isSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-3 shadow-xs mb-6 animate-fade-in">
            <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 text-lg" />
            <div className="text-sm">
              <span className="font-bold">Notice Published!</span> Notice{" "}
              <span className="font-semibold">{title}</span> has been broadcasted to all dashboards.
            </div>
          </div>
        )}

        <form onSubmit={handleAddNotice} className="space-y-6">
          {/* Row 1: Title, Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Science Exhibition Announcement"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Details
              </label>
              <input
                type="text"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="e.g. All students are invited to register projects before 25th August."
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Row 2: Posted By, Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Posted By
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={postedBy}
                  onChange={(e) => setPostedBy(e.target.value)}
                  placeholder="e.g. Wasim Ali / Admin Principal"
                  required
                  className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
                />
                <FontAwesomeIcon
                  icon={faUser}
                  className="absolute right-3.5 top-3.5 text-gray-400 pointer-events-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Date
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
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
              onClick={handleResetForm}
              className="px-8 py-3 bg-sidebar hover:bg-sidebar-hover text-white font-bold rounded text-sm uppercase tracking-wider transition-colors shadow-xs"
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Bottom Card: Notice Board Stream */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Notice Board</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Filter Toolbar */}
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          <input
            type="text"
            placeholder="Search by Date ..."
            value={searchDate}
            onChange={(e) => setSearchDate(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded text-sm placeholder-gray-400 focus:outline-none focus:border-brand"
          />
          <input
            type="text"
            placeholder="Search by Title ..."
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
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

        {/* Scrollable Notices List */}
        <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          {filteredNotices.length === 0 ? (
            <div className="py-12 text-center text-gray-400 text-sm">
              No matching notices found.
            </div>
          ) : (
            filteredNotices.map((notice) => (
              <div
                key={notice.id}
                className="p-5 rounded-lg border border-gray-100 hover:border-gray-200 hover:shadow-xs transition-all bg-gray-50/40"
              >
                {/* Date Badge */}
                <div className="mb-3">
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold shadow-2xs ${getBadgeClasses(
                      notice.badgeColor
                    )}`}
                  >
                    {notice.dateStr}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-gray-800 mb-2 hover:text-brand transition-colors">
                  {notice.title}
                </h3>

                {/* Details Body */}
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  {notice.details}
                </p>

                {/* Footer Metadata */}
                <div className="text-xs text-gray-400 font-medium flex items-center gap-2">
                  <span className="text-gray-600 font-semibold">{notice.postedBy}</span>
                  <span>/</span>
                  <span>{notice.timeAgo}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
