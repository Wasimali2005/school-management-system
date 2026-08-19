"use client";

import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faAngleDown,
  faCheck,
  faCloudArrowUp,
  faCircleExclamation,
  faGear,
  faCalendarDays,
  faLink,
} from "@fortawesome/free-solid-svg-icons";

export default function ButtonsView() {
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
          <span className="text-brand font-medium">Button</span>
        </nav>
      </div>

      {/* 1. Filled Button Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Filled Button</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="px-6 py-2.5 bg-[#1877f2] hover:bg-[#166fe5] text-white font-medium rounded text-xs transition-colors shadow-2xs">
            Primary
          </button>
          <button className="px-6 py-2.5 bg-[#f85a85] hover:bg-[#e74c76] text-white font-medium rounded text-xs transition-colors shadow-2xs">
            Secondary
          </button>
          <button className="px-6 py-2.5 bg-[#ffa001] hover:bg-[#e69000] text-white font-medium rounded text-xs transition-colors shadow-2xs">
            Info
          </button>
          <button className="px-6 py-2.5 bg-[#00c97e] hover:bg-[#00b370] text-white font-medium rounded text-xs transition-colors shadow-2xs">
            Success
          </button>
          <button className="px-6 py-2.5 bg-[#ff0000] hover:bg-[#e60000] text-white font-medium rounded text-xs transition-colors shadow-2xs">
            Warning
          </button>
          <button className="px-6 py-2.5 bg-[#8e60cf] hover:bg-[#7d51bb] text-white font-medium rounded text-xs transition-colors shadow-2xs">
            Awesome
          </button>
          <button disabled className="px-6 py-2.5 bg-[#9c5cb3]/60 text-white/80 font-medium rounded text-xs cursor-not-allowed">
            Disabled
          </button>
          <button className="px-6 py-2.5 bg-[#17a2b8] hover:bg-[#138496] text-white font-medium rounded text-xs transition-colors shadow-2xs">
            Reload
          </button>
          <button className="px-6 py-2.5 bg-[#a39696] hover:bg-[#8e8282] text-white font-medium rounded text-xs transition-colors shadow-2xs">
            Stories
          </button>
          <button className="px-6 py-2.5 bg-[#e4ba43] hover:bg-[#cca335] text-white font-medium rounded text-xs transition-colors shadow-2xs">
            Sure
          </button>
          <button className="px-6 py-2.5 bg-[#d92525] hover:bg-[#be1f1f] text-white font-medium rounded text-xs transition-colors shadow-2xs">
            Close
          </button>
        </div>
      </div>

      {/* 2. Outline Button Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Outline Button</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="px-6 py-2.5 border border-[#1877f2] text-[#1877f2] hover:bg-[#1877f2] hover:text-white font-medium rounded text-xs transition-all">
            Primary
          </button>
          <button className="px-6 py-2.5 border border-[#f85a85] text-[#f85a85] hover:bg-[#f85a85] hover:text-white font-medium rounded text-xs transition-all">
            Secondary
          </button>
          <button className="px-6 py-2.5 border border-[#ffa001] text-[#ffa001] hover:bg-[#ffa001] hover:text-white font-medium rounded text-xs transition-all">
            Info
          </button>
          <button className="px-6 py-2.5 border border-[#00c97e] text-[#00c97e] hover:bg-[#00c97e] hover:text-white font-medium rounded text-xs transition-all">
            Success
          </button>
          <button className="px-6 py-2.5 border border-[#ff0000] text-[#ff0000] hover:bg-[#ff0000] hover:text-white font-medium rounded text-xs transition-all">
            Warning
          </button>
          <button className="px-6 py-2.5 border border-[#8e60cf] text-[#8e60cf] hover:bg-[#8e60cf] hover:text-white font-medium rounded text-xs transition-all">
            Awesome
          </button>
          <button disabled className="px-6 py-2.5 border border-gray-300 text-gray-400 font-medium rounded text-xs cursor-not-allowed">
            Disabled
          </button>
          <button className="px-6 py-2.5 border border-[#17a2b8] text-[#17a2b8] hover:bg-[#17a2b8] hover:text-white font-medium rounded text-xs transition-all">
            Reload
          </button>
          <button className="px-6 py-2.5 border border-[#a39696] text-[#a39696] hover:bg-[#a39696] hover:text-white font-medium rounded text-xs transition-all">
            Stories
          </button>
          <button className="px-6 py-2.5 border border-[#e4ba43] text-[#e4ba43] hover:bg-[#e4ba43] hover:text-white font-medium rounded text-xs transition-all">
            Sure
          </button>
          <button className="px-6 py-2.5 border border-[#d92525] text-[#d92525] hover:bg-[#d92525] hover:text-white font-medium rounded text-xs transition-all">
            Close
          </button>
        </div>
      </div>

      {/* 3. Shadow Button Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Shadow Button</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="flex flex-wrap gap-4 py-2">
          <button className="px-6 py-2.5 bg-[#1877f2] text-white font-medium rounded text-xs shadow-lg shadow-[#1877f2]/40 hover:opacity-90 transition-all">
            Primary
          </button>
          <button className="px-6 py-2.5 bg-[#00c97e] text-white font-medium rounded text-xs shadow-lg shadow-[#00c97e]/40 hover:opacity-90 transition-all">
            Success
          </button>
          <button className="px-6 py-2.5 bg-[#8e60cf] text-white font-medium rounded text-xs shadow-lg shadow-[#8e60cf]/40 hover:opacity-90 transition-all">
            Awesome
          </button>
          <button className="px-6 py-2.5 bg-[#ff4a52] text-white font-medium rounded text-xs shadow-lg shadow-[#ff4a52]/40 hover:opacity-90 transition-all">
            Warning
          </button>
          <button className="px-6 py-2.5 bg-[#a39696] text-white font-medium rounded text-xs shadow-lg shadow-[#a39696]/40 hover:opacity-90 transition-all">
            Stories
          </button>
          <button disabled className="px-6 py-2.5 bg-[#9c5cb3] text-white/80 font-medium rounded text-xs shadow-lg shadow-[#9c5cb3]/30 cursor-not-allowed">
            Disabled
          </button>
          <button className="px-6 py-2.5 bg-[#17a2b8] text-white font-medium rounded text-xs shadow-lg shadow-[#17a2b8]/40 hover:opacity-90 transition-all">
            Reload
          </button>
          <button className="px-6 py-2.5 bg-[#ffa001] text-white font-medium rounded text-xs shadow-lg shadow-[#ffa001]/40 hover:opacity-90 transition-all">
            Info
          </button>
          <button className="px-6 py-2.5 bg-[#ff0000] text-white font-medium rounded text-xs shadow-lg shadow-[#ff0000]/40 hover:opacity-90 transition-all">
            Close
          </button>
        </div>
      </div>

      {/* 4. Gradient Button Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Gradient Button</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <button className="py-2.5 bg-gradient-to-r from-[#2193b0] to-[#6dd5ed] text-white font-medium rounded text-xs shadow-xs hover:opacity-95 transition-opacity">
            Primary
          </button>
          <button className="py-2.5 bg-gradient-to-r from-[#f12711] to-[#f5af19] text-white font-medium rounded text-xs shadow-xs hover:opacity-95 transition-opacity">
            Awesome
          </button>
          <button className="py-2.5 bg-gradient-to-r from-[#e53935] to-[#e35d5b] text-white font-medium rounded text-xs shadow-xs hover:opacity-95 transition-opacity">
            Warning
          </button>
          <button className="py-2.5 bg-gradient-to-r from-[#11998e] to-[#38ef7d] text-white font-medium rounded text-xs shadow-xs hover:opacity-95 transition-opacity">
            Success
          </button>
          <button className="py-2.5 bg-gradient-to-r from-[#f7971e] to-[#ffd200] text-white font-medium rounded text-xs shadow-xs hover:opacity-95 transition-opacity">
            Info
          </button>
          <button className="py-2.5 bg-gradient-to-r from-[#ff8008] to-[#ffc837] text-white font-medium rounded text-xs shadow-xs hover:opacity-95 transition-opacity">
            Awesome
          </button>
          <button className="py-2.5 bg-gradient-to-r from-[#cb2d3e] to-[#ef473a] text-white font-medium rounded text-xs shadow-xs hover:opacity-95 transition-opacity">
            Warning
          </button>
          <button className="py-2.5 bg-gradient-to-r from-[#56ab2f] to-[#a8e063] text-white font-medium rounded text-xs shadow-xs hover:opacity-95 transition-opacity">
            Success
          </button>
          <button className="py-2.5 bg-gradient-to-r from-[#f2994a] to-[#f2c94c] text-white font-medium rounded text-xs shadow-xs hover:opacity-95 transition-opacity">
            Info
          </button>
        </div>
      </div>

      {/* 5. Icon Button Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Icon Button</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="px-5 py-2.5 bg-[#1877f2] hover:bg-[#166fe5] text-white font-medium rounded text-xs flex items-center gap-2 shadow-2xs">
            <span>Primary</span>
            <FontAwesomeIcon icon={faAngleDown} className="text-[10px]" />
          </button>

          <button className="px-5 py-2.5 bg-[#8e60cf] hover:bg-[#7d51bb] text-white font-medium rounded text-xs flex items-center gap-2 shadow-2xs">
            <span>Select Area</span>
            <FontAwesomeIcon icon={faAngleDown} className="text-[10px]" />
          </button>

          <button className="px-5 py-2.5 bg-[#00c97e] hover:bg-[#00b370] text-white font-medium rounded text-xs flex items-center gap-2 shadow-2xs">
            <span>Success</span>
            <FontAwesomeIcon icon={faCheck} className="text-xs" />
          </button>

          <button className="px-5 py-2.5 bg-[#8e60cf] hover:bg-[#7d51bb] text-white font-medium rounded text-xs flex items-center gap-2 shadow-2xs">
            <span>Upload Image</span>
            <FontAwesomeIcon icon={faCloudArrowUp} className="text-xs" />
          </button>

          <button className="px-5 py-2.5 bg-[#ff0000] hover:bg-[#e60000] text-white font-medium rounded text-xs flex items-center gap-2 shadow-2xs">
            <span>Warning</span>
            <FontAwesomeIcon icon={faCircleExclamation} className="text-xs" />
          </button>

          <button className="px-5 py-2.5 bg-[#ffa001] hover:bg-[#e69000] text-white font-medium rounded text-xs flex items-center gap-2 shadow-2xs">
            <span>Settings</span>
            <FontAwesomeIcon icon={faGear} className="text-xs" />
          </button>

          <button className="px-5 py-2.5 bg-[#17a2b8] hover:bg-[#138496] text-white font-medium rounded text-xs flex items-center gap-2 shadow-2xs">
            <span>Calender</span>
            <FontAwesomeIcon icon={faCalendarDays} className="text-xs" />
          </button>

          <button className="px-5 py-2.5 bg-[#a39696] hover:bg-[#8e8282] text-white font-medium rounded text-xs flex items-center gap-2 shadow-2xs">
            <span>Web Link</span>
            <FontAwesomeIcon icon={faLink} className="text-xs" />
          </button>
        </div>
      </div>
    </div>
  );
}
