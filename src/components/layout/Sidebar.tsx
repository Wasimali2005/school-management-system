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

export type NavViewType =
  | "admin-dashboard"
  | "student-dashboard"
  | "parents-dashboard"
  | "teacher-dashboard"
  | "all-students"
  | "student-details"
  | "admission-form"
  | "student-promotion"
  | "all-teachers"
  | "teacher-details"
  | "add-teacher"
  | "teacher-payment"
  | "all-parents"
  | "parents-details"
  | "add-parent"
  | "all-books"
  | "add-book"
  | "fees-collection"
  | "expenses-list"
  | "add-expense"
  | "all-classes"
  | "add-class"
  | "all-subjects"
  | "class-routine"
  | "student-attendance"
  | "exam-schedule"
  | "exam-grades"
  | "transport-list"
  | "hostel-list"
  | "notice-board"
  | "messaging"
  | "ui-alerts"
  | "ui-buttons"
  | "ui-grid"
  | "ui-modal"
  | "ui-progress-bar"
  | "ui-tab"
  | "ui-widget"
  | "campus-map"
  | "account-settings";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  currentView: NavViewType;
  onSelectView: (view: NavViewType) => void;
}

const dashboardSubItems: { id: NavViewType; label: string }[] = [
  { id: "admin-dashboard", label: "Admin" },
  { id: "student-dashboard", label: "Students" },
  { id: "parents-dashboard", label: "Parents" },
  { id: "teacher-dashboard", label: "Teachers" },
];

const studentsSubItems: { id: NavViewType; label: string }[] = [
  { id: "all-students", label: "All Students" },
  { id: "student-details", label: "Student Details" },
  { id: "admission-form", label: "Admission Form" },
  { id: "student-promotion", label: "Student Promotion" },
];

const teachersSubItems: { id: NavViewType; label: string }[] = [
  { id: "all-teachers", label: "All Teachers" },
  { id: "teacher-details", label: "Teacher Details" },
  { id: "add-teacher", label: "Add Teacher" },
  { id: "teacher-payment", label: "Payment" },
];

const parentsSubItems: { id: NavViewType; label: string }[] = [
  { id: "all-parents", label: "All Parents" },
  { id: "parents-details", label: "Parents Details" },
  { id: "add-parent", label: "Add Parent" },
];

const librarySubItems: { id: NavViewType; label: string }[] = [
  { id: "all-books", label: "All Book" },
  { id: "add-book", label: "Add New Book" },
];

const accountSubItems: { id: NavViewType; label: string }[] = [
  { id: "fees-collection", label: "All Fees Collection" },
  { id: "expenses-list", label: "Expenses" },
  { id: "add-expense", label: "Add Expenses" },
];

const classSubItems: { id: NavViewType; label: string }[] = [
  { id: "all-classes", label: "All Classes" },
  { id: "add-class", label: "Add New Class" },
];

const examSubItems: { id: NavViewType; label: string }[] = [
  { id: "exam-schedule", label: "Exam Schedule" },
  { id: "exam-grades", label: "Exam Grades" },
];

const uiElementsSubItems: { id: NavViewType; label: string }[] = [
  { id: "ui-alerts", label: "Alert" },
  { id: "ui-buttons", label: "Button" },
  { id: "ui-grid", label: "Grid" },
  { id: "ui-modal", label: "Modal" },
  { id: "ui-progress-bar", label: "Progress Bar" },
  { id: "ui-tab", label: "Tab" },
  { id: "ui-widget", label: "Widget" },
];

export default function Sidebar({
  isOpen,
  onToggle,
  currentView,
  onSelectView,
}: SidebarProps) {
  const isDashboardSection = currentView.includes("dashboard");
  const isStudentsSection =
    currentView === "all-students" ||
    currentView === "student-details" ||
    currentView === "admission-form" ||
    currentView === "student-promotion";
  const isTeachersSection =
    currentView === "all-teachers" ||
    currentView === "teacher-details" ||
    currentView === "add-teacher" ||
    currentView === "teacher-payment";
  const isParentsSection =
    currentView === "all-parents" ||
    currentView === "parents-details" ||
    currentView === "add-parent";
  const isLibrarySection =
    currentView === "all-books" ||
    currentView === "add-book";
  const isAccountSection =
    currentView === "fees-collection" ||
    currentView === "expenses-list" ||
    currentView === "add-expense";
  const isClassSection =
    currentView === "all-classes" ||
    currentView === "add-class";
  const isExamSection =
    currentView === "exam-schedule" ||
    currentView === "exam-grades";
  const isUIElementsSection =
    currentView.startsWith("ui-");

  const [isDashboardOpen, setIsDashboardOpen] = useState(isDashboardSection);
  const [isStudentsOpen, setIsStudentsOpen] = useState(isStudentsSection);
  const [isTeachersOpen, setIsTeachersOpen] = useState(isTeachersSection);
  const [isParentsOpen, setIsParentsOpen] = useState(isParentsSection);
  const [isLibraryOpen, setIsLibraryOpen] = useState(isLibrarySection);
  const [isAccountOpen, setIsAccountOpen] = useState(isAccountSection);
  const [isClassOpen, setIsClassOpen] = useState(isClassSection);
  const [isExamOpen, setIsExamOpen] = useState(isExamSection);
  const [isUIElementsOpen, setIsUIElementsOpen] = useState(isUIElementsSection);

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
        className={`fixed top-0 left-0 bottom-0 z-40 w-64 bg-sidebar text-[#a5a5a5] flex flex-col h-full shrink-0 transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header with Hamburger Toggle */}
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
            aria-label="Toggle navigation sidebar"
            className="text-white hover:text-white/80 p-1.5 rounded focus:outline-none focus:ring-2 focus:ring-white/30 transition-transform active:scale-95"
          >
            <FontAwesomeIcon icon={faBars} className="text-xl" />
          </button>
        </div>

        {/* Navigation Links with custom scrollbar */}
        <div className="flex-1 overflow-y-auto py-3 custom-scrollbar">
          <nav className="space-y-0.5" aria-label="Main Navigation">
            {/* 1. Dashboard Accordion */}
            <div>
              <button
                onClick={() => setIsDashboardOpen(!isDashboardOpen)}
                className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all ${
                  isDashboardSection
                    ? "bg-sidebar-hover text-white border-brand font-semibold"
                    : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 flex justify-center text-center">
                    <FontAwesomeIcon
                      icon={faGaugeHigh}
                      className={`text-base ${isDashboardSection ? "text-brand" : ""}`}
                    />
                  </span>
                  <span>Dashboard</span>
                </div>
                <FontAwesomeIcon
                  icon={isDashboardOpen ? faAngleDown : faChevronRight}
                  className="text-xs opacity-70"
                />
              </button>

              {isDashboardOpen && (
                <div className="bg-[#031f3f] py-1.5 space-y-0.5">
                  {dashboardSubItems.map((subItem) => {
                    const isActive = currentView === subItem.id;
                    return (
                      <button
                        key={subItem.id}
                        onClick={() => onSelectView(subItem.id)}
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

            {/* 2. Students Accordion */}
            <div>
              <button
                onClick={() => setIsStudentsOpen(!isStudentsOpen)}
                className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all ${
                  isStudentsSection
                    ? "bg-sidebar-hover text-white border-brand font-semibold"
                    : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 flex justify-center text-center">
                    <FontAwesomeIcon
                      icon={faUserGraduate}
                      className={`text-base ${isStudentsSection ? "text-brand" : ""}`}
                    />
                  </span>
                  <span>Students</span>
                </div>
                <FontAwesomeIcon
                  icon={isStudentsOpen ? faAngleDown : faChevronRight}
                  className="text-xs opacity-70"
                />
              </button>

              {isStudentsOpen && (
                <div className="bg-[#031f3f] py-1.5 space-y-0.5">
                  {studentsSubItems.map((subItem) => {
                    const isActive = currentView === subItem.id;
                    return (
                      <button
                        key={subItem.id}
                        onClick={() => onSelectView(subItem.id)}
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

            {/* 3. Teachers Accordion */}
            <div>
              <button
                onClick={() => setIsTeachersOpen(!isTeachersOpen)}
                className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all ${
                  isTeachersSection
                    ? "bg-sidebar-hover text-white border-brand font-semibold"
                    : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 flex justify-center text-center">
                    <FontAwesomeIcon
                      icon={faChalkboardUser}
                      className={`text-base ${isTeachersSection ? "text-brand" : ""}`}
                    />
                  </span>
                  <span>Teachers</span>
                </div>
                <FontAwesomeIcon
                  icon={isTeachersOpen ? faAngleDown : faChevronRight}
                  className="text-xs opacity-70"
                />
              </button>

              {isTeachersOpen && (
                <div className="bg-[#031f3f] py-1.5 space-y-0.5">
                  {teachersSubItems.map((subItem) => {
                    const isActive = currentView === subItem.id;
                    return (
                      <button
                        key={subItem.id}
                        onClick={() => onSelectView(subItem.id)}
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

            {/* 4. Parents Accordion */}
            <div>
              <button
                onClick={() => setIsParentsOpen(!isParentsOpen)}
                className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all ${
                  isParentsSection
                    ? "bg-sidebar-hover text-white border-brand font-semibold"
                    : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 flex justify-center text-center">
                    <FontAwesomeIcon
                      icon={faUsers}
                      className={`text-base ${isParentsSection ? "text-brand" : ""}`}
                    />
                  </span>
                  <span>Parents</span>
                </div>
                <FontAwesomeIcon
                  icon={isParentsOpen ? faAngleDown : faChevronRight}
                  className="text-xs opacity-70"
                />
              </button>

              {isParentsOpen && (
                <div className="bg-[#031f3f] py-1.5 space-y-0.5">
                  {parentsSubItems.map((subItem) => {
                    const isActive = currentView === subItem.id;
                    return (
                      <button
                        key={subItem.id}
                        onClick={() => onSelectView(subItem.id)}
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

            {/* 5. Library Accordion */}
            <div>
              <button
                onClick={() => setIsLibraryOpen(!isLibraryOpen)}
                className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all ${
                  isLibrarySection
                    ? "bg-sidebar-hover text-white border-brand font-semibold"
                    : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 flex justify-center text-center">
                    <FontAwesomeIcon
                      icon={faBook}
                      className={`text-base ${isLibrarySection ? "text-brand" : ""}`}
                    />
                  </span>
                  <span>Library</span>
                </div>
                <FontAwesomeIcon
                  icon={isLibraryOpen ? faAngleDown : faChevronRight}
                  className="text-xs opacity-70"
                />
              </button>

              {isLibraryOpen && (
                <div className="bg-[#031f3f] py-1.5 space-y-0.5">
                  {librarySubItems.map((subItem) => {
                    const isActive = currentView === subItem.id;
                    return (
                      <button
                        key={subItem.id}
                        onClick={() => onSelectView(subItem.id)}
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

            {/* 6. Account Accordion */}
            <div>
              <button
                onClick={() => setIsAccountOpen(!isAccountOpen)}
                className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all ${
                  isAccountSection
                    ? "bg-sidebar-hover text-white border-brand font-semibold"
                    : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 flex justify-center text-center">
                    <FontAwesomeIcon
                      icon={faFileInvoiceDollar}
                      className={`text-base ${isAccountSection ? "text-brand" : ""}`}
                    />
                  </span>
                  <span>Account</span>
                </div>
                <FontAwesomeIcon
                  icon={isAccountOpen ? faAngleDown : faChevronRight}
                  className="text-xs opacity-70"
                />
              </button>

              {isAccountOpen && (
                <div className="bg-[#031f3f] py-1.5 space-y-0.5">
                  {accountSubItems.map((subItem) => {
                    const isActive = currentView === subItem.id;
                    return (
                      <button
                        key={subItem.id}
                        onClick={() => onSelectView(subItem.id)}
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

            {/* 7. Class Accordion */}
            <div>
              <button
                onClick={() => setIsClassOpen(!isClassOpen)}
                className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all ${
                  isClassSection
                    ? "bg-sidebar-hover text-white border-brand font-semibold"
                    : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 flex justify-center text-center">
                    <FontAwesomeIcon
                      icon={faLandmark}
                      className={`text-base ${isClassSection ? "text-brand" : ""}`}
                    />
                  </span>
                  <span>Class</span>
                </div>
                <FontAwesomeIcon
                  icon={isClassOpen ? faAngleDown : faChevronRight}
                  className="text-xs opacity-70"
                />
              </button>

              {isClassOpen && (
                <div className="bg-[#031f3f] py-1.5 space-y-0.5">
                  {classSubItems.map((subItem) => {
                    const isActive = currentView === subItem.id;
                    return (
                      <button
                        key={subItem.id}
                        onClick={() => onSelectView(subItem.id)}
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

            {/* 8. Subject (Direct Menu Item) */}
            <button
              onClick={() => onSelectView("all-subjects")}
              className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all text-left ${
                currentView === "all-subjects"
                  ? "bg-sidebar-hover text-white border-brand font-semibold"
                  : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-5 flex justify-center text-center">
                  <FontAwesomeIcon
                    icon={faBookOpen}
                    className={`text-base ${currentView === "all-subjects" ? "text-brand" : ""}`}
                  />
                </span>
                <span>Subject</span>
              </div>
            </button>

            {/* 9. Class Routine (Direct Menu Item) */}
            <button
              onClick={() => onSelectView("class-routine")}
              className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all text-left ${
                currentView === "class-routine"
                  ? "bg-sidebar-hover text-white border-brand font-semibold"
                  : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-5 flex justify-center text-center">
                  <FontAwesomeIcon
                    icon={faCalendarDays}
                    className={`text-base ${currentView === "class-routine" ? "text-brand" : ""}`}
                  />
                </span>
                <span>Class Routine</span>
              </div>
            </button>

            {/* 10. Attendance (Direct Menu Item) */}
            <button
              onClick={() => onSelectView("student-attendance")}
              className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all text-left ${
                currentView === "student-attendance"
                  ? "bg-sidebar-hover text-white border-brand font-semibold"
                  : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-5 flex justify-center text-center">
                  <FontAwesomeIcon
                    icon={faClipboardUser}
                    className={`text-base ${currentView === "student-attendance" ? "text-brand" : ""}`}
                  />
                </span>
                <span>Attendance</span>
              </div>
            </button>

            {/* 11. Exam Accordion */}
            <div>
              <button
                onClick={() => setIsExamOpen(!isExamOpen)}
                className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all ${
                  isExamSection
                    ? "bg-sidebar-hover text-white border-brand font-semibold"
                    : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 flex justify-center text-center">
                    <FontAwesomeIcon
                      icon={faFileSignature}
                      className={`text-base ${isExamSection ? "text-brand" : ""}`}
                    />
                  </span>
                  <span>Exam</span>
                </div>
                <FontAwesomeIcon
                  icon={isExamOpen ? faAngleDown : faChevronRight}
                  className="text-xs opacity-70"
                />
              </button>

              {isExamOpen && (
                <div className="bg-[#031f3f] py-1.5 space-y-0.5">
                  {examSubItems.map((subItem) => {
                    const isActive = currentView === subItem.id;
                    return (
                      <button
                        key={subItem.id}
                        onClick={() => onSelectView(subItem.id)}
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

            {/* 12. Transport (Direct Menu Item) */}
            <button
              onClick={() => onSelectView("transport-list")}
              className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all text-left ${
                currentView === "transport-list"
                  ? "bg-sidebar-hover text-white border-brand font-semibold"
                  : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-5 flex justify-center text-center">
                  <FontAwesomeIcon
                    icon={faBus}
                    className={`text-base ${currentView === "transport-list" ? "text-brand" : ""}`}
                  />
                </span>
                <span>Transport</span>
              </div>
            </button>

            {/* 13. Hostel (Direct Menu Item) */}
            <button
              onClick={() => onSelectView("hostel-list")}
              className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all text-left ${
                currentView === "hostel-list"
                  ? "bg-sidebar-hover text-white border-brand font-semibold"
                  : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-5 flex justify-center text-center">
                  <FontAwesomeIcon
                    icon={faBuilding}
                    className={`text-base ${currentView === "hostel-list" ? "text-brand" : ""}`}
                  />
                </span>
                <span>Hostel</span>
              </div>
            </button>

            {/* 14. Notice (Direct Menu Item) */}
            <button
              onClick={() => onSelectView("notice-board")}
              className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all text-left ${
                currentView === "notice-board"
                  ? "bg-sidebar-hover text-white border-brand font-semibold"
                  : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-5 flex justify-center text-center">
                  <FontAwesomeIcon
                    icon={faClipboardList}
                    className={`text-base ${currentView === "notice-board" ? "text-brand" : ""}`}
                  />
                </span>
                <span>Notice</span>
              </div>
            </button>

            {/* 15. Message (Direct Menu Item) */}
            <button
              onClick={() => onSelectView("messaging")}
              className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all text-left ${
                currentView === "messaging"
                  ? "bg-sidebar-hover text-white border-brand font-semibold"
                  : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-5 flex justify-center text-center">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className={`text-base ${currentView === "messaging" ? "text-brand" : ""}`}
                  />
                </span>
                <span>Message</span>
              </div>
            </button>

            {/* 16. UI Elements Accordion */}
            <div>
              <button
                onClick={() => setIsUIElementsOpen(!isUIElementsOpen)}
                className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all ${
                  isUIElementsSection
                    ? "bg-sidebar-hover text-white border-brand font-semibold"
                    : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 flex justify-center text-center">
                    <FontAwesomeIcon
                      icon={faLayerGroup}
                      className={`text-base ${isUIElementsSection ? "text-brand" : ""}`}
                    />
                  </span>
                  <span>UI Elements</span>
                </div>
                <FontAwesomeIcon
                  icon={isUIElementsOpen ? faAngleDown : faChevronRight}
                  className="text-xs opacity-70"
                />
              </button>

              {isUIElementsOpen && (
                <div className="bg-[#031f3f] py-1.5 space-y-0.5">
                  {uiElementsSubItems.map((subItem) => {
                    const isActive = currentView === subItem.id;
                    return (
                      <button
                        key={subItem.id}
                        onClick={() => onSelectView(subItem.id)}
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

            {/* 17. Map (Direct Menu Item) */}
            <button
              onClick={() => onSelectView("campus-map")}
              className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all text-left ${
                currentView === "campus-map"
                  ? "bg-sidebar-hover text-white border-brand font-semibold"
                  : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-5 flex justify-center text-center">
                  <FontAwesomeIcon
                    icon={faMapLocationDot}
                    className={`text-base ${currentView === "campus-map" ? "text-brand" : ""}`}
                  />
                </span>
                <span>Map</span>
              </div>
            </button>

            {/* 18. Account Setting (Direct Menu Item) */}
            <button
              onClick={() => onSelectView("account-settings")}
              className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-sm font-medium transition-all text-left ${
                currentView === "account-settings"
                  ? "bg-sidebar-hover text-white border-brand font-semibold"
                  : "border-transparent text-[#a5a5a5] hover:text-white hover:bg-sidebar-hover"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-5 flex justify-center text-center">
                  <FontAwesomeIcon
                    icon={faGear}
                    className={`text-base ${currentView === "account-settings" ? "text-brand" : ""}`}
                  />
                </span>
                <span>Account</span>
              </div>
            </button>
          </nav>
        </div>
      </aside>
    </>
  );
}
