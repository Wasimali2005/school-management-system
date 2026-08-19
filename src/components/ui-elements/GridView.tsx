"use client";

import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight, faEllipsis } from "@fortawesome/free-solid-svg-icons";

export default function GridView() {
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
          <span className="text-brand font-medium">Grid</span>
        </nav>
      </div>

      {/* 1. Base on Bootstrap System Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Base on Bootstrap System</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="space-y-4 text-xs font-mono text-gray-700">
          {/* Col-lg-12 */}
          <div className="w-full py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
            Col-lg-12
          </div>

          {/* Col-lg-6 x 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-lg-6
            </div>
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-lg-6
            </div>
          </div>

          {/* Col-lg-4 x 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-lg-4
            </div>
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-lg-4
            </div>
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-lg-4
            </div>
          </div>

          {/* Col-lg-3 x 4 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-lg-3
            </div>
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-lg-3
            </div>
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-lg-3
            </div>
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-lg-3
            </div>
          </div>
        </div>
      </div>

      {/* 2. Mobile, Tablet & Desktop System Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Mobile, Tablet &amp; Destop System</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="space-y-4 text-xs font-mono text-gray-700">
          {/* Col-xs-6 x 2 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-xs-6
            </div>
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-xs-6
            </div>
          </div>

          {/* Col-sm-4 x 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-sm-4
            </div>
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-sm-4
            </div>
            <div className="py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-sm-4
            </div>
          </div>

          {/* Col-sm-4, Col-sm-3, Col-sm-3, Col-sm-2 */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-4 py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-sm-4
            </div>
            <div className="sm:col-span-3 py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-sm-3
            </div>
            <div className="sm:col-span-3 py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-sm-3
            </div>
            <div className="sm:col-span-2 py-4 px-4 bg-[#f0f1f3] rounded text-center font-semibold">
              Col-sm-2
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
