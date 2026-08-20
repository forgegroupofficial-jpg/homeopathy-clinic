"use me";
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { AreaOfCare, DOCTOR_CONFIG } from "@/config/doctor";
import { Plus, Minus, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { luxuryEase } from "@/lib/motion";

export const TreatmentAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>("chronic-health");

  useEffect(() => {
    // Check if hash exists in URL
    if (typeof window !== "undefined" && window.location.hash) {
      const hashId = window.location.hash.replace("#", "");
      if (DOCTOR_CONFIG.areasOfCare.some((a) => a.id === hashId)) {
        setOpenId(hashId);
      }
    }
  }, []);

  const toggleArea = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-4">
      {DOCTOR_CONFIG.areasOfCare.map((area, index) => {
        const isOpen = openId === area.id;
        const formattedNum = String(index + 1).padStart(2, "0");

        return (
          <div
            key={area.id}
            id={area.id}
            className="rounded-2xl border border-[#1C201D]/10 bg-[#F7F4EE]/70 overflow-hidden transition-colors"
          >
            {/* Row Header Button */}
            <button
              onClick={() => toggleArea(area.id)}
              className="w-full py-7 px-6 sm:px-10 flex items-center justify-between text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#5C6B57] group"
              aria-expanded={isOpen}
            >
              <div className="flex items-center gap-6 sm:gap-10">
                <span className="font-serif text-sm sm:text-base text-[#5C6B57]">
                  {formattedNum}
                </span>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1C201D] group-hover:text-[#5C6B57] transition-colors">
                    {area.title}
                  </h3>
                  <p className="text-xs text-[#6B726B] font-light mt-0.5">
                    {area.subtitle}
                  </p>
                </div>
              </div>

              <div className="p-2 rounded-full border border-[#1C201D]/10 group-hover:border-[#5C6B57] text-[#1C201D] group-hover:text-[#5C6B57] transition-colors">
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </div>
            </button>

            {/* Expandable Body */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                    transition: {
                      height: { duration: 0.5, ease: luxuryEase },
                      opacity: { duration: 0.4, delay: 0.1 },
                    },
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                    transition: {
                      height: { duration: 0.4, ease: luxuryEase },
                      opacity: { duration: 0.2 },
                    },
                  }}
                  className="overflow-hidden border-t border-[#1C201D]/08 bg-[#FBF9F5]/80"
                >
                  <div className="py-8 px-6 sm:px-10 space-y-8">
                    {/* Description & Approach Split */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <h4 className="text-xs uppercase tracking-widest text-[#5C6B57] font-medium">
                          Overview
                        </h4>
                        <p className="text-sm sm:text-base text-[#1C201D]/90 leading-relaxed font-light">
                          {area.description}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-xs uppercase tracking-widest text-[#5C6B57] font-medium">
                          Clinical Approach
                        </h4>
                        <p className="text-sm text-[#6B726B] leading-relaxed font-light">
                          {area.approach}
                        </p>
                      </div>
                    </div>

                    {/* Anticipated Care Focus */}
                    <div className="pt-4 border-t border-[#1C201D]/08">
                      <h4 className="text-xs uppercase tracking-widest text-[#5C6B57] font-medium mb-4">
                        Consultation Focus & Objectives
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {area.outcomes.map((outcome, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F7F4EE] border border-[#1C201D]/06 text-xs text-[#1C201D]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#5C6B57] shrink-0 mt-0.5" />
                            <span>{outcome}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Category CTA */}
                    <div className="pt-2 flex justify-end">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest px-6 py-3 rounded-full bg-[#1C201D] text-[#FBF9F5] hover:bg-[#343D37] transition-all"
                      >
                        <span>Request Care for {area.title}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
