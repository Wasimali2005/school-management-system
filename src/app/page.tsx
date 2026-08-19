"use client";

import React, { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap, faSpinner } from "@fortawesome/free-solid-svg-icons";

import Sidebar, { NavViewType } from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import Footer from "@/components/layout/Footer";

import AdminDashboard from "@/components/dashboard/AdminDashboard";
import StudentDashboard from "@/components/dashboard/StudentDashboard";
import ParentsDashboard from "@/components/dashboard/ParentsDashboard";
import TeacherDashboard from "@/components/dashboard/TeacherDashboard";

import AllStudents, { StudentRecord } from "@/components/students/AllStudents";
import StudentDetails from "@/components/students/StudentDetails";
import AdmissionForm from "@/components/students/AdmissionForm";
import StudentPromotion from "@/components/students/StudentPromotion";

import AllTeachers, { TeacherRecord } from "@/components/teachers/AllTeachers";
import TeacherDetails from "@/components/teachers/TeacherDetails";
import AddTeacher from "@/components/teachers/AddTeacher";
import TeacherPayment from "@/components/teachers/TeacherPayment";

import AllParents, { ParentRecord } from "@/components/parents/AllParents";
import ParentDetails from "@/components/parents/ParentDetails";
import AddParent from "@/components/parents/AddParent";

import AllBooks from "@/components/library/AllBooks";
import AddBook from "@/components/library/AddBook";

import FeesCollection from "@/components/accounts/FeesCollection";
import ExpensesList from "@/components/accounts/ExpensesList";
import AddExpense from "@/components/accounts/AddExpense";

import AllClasses from "@/components/classes/AllClasses";
import AddClass from "@/components/classes/AddClass";
import AllSubjects from "@/components/subjects/AllSubjects";
import ClassRoutine from "@/components/routine/ClassRoutine";
import StudentAttendance from "@/components/attendance/StudentAttendance";

import ExamSchedule from "@/components/examination/ExamSchedule";
import ExamGrades from "@/components/examination/ExamGrades";
import TransportList from "@/components/transport/TransportList";
import HostelList from "@/components/hostel/HostelList";
import NoticeBoard from "@/components/notice/NoticeBoard";

import ComposeMessage from "@/components/messaging/ComposeMessage";
import AlertsView from "@/components/ui-elements/AlertsView";
import ButtonsView from "@/components/ui-elements/ButtonsView";
import GridView from "@/components/ui-elements/GridView";
import ModalView from "@/components/ui-elements/ModalView";
import ProgressBarView from "@/components/ui-elements/ProgressBarView";
import TabView from "@/components/ui-elements/TabView";
import WidgetsView from "@/components/ui-elements/WidgetsView";
import CampusMap from "@/components/map/CampusMap";
import AccountSetting from "@/components/settings/AccountSetting";

export default function Page() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentView, setCurrentView] = useState<NavViewType>("admin-dashboard");
  const [isLoadingView, setIsLoadingView] = useState(false);
  const [loadingViewName, setLoadingViewName] = useState<string>("");

  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherRecord | null>(null);
  const [selectedParent, setSelectedParent] = useState<ParentRecord | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  // 2-second loading handler for left sidebar panel clicks & navigation
  const handleSelectView = (view: NavViewType) => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Set readable section name for loader
    const formatName = view
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    setLoadingViewName(formatName);
    setIsLoadingView(true);

    timerRef.current = setTimeout(() => {
      setCurrentView(view);
      setIsLoadingView(false);
    }, 2000);
  };

  const handleSelectStudent = (student: StudentRecord) => {
    setSelectedStudent(student);
    handleSelectView("student-details");
  };

  const handleSelectTeacher = (teacher: TeacherRecord) => {
    setSelectedTeacher(teacher);
    handleSelectView("teacher-details");
  };

  const handleSelectParent = (parent: ParentRecord) => {
    setSelectedParent(parent);
    handleSelectView("parents-details");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-surface font-sans text-sm antialiased selection:bg-brand selection:text-white">
      {/* Navigation Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        currentView={currentView}
        onSelectView={handleSelectView}
      />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col h-full overflow-hidden relative transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "lg:pl-64" : "lg:pl-20"
        }`}
      >
        {/* Top Header Bar */}
        <Topbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        {/* Scrollable Main Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
          {isLoadingView ? (
            /* 2-Second Elegant Module Loader */
            <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6 animate-fade-in py-16">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12 max-w-md w-full flex flex-col items-center text-center space-y-6">
                {/* Spinning Brand Rings with School Logo */}
                <div className="relative flex items-center justify-center w-20 h-20">
                  <div className="absolute inset-0 rounded-full border-4 border-gray-100"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-brand border-r-brand animate-spin"></div>
                  <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                    <FontAwesomeIcon icon={faGraduationCap} className="text-2xl animate-pulse" />
                  </div>
                </div>

                {/* Loading Titles */}
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-gray-800 tracking-tight">
                    Loading {loadingViewName || "Section"}...
                  </h3>
                  <p className="text-xs text-gray-500 font-medium">
                    Please wait a moment while the content prepares
                  </p>
                </div>

                {/* 2-Second Progress Bar */}
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-brand to-brand-dark rounded-full animate-loading-bar"></div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
                  <FontAwesomeIcon icon={faSpinner} className="animate-spin text-brand" />
                  <span>Akkhor School Management</span>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* 1. Dashboards */}
              {currentView === "admin-dashboard" && <AdminDashboard />}
              {currentView === "student-dashboard" && <StudentDashboard />}
              {currentView === "parents-dashboard" && <ParentsDashboard />}
              {currentView === "teacher-dashboard" && <TeacherDashboard />}

              {/* 2. Students Section */}
              {currentView === "all-students" && (
                <AllStudents
                  onSelectStudent={handleSelectStudent}
                  onNavigateToAdmission={() => handleSelectView("admission-form")}
                />
              )}
              {currentView === "student-details" && (
                <StudentDetails
                  studentData={
                    selectedStudent
                      ? {
                          name: selectedStudent.name,
                          gender: selectedStudent.gender,
                          fatherName: selectedStudent.parents,
                          motherName: "Rashida Bibi",
                          dob: selectedStudent.dob,
                          religion: "Islam",
                          fatherOccupation: "Business / Professional",
                          email: `${selectedStudent.name.toLowerCase().replace(/\s+/g, ".")}@gmail.com`,
                          admissionDate: "10.08.2024",
                          classNum: `${selectedStudent.classNum}`,
                          section: `Section ${selectedStudent.section}`,
                          roll: selectedStudent.roll.replace("#", ""),
                          address: selectedStudent.address,
                          phone: "+92 300 9856416",
                          avatar: selectedStudent.avatar,
                          bio: `A dedicated student enrolled in Class ${selectedStudent.classNum}th, Section ${selectedStudent.section}, excelling in science, mathematics, and co-curricular activities.`,
                        }
                      : undefined
                  }
                  onEdit={() => handleSelectView("admission-form")}
                />
              )}
              {currentView === "admission-form" && <AdmissionForm />}
              {currentView === "student-promotion" && <StudentPromotion />}

              {/* 3. Teachers Section */}
              {currentView === "all-teachers" && (
                <AllTeachers
                  onSelectTeacher={handleSelectTeacher}
                  onNavigateToAddTeacher={() => handleSelectView("add-teacher")}
                />
              )}
              {currentView === "teacher-details" && (
                <TeacherDetails
                  teacherData={selectedTeacher || undefined}
                  onEdit={() => handleSelectView("add-teacher")}
                />
              )}
              {currentView === "add-teacher" && <AddTeacher />}
              {currentView === "teacher-payment" && <TeacherPayment />}

              {/* 4. Parents Section */}
              {currentView === "all-parents" && (
                <AllParents
                  onSelectParent={handleSelectParent}
                  onNavigateToAddParent={() => handleSelectView("add-parent")}
                />
              )}
              {currentView === "parents-details" && (
                <ParentDetails
                  parentData={selectedParent || undefined}
                  onEdit={() => handleSelectView("add-parent")}
                />
              )}
              {currentView === "add-parent" && <AddParent />}

              {/* 5. Library Section */}
              {currentView === "all-books" && (
                <AllBooks onNavigateToAddBook={() => handleSelectView("add-book")} />
              )}
              {currentView === "add-book" && <AddBook />}

              {/* 6. Accounts Section */}
              {currentView === "fees-collection" && <FeesCollection />}
              {currentView === "expenses-list" && <ExpensesList />}
              {currentView === "add-expense" && <AddExpense />}

              {/* 7. Classes Section */}
              {currentView === "all-classes" && <AllClasses />}
              {currentView === "add-class" && <AddClass />}

              {/* 8. Subject Section */}
              {currentView === "all-subjects" && <AllSubjects />}

              {/* 9. Class Routine Section */}
              {currentView === "class-routine" && <ClassRoutine />}

              {/* 10. Attendance Section */}
              {currentView === "student-attendance" && <StudentAttendance />}

              {/* 11. Examination Section */}
              {currentView === "exam-schedule" && <ExamSchedule />}
              {currentView === "exam-grades" && <ExamGrades />}

              {/* 12. Transport Section */}
              {currentView === "transport-list" && <TransportList />}

              {/* 13. Hostel Section */}
              {currentView === "hostel-list" && <HostelList />}

              {/* 14. Notice Section */}
              {currentView === "notice-board" && <NoticeBoard />}

              {/* 15. Messaging Section */}
              {currentView === "messaging" && <ComposeMessage />}

              {/* 16. UI Elements Section */}
              {currentView === "ui-alerts" && <AlertsView />}
              {currentView === "ui-buttons" && <ButtonsView />}
              {currentView === "ui-grid" && <GridView />}
              {currentView === "ui-modal" && <ModalView />}
              {currentView === "ui-progress-bar" && <ProgressBarView />}
              {currentView === "ui-tab" && <TabView />}
              {currentView === "ui-widget" && <WidgetsView />}

              {/* 17. Campus Map Section */}
              {currentView === "campus-map" && <CampusMap />}

              {/* 18. Account Setting Section */}
              {currentView === "account-settings" && <AccountSetting />}

              {/* Persistent Page Footer with Designed by Wasim */}
              <Footer />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
