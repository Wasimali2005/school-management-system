"use client";

import React from "react";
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
} from "@fortawesome/free-solid-svg-icons";
import {
  faCalendarDays,
  faEnvelope,
} from "@fortawesome/free-regular-svg-icons";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  activeTab?: string;
}

const navItems = [
  { id: "dashboard", label: "Dashboard", href: "#", icon: faGaugeHigh, hasSubmenu: true, active: true },
  { id: "students", label: "Students", href: "#", icon: faUserGraduate, hasSubmenu: true },
  { id: "teachers", label: "Teachers", href: "#", icon: faChalkboardUser, hasSubmenu: true },
  { id: "parents", label: "Parents", href: "#", icon: faUsers, hasSubmenu: true },
  { id: "library", label: "Library", href: "#", icon: faBook, hasSubmenu: true },
  { id: "account", label: "Account", href: "#", icon: faFileInvoiceDollar, hasSubmenu: true },
  { id: "class", label: "Class", href: "#", icon: faLandmark, hasSubmenu: true },
  { id: "subject", label: "Subject", href: "#", icon: faBookOpen, hasSubmenu: false },
  { id: "class-routine", label: "Class Routine", href: "#", icon: faCalendarDays, hasSubmenu: false },
  { id: "attendance", label: "Attendance", href: "#", icon: faClipboardUser, hasSubmenu: false },
  { id: "exam", label: "Exam", href: "#", icon: faFileSignature, hasSubmenu: true },
  { id: "transport", label: "Transport", href: "#", icon: faBus, hasSubmenu: false },
  { id: "hostel", label: "Hostel", href: "#", icon: faBuilding, hasSubmenu: false },
  { id: "notice", label: "Notice", href: "#", icon: faClipboardList, hasSubmenu: false },
  { id: "message", label: "Message", href: "#", icon: faEnvelope, hasSubmenu: false },
  { id: "ui-elements", label: "UI Elements", href: "#", icon: faLayerGroup, hasSubmenu: true },
  { id: "map", label: "Map", href: "#", icon: faMapLocationDot, hasSubmenu: false },
  { id: "settings", label: "Account", href: "#", icon: faGear, hasSubmenu: false },
];

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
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
        <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
          <nav className="space-y-1" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = item.active;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`sidebar-link flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium ${
                    isActive
                      ? "active bg-sidebar-hover text-brand border-brand font-semibold"
                      : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover hover:border-brand"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-5 flex justify-center text-center">
                      <FontAwesomeIcon
                        icon={item.icon}
                        className={`text-base ${isActive ? "text-brand" : ""}`}
                      />
                    </span>
                    <span>{item.label}</span>
                  </div>
                  {item.hasSubmenu && (
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="text-[11px] opacity-70"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
