"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faPenToSquare,
  faPrint,
  faDownload,
} from "@fortawesome/free-solid-svg-icons";
import { ParentRecord } from "./AllParents";

export interface ParentDetailProps {
  parentData?: ParentRecord;
  onEdit?: () => void;
}

const defaultParent: ParentRecord = {
  id: "#15059",
  name: "Tariq Mehmood",
  gender: "Male",
  occupation: "Businessman",
  address: "House #14, Street 5, Sector F-8/2, Islamabad, Pakistan",
  religion: "Islam",
  phone: "+92 300 9856416",
  email: "tariq.mehmood@gmail.com",
  avatar: "/images/avatars/parent-male.svg",
  bio: "A supportive guardian actively involved in college academic progress, parent-teacher conferences, and extracurricular student growth.",
};

export default function ParentDetails({
  parentData = defaultParent,
  onEdit,
}: ParentDetailProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
          Parents
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Parents Details</span>
        </nav>
      </div>

      {/* About Me Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">About Me</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={onEdit}
              title="Edit Guardian Record"
              className="w-8 h-8 rounded bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-brand flex items-center justify-center transition-colors border border-gray-200"
            >
              <FontAwesomeIcon icon={faPenToSquare} className="text-xs" />
            </button>
            <button
              onClick={handlePrint}
              title="Print Guardian Profile"
              className="w-8 h-8 rounded bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-brand flex items-center justify-center transition-colors border border-gray-200"
            >
              <FontAwesomeIcon icon={faPrint} className="text-xs" />
            </button>
            <button
              onClick={() => alert("Guardian profile card downloaded.")}
              title="Download Guardian Card"
              className="w-8 h-8 rounded bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-brand flex items-center justify-center transition-colors border border-gray-200"
            >
              <FontAwesomeIcon icon={faDownload} className="text-xs" />
            </button>
            <button
              aria-label="Options"
              className="text-gray-400 hover:text-gray-600 p-1 ml-1"
            >
              <FontAwesomeIcon icon={faEllipsis} />
            </button>
          </div>
        </div>

        {/* Content Container: Left Square Portrait Box + Right Profile Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Deep Blue / Navy Portrait Container */}
          <div className="lg:col-span-4 bg-[#17479e] rounded-lg p-6 flex items-center justify-center aspect-square shadow-md border border-blue-900">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56">
              <Image
                src={parentData.avatar}
                alt={parentData.name}
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Right Details */}
          <div className="lg:col-span-8 space-y-5">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {parentData.name}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">
                {parentData.bio || defaultParent.bio}
              </p>
            </div>

            {/* 1/2-Column Info Grid matching Image 2 */}
            <div className="space-y-3.5 pt-4 border-t border-gray-100 text-sm max-w-xl">
              <div className="flex items-center">
                <span className="w-36 text-gray-400 font-normal">Name:</span>
                <span className="font-semibold text-gray-800">{parentData.name}</span>
              </div>
              <div className="flex items-center">
                <span className="w-36 text-gray-400 font-normal">Gender:</span>
                <span className="font-semibold text-gray-800">{parentData.gender}</span>
              </div>
              <div className="flex items-center">
                <span className="w-36 text-gray-400 font-normal">Occupation:</span>
                <span className="font-semibold text-gray-800">{parentData.occupation}</span>
              </div>
              <div className="flex items-center">
                <span className="w-36 text-gray-400 font-normal">ID:</span>
                <span className="font-semibold text-gray-800">{parentData.id}</span>
              </div>
              <div className="flex items-center">
                <span className="w-36 text-gray-400 font-normal">Address:</span>
                <span className="font-semibold text-gray-800">{parentData.address}</span>
              </div>
              <div className="flex items-center">
                <span className="w-36 text-gray-400 font-normal">Religion:</span>
                <span className="font-semibold text-gray-800">{parentData.religion || "Islam"}</span>
              </div>
              <div className="flex items-center">
                <span className="w-36 text-gray-400 font-normal">Phone:</span>
                <span className="font-semibold text-gray-800">{parentData.phone}</span>
              </div>
              <div className="flex items-center">
                <span className="w-36 text-gray-400 font-normal">E-mail:</span>
                <span className="font-semibold text-gray-800">{parentData.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
