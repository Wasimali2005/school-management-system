"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleUp } from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-500 flex justify-between items-center pb-6">
      <div>
        © Copyrights <span className="font-bold text-gray-700">akkhor</span> 2019. All rights reserved. Designed by <span className="font-bold text-gray-700">PsdBosS</span>
      </div>
      <button
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className="w-8 h-8 rounded-full bg-gray-300 text-white flex items-center justify-center hover:bg-gray-400 transition-colors shadow-xs"
      >
        <FontAwesomeIcon icon={faAngleUp} className="text-xs" />
      </button>
    </footer>
  );
}
