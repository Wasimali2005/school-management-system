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

export interface StudentDetailProps {
  studentData?: {
    name: string;
    gender: string;
    fatherName: string;
    motherName: string;
    dob: string;
    religion: string;
    fatherOccupation: string;
    email: string;
    admissionDate: string;
    classNum: string;
    section: string;
    roll: string;
    address: string;
    phone: string;
    avatar: string;
    bio: string;
  };
  onEdit?: () => void;
}

const defaultStudent = {
  name: "Ayesha Khan",
  gender: "Female",
  fatherName: "Tariq Mehmood",
  motherName: "Rashida Bibi",
  dob: "07.08.2008",
  religion: "Islam",
  fatherOccupation: "Software Engineer",
  email: "ayesha.khan@gmail.com",
  admissionDate: "10.08.2024",
  classNum: "11",
  section: "Section A (Jinnah)",
  roll: "10005",
  address: "House #14, Street 5, Sector F-8/2, Islamabad, Pakistan",
  phone: "+92 300 9856416",
  avatar: "/images/avatars/student-female.svg",
  bio: "A dedicated Pre-Medical student with outstanding grades in Chemistry and Biology, actively participating in science exhibitions and college debate competitions.",
};

export default function StudentDetails({
  studentData = defaultStudent,
  onEdit,
}: StudentDetailProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
          Students
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Student Details</span>
        </nav>
      </div>

      {/* About Me Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">About Me</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={onEdit}
              title="Edit Profile"
              className="w-8 h-8 rounded bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-brand flex items-center justify-center transition-colors border border-gray-200"
            >
              <FontAwesomeIcon icon={faPenToSquare} className="text-xs" />
            </button>
            <button
              onClick={handlePrint}
              title="Print Profile"
              className="w-8 h-8 rounded bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-brand flex items-center justify-center transition-colors border border-gray-200"
            >
              <FontAwesomeIcon icon={faPrint} className="text-xs" />
            </button>
            <button
              onClick={() => alert("Student profile card downloaded successfully.")}
              title="Download Card"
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

        {/* Content Container: Left Square Photo + Right Profile Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Photo Box with Cyan Background */}
          <div className="lg:col-span-4 bg-[#00bcd4] rounded-lg p-8 flex items-center justify-center aspect-square shadow-inner">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56">
              <Image
                src={studentData.avatar}
                alt={studentData.name}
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
                {studentData.name}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">
                {studentData.bio}
              </p>
            </div>

            {/* 2-Column Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 pt-4 border-t border-gray-100 text-sm">
              <div className="space-y-3.5">
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Name:</span>
                  <span className="font-semibold text-gray-800">{studentData.name}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Gender:</span>
                  <span className="font-semibold text-gray-800">{studentData.gender}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Father Name:</span>
                  <span className="font-semibold text-gray-800">{studentData.fatherName}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Mother Name:</span>
                  <span className="font-semibold text-gray-800">{studentData.motherName}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Date Of Birth:</span>
                  <span className="font-semibold text-gray-800">{studentData.dob}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Religion:</span>
                  <span className="font-semibold text-gray-800">{studentData.religion}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Father Occupation:</span>
                  <span className="font-semibold text-gray-800">{studentData.fatherOccupation}</span>
                </div>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">E-mail:</span>
                  <span className="font-semibold text-gray-800">{studentData.email}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Admission Date:</span>
                  <span className="font-semibold text-gray-800">{studentData.admissionDate}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Class:</span>
                  <span className="font-semibold text-gray-800">{studentData.classNum}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Section:</span>
                  <span className="font-semibold text-gray-800">{studentData.section}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Roll:</span>
                  <span className="font-semibold text-gray-800">{studentData.roll}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Address:</span>
                  <span className="font-semibold text-gray-800">{studentData.address}</span>
                </div>
                <div className="flex items-center">
                  <span className="w-36 text-gray-400 font-normal">Phone:</span>
                  <span className="font-semibold text-gray-800">{studentData.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
