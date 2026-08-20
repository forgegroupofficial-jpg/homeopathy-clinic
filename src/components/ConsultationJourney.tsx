"use me";
"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { DOCTOR_CONFIG } from "@/config/doctor";
import { fadeUp, luxuryEase } from "@/lib/motion";

export const ConsultationJourney: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rawLineWidth = useTransform(scrollYProgress, [0.15, 0.75], ["0%", "100%"]);
  const lineWidth = useSpring(rawLineWidth, { stiffness: 90, damping: 20 });

  return (
    <section
      ref={containerRef}
      className="py-24 md:py-36 px-4 sm:px-8 relative border-t border-[#1C201D]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <Reveal variants={fadeUp}>
          <div className="max-w-xl space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] text-[#5C6B57] font-medium block">
              Patient Experience
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1C201D]">
              Consultation Journey
            </h2>
            <p className="text-xs sm:text-sm text-[#6B726B] font-light">
              A structured, thorough clinical pathway designed for patient clarity and ongoing support.
            </p>
          </div>
        </Reveal>

        {/* Desktop Progress Line Header */}
        <div className="relative hidden lg:block pt-6 pb-2">
          {/* Background Track Line */}
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#1C201D]/10 -translate-y-1/2" />
          {/* Animated Scroll Progress Line */}
          <motion.div
            style={{ width: lineWidth }}
            className="absolute top-1/2 left-0 h-[2px] bg-[#5C6B57] -translate-y-1/2 origin-left z-10"
          />
        </div>

        {/* 4 Stage Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 relative z-20">
          {DOCTOR_CONFIG.journeySteps.map((step, idx) => (
            <Reveal
              key={step.number}
              variants={fadeUp}
              delay={idx * 0.12}
              className="group p-8 rounded-2xl bg-[#F7F4EE]/60 border border-[#1C201D]/08 hover:border-[#5C6B57]/30 transition-all duration-500 hover:shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif text-3xl sm:text-4xl text-[#5C6B57] font-light">
                    {step.number}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#1C201D]/20 group-hover:bg-[#5C6B57] transition-colors" />
                </div>
                <h3 className="font-serif text-xl text-[#1C201D] tracking-wide mb-3">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B726B] leading-relaxed font-light">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
