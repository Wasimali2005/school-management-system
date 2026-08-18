"use client";

import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faTwitter,
  faGooglePlusG,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import { siteConfig } from "@/lib/siteConfig";

const socialCards = [
  {
    id: "facebook",
    label: "Like us on facebook",
    count: "30,000",
    bgClass: "bg-[#5b72a9]",
    icon: faFacebookF,
    url: siteConfig.socialLinks.facebook,
  },
  {
    id: "twitter",
    label: "Follow us on twitter",
    count: "1,11,000",
    bgClass: "bg-[#48b0f7]",
    icon: faTwitter,
    url: siteConfig.socialLinks.twitter,
  },
  {
    id: "googleplus",
    label: "Follow us on googleplus",
    count: "19,000",
    bgClass: "bg-[#f03b30]",
    icon: faGooglePlusG,
    url: siteConfig.socialLinks.googlePlus,
  },
  {
    id: "linkedin",
    label: "Follow us on linked",
    count: "45,000",
    bgClass: "bg-[#0077b5]",
    icon: faLinkedinIn,
    url: siteConfig.socialLinks.linkedin,
  },
];

export default function SocialLinks() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 h-full">
      {socialCards.map((card) => (
        <Link
          key={card.id}
          href={card.url}
          target={card.url === "#" ? undefined : "_blank"}
          rel={card.url === "#" ? undefined : "noopener noreferrer"}
          className={`${card.bgClass} rounded-lg p-5 lg:p-6 text-white flex flex-col justify-center shadow-sm hover:brightness-105 transition-all transform hover:-translate-y-0.5 min-h-[140px]`}
        >
          <div className="flex items-center gap-3 mb-1">
            <span className="w-7 flex justify-center text-center">
              <FontAwesomeIcon icon={card.icon} className="text-xl lg:text-2xl" />
            </span>
            <span className="text-sm font-medium opacity-90">{card.label}</span>
          </div>
          <div className="text-2xl lg:text-3xl font-bold mt-1.5 tracking-tight pl-1">
            {card.count}
          </div>
        </Link>
      ))}
    </div>
  );
}
