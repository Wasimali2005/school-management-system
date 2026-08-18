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
import { TeacherRecord } from "./AllTeachers";

export interface TeacherDetailProps {
  teacherData?: TeacherRecord;
  onEdit?: () => void;
}

const defaultTeacher: TeacherRecord = {
  id: "10005",
  name: "Prof. Tariq Mehmood",
  gender: "Male",
  fatherName: "Mehmood Akhtar",
  motherName: "Khadija Bibi",
  religion: "Islam",
  joiningDate: "07.08.2016",
  email: "tariq.mehmood@akkhorschool.edu.pk",
  subject: "Physics",
  classNum: "11, 12",
  section: "Section A (Pre-Engineering)",
  address: "House #14, Street 5, Sector F-8/2, Islamabad, Pakistan",
  phone: "+92 300 9856416",
  avatar: "/images/avatars/teacher-male.svg",
  bio: "Senior Physics Professor and Head of Science Department with over 15 years of academic leadership, guiding students in higher secondary education and national science competitions.",
};

export default function TeacherDetails({
  teacherData = defaultTeacher,
  onEdit,
}: TeacherDetailProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
          Teacher
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Teacher Details</span>
        </nav>
      </div>

      {/* About Me Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">About Me</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={onEdit}
              title="Edit Faculty Record"
              className="w-8 h-8 rounded bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-brand flex items-center justify-center transition-colors border border-gray-200"
            >
              <FontAwesomeIcon icon={faPenToSquare} className="text-xs" />
            </button>
            <button
              onClick={handlePrint}
              title="Print Faculty Profile"
              className="w-8 h-8 rounded bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-brand flex items-center justify-center transition-colors border border-gray-200"
            >
              <FontAwesomeIcon icon={faPrint} className="text-xs" />
            </button>
            <button
              onClick={() => alert("Faculty card downloaded successfully.")}
              title="Download Faculty Profile"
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

        {/* Content Container: Left Square Portrait + Right Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Photo Box with Subtle Background */}
          <div className="lg:col-span-4 bg-[#d7ccc8]/40 rounded-lg p-6 flex items-center justify-center aspect-square shadow-inner border border-gray-200">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56">
              <Image
                src={teacherData.avatar}
                alt={teacherData.name}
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
                {teacherData.name}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">
                {teacherData.bio || defaultTeacher.bio}
              </p>
            </div>

            {/* 2-Column Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 pt-4 border-t border-gray-100 text-sm">
              <div className="space-y-3.5">
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Full Name:</span>
                  <span className="font-semibold text-gray-800">{teacherData.name}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Gender:</span>
                  <span className="font-semibold text-gray-800">{teacherData.gender}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Father Name:</span>
                  <span className="font-semibold text-gray-800">{teacherData.fatherName || "Mehmood Akhtar"}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Mother Name:</span>
                  <span className="font-semibold text-gray-800">{teacherData.motherName || "Khadija Bibi"}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Religion:</span>
                  <span className="font-semibold text-gray-800">{teacherData.religion || "Islam"}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Joining Date:</span>
                  <span className="font-semibold text-gray-800">{teacherData.joiningDate || "07.08.2016"}</span>
                </div>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">E-mail Address:</span>
                  <span className="font-semibold text-gray-800">{teacherData.email || `${teacherData.name.toLowerCase().replace(/\s+/g, ".")}@akkhorschool.edu.pk`}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Subject:</span>
                  <span className="font-semibold text-gray-800">{teacherData.subject}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Assigned Classes:</span>
                  <span className="font-semibold text-gray-800">{teacherData.classNum}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Section:</span>
                  <span className="font-semibold text-gray-800">{teacherData.section}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Faculty ID:</span>
                  <span className="font-semibold text-gray-800">{teacherData.id.replace("#", "")}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Home Address:</span>
                  <span className="font-semibold text-gray-800">{teacherData.address}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Contact Phone:</span>
                  <span className="font-semibold text-gray-800">{teacherData.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
