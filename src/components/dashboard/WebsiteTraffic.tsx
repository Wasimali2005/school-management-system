"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsis } from "@fortawesome/free-solid-svg-icons";

export default function WebsiteTraffic() {
  const trafficSources = [
    {
      id: "direct",
      label: "Direct",
      count: "12,890",
      percentage: "50%",
      dotClass: "bg-green-400",
      wrapperClass: "bg-green-50 border-green-200",
    },
    {
      id: "search",
      label: "Search",
      count: "7,245",
      percentage: "27%",
      dotClass: "bg-blue-600",
      wrapperClass: "bg-blue-50 border-blue-200",
    },
    {
      id: "referrals",
      label: "Referrals",
      count: "4,256",
      percentage: "8%",
      dotClass: "bg-yellow-400",
      wrapperClass: "bg-yellow-50 border-yellow-200",
    },
    {
      id: "social",
      label: "Social",
      count: "500",
      percentage: "7%",
      dotClass: "bg-red-500",
      wrapperClass: "bg-red-50 border-red-200",
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 flex flex-col justify-between border border-gray-100/50">
      {/* Header */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Website Traffic</h2>
          <button
            aria-label="Traffic options"
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Unique Visitors Count */}
        <div className="mb-4">
          <div className="text-sm text-gray-400 mb-1">Unique Visitors</div>
          <div className="text-3xl font-bold text-gray-800">2,590</div>
        </div>

        {/* Segmented Color Bar */}
        <div className="flex h-2 rounded-full overflow-hidden mb-6 bg-gray-100">
          <div className="bg-green-400 w-[50%]" title="Direct 50%"></div>
          <div className="bg-blue-600 w-[27%]" title="Search 27%"></div>
          <div className="bg-yellow-400 w-[8%]" title="Referrals 8%"></div>
          <div className="bg-red-500 w-[7%]" title="Social 7%"></div>
          <div className="bg-gray-200 w-[8%]" title="Other 8%"></div>
        </div>
      </div>

      {/* Traffic Sources List */}
      <div className="space-y-3">
        {trafficSources.map((source) => (
          <div
            key={source.id}
            className="flex items-center justify-between text-sm hover:bg-gray-50/50 px-1 py-0.5 rounded transition-colors"
          >
            <div className="flex items-center gap-2 text-gray-700 font-medium w-24">
              <span
                className={`w-3 h-3 rounded-full flex items-center justify-center p-0.5 border ${source.wrapperClass}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${source.dotClass}`}></span>
              </span>
              <span>{source.label}</span>
            </div>
            <div className="text-gray-600 font-medium">{source.count}</div>
            <div className="text-gray-800 font-bold w-10 text-right">
              {source.percentage}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
