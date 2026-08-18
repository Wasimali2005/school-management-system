"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserGraduate,
  faChalkboardUser,
  faUsers,
  faMoneyBillWave,
} from "@fortawesome/free-solid-svg-icons";

const stats = [
  {
    id: "students",
    label: "Students",
    value: "150000",
    icon: faUserGraduate,
    iconBgClass: "icon-bg-green",
  },
  {
    id: "teachers",
    label: "Teachers",
    value: "2250",
    icon: faChalkboardUser,
    iconBgClass: "icon-bg-blue",
  },
  {
    id: "parents",
    label: "Parents",
    value: "5690",
    icon: faUsers,
    iconBgClass: "icon-bg-yellow",
  },
  {
    id: "earnings",
    label: "Earnings",
    value: "$193000",
    icon: faMoneyBillWave,
    iconBgClass: "icon-bg-red",
  },
];

export default function SummaryCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-white rounded-lg p-6 flex items-center gap-4 shadow-sm border border-gray-100/50 hover:shadow-md transition-shadow"
        >
          <div
            className={`w-16 h-16 rounded-full ${stat.iconBgClass} flex items-center justify-center text-3xl shrink-0`}
          >
            <FontAwesomeIcon icon={stat.icon} />
          </div>
          <div>
            <div className="text-gray-500 font-medium text-sm mb-1">
              {stat.label}
            </div>
            <div className="text-2xl font-bold text-gray-800 tracking-tight">
              {stat.value}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
