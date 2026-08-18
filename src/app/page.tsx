"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";

import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import Footer from "@/components/layout/Footer";
import SummaryCards from "@/components/dashboard/SummaryCards";
import ExpensesChart from "@/components/dashboard/ExpensesChart";
import EventCalendar from "@/components/dashboard/EventCalendar";
import WebsiteTraffic from "@/components/dashboard/WebsiteTraffic";
import NoticeBoard from "@/components/dashboard/NoticeBoard";
import SocialLinks from "@/components/dashboard/SocialLinks";

// Dynamically import charts with SSR disabled to prevent canvas hydration mismatch
const EarningsChart = dynamic(
  () => import("@/components/dashboard/EarningsChart"),
  {
    ssr: false,
    loading: () => (
      <div className="bg-white rounded-lg shadow-sm p-6 h-[400px] flex items-center justify-center animate-pulse">
        <div className="w-full h-full bg-gray-100 rounded-md"></div>
      </div>
    ),
  }
);

const StudentsChart = dynamic(
  () => import("@/components/dashboard/StudentsChart"),
  {
    ssr: false,
    loading: () => (
      <div className="bg-white rounded-lg shadow-sm p-6 h-[380px] flex items-center justify-center animate-pulse">
        <div className="w-full h-full bg-gray-100 rounded-md"></div>
      </div>
    ),
  }
);

export default function DashboardPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-surface font-sans text-sm antialiased selection:bg-brand selection:text-white">
      {/* Fixed Navigation Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative lg:pl-64">
        {/* Top Header Bar */}
        <Topbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        {/* Scrollable Dashboard Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
          {/* Page Title & Breadcrumbs */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
              Admin Dashboard
            </h1>
            <nav
              aria-label="Breadcrumb"
              className="text-sm text-gray-500 flex items-center gap-2"
            >
              <Link href="/" className="hover:text-brand transition-colors">
                Home
              </Link>
              <FontAwesomeIcon
                icon={faAngleRight}
                className="text-[10px] text-gray-400"
              />
              <span className="text-brand font-medium">Admin</span>
            </nav>
          </div>

          {/* Top 4 Summary Cards */}
          <SummaryCards />

          {/* Row 1: Earnings (2 cols) + Expenses (1 col) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <EarningsChart />
            </div>
            <div className="lg:col-span-1">
              <ExpensesChart />
            </div>
          </div>

          {/* Row 2: Students (1 col) + Event Calendar (1 col) + Website Traffic (1 col) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <div className="col-span-1">
              <StudentsChart />
            </div>
            <div className="col-span-1">
              <EventCalendar />
            </div>
            <div className="col-span-1 md:col-span-2 lg:col-span-1">
              <WebsiteTraffic />
            </div>
          </div>

          {/* Row 3: Notice Board & Social Follower Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Notice Board */}
            <div className="lg:col-span-1">
              <NoticeBoard />
            </div>

            {/* Social Links Cards (Spans 2 columns next to Notice Board on desktop) */}
            <div className="lg:col-span-2 flex flex-col justify-between">
              <SocialLinks />
            </div>
          </div>

          {/* Page Footer */}
          <Footer />
        </main>
      </div>
    </div>
  );
}
