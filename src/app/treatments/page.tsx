"use me";
"use client";

import React, { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { TreatmentCoverflow } from "@/components/TreatmentCoverflow";
import { TreatmentAccordion } from "@/components/TreatmentAccordion";
import { CTASection } from "@/components/CTASection";
import { fadeUp, slideRight } from "@/lib/motion";
import { Layers, ListFilter } from "lucide-react";

export default function TreatmentsPage() {
  const [activeTab, setActiveTab] = useState<"coverflow" | "accordion">("coverflow");

  return (
    <div className="pt-32 pb-20 space-y-16">
      {/* Hero Section */}
      <section className="px-4 sm:px-8 max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal variants={slideRight}>
            <span className="text-xs uppercase tracking-[0.25em] text-[#5C6B57] font-medium block">
              Clinical Scope & Care
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#1C201D] leading-tight">
              Areas of Care
            </h1>
          </Reveal>

          {/* Display Mode Selector */}
          <Reveal variants={fadeUp} delay={0.1}>
            <div className="flex items-center gap-2 p-1.5 rounded-full bg-[#F7F4EE] border border-[#1C201D]/10">
              <button
                onClick={() => setActiveTab("coverflow")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all ${
                  activeTab === "coverflow"
                    ? "bg-[#1C201D] text-[#FBF9F5] shadow-sm font-medium"
                    : "text-[#6B726B] hover:text-[#1C201D]"
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>3D Coverflow</span>
              </button>

              <button
                onClick={() => setActiveTab("accordion")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all ${
                  activeTab === "accordion"
                    ? "bg-[#1C201D] text-[#FBF9F5] shadow-sm font-medium"
                    : "text-[#6B726B] hover:text-[#1C201D]"
                }`}
              >
                <ListFilter className="w-4 h-4" />
                <span>Expandable List</span>
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal variants={fadeUp} delay={0.1}>
          <p className="text-base sm:text-lg text-[#6B726B] font-light max-w-2xl leading-relaxed">
            Homeopathy treats the individual, not merely the isolated symptom. Swipe through our 3D Coverflow carousel below or explore full treatment breakdowns.
          </p>
        </Reveal>
      </section>

      {/* Main Interactive Display Section */}
      <section className="px-4 sm:px-8 max-w-7xl mx-auto">
        <Reveal variants={fadeUp} delay={0.2}>
          {activeTab === "coverflow" ? (
            <TreatmentCoverflow />
          ) : (
            <TreatmentAccordion />
          )}
        </Reveal>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}
