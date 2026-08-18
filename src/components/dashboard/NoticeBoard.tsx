"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsis } from "@fortawesome/free-solid-svg-icons";

const notices = [
  {
    id: "notice-1",
    date: "16 August, 2026",
    title: "Mid-Term Examination date sheet for all classes has been published online.",
    author: "Prof. Tariq Mehmood (Principal)",
    timeAgo: "10 min ago",
    badgeColor: "bg-green-400",
    dotColor: "bg-green-400",
  },
  {
    id: "notice-2",
    date: "14 August, 2026",
    title: "Independence Day celebrations and student speech competition in the main auditorium.",
    author: "Fatima Zahra (Event Coordinator)",
    timeAgo: "2 hours ago",
    badgeColor: "bg-yellow-400",
    dotColor: "bg-yellow-400",
  },
  {
    id: "notice-3",
    date: "10 August, 2026",
    title: "Parent-Teacher Meeting (PTM) scheduled for this Saturday to review academic results.",
    author: "Admin Office",
    timeAgo: "1 day ago",
    badgeColor: "bg-pink-500",
    dotColor: "bg-pink-500",
  },
  {
    id: "notice-4",
    date: "05 August, 2026",
    title: "Annual Sports Week registrations are now open for Cricket, Football, and Badminton.",
    author: "Coach Hamza Malik (Sports Dept)",
    timeAgo: "3 days ago",
    badgeColor: "bg-blue-500",
    dotColor: "bg-blue-500",
  },
];

export default function NoticeBoard() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 relative h-[366px] overflow-hidden border border-gray-100/50 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 shrink-0">
        <h2 className="text-xl font-bold text-gray-800">Notice Board</h2>
        <button
          aria-label="Notice board options"
          className="text-gray-400 hover:text-gray-600 p-1"
        >
          <FontAwesomeIcon icon={faEllipsis} />
        </button>
      </div>

      {/* Timeline with custom scrollbar */}
      <div className="flex-1 overflow-y-auto notice-scrollbar pr-3 pb-6 relative border-l-2 border-gray-100 ml-2 space-y-6">
        {notices.map((notice) => (
          <div key={notice.id} className="relative pl-6 group">
            {/* Timeline Dot with ring */}
            <div
              className={`absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full ${notice.dotColor} ring-4 ring-white shadow-xs`}
            ></div>

            {/* Date Badge */}
            <div
              className={`inline-block px-3 py-1 ${notice.badgeColor} text-white text-xs font-semibold rounded-full mb-2 shadow-xs`}
            >
              {notice.date}
            </div>

            {/* Title */}
            <h4 className="font-bold text-gray-800 text-sm mb-1 leading-snug group-hover:text-brand transition-colors cursor-pointer">
              {notice.title}
            </h4>

            {/* Author & Timestamp */}
            <div className="text-xs text-gray-400 font-normal">
              {notice.author} • {notice.timeAgo}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
