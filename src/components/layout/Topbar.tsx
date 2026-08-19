"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faMagnifyingGlass,
  faGlobe,
  faAngleDown,
} from "@fortawesome/free-solid-svg-icons";
import {
  faEnvelope,
  faBell,
} from "@fortawesome/free-regular-svg-icons";
import { siteConfig } from "@/lib/siteConfig";

interface TopbarProps {
  onToggleSidebar: () => void;
}

export default function Topbar({ onToggleSidebar }: TopbarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentLang, setCurrentLang] = useState("EN");
  const [isLangOpen, setIsLangOpen] = useState(false);

  return (
    <header className="h-16 bg-white shadow-xs flex items-center justify-between px-4 sm:px-8 sticky top-0 z-20 shrink-0 border-b border-gray-100">
      {/* Left side: Hamburger (Mobile only) + Search Bar */}
      <div className="flex items-center gap-3 w-full max-w-xs sm:max-w-md">
        <button
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar menu"
          className="p-2 text-gray-600 hover:text-gray-900 rounded-md focus:outline-none hover:bg-gray-100 transition-colors lg:hidden"
        >
          <FontAwesomeIcon icon={faBars} className="text-lg" />
        </button>

        <div className="relative flex-1 flex items-center">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="absolute left-3 text-gray-400 text-sm pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Find Something . . ."
            className="w-full pl-9 pr-4 py-2 bg-transparent border-none focus:outline-none focus:ring-0 text-sm placeholder-gray-400 text-gray-800"
          />
        </div>
      </div>

      {/* Right side: Admin Profile + Actions */}
      <div className="flex items-center gap-3 sm:gap-6">
        {/* User Info & Avatar */}
        <div className="flex items-center gap-3 border-r pr-4 sm:pr-6 border-gray-200">
          <div className="text-right leading-tight hidden sm:block">
            <div className="font-semibold text-gray-800 text-sm flex items-center gap-1.5 justify-end">
              <span>{siteConfig.adminProfile.name}</span>
              <FontAwesomeIcon icon={faAngleDown} className="text-[10px] text-gray-400" />
            </div>
            <div className="text-xs text-gray-500">
              {siteConfig.adminProfile.role}
            </div>
          </div>
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm ring-1 ring-gray-100 shrink-0">
            <Image
              src={siteConfig.adminProfile.avatar}
              alt="Admin Profile"
              width={40}
              height={40}
              className="object-cover w-full h-full"
              priority
            />
          </div>
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-4 sm:gap-5">
          {/* Messages */}
          <button
            aria-label={`View ${siteConfig.adminProfile.messagesCount} unread messages`}
            className="relative text-gray-500 hover:text-brand transition-colors p-1 cursor-pointer"
          >
            <FontAwesomeIcon icon={faEnvelope} className="text-xl" />
            <span className="absolute -top-1 -right-1.5 bg-[#39c781] text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center border-2 border-white">
              {siteConfig.adminProfile.messagesCount}
            </span>
          </button>

          {/* Notifications */}
          <button
            aria-label={`View ${siteConfig.adminProfile.notificationsCount} unread notifications`}
            className="relative text-gray-500 hover:text-brand transition-colors p-1 cursor-pointer"
          >
            <FontAwesomeIcon icon={faBell} className="text-xl" />
            <span className="absolute -top-1 -right-1.5 bg-[#ff0000] text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center border-2 border-white">
              {siteConfig.adminProfile.notificationsCount}
            </span>
          </button>

          {/* Language Selector */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 hover:text-gray-900 px-2 py-1.5 rounded hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <FontAwesomeIcon icon={faGlobe} className="text-brand text-sm" />
              <span>{currentLang}</span>
              <FontAwesomeIcon icon={faAngleDown} className="text-[10px] text-gray-400" />
            </button>

            {isLangOpen && (
              <div className="absolute right-0 mt-2 w-28 bg-white rounded-md shadow-lg border border-gray-100 py-1 z-50 animate-scale-up">
                {["EN", "UR", "AR", "FR"].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setCurrentLang(lang);
                      setIsLangOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs transition-colors ${
                      currentLang === lang
                        ? "bg-brand text-white font-bold"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {lang === "EN"
                      ? "English"
                      : lang === "UR"
                      ? "Urdu"
                      : lang === "AR"
                      ? "Arabic"
                      : "French"}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
