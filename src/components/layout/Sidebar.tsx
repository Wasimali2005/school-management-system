"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGraduationCap,
  faBars,
  faGaugeHigh,
  faUserGraduate,
  faChalkboardUser,
  faUsers,
  faBook,
  faFileInvoiceDollar,
  faLandmark,
  faBookOpen,
  faClipboardUser,
  faFileSignature,
  faBus,
  faBuilding,
  faClipboardList,
  faLayerGroup,
  faMapLocationDot,
  faGear,
  faChevronRight,
  faAngleDown,
} from "@fortawesome/free-solid-svg-icons";
import {
  faCalendarDays,
  faEnvelope,
} from "@fortawesome/free-regular-svg-icons";

export type DashboardType = "admin" | "students" | "parents" | "teachers";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  currentDashboard: DashboardType;
  onSelectDashboard: (type: DashboardType) => void;
}

const dashboardSubItems: { id: DashboardType; label: string }[] = [
  { id: "admin", label: "Admin" },
  { id: "students", label: "Students" },
  { id: "parents", label: "Parents" },
  { id: "teachers", label: "Teachers" },
];

const mainNavItems = [
  { id: "students-nav", label: "Students", icon: faUserGraduate, hasSubmenu: true },
  { id: "teachers-nav", label: "Teachers", icon: faChalkboardUser, hasSubmenu: true },
  { id: "parents-nav", label: "Parents", icon: faUsers, hasSubmenu: true },
  { id: "library", label: "Library", icon: faBook, hasSubmenu: true },
  { id: "account", label: "Account", icon: faFileInvoiceDollar, hasSubmenu: true },
  { id: "class", label: "Class", icon: faLandmark, hasSubmenu: true },
  { id: "subject", label: "Subject", icon: faBookOpen, hasSubmenu: false },
  { id: "class-routine", label: "Class Routine", icon: faCalendarDays, hasSubmenu: false },
  { id: "attendance", label: "Attendance", icon: faClipboardUser, hasSubmenu: false },
  { id: "exam", label: "Exam", icon: faFileSignature, hasSubmenu: true },
  { id: "transport", label: "Transport", icon: faBus, hasSubmenu: false },
  { id: "hostel", label: "Hostel", icon: faBuilding, hasSubmenu: false },
  { id: "notice", label: "Notice", icon: faClipboardList, hasSubmenu: false },
  { id: "message", label: "Message", icon: faEnvelope, hasSubmenu: false },
  { id: "ui-elements", label: "UI Elements", icon: faLayerGroup, hasSubmenu: true },
  { id: "map", label: "Map", icon: faMapLocationDot, hasSubmenu: false },
  { id: "settings", label: "Account", icon: faGear, hasSubmenu: false },
];

export default function Sidebar({
  isOpen,
  onToggle,
  currentDashboard,
  onSelectDashboard,
}: SidebarProps) {
  const [isDashboardMenuOpen, setIsDashboardMenuOpen] = useState(true);

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden transition-opacity"
          onClick={onToggle}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 left-0 bottom-0 z-40 w-64 bg-sidebar text-[#a5a5a5] flex flex-col h-full shrink-0 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-6 bg-brand text-white shrink-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-bold text-2xl tracking-wider text-white select-none hover:opacity-95 transition-opacity"
          >
            <FontAwesomeIcon icon={faGraduationCap} className="text-2xl" />
            <span>AKKHOR</span>
          </Link>
          <button
            onClick={onToggle}
            aria-label="Toggle navigation menu"
            className="text-white hover:text-white/80 p-1.5 rounded focus:outline-none focus:ring-2 focus:ring-white/30"
          >
            <FontAwesomeIcon icon={faBars} className="text-xl" />
          </button>
        </div>

        {/* Navigation Links with custom scrollbar */}
        <div className="flex-1 overflow-y-auto py-3 custom-scrollbar">
          <nav className="space-y-0.5" aria-label="Main Navigation">
            {/* Dashboard Accordion Item */}
            <div>
              <button
                onClick={() => setIsDashboardMenuOpen(!isDashboardMenuOpen)}
                className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all ${
                  isDashboardMenuOpen
                    ? "bg-sidebar-hover text-white border-brand font-semibold"
                    : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 flex justify-center text-center">
                    <FontAwesomeIcon
                      icon={faGaugeHigh}
                      className={`text-base ${isDashboardMenuOpen ? "text-brand" : ""}`}
                    />
                  </span>
                  <span>Dashboard</span>
                </div>
                <FontAwesomeIcon
                  icon={isDashboardMenuOpen ? faAngleDown : faChevronRight}
                  className="text-xs opacity-70"
                />
              </button>

              {/* Submenu: Admin, Students, Parents, Teachers */}
              {isDashboardMenuOpen && (
                <div className="bg-[#031f3f] py-1.5 space-y-0.5">
                  {dashboardSubItems.map((subItem) => {
                    const isActive = currentDashboard === subItem.id;
                    return (
                      <button
                        key={subItem.id}
                        onClick={() => onSelectDashboard(subItem.id)}
                        className={`w-full flex items-center gap-2 pl-14 pr-6 py-2 text-xs font-medium transition-colors text-left ${
                          isActive
                            ? "text-brand font-bold"
                            : "text-[#8a9bb5] hover:text-white"
                        }`}
                      >
                        <FontAwesomeIcon
                          icon={faChevronRight}
                          className={`text-[9px] transition-transform ${
                            isActive ? "text-brand opacity-100" : "opacity-40"
                          }`}
                        />
                        <span>{subItem.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Other Main Navigation Links */}
            {mainNavItems.map((item) => (
              <button
                key={item.id}
                className="w-full flex items-center justify-between px-6 py-3 border-l-4 border-transparent text-sm font-medium text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover hover:border-brand transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 flex justify-center text-center">
                    <FontAwesomeIcon icon={item.icon} className="text-base" />
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.hasSubmenu && (
                  <FontAwesomeIcon
                    icon={faChevronRight}
                    className="text-[11px] opacity-70"
                  />
                )}
              </button>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
