"use me";
"use client";

import React from "react";
import { MapPin, Navigation } from "lucide-react";
import { DOCTOR_CONFIG } from "@/config/doctor";

export const Map: React.FC = () => {
  return (
    <div className="relative rounded-2xl border border-[#1C201D]/10 bg-[#F7F4EE] overflow-hidden p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#5C6B57] font-medium block">
            Clinic Location
          </span>
          <h4 className="font-serif text-xl text-[#1C201D] mt-0.5">
            Bandra West & Mumbai District
          </h4>
        </div>
        <a
          href="https://maps.google.com/?q=Waterfield+Road+Bandra+West+Mumbai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-[#1C201D]/20 text-[#1C201D] hover:bg-[#1C201D] hover:text-[#FBF9F5] transition-all w-fit"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Get Directions</span>
        </a>
      </div>

      {/* Minimal Architectural Vector Map Illustration */}
      <div className="relative aspect-[21/9] w-full rounded-xl bg-[#EAEFE8] border border-[#1C201D]/08 overflow-hidden flex items-center justify-center">
        {/* Subtle grid lines */}
        <div className="absolute inset-0 bg-[radial-gradient(#5C6B57_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
        
        {/* Street Lines */}
        <svg className="absolute inset-0 w-full h-full stroke-[#5C6B57]/30" strokeWidth="2" fill="none">
          <path d="M0,40 Q150,50 300,30 T600,60 T1000,40" />
          <path d="M120,0 L180,200" />
          <path d="M450,0 L420,200" />
          <path d="M780,0 L810,200" />
        </svg>

        {/* Central Location Pin Card */}
        <div className="relative z-10 p-4 rounded-xl bg-[#FBF9F5] shadow-lg border border-[#1C201D]/10 flex items-center gap-3">
          <div className="p-2 rounded-full bg-[#5C6B57] text-[#FBF9F5]">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-serif font-medium text-[#1C201D]">
              Waterfield Road, Bandra West
            </p>
            <p className="text-[10px] text-[#6B726B] uppercase tracking-wider">
              Mumbai, Maharashtra 400050
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
