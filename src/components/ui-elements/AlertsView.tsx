"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faThumbsUp,
  faExclamation,
  faTriangleExclamation,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

export default function AlertsView() {
  const [dismissed, setDismissed] = useState<Record<string, boolean>>({});

  const handleDismiss = (key: string) => {
    setDismissed((prev) => ({ ...prev, [key]: true }));
  };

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
          <span className="text-brand font-medium">Notification</span>
        </nav>
      </div>

      {/* 1. Default Alert Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Default Alert</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="space-y-3">
          <div className="p-4 bg-[#cce5ff] border border-[#b8daff] text-[#004085] rounded text-sm font-medium">
            This is a primary alert—check it out!
          </div>
          <div className="p-4 bg-[#d4edda] border border-[#c3e6cb] text-[#155724] rounded text-sm font-medium">
            This is a success alert—check it out!
          </div>
          <div className="p-4 bg-[#f8d7da] border border-[#f5c6cb] text-[#721c24] rounded text-sm font-medium">
            This is a danger alert—check it out!
          </div>
          <div className="p-4 bg-[#fff3cd] border border-[#ffeeba] text-[#856404] rounded text-sm font-medium">
            This is a warning alert—check it out!
          </div>
          <div className="p-4 bg-[#d1ecf1] border border-[#bee5eb] text-[#0c5460] rounded text-sm font-medium">
            This is a info alert—check it out!
          </div>
        </div>
      </div>

      {/* 2. Dismissing Alerts Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Dismissing Alerts</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="space-y-3">
          {!dismissed["primary"] && (
            <div className="p-4 bg-[#cce5ff] border border-[#b8daff] text-[#004085] rounded text-sm font-medium flex items-center justify-between transition-all">
              <span>This is a primary alert—check it out!</span>
              <button
                onClick={() => handleDismiss("primary")}
                className="text-[#004085]/60 hover:text-[#004085] text-lg font-bold"
              >
                ×
              </button>
            </div>
          )}
          {!dismissed["success"] && (
            <div className="p-4 bg-[#d4edda] border border-[#c3e6cb] text-[#155724] rounded text-sm font-medium flex items-center justify-between transition-all">
              <span>This is a success alert—check it out!</span>
              <button
                onClick={() => handleDismiss("success")}
                className="text-[#155724]/60 hover:text-[#155724] text-lg font-bold"
              >
                ×
              </button>
            </div>
          )}
          {!dismissed["danger"] && (
            <div className="p-4 bg-[#f8d7da] border border-[#f5c6cb] text-[#721c24] rounded text-sm font-medium flex items-center justify-between transition-all">
              <span>This is a danger alert—check it out!</span>
              <button
                onClick={() => handleDismiss("danger")}
                className="text-[#721c24]/60 hover:text-[#721c24] text-lg font-bold"
              >
                ×
              </button>
            </div>
          )}
          {!dismissed["warning"] && (
            <div className="p-4 bg-[#fff3cd] border border-[#ffeeba] text-[#856404] rounded text-sm font-medium flex items-center justify-between transition-all">
              <span>This is a warning alert—check it out!</span>
              <button
                onClick={() => handleDismiss("warning")}
                className="text-[#856404]/60 hover:text-[#856404] text-lg font-bold"
              >
                ×
              </button>
            </div>
          )}
          {!dismissed["info"] && (
            <div className="p-4 bg-[#d1ecf1] border border-[#bee5eb] text-[#0c5460] rounded text-sm font-medium flex items-center justify-between transition-all">
              <span>This is a info alert—check it out!</span>
              <button
                onClick={() => handleDismiss("info")}
                className="text-[#0c5460]/60 hover:text-[#0c5460] text-lg font-bold"
              >
                ×
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 3. Colored Alerts With Icons Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Colored Alerts With Icons</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        <div className="space-y-3">
          {/* Green Alert */}
          <div className="flex overflow-hidden rounded text-white bg-[#4cd3a8] shadow-xs">
            <div className="w-12 bg-black/10 flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faThumbsUp} className="text-base" />
            </div>
            <div className="p-3.5 text-sm font-medium">
              Well done! You successfully read this important alert message.
            </div>
          </div>

          {/* Blue Alert */}
          <div className="flex overflow-hidden rounded text-white bg-[#4e73df] shadow-xs">
            <div className="w-12 bg-black/10 flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faExclamation} className="text-lg font-black" />
            </div>
            <div className="p-3.5 text-sm font-medium">
              Heads up! This alert needs your attention, but it&apos;s not super important.
            </div>
          </div>

          {/* Orange Alert */}
          <div className="flex overflow-hidden rounded text-white bg-[#ffa001] shadow-xs">
            <div className="w-12 bg-black/10 flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faTriangleExclamation} className="text-base" />
            </div>
            <div className="p-3.5 text-sm font-medium">
              Attention! Learning day desirous informed expenses material returned six the.
            </div>
          </div>

          {/* Red Alert */}
          <div className="flex overflow-hidden rounded text-white bg-[#ff4a52] shadow-xs">
            <div className="w-12 bg-black/10 flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faXmark} className="text-lg font-black" />
            </div>
            <div className="p-3.5 text-sm font-medium">
              Attention! Learning day desirous informed expenses material returned six the.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
