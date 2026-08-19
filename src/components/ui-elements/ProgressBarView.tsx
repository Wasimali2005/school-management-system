"use client";

import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight, faEllipsis } from "@fortawesome/free-solid-svg-icons";

export default function ProgressBarView() {
  const verticalBars = [
    { value: 80, color: "bg-[#1877f2]" },
    { value: 90, color: "bg-[#40dfcd]" },
    { value: 20, color: "bg-[#ff0000]" },
    { value: 40, color: "bg-[#00c97e]" },
    { value: 80, color: "bg-[#8e60cf]" },
    { value: 30, color: "bg-[#ffa001]" },
    { value: 60, color: "bg-[#17a2b8]" },
    { value: 80, color: "bg-[#ffa001]" },
    { value: 80, color: "bg-[#1877f2]" },
    { value: 40, color: "bg-[#ff0000]" },
    { value: 50, color: "bg-[#ff8008]" },
  ];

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
          <span className="text-brand font-medium">Progress Bar</span>
        </nav>
      </div>

      {/* 1. Default Progress Bar */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Default Progress Bar</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="space-y-5">
          <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-[#40dfcd] h-full rounded-full w-[75%]" />
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-[#ffa001] h-full rounded-full w-[80%]" />
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-[#f85a85] h-full rounded-full w-[65%]" />
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-[#1877f2] h-full rounded-full w-[82%]" />
          </div>
        </div>
      </div>

      {/* 2. Striped Progress Bar */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Striped Progress Bar</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="space-y-5">
          <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
            <div
              className="bg-[#f85a85] h-full rounded-full w-[75%]"
              style={{
                backgroundImage:
                  "linear-gradient(45deg,rgba(255,255,255,.15) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.15) 50%,rgba(255,255,255,.15) 75%,transparent 75%,transparent)",
                backgroundSize: "1rem 1rem",
              }}
            />
          </div>
          <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
            <div
              className="bg-[#8e60cf] h-full rounded-full w-[82%]"
              style={{
                backgroundImage:
                  "linear-gradient(45deg,rgba(255,255,255,.15) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.15) 50%,rgba(255,255,255,.15) 75%,transparent 75%,transparent)",
                backgroundSize: "1rem 1rem",
              }}
            />
          </div>
          <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
            <div
              className="bg-[#ff4a52] h-full rounded-full w-[68%]"
              style={{
                backgroundImage:
                  "linear-gradient(45deg,rgba(255,255,255,.15) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.15) 50%,rgba(255,255,255,.15) 75%,transparent 75%,transparent)",
                backgroundSize: "1rem 1rem",
              }}
            />
          </div>
          <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
            <div
              className="bg-[#1877f2] h-full rounded-full w-[82%]"
              style={{
                backgroundImage:
                  "linear-gradient(45deg,rgba(255,255,255,.15) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.15) 50%,rgba(255,255,255,.15) 75%,transparent 75%,transparent)",
                backgroundSize: "1rem 1rem",
              }}
            />
          </div>
        </div>
      </div>

      {/* 3. Gradient Progress Bar */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Gradient Progress Bar</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="space-y-4 text-xs font-bold text-white">
          <div className="w-full bg-gray-100 rounded-md h-6 overflow-hidden">
            <div className="bg-gradient-to-r from-[#ffa001] to-[#ff6b08] h-full rounded-md w-[70%] flex items-center justify-center">
              70%
            </div>
          </div>
          <div className="w-full bg-gray-100 rounded-md h-6 overflow-hidden">
            <div className="bg-gradient-to-r from-[#1877f2] to-[#40dfcd] h-full rounded-md w-[80%] flex items-center justify-center">
              80%
            </div>
          </div>
          <div className="w-full bg-gray-100 rounded-md h-6 overflow-hidden">
            <div className="bg-gradient-to-r from-[#ff0000] to-[#ff6b08] h-full rounded-md w-[60%] flex items-center justify-center">
              60%
            </div>
          </div>
          <div className="w-full bg-gray-100 rounded-md h-6 overflow-hidden">
            <div className="bg-gradient-to-r from-[#00c97e] to-[#4cd3a8] h-full rounded-md w-[80%] flex items-center justify-center">
              80%
            </div>
          </div>
        </div>
      </div>

      {/* 4. Vertical Progress Bar */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Vertical Progress Bar</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="flex flex-wrap items-end gap-3 sm:gap-4 h-48 pt-2">
          {verticalBars.map((bar, idx) => (
            <div
              key={idx}
              className="w-12 sm:w-14 bg-gray-100 rounded-t h-full flex flex-col justify-end overflow-hidden"
            >
              <div
                className={`${bar.color} w-full rounded-t flex items-center justify-center text-white text-xs font-bold transition-all`}
                style={{ height: `${bar.value}%` }}
              >
                {bar.value}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
