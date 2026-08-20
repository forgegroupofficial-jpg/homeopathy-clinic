"use me";
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { DOCTOR_CONFIG, AreaOfCare } from "@/config/doctor";
import { ChevronLeft, ChevronRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { luxuryEase, springPresets } from "@/lib/motion";

// Map image paths for areas of care
const areaImages: Record<string, string> = {
  "chronic-health": "/images/cards/chronic_health.jpg",
  "womens-health": "/images/cards/womens_health.jpg",
  "childrens-health": "/images/dr_portrait_hero.jpg",
  "skin-allergy": "/images/cards/skin_allergy.jpg",
  "digestive-health": "/images/clinic_space.jpg",
  "lifestyle-wellbeing": "/images/dr_portrait_about.jpg",
};

export const TreatmentCoverflow: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedArea, setSelectedArea] = useState<AreaOfCare | null>(null);

  const areas = DOCTOR_CONFIG.areasOfCare;
  const count = areas.length;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  return (
    <div className="space-y-12">
      {/* 3D Coverflow Container */}
      <div className="relative w-full py-12 px-4 flex flex-col items-center justify-center overflow-hidden min-h-[460px] sm:min-h-[540px]">
        {/* Perspective Stage */}
        <div
          className="relative w-full max-w-5xl h-[380px] sm:h-[440px] flex items-center justify-center"
          style={{ perspective: "1200px" }}
        >
          {areas.map((area, index) => {
            const offset = index - activeIndex;
            const absOffset = Math.abs(offset);

            // Compute 3D Coverflow Transformations
            const rotateY = offset === 0 ? 0 : offset < 0 ? 38 : -38;
            const scale = Math.max(0.72, 1 - absOffset * 0.14);
            const translateX = offset * 180; // horizontal separation
            const zIndex = count - absOffset;
            const opacity = Math.max(0.25, 1 - absOffset * 0.3);
            const isCenter = offset === 0;

            const coverImg = areaImages[area.id] || "/images/dr_portrait_hero.jpg";
            const numStr = String(index + 1).padStart(2, "0");

            return (
              <motion.div
                key={area.id}
                onClick={() => setActiveIndex(index)}
                initial={false}
                animate={{
                  rotateY,
                  scale,
                  x: translateX,
                  zIndex,
                  opacity,
                }}
                transition={{
                  duration: 0.6,
                  ease: luxuryEase,
                }}
                style={{
                  transformStyle: "preserve-3d",
                }}
                className={`absolute w-[260px] sm:w-[320px] h-[360px] sm:h-[420px] rounded-2xl overflow-hidden cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.12)] border ${
                  isCenter
                    ? "border-[#5C6B57] ring-1 ring-[#5C6B57]/40"
                    : "border-[#1C201D]/15"
                } bg-[#F7F4EE] select-none`}
              >
                {/* Background Image */}
                <div className="relative w-full h-full">
                  <Image
                    src={coverImg}
                    alt={area.title}
                    fill
                    sizes="340px"
                    className="object-cover object-center filter brightness-[0.92]"
                  />

                  {/* Gradient Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#19201C] via-[#19201C]/40 to-transparent" />

                  {/* Card Header Content */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="px-3 py-1 rounded-full bg-[#F7F4EE]/90 backdrop-blur-md text-[11px] font-serif text-[#1C201D]">
                      {numStr}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-[#FBF9F5]/80 font-light">
                      Area of Care
                    </span>
                  </div>

                  {/* Card Bottom Content */}
                  <div className="absolute bottom-6 left-6 right-6 space-y-2 text-[#FBF9F5] z-10">
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal leading-tight">
                      {area.title}
                    </h3>
                    <p className="text-xs text-[#A5B2A1] font-light line-clamp-2">
                      {area.subtitle}
                    </p>

                    {isCenter && (
                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedArea(area);
                        }}
                        className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FBF9F5] text-[#19201C] text-[11px] uppercase tracking-wider font-medium hover:bg-[#EAEFE8] transition-colors"
                      >
                        <span>Explore Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center gap-6 mt-8 z-20">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full border border-[#1C201D]/20 bg-[#F7F4EE]/80 backdrop-blur-md text-[#1C201D] hover:bg-[#1C201D] hover:text-[#FBF9F5] transition-all"
            aria-label="Previous Treatment"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Indicators */}
          <div className="flex items-center gap-2">
            {areas.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === activeIndex
                    ? "w-8 h-2 bg-[#5C6B57]"
                    : "w-2 h-2 bg-[#1C201D]/20 hover:bg-[#1C201D]/40"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 rounded-full border border-[#1C201D]/20 bg-[#F7F4EE]/80 backdrop-blur-md text-[#1C201D] hover:bg-[#1C201D] hover:text-[#FBF9F5] transition-all"
            aria-label="Next Treatment"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Selected Treatment Detail Modal / Drawer */}
      <AnimatePresence>
        {selectedArea && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#19201C]/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedArea(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: luxuryEase }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#FBF9F5] border border-[#1C201D]/15 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between border-b border-[#1C201D]/10 pb-6">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#5C6B57] font-medium block mb-1">
                    Clinical Focus
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#1C201D]">
                    {selectedArea.title}
                  </h3>
                  <p className="text-xs text-[#6B726B] font-light mt-1">
                    {selectedArea.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedArea(null)}
                  className="px-3 py-1.5 rounded-full border border-[#1C201D]/15 text-xs text-[#1C201D] hover:bg-[#1C201D] hover:text-[#FBF9F5] transition-colors"
                >
                  Close
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#5C6B57] font-medium mb-1">
                    Overview
                  </h4>
                  <p className="text-sm text-[#1C201D]/90 leading-relaxed font-light">
                    {selectedArea.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#5C6B57] font-medium mb-1">
                    Approach & Methodology
                  </h4>
                  <p className="text-sm text-[#6B726B] leading-relaxed font-light">
                    {selectedArea.approach}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#5C6B57] font-medium mb-3">
                    Consultation Objectives
                  </h4>
                  <div className="space-y-2">
                    {selectedArea.outcomes.map((outcome, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3 rounded-xl bg-[#F7F4EE] border border-[#1C201D]/08 text-xs text-[#1C201D]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#5C6B57] shrink-0" />
                        <span>{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1C201D]/10 flex justify-end">
                <Link
                  href="/contact"
                  onClick={() => setSelectedArea(null)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C201D] text-[#FBF9F5] text-xs uppercase tracking-widest hover:bg-[#343D37] transition-all"
                >
                  <span>Book Consultation for {selectedArea.title}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
