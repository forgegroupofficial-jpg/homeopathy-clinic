"use me";
"use client";

import React from "react";
import Link from "next/link";
import { DOCTOR_CONFIG } from "@/config/doctor";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#19201C] text-[#A5B2A1] pt-12 pb-24 md:pb-12 px-4 sm:px-8 border-t border-[#FBF9F5]/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-light">
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <span className="font-serif text-sm text-[#FBF9F5]">
            {DOCTOR_CONFIG.name}
          </span>
          <span className="hidden sm:inline text-[#FBF9F5]/20">|</span>
          <span>{DOCTOR_CONFIG.qualification}</span>
        </div>

        <div className="flex items-center space-x-6 text-[#A5B2A1]">
          <Link href="/" className="hover:text-[#FBF9F5] transition-colors">
            Home
          </Link>
          <Link href="/treatments" className="hover:text-[#FBF9F5] transition-colors">
            Treatments
          </Link>
          <Link href="/contact" className="hover:text-[#FBF9F5] transition-colors">
            Contact
          </Link>
        </div>

        <div className="text-[11px] text-[#7F8F7B]">
          &copy; {new Date().getFullYear()} {DOCTOR_CONFIG.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
