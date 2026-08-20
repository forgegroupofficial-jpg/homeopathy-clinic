"use me";
"use client";

import React from "react";
import { Reveal } from "@/components/Reveal";
import { ParallaxImage } from "@/components/ParallaxImage";
import { DOCTOR_CONFIG } from "@/config/doctor";
import { fadeUp, slideLeft, slideRight } from "@/lib/motion";

export const DoctorIntro: React.FC = () => {
  return (
    <section className="py-24 md:py-36 px-4 sm:px-8 relative border-t border-[#1C201D]/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column — Doctor Image with Subtle Parallax */}
        <div className="lg:col-span-6">
          <Reveal variants={slideRight}>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.04)] border border-[#1C201D]/10">
              <ParallaxImage
                src="/images/dr_portrait_about.jpg"
                alt={`Meet ${DOCTOR_CONFIG.name}`}
                parallaxSpeed={10}
                containerClassName="w-full h-full"
              />
            </div>
          </Reveal>
        </div>

        {/* Right Column — Introduction Content */}
        <div className="lg:col-span-6 space-y-8">
          <Reveal variants={fadeUp} delay={0.1}>
            <span className="text-xs uppercase tracking-[0.25em] text-[#5C6B57] font-medium block mb-2">
              Background & Practice
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C201D] leading-tight">
              Meet {DOCTOR_CONFIG.name}
            </h2>
          </Reveal>

          <Reveal variants={fadeUp} delay={0.2}>
            <p className="text-lg font-serif text-[#1C201D]/90 leading-relaxed italic">
              "{DOCTOR_CONFIG.bio}"
            </p>
          </Reveal>

          <Reveal variants={fadeUp} delay={0.3}>
            <div className="pt-4 border-t border-[#1C201D]/10 grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#6B726B]">Qualifications</p>
                <p className="text-sm font-medium text-[#1C201D] mt-1">
                  {DOCTOR_CONFIG.qualification}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#6B726B]">Clinical Experience</p>
                <p className="text-sm font-medium text-[#1C201D] mt-1">
                  {DOCTOR_CONFIG.experience}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
