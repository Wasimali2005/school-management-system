"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faCheck,
  faExclamation,
} from "@fortawesome/free-solid-svg-icons";

export default function ComposeMessage() {
  const [title, setTitle] = useState("");
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !recipient.trim() || !message.trim()) {
      setStatus("error");
      return;
    }
    setStatus("success");
  };

  const handleReset = () => {
    setTitle("");
    setRecipient("");
    setMessage("");
    setStatus("idle");
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
          Messaging
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Compose Message</span>
        </nav>
      </div>

      {/* Main Grid: Form Left, Status Indicators Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Card: Write New Message (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Write New Message</h2>
            <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
              <FontAwesomeIcon icon={faEllipsis} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Faculty Monthly Coordination Meeting"
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Recipient
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="e.g. Prof. Tariq Mehmood, All Academic Faculty"
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Message
              </label>
              <textarea
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your institutional broadcast or direct communication message here..."
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all resize-none"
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
                onClick={handleReset}
                className="px-8 py-3 bg-sidebar hover:bg-sidebar-hover text-white font-bold rounded text-sm uppercase tracking-wider transition-colors shadow-xs"
              >
                Reset
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Status Cards (1 col) */}
        <div className="space-y-6">
          {/* Successful Message Card */}
          <div
            className={`bg-white rounded-lg shadow-sm p-6 border transition-all ${
              status === "success" ? "border-green-400 ring-2 ring-green-100" : "border-gray-100/60"
            }`}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-bold text-gray-800">Successful Message</h3>
              <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
                <FontAwesomeIcon icon={faEllipsis} />
              </button>
            </div>

            <div className="flex items-center gap-4 py-4">
              {/* Concentric Green Circle */}
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                <div className="w-11 h-11 rounded-full bg-[#82c91e] flex items-center justify-center text-white text-lg shadow-xs">
                  <FontAwesomeIcon icon={faCheck} />
                </div>
              </div>
              <div className="text-sm font-medium italic text-gray-600">
                Successfully Message Sent
              </div>
            </div>
          </div>

          {/* Error Message Card */}
          <div
            className={`bg-white rounded-lg shadow-sm p-6 border transition-all ${
              status === "error" ? "border-red-400 ring-2 ring-red-100" : "border-gray-100/60"
            }`}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-bold text-gray-800">Error Message</h3>
              <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
                <FontAwesomeIcon icon={faEllipsis} />
              </button>
            </div>

            <div className="flex items-center gap-4 py-4">
              {/* Concentric Red Circle */}
              <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <div className="w-11 h-11 rounded-full bg-[#ff3333] flex items-center justify-center text-white text-lg shadow-xs">
                  <FontAwesomeIcon icon={faExclamation} className="text-lg font-black" />
                </div>
              </div>
              <div className="text-sm font-medium italic text-gray-600">
                Some Field Requierd Here
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
