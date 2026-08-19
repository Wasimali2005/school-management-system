"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faXmark,
  faTriangleExclamation,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

export default function ModalView() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
          UI Elements
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-gray-500">UI Elements</span>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Modal</span>
        </nav>
      </div>

      {/* Modal Triggers Showcase */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Interactive Modal Dialogs</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setActiveModal("basic")}
            className="px-6 py-2.5 bg-brand hover:bg-brand-dark text-white font-bold rounded text-xs uppercase tracking-wider transition-colors shadow-xs"
          >
            Launch Basic Modal
          </button>

          <button
            onClick={() => setActiveModal("confirmation")}
            className="px-6 py-2.5 bg-[#00c97e] hover:bg-[#00b370] text-white font-bold rounded text-xs uppercase tracking-wider transition-colors shadow-xs"
          >
            Launch Confirmation Modal
          </button>

          <button
            onClick={() => setActiveModal("warning")}
            className="px-6 py-2.5 bg-[#ff4a52] hover:bg-[#e63c44] text-white font-bold rounded text-xs uppercase tracking-wider transition-colors shadow-xs"
          >
            Launch Warning Modal
          </button>
        </div>
      </div>

      {/* Active Modal Overlay */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 border border-gray-100 animate-scale-up">
            {/* Modal Header */}
            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-800">
                {activeModal === "basic" && "Basic Notification Dialog"}
                {activeModal === "confirmation" && "Action Successful"}
                {activeModal === "warning" && "Warning: Proceed with Caution"}
              </h3>
              <button
                onClick={() => setActiveModal(null)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="py-5 text-sm text-gray-600 leading-relaxed">
              {activeModal === "basic" && (
                <p>
                  This is a standard institutional dialog box for school announcements, student reminders, and timetable updates.
                </p>
              )}
              {activeModal === "confirmation" && (
                <div className="flex items-center gap-3 text-green-700 bg-green-50 p-3.5 rounded border border-green-200">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-xl shrink-0" />
                  <p className="text-xs">
                    Your records have been successfully submitted and synchronized with the central academic server.
                  </p>
                </div>
              )}
              {activeModal === "warning" && (
                <div className="flex items-center gap-3 text-red-700 bg-red-50 p-3.5 rounded border border-red-200">
                  <FontAwesomeIcon icon={faTriangleExclamation} className="text-xl shrink-0" />
                  <p className="text-xs">
                    Are you sure you want to perform this action? This operation cannot be reversed once processed.
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded text-xs transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 bg-brand hover:bg-brand-dark text-white font-bold rounded text-xs transition-colors shadow-xs"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
