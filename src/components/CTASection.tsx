"use me";
"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { DOCTOR_CONFIG } from "@/config/doctor";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { fadeUp } from "@/lib/motion";

export const CTASection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      ref={sectionRef}
      className="relative py-28 md:py-40 px-4 sm:px-8 bg-[#19201C] text-[#FBF9F5] overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem]"
    >
      {/* Subtle parallax background texture / motion */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#28352F] via-[#19201C] to-[#121714] opacity-80 pointer-events-none"
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        <Reveal variants={fadeUp}>
          <span className="text-xs uppercase tracking-[0.25em] text-[#8EA088] font-medium block mb-2">
            Private Practice Consultation
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl tracking-tight text-[#FBF9F5] leading-tight">
            Begin Your Consultation.
          </h2>
        </Reveal>

        <Reveal variants={fadeUp} delay={0.1}>
          <p className="text-sm sm:text-base md:text-lg text-[#A5B2A1] max-w-xl mx-auto font-light leading-relaxed">
            Take the first step towards a more personalised approach to your care. Schedule an initial private clinical intake at Mayfair or online.
          </p>
        </Reveal>

        <Reveal variants={fadeUp} delay={0.2}>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#FBF9F5] text-[#19201C] px-8 py-4 rounded-full text-xs uppercase tracking-widest transition-all duration-300 hover:bg-[#EAE5DA] hover:shadow-[0_10px_30px_rgba(255,255,255,0.1)] font-medium"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <a
              href={`https://wa.me/${DOCTOR_CONFIG.whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-xs uppercase tracking-widest transition-all duration-300 border border-[#FBF9F5]/20 text-[#FBF9F5] hover:bg-[#FBF9F5]/10"
            >
              <MessageCircle className="w-4 h-4 text-[#8EA088]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </Reveal>

        <Reveal variants={fadeUp} delay={0.3}>
          <div className="pt-12 text-xs text-[#7F8F7B] flex flex-wrap items-center justify-center gap-6 border-t border-[#FBF9F5]/10">
            <span>{DOCTOR_CONFIG.clinicName}</span>
            <span className="w-1 h-1 rounded-full bg-[#7F8F7B]" />
            <span>{DOCTOR_CONFIG.location}</span>
            <span className="w-1 h-1 rounded-full bg-[#7F8F7B]" />
            <span>{DOCTOR_CONFIG.phone}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
