"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faEllipsis,
  faCalendarDays,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

export interface UserProfile {
  id: string;
  name: string;
  userType: string;
  gender: string;
  fatherName: string;
  motherName: string;
  dob: string;
  religion: string;
  joiningDate: string;
  email: string;
  subject: string;
  classNum: string;
  section: string;
  idNo: string;
  address: string;
  phone: string;
  avatar: string;
}

export const initialUsersList: UserProfile[] = [
  {
    id: "1",
    name: "Wasim Ali",
    userType: "Super Admin",
    gender: "Male",
    fatherName: "Muhammad Ali",
    motherName: "Rashida Bibi",
    dob: "07.08.2005",
    religion: "Islam",
    joiningDate: "07.08.2026",
    email: "wasim.ali@akkhorschool.edu.pk",
    subject: "Computer Science & IT",
    classNum: "12",
    section: "Jinnah",
    idNo: "10005",
    address: "Sector F-8/3, Islamabad, Pakistan",
    phone: "+92 300 9856416",
    avatar: "/images/avatars/teacher-male.svg",
  },
  {
    id: "2",
    name: "Prof. Tariq Mehmood",
    userType: "Academic Dean",
    gender: "Male",
    fatherName: "Mehmood Ul Hassan",
    motherName: "Khadija Bibi",
    dob: "15.04.1982",
    religion: "Islam",
    joiningDate: "12.01.2026",
    email: "tariq.mehmood@akkhorschool.edu.pk",
    subject: "Physics",
    classNum: "11",
    section: "A",
    idNo: "10006",
    address: "Satellite Town, Rawalpindi, Pakistan",
    phone: "+92 321 5544332",
    avatar: "/images/avatars/teacher-male.svg",
  },
  {
    id: "3",
    name: "Dr. Kamran Ali",
    userType: "Vice Principal",
    gender: "Male",
    fatherName: "Ali Asghar",
    motherName: "Zubaida Begum",
    dob: "20.11.1985",
    religion: "Islam",
    joiningDate: "05.02.2026",
    email: "kamran.ali@akkhorschool.edu.pk",
    subject: "Chemistry",
    classNum: "12",
    section: "A",
    idNo: "10007",
    address: "Sector G-11/2, Islamabad, Pakistan",
    phone: "+92 333 4455667",
    avatar: "/images/avatars/teacher-male.svg",
  },
  {
    id: "4",
    name: "Ms. Fatima Zahra",
    userType: "Senior Admin",
    gender: "Female",
    fatherName: "Zahoor Ahmed",
    motherName: "Naseem Akhtar",
    dob: "10.09.1990",
    religion: "Islam",
    joiningDate: "10.03.2026",
    email: "fatima.zahra@akkhorschool.edu.pk",
    subject: "Biology",
    classNum: "11",
    section: "B",
    idNo: "10008",
    address: "Bahria Town Phase 4, Rawalpindi",
    phone: "+92 301 7788990",
    avatar: "/images/avatars/teacher-female.svg",
  },
  {
    id: "5",
    name: "Engr. Hamza Malik",
    userType: "IT Lead",
    gender: "Male",
    fatherName: "Malik Riaz",
    motherName: "Farzana Malik",
    dob: "25.06.1992",
    religion: "Islam",
    joiningDate: "15.03.2026",
    email: "hamza.malik@akkhorschool.edu.pk",
    subject: "Computer Systems",
    classNum: "11",
    section: "A",
    idNo: "10009",
    address: "DHA Phase 2, Islamabad, Pakistan",
    phone: "+92 345 6677889",
    avatar: "/images/avatars/teacher-male.svg",
  },
];

export default function AccountSetting() {
  const [selectedUser, setSelectedUser] = useState<UserProfile>(initialUsersList[0]);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    userType: "",
    gender: "",
    fatherName: "",
    motherName: "",
    dob: "",
    religion: "",
    joiningDate: "",
    email: "",
    subject: "",
    classNum: "",
    section: "",
    idNo: "",
    phone: "",
    address: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.userType || !formData.gender) {
      alert("Please fill in required fields (First Name, Last Name, User Type, Gender).");
      return;
    }
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleReset = () => {
    setFormData({
      firstName: "",
      lastName: "",
      userType: "",
      gender: "",
      fatherName: "",
      motherName: "",
      dob: "",
      religion: "",
      joiningDate: "",
      email: "",
      subject: "",
      classNum: "",
      section: "",
      idNo: "",
      phone: "",
      address: "",
    });
    setIsSuccess(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumbs */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">
          Account Setting
        </h1>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <FontAwesomeIcon icon={faAngleRight} className="text-[10px] text-gray-400" />
          <span className="text-brand font-medium">Setting</span>
        </nav>
      </div>

      {/* 1. Add New User Top Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Add New User</h2>
          <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
            <FontAwesomeIcon icon={faEllipsis} />
          </button>
        </div>

        {/* Success Banner */}
        {isSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-3 shadow-xs mb-6 animate-fade-in">
            <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 text-lg" />
            <div className="text-sm">
              <span className="font-bold">User Account Created!</span>{" "}
              <span className="font-semibold">
                {formData.firstName} {formData.lastName}
              </span>{" "}
              has been registered as <span className="font-semibold">{formData.userType}</span>.
            </div>
          </div>
        )}

        <form onSubmit={handleAddUser} className="space-y-6">
          {/* Row 1: First Name, Last Name, User Type, Gender */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="e.g. Wasim"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="e.g. Ali"
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                User Type <span className="text-red-500">*</span>
              </label>
              <select
                name="userType"
                value={formData.userType}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select *</option>
                <option value="Super Admin">Super Admin</option>
                <option value="Admin">Admin</option>
                <option value="Teacher">Teacher</option>
                <option value="Accountant">Accountant</option>
                <option value="Librarian">Librarian</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Gender <span className="text-red-500">*</span>
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select Gender *</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>

          {/* Row 2: Father's Name, Mother's Name, Date Of Birth, Religion */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Father&apos;s Name
              </label>
              <input
                type="text"
                name="fatherName"
                value={formData.fatherName}
                onChange={handleChange}
                placeholder="Muhammad Ali"
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Mother&apos;s Name
              </label>
              <input
                type="text"
                name="motherName"
                value={formData.motherName}
                onChange={handleChange}
                placeholder="Rashida Bibi"
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Date Of Birth <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  placeholder="dd/mm/yyyy"
                  className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
                />
                <FontAwesomeIcon
                  icon={faCalendarDays}
                  className="absolute right-3.5 top-3.5 text-gray-400 pointer-events-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Religion <span className="text-red-500">*</span>
              </label>
              <select
                name="religion"
                value={formData.religion}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select *</option>
                <option value="Islam">Islam</option>
                <option value="Christianity">Christianity</option>
                <option value="Hinduism">Hinduism</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Row 3: Joining Date, E-Mail, Subject, Class */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Joining Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  placeholder="dd/mm/yyyy"
                  className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
                />
                <FontAwesomeIcon
                  icon={faCalendarDays}
                  className="absolute right-3.5 top-3.5 text-gray-400 pointer-events-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                E-Mail
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="wasim.ali@akkhorschool.edu.pk"
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Subject <span className="text-red-500">*</span>
              </label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select *</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Mathematics">Mathematics</option>
                <option value="English">English</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Class <span className="text-red-500">*</span>
              </label>
              <select
                name="classNum"
                value={formData.classNum}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select Class *</option>
                <option value="9">9th Class</option>
                <option value="10">10th Class</option>
                <option value="11">11th Grade</option>
                <option value="12">12th Grade</option>
              </select>
            </div>
          </div>

          {/* Row 4: Section, ID No, Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Section <span className="text-red-500">*</span>
              </label>
              <select
                name="section"
                value={formData.section}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              >
                <option value="">Please Select Section *</option>
                <option value="A (Jinnah)">Section A (Jinnah)</option>
                <option value="B (Iqbal)">Section B (Iqbal)</option>
                <option value="C (Sir Syed)">Section C (Sir Syed)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                ID No <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="idNo"
                value={formData.idNo}
                onChange={handleChange}
                placeholder="10005"
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+92 300 9856416"
                className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Row 5: Address */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">
              Address <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={3}
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="e.g. Sector F-8/3, Islamabad, Pakistan"
              className="w-full px-4 py-3 bg-[#f0f1f3] border-none rounded text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:bg-white transition-all resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 pt-2">
            <button
              type="submit"
              className="px-8 py-3 bg-brand hover:bg-brand-dark text-white font-bold rounded text-sm uppercase tracking-wider transition-colors shadow-xs"
            >
              Save
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-8 py-3 bg-sidebar hover:bg-sidebar-hover text-white font-bold rounded text-sm uppercase tracking-wider transition-colors shadow-xs"
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* 2. Bottom Grid: All User List Left, User Details Right */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* All User List (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6 border border-gray-100/60">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">All User</h2>
            <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
              <FontAwesomeIcon icon={faEllipsis} />
            </button>
          </div>

          <div className="space-y-3">
            {initialUsersList.map((user) => {
              const isSelected = selectedUser.id === user.id;
              return (
                <div
                  key={user.id}
                  onClick={() => setSelectedUser(user)}
                  className={`flex items-center gap-3.5 p-3 rounded-lg cursor-pointer transition-all ${
                    isSelected
                      ? "bg-[#e8d5d8] border border-[#d4b5bc]"
                      : "hover:bg-gray-50 border border-transparent"
                  }`}
                >
                  <div className="w-11 h-11 rounded-full overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
                    <Image
                      src={user.avatar}
                      alt={user.name}
                      width={44}
                      height={44}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-800">{user.name}</h4>
                    <p className="text-xs text-gray-500 font-medium">{user.userType}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* User Details (3 cols) */}
        <div className="lg:col-span-3 bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-gray-100/60">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">User Details</h2>
            <button aria-label="Options" className="text-gray-400 hover:text-gray-600 p-1">
              <FontAwesomeIcon icon={faEllipsis} />
            </button>
          </div>

          {/* Big Profile Avatar */}
          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-100 border-4 border-gray-100 shadow-sm">
              <Image
                src={selectedUser.avatar}
                alt={selectedUser.name}
                width={128}
                height={128}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* User Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-xs text-gray-700">
            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-400 font-medium">Name:</span>
              <span className="font-bold text-gray-800">{selectedUser.name}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-400 font-medium">User Type:</span>
              <span className="font-bold text-brand">{selectedUser.userType}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-400 font-medium">Gender:</span>
              <span className="font-medium text-gray-800">{selectedUser.gender}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-400 font-medium">Father Name:</span>
              <span className="font-medium text-gray-800">{selectedUser.fatherName}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-400 font-medium">Mother Name:</span>
              <span className="font-medium text-gray-800">{selectedUser.motherName}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-400 font-medium">Date Of Birth:</span>
              <span className="font-medium text-gray-800">{selectedUser.dob}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-400 font-medium">Religion:</span>
              <span className="font-medium text-gray-800">{selectedUser.religion}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-400 font-medium">Joining Date:</span>
              <span className="font-medium text-gray-800">{selectedUser.joiningDate}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100 sm:col-span-2">
              <span className="text-gray-400 font-medium">E-mail:</span>
              <span className="font-medium text-gray-800">{selectedUser.email}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-400 font-medium">Subject:</span>
              <span className="font-medium text-gray-800">{selectedUser.subject}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-400 font-medium">Class:</span>
              <span className="font-medium text-gray-800">{selectedUser.classNum}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-400 font-medium">Section:</span>
              <span className="font-medium text-gray-800">{selectedUser.section}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-400 font-medium">ID No:</span>
              <span className="font-bold text-gray-800">{selectedUser.idNo}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100 sm:col-span-2">
              <span className="text-gray-400 font-medium">Address:</span>
              <span className="font-medium text-gray-800">{selectedUser.address}</span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-gray-100 sm:col-span-2">
              <span className="text-gray-400 font-medium">Phone:</span>
              <span className="font-semibold text-gray-800">{selectedUser.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
