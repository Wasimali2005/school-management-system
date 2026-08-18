"use client";

import React, { useState } from "react";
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

export default function Page() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<NavViewType>("admin-dashboard");
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);

  const handleSelectStudent = (student: StudentRecord) => {
    setSelectedStudent(student);
    setCurrentView("student-details");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-surface font-sans text-sm antialiased selection:bg-brand selection:text-white">
      {/* Navigation Sidebar with collapsible Dashboard and Students submenus */}
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        currentView={currentView}
        onSelectView={(view) => {
          setCurrentView(view);
          setIsSidebarOpen(false); // Close drawer on mobile upon selection
        }}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative lg:pl-64">
        {/* Top Header Bar */}
        <Topbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        {/* Scrollable Dashboard Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
          {/* Dashboards */}
          {currentView === "admin-dashboard" && <AdminDashboard />}
          {currentView === "student-dashboard" && <StudentDashboard />}
          {currentView === "parents-dashboard" && <ParentsDashboard />}
          {currentView === "teacher-dashboard" && <TeacherDashboard />}

          {/* Students Section Views */}
          {currentView === "all-students" && (
            <AllStudents
              onSelectStudent={handleSelectStudent}
              onNavigateToAdmission={() => setCurrentView("admission-form")}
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
              onEdit={() => setCurrentView("admission-form")}
            />
          )}
          {currentView === "admission-form" && <AdmissionForm />}
          {currentView === "student-promotion" && <StudentPromotion />}

          {/* Page Footer with Designed by Wasim */}
          <Footer />
        </main>
      </div>
    </div>
  );
}
