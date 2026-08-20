"use me";
"use client";

import React from "react";
import { Reveal } from "@/components/Reveal";
import { DOCTOR_CONFIG } from "@/config/doctor";
import { fadeUp } from "@/lib/motion";
import { Quote } from "lucide-react";

export const Testimonial: React.FC = () => {
  if (!DOCTOR_CONFIG.testimonial) return null;

  return (
    <section className="py-24 md:py-32 px-4 sm:px-8 relative border-t border-[#1C201D]/10">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <Reveal variants={fadeUp}>
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-[#5C6B57]/10 text-[#5C6B57]">
            <Quote className="w-5 h-5" />
          </div>
        </Reveal>

        <Reveal variants={fadeUp} delay={0.1}>
          <blockquote className="font-serif text-2xl sm:text-4xl md:text-5xl text-[#1C201D] leading-snug italic font-normal">
            "{DOCTOR_CONFIG.testimonial.quote}"
          </blockquote>
        </Reveal>

        <Reveal variants={fadeUp} delay={0.2}>
          <div className="pt-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#1C201D] font-medium">
              — {DOCTOR_CONFIG.testimonial.author}
            </p>
            <p className="text-[11px] uppercase tracking-widest text-[#6B726B] mt-1">
              {DOCTOR_CONFIG.testimonial.location}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
