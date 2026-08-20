"use me";
"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { DOCTOR_CONFIG } from "@/config/doctor";
import { ArrowUpRight } from "lucide-react";
import { heroSequence } from "@/lib/motion";

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const rawScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const rawOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const portraitY = useSpring(rawY, { stiffness: 90, damping: 22 });
  const portraitScale = useSpring(rawScale, { stiffness: 90, damping: 22 });
  const textOpacity = useSpring(rawOpacity, { stiffness: 90, damping: 22 });

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-28 pb-16 px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column — Text content */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="lg:col-span-7 flex flex-col justify-center space-y-8 z-10"
        >
          {/* Doctor Name */}
          <motion.div
            initial={heroSequence.doctorName.hidden}
            animate={heroSequence.doctorName.visible}
            className="flex items-center gap-3"
          >
            <span className="w-8 h-[1px] bg-[#5C6B57]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#5C6B57] font-medium">
              {DOCTOR_CONFIG.name}
            </span>
          </motion.div>

          {/* Main Editorial Headline */}
          <motion.div
            initial={heroSequence.headline.hidden}
            animate={heroSequence.headline.visible}
            className="space-y-1"
          >
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#1C201D] leading-[0.95]">
              HOMEOPATHY
              <br />
              WITH A
              <br />
              <span className="italic font-normal text-[#5C6B57]">PERSONAL</span>
              <br />
              APPROACH.
            </h1>
          </motion.div>

          {/* Doctor Qualification & Description */}
          <motion.div
            initial={heroSequence.qualification.hidden}
            animate={heroSequence.qualification.visible}
            className="space-y-3 pt-2 max-w-lg"
          >
            <p className="text-sm sm:text-base font-serif text-[#1C201D] tracking-wide">
              {DOCTOR_CONFIG.name} —{" "}
              <span className="text-[#6B726B] font-sans text-xs sm:text-sm">
                {DOCTOR_CONFIG.qualification}
              </span>
            </p>
            <p className="text-xs sm:text-sm text-[#6B726B] leading-relaxed font-light">
              Individualised consultations with a quiet, patient-centred approach to restore balance and long-term vitality.
            </p>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={heroSequence.cta.hidden}
            animate={heroSequence.cta.visible}
            className="pt-4 flex flex-wrap items-center gap-6"
          >
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-3 bg-[#1C201D] text-[#FBF9F5] px-7 py-3.5 rounded-full text-xs uppercase tracking-widest transition-all duration-500 hover:bg-[#343D37] hover:shadow-[0_8px_30px_rgba(28,32,29,0.15)]"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <span className="text-[11px] uppercase tracking-wider text-[#6B726B]">
              {DOCTOR_CONFIG.location} & Online
            </span>
          </motion.div>
        </motion.div>

        {/* Right Column — Large Doctor Portrait */}
        <motion.div
          initial={heroSequence.portrait.hidden}
          animate={heroSequence.portrait.visible}
          className="lg:col-span-5 relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-md lg:max-w-none aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-[#1C201D]/10">
            <motion.div
              style={{ y: portraitY, scale: portraitScale }}
              className="relative w-full h-full"
            >
              <Image
                src="/images/dr_portrait_hero.jpg"
                alt={DOCTOR_CONFIG.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Subtle Overlay Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C201D]/20 via-transparent to-transparent pointer-events-none" />

            {/* Subtle Corner Badge */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#F7F4EE]/90 backdrop-blur-md border border-[#1C201D]/10 flex items-center justify-between">
              <div>
                <p className="text-xs font-serif text-[#1C201D]">Private Practice</p>
                <p className="text-[10px] text-[#6B726B] uppercase tracking-wider">
                  {DOCTOR_CONFIG.location}
                </p>
              </div>
              <span className="w-2 h-2 rounded-full bg-[#5C6B57] animate-pulse" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
