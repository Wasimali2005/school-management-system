"use client";

import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faUserGraduate,
  faChalkboardUser,
  faUsers,
  faDollarSign,
  faEllipsis,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faTwitter,
  faGooglePlusG,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";

import EarningsChart from "@/components/dashboard/EarningsChart";
import ExpensesChart from "@/components/dashboard/ExpensesChart";
import StudentsChart from "@/components/dashboard/StudentsChart";
import EventCalendar from "@/components/dashboard/EventCalendar";
import WebsiteTraffic from "@/components/dashboard/WebsiteTraffic";
import NoticeBoardWidget from "@/components/dashboard/NoticeBoard";

export default function WidgetsView() {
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
          <span className="text-brand font-medium">Widgets</span>
        </nav>
      </div>

      {/* Row 1: Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Students */}
        <div className="bg-white rounded-lg shadow-sm p-6 flex items-center gap-4 border border-gray-100/60">
          <div className="w-16 h-16 rounded-full bg-[#d1f3e0] text-[#00c97e] flex items-center justify-center shrink-0">
            <FontAwesomeIcon icon={faUserGraduate} className="text-2xl" />
          </div>
          <div>
            <div className="text-xs text-gray-400 font-medium">Students</div>
            <div className="text-2xl font-bold text-gray-800 mt-1">150,000</div>
          </div>
        </div>

        {/* Teachers */}
        <div className="bg-white rounded-lg shadow-sm p-6 flex items-center gap-4 border border-gray-100/60">
          <div className="w-16 h-16 rounded-full bg-[#e1eaf9] text-[#1877f2] flex items-center justify-center shrink-0">
            <FontAwesomeIcon icon={faChalkboardUser} className="text-2xl" />
          </div>
          <div>
            <div className="text-xs text-gray-400 font-medium">Teachers</div>
            <div className="text-2xl font-bold text-gray-800 mt-1">2,250</div>
          </div>
        </div>

        {/* Parents */}
        <div className="bg-white rounded-lg shadow-sm p-6 flex items-center gap-4 border border-gray-100/60">
          <div className="w-16 h-16 rounded-full bg-[#fff0d4] text-[#ffa001] flex items-center justify-center shrink-0">
            <FontAwesomeIcon icon={faUsers} className="text-2xl" />
          </div>
          <div>
            <div className="text-xs text-gray-400 font-medium">Parents</div>
            <div className="text-2xl font-bold text-gray-800 mt-1">5,690</div>
          </div>
        </div>

        {/* Earnings */}
        <div className="bg-white rounded-lg shadow-sm p-6 flex items-center gap-4 border border-gray-100/60">
          <div className="w-16 h-16 rounded-full bg-[#fde5ea] text-[#ff4a52] flex items-center justify-center shrink-0">
            <FontAwesomeIcon icon={faDollarSign} className="text-2xl" />
          </div>
          <div>
            <div className="text-xs text-gray-400 font-medium">Earnings</div>
            <div className="text-2xl font-bold text-gray-800 mt-1">$193,000</div>
          </div>
        </div>
      </div>

      {/* Row 2: Charts (Earnings & Expenses) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <EarningsChart />
        </div>
        <div>
          <ExpensesChart />
        </div>
      </div>

      {/* Row 3: Students Donut & Event Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <StudentsChart />
        </div>
        <div className="lg:col-span-2">
          <EventCalendar />
        </div>
      </div>

      {/* Row 4: Website Traffic & Notice Board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <WebsiteTraffic />
        </div>
        <div className="lg:col-span-2">
          <NoticeBoardWidget />
        </div>
      </div>

      {/* Row 5: Social Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Facebook */}
        <div className="bg-[#3b5998] text-white rounded-lg shadow-sm p-6 flex items-center justify-between">
          <div>
            <div className="text-xs text-white/80 font-medium">Like us on facebook</div>
            <div className="text-2xl font-bold mt-1">30,000</div>
          </div>
          <FontAwesomeIcon icon={faFacebookF} className="text-3xl text-white/80" />
        </div>

        {/* Twitter */}
        <div className="bg-[#1da1f2] text-white rounded-lg shadow-sm p-6 flex items-center justify-between">
          <div>
            <div className="text-xs text-white/80 font-medium">Follow us on twitter</div>
            <div className="text-2xl font-bold mt-1">111,000</div>
          </div>
          <FontAwesomeIcon icon={faTwitter} className="text-3xl text-white/80" />
        </div>

        {/* Google+ */}
        <div className="bg-[#ea4335] text-white rounded-lg shadow-sm p-6 flex items-center justify-between">
          <div>
            <div className="text-xs text-white/80 font-medium">Follow us on googleplus</div>
            <div className="text-2xl font-bold mt-1">19,000</div>
          </div>
          <FontAwesomeIcon icon={faGooglePlusG} className="text-3xl text-white/80" />
        </div>

        {/* LinkedIn */}
        <div className="bg-[#0077b5] text-white rounded-lg shadow-sm p-6 flex items-center justify-between">
          <div>
            <div className="text-xs text-white/80 font-medium">Follow us on linked</div>
            <div className="text-2xl font-bold mt-1">45,000</div>
          </div>
          <FontAwesomeIcon icon={faLinkedinIn} className="text-3xl text-white/80" />
        </div>
      </div>
    </div>
  );
}
