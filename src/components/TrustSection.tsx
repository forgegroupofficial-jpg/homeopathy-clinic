"use me";
"use client";

import React from "react";
import { Reveal } from "@/components/Reveal";
import { DOCTOR_CONFIG } from "@/config/doctor";
import { fadeUp } from "@/lib/motion";

export const TrustSection: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-8 border-y border-[#1C201D]/10 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 divide-y md:divide-y-0 md:divide-x divide-[#1C201D]/10">
        {DOCTOR_CONFIG.trustHighlights.map((item, idx) => (
          <Reveal
            key={item.label}
            variants={fadeUp}
            delay={idx * 0.1}
            className="pt-6 md:pt-0 md:px-8 first:pl-0 last:pr-0 flex flex-col justify-center"
          >
            <span className="font-serif text-3xl sm:text-4xl text-[#1C201D] font-medium tracking-tight">
              {item.value}
            </span>
            <span className="text-xs uppercase tracking-widest text-[#6B726B] mt-2">
              {item.label}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
