"use client";

import React, { useState } from "react";
import Sidebar, { DashboardType } from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import Footer from "@/components/layout/Footer";

import AdminDashboard from "@/components/dashboard/AdminDashboard";
import StudentDashboard from "@/components/dashboard/StudentDashboard";
import ParentsDashboard from "@/components/dashboard/ParentsDashboard";
import TeacherDashboard from "@/components/dashboard/TeacherDashboard";

export default function Page() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentDashboard, setCurrentDashboard] = useState<DashboardType>("admin");

  return (
    <div className="flex h-screen overflow-hidden bg-surface font-sans text-sm antialiased selection:bg-brand selection:text-white">
      {/* Navigation Sidebar with collapsible Dashboard submenu */}
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        currentDashboard={currentDashboard}
        onSelectDashboard={(type) => {
          setCurrentDashboard(type);
          setIsSidebarOpen(false); // Close drawer on mobile upon selection
        }}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative lg:pl-64">
        {/* Top Header Bar */}
        <Topbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        {/* Scrollable Dashboard Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
          {currentDashboard === "admin" && <AdminDashboard />}
          {currentDashboard === "students" && <StudentDashboard />}
          {currentDashboard === "parents" && <ParentsDashboard />}
          {currentDashboard === "teachers" && <TeacherDashboard />}

          {/* Page Footer */}
          <Footer />
        </main>
      </div>
    </div>
  );
}
