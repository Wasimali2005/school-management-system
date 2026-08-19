"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faLocationDot,
  faPlus,
  faMinus,
  faCompass,
  faGraduationCap,
  faBuildingColumns,
  faBookOpen,
  faVolleyball,
  faBus,
} from "@fortawesome/free-solid-svg-icons";

export default function CampusMap() {
  const [zoomLevel, setZoomLevel] = useState(15);
  const [activeTab, setActiveTab] = useState<"map" | "satellite">("map");

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
          Marker Map
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Map</span>
        </nav>
      </div>

      {/* Main Map Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Marker Map</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Akkhor Model College Campus — Sector H-8 / F-8, Islamabad, Pakistan
            </p>
          </div>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Map Viewport Container */}
        <div className="relative w-full h-[520px] rounded-lg overflow-hidden border border-gray-200 bg-[#e5e3df] shadow-inner">
          {/* OpenStreetMap / Interactive Campus GIS View */}
          <iframe
            title="Campus Location Map"
            width="100%"
            height="100%"
            frameBorder="0"
            scrolling="no"
            src="https://www.openstreetmap.org/export/embed.html?bbox=73.0200%2C33.6800%2C73.0800%2C33.7300&amp;layer=mapnik&amp;marker=33.7050%2C73.0500"
            className="w-full h-full border-none filter contrast-105"
          />

          {/* Map Type Switcher Floating Controls */}
          <div className="absolute top-4 left-4 z-20 flex bg-white/95 backdrop-blur-xs rounded shadow-md border border-gray-200 text-xs font-semibold overflow-hidden">
            <button
              onClick={() => setActiveTab("map")}
              className={`px-4 py-2 transition-colors ${
                activeTab === "map" ? "bg-brand text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Street Map
            </button>
            <button
              onClick={() => setActiveTab("satellite")}
              className={`px-4 py-2 transition-colors ${
                activeTab === "satellite" ? "bg-brand text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Satellite
            </button>
          </div>

          {/* Institutional Pin Card Overlay */}
          <div className="absolute top-4 right-4 z-20 max-w-xs bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border border-gray-100 text-xs space-y-2.5">
            <div className="flex items-center gap-2 text-brand font-bold">
              <FontAwesomeIcon icon={faGraduationCap} className="text-base" />
              <span className="text-sm text-gray-800">Akkhor Central Campus</span>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Main Academic Complex, Science & Technology Laboratories, Central Library & Residential Hostels.
            </p>
            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-gray-500">
              <span className="flex items-center gap-1">
                <FontAwesomeIcon icon={faLocationDot} className="text-red-500" />
                Islamabad, Pakistan
              </span>
              <span className="font-mono font-medium">33.7050° N, 73.0500° E</span>
            </div>
          </div>

          {/* Custom Zoom Controls */}
          <div className="absolute bottom-6 right-4 z-20 flex flex-col bg-white/95 backdrop-blur-xs rounded shadow-md border border-gray-200 overflow-hidden">
            <button
              onClick={() => setZoomLevel((z) => Math.min(z + 1, 19))}
              aria-label="Zoom in"
              className="p-2.5 hover:bg-gray-100 text-gray-700 text-xs border-b border-gray-100 transition-colors"
            >
              <FontAwesomeIcon icon={faPlus} />
            </button>
            <button
              onClick={() => setZoomLevel((z) => Math.max(z - 1, 5))}
              aria-label="Zoom out"
              className="p-2.5 hover:bg-gray-100 text-gray-700 text-xs transition-colors"
            >
              <FontAwesomeIcon icon={faMinus} />
            </button>
          </div>

          {/* Compass Icon */}
          <div className="absolute bottom-6 left-4 z-20 w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs shadow-md border border-gray-200 flex items-center justify-center text-brand">
            <FontAwesomeIcon icon={faCompass} className="text-base" />
          </div>
        </div>

        {/* Campus Facilities Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          <div className="p-3.5 rounded-lg bg-gray-50 border border-gray-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faBuildingColumns} />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-xs">Academic Wing</div>
              <div className="text-[11px] text-gray-400">Classrooms & Admin</div>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-gray-50 border border-gray-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faBookOpen} />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-xs">Digital Library</div>
              <div className="text-[11px] text-gray-400">Research & Journals</div>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-gray-50 border border-gray-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faVolleyball} />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-xs">Sports Complex</div>
              <div className="text-[11px] text-gray-400">Grounds & Arena</div>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-gray-50 border border-gray-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faBus} />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-xs">Transport Hub</div>
              <div className="text-[11px] text-gray-400">Bus Terminal & Fleet</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
