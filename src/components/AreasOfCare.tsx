"use me";
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { TreatmentCoverflow } from "@/components/TreatmentCoverflow";
import { DOCTOR_CONFIG } from "@/config/doctor";
import { ArrowRight, LayoutGrid, Layers } from "lucide-react";
import { fadeUp, luxuryEase } from "@/lib/motion";

export const AreasOfCare: React.FC = () => {
  const [viewMode, setViewMode] = useState<"coverflow" | "list">("coverflow");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-36 px-4 sm:px-8 relative border-t border-[#1C201D]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <Reveal variants={fadeUp}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1C201D]/10">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#5C6B57] font-medium block mb-2">
                Clinical Focus
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#1C201D]">
                Areas of Care
              </h2>
            </div>

            {/* View Mode Toggle Switcher */}
            <div className="flex items-center gap-2 p-1.5 rounded-full bg-[#F7F4EE] border border-[#1C201D]/10 w-fit">
              <button
                onClick={() => setViewMode("coverflow")}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-wider transition-all ${
                  viewMode === "coverflow"
                    ? "bg-[#1C201D] text-[#FBF9F5] shadow-sm"
                    : "text-[#6B726B] hover:text-[#1C201D]"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>3D Coverflow</span>
              </button>

              <button
                onClick={() => setViewMode("list")}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-wider transition-all ${
                  viewMode === "list"
                    ? "bg-[#1C201D] text-[#FBF9F5] shadow-sm"
                    : "text-[#6B726B] hover:text-[#1C201D]"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Editorial List</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* View Switcher Output */}
        {viewMode === "coverflow" ? (
          <Reveal variants={fadeUp} delay={0.1}>
            <TreatmentCoverflow />
          </Reveal>
        ) : (
          <div className="divide-y divide-[#1C201D]/10">
            {DOCTOR_CONFIG.areasOfCare.map((area, index) => {
              const isHovered = hoveredIndex === index;
              const formattedNum = String(index + 1).padStart(2, "0");

              return (
                <Reveal key={area.id} variants={fadeUp} delay={index * 0.08}>
                  <Link href={`/treatments#${area.id}`} className="block">
                    <motion.div
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      animate={{
                        x: isHovered ? 8 : 0,
                        backgroundColor: isHovered ? "rgba(92, 107, 87, 0.04)" : "rgba(0, 0, 0, 0)",
                      }}
                      transition={{ duration: 0.4, ease: luxuryEase }}
                      className="group relative py-8 px-4 sm:px-8 rounded-xl flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-6 sm:gap-12">
                        <motion.span
                          animate={{
                            opacity: isHovered ? 1 : 0.4,
                            color: isHovered ? "#5C6B57" : "#6B726B",
                          }}
                          className="font-serif text-sm sm:text-base"
                        >
                          {formattedNum}
                        </motion.span>

                        <div>
                          <h3 className="font-serif text-xl sm:text-3xl text-[#1C201D] group-hover:text-[#5C6B57] transition-colors">
                            {area.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#6B726B] mt-1 font-light hidden sm:block">
                            {area.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs uppercase tracking-wider text-[#5C6B57] opacity-0 group-hover:opacity-100 transition-opacity hidden md:inline">
                          Explore Care
                        </span>
                        <motion.div
                          animate={{
                            x: isHovered ? 6 : 0,
                            color: isHovered ? "#5C6B57" : "#1C201D",
                          }}
                          transition={{ duration: 0.3, ease: luxuryEase }}
                        >
                          <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                        </motion.div>
                      </div>
                    </motion.div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
