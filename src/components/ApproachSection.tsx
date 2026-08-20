"use me";
"use client";

import React from "react";
import { Reveal } from "@/components/Reveal";
import { ParallaxImage } from "@/components/ParallaxImage";
import { DOCTOR_CONFIG } from "@/config/doctor";
import { fadeUp, slideLeft, slideRight } from "@/lib/motion";

export const ApproachSection: React.FC = () => {
  return (
    <section className="py-24 md:py-36 px-4 sm:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Editorial Split Header Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <Reveal variants={slideRight}>
              <span className="text-xs uppercase tracking-[0.25em] text-[#5C6B57] font-medium block mb-3">
                Philosophy of Care
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#1C201D] leading-[1.05]">
                A Consultation That Starts With Listening.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal variants={slideLeft} delay={0.2}>
              <p className="text-sm sm:text-base text-[#6B726B] leading-relaxed font-light border-l border-[#5C6B57]/30 pl-6 py-1">
                Every consultation begins with understanding the individual, their concerns and their history before discussing an appropriate approach. We value time, careful clinical observation, and compassionate clarity.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Ambient Clinic Space Image */}
        <Reveal variants={fadeUp} delay={0.3}>
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-[#1C201D]/10 mt-8">
            <ParallaxImage
              src="/images/clinic_space.jpg"
              alt="Private Consultation Atmosphere"
              parallaxSpeed={8}
              containerClassName="w-full h-full"
            />
            <div className="absolute bottom-6 right-6 px-4 py-2 rounded-lg bg-[#F7F4EE]/90 backdrop-blur-md border border-[#1C201D]/10 text-[11px] uppercase tracking-wider text-[#1C201D]">
              {DOCTOR_CONFIG.location} Consultation Room
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
