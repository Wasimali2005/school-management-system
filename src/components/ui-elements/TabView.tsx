"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faHouse,
  faUser,
  faShareNodes,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";

export default function TabView() {
  const [defaultTab, setDefaultTab] = useState<"home" | "profile" | "settings">("home");
  const [customTab, setCustomTab] = useState<"home" | "profile" | "settings">("home");
  const [navTab, setNavTab] = useState<"home" | "profile" | "settings">("home");
  const [verticalTab, setVerticalTab] = useState<"home" | "profile" | "settings">("home");
  const [iconTab, setIconTab] = useState<number>(1);

  const sampleContent =
    "When an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries,but alsowhen an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also";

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
          <span className="text-brand font-medium">Tab</span>
        </nav>
      </div>

      {/* 1. Default Tab */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Default Tab</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div>
          <div className="flex border-b border-gray-200 text-xs font-semibold">
            <button
              onClick={() => setDefaultTab("home")}
              className={`px-8 py-3 transition-colors ${
                defaultTab === "home"
                  ? "text-[#1877f2] border-b-2 border-[#1877f2]"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setDefaultTab("profile")}
              className={`px-8 py-3 transition-colors ${
                defaultTab === "profile"
                  ? "text-[#1877f2] border-b-2 border-[#1877f2]"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setDefaultTab("settings")}
              className={`px-8 py-3 transition-colors ${
                defaultTab === "settings"
                  ? "text-[#1877f2] border-b-2 border-[#1877f2]"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Settings
            </button>
          </div>

          <div className="p-6 border border-t-0 border-gray-200 rounded-b text-xs text-gray-600 leading-relaxed bg-white">
            {sampleContent} ({defaultTab.toUpperCase()})
          </div>
        </div>
      </div>

      {/* 2. Custom Tab */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Custom Tab</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div>
          <div className="flex border-b border-gray-200 text-xs font-semibold">
            <button
              onClick={() => setCustomTab("home")}
              className={`px-6 py-2.5 transition-colors ${
                customTab === "home"
                  ? "text-[#1877f2] border-b-2 border-[#1877f2]"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setCustomTab("profile")}
              className={`px-6 py-2.5 transition-colors ${
                customTab === "profile"
                  ? "text-[#1877f2] border-b-2 border-[#1877f2]"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setCustomTab("settings")}
              className={`px-6 py-2.5 transition-colors ${
                customTab === "settings"
                  ? "text-[#1877f2] border-b-2 border-[#1877f2]"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Settings
            </button>
          </div>

          <div className="pt-4 text-xs text-gray-600 leading-relaxed">
            {sampleContent} ({customTab.toUpperCase()})
          </div>
        </div>
      </div>

      {/* 3. Nav Tab */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Nav Tab</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div>
          <div className="flex gap-2 text-xs font-semibold mb-4">
            <button
              onClick={() => setNavTab("home")}
              className={`px-8 py-2.5 rounded transition-all ${
                navTab === "home"
                  ? "bg-[#ffa001] text-white shadow-xs"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setNavTab("profile")}
              className={`px-8 py-2.5 rounded transition-all ${
                navTab === "profile"
                  ? "bg-[#ffa001] text-white shadow-xs"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setNavTab("settings")}
              className={`px-8 py-2.5 rounded transition-all ${
                navTab === "settings"
                  ? "bg-[#ffa001] text-white shadow-xs"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Settings
            </button>
          </div>

          <div className="text-xs text-gray-600 leading-relaxed">
            {sampleContent} ({navTab.toUpperCase()})
          </div>
        </div>
      </div>

      {/* 4. Vertical Tab */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Vertical Tab</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
          <div className="sm:col-span-3 space-y-2">
            <button
              onClick={() => setVerticalTab("home")}
              className={`w-full py-2.5 px-4 rounded text-left text-xs font-semibold transition-all flex items-center justify-between ${
                verticalTab === "home"
                  ? "bg-[#ff4a52] text-white shadow-xs"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span>Home</span>
              {verticalTab === "home" && <span>▸</span>}
            </button>
            <button
              onClick={() => setVerticalTab("profile")}
              className={`w-full py-2.5 px-4 rounded text-left text-xs font-semibold transition-all flex items-center justify-between ${
                verticalTab === "profile"
                  ? "bg-[#ff4a52] text-white shadow-xs"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span>Profile</span>
              {verticalTab === "profile" && <span>▸</span>}
            </button>
            <button
              onClick={() => setVerticalTab("settings")}
              className={`w-full py-2.5 px-4 rounded text-left text-xs font-semibold transition-all flex items-center justify-between ${
                verticalTab === "settings"
                  ? "bg-[#ff4a52] text-white shadow-xs"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span>Settings</span>
              {verticalTab === "settings" && <span>▸</span>}
            </button>
          </div>

          <div className="sm:col-span-9 text-xs text-gray-600 leading-relaxed flex items-center">
            {sampleContent} ({verticalTab.toUpperCase()})
          </div>
        </div>
      </div>

      {/* 5. Icon Tab */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Icon Tab</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div>
          <div className="flex gap-2.5 mb-4">
            <button
              onClick={() => setIconTab(1)}
              className={`w-10 h-10 rounded flex items-center justify-center transition-all ${
                iconTab === 1
                  ? "bg-[#00c97e] text-white shadow-xs"
                  : "border border-gray-200 text-[#00c97e] hover:bg-gray-50"
              }`}
            >
              <FontAwesomeIcon icon={faHouse} className="text-sm" />
            </button>
            <button
              onClick={() => setIconTab(2)}
              className={`w-10 h-10 rounded flex items-center justify-center transition-all ${
                iconTab === 2
                  ? "bg-[#1877f2] text-white shadow-xs"
                  : "border border-gray-200 text-[#1877f2] hover:bg-gray-50"
              }`}
            >
              <FontAwesomeIcon icon={faUser} className="text-sm" />
            </button>
            <button
              onClick={() => setIconTab(3)}
              className={`w-10 h-10 rounded flex items-center justify-center transition-all ${
                iconTab === 3
                  ? "bg-[#ffa001] text-white shadow-xs"
                  : "border border-gray-200 text-[#ffa001] hover:bg-gray-50"
              }`}
            >
              <FontAwesomeIcon icon={faShareNodes} className="text-sm" />
            </button>
            <button
              onClick={() => setIconTab(4)}
              className={`w-10 h-10 rounded flex items-center justify-center transition-all ${
                iconTab === 4
                  ? "bg-[#ff4a52] text-white shadow-xs"
                  : "border border-gray-200 text-[#ff4a52] hover:bg-gray-50"
              }`}
            >
              <FontAwesomeIcon icon={faTriangleExclamation} className="text-sm" />
            </button>
          </div>

          <div className="text-xs text-gray-600 leading-relaxed">
            {sampleContent} (ICON TAB #{iconTab})
          </div>
        </div>
      </div>
    </div>
  );
}
