"use me";
"use client";

import React from "react";
import { Reveal } from "@/components/Reveal";
import { ContactInfo } from "@/components/ContactInfo";
import { AppointmentForm } from "@/components/AppointmentForm";
import { Map } from "@/components/Map";
import { fadeUp, slideLeft, slideRight } from "@/lib/motion";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 space-y-20">
      {/* Contact Hero */}
      <section className="px-4 sm:px-8 max-w-7xl mx-auto space-y-4">
        <Reveal variants={slideRight}>
          <span className="text-xs uppercase tracking-[0.25em] text-[#5C6B57] font-medium block">
            Enquiries & Appointments
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#1C201D] leading-tight">
            Let's Connect.
          </h1>
        </Reveal>

        <Reveal variants={fadeUp} delay={0.1}>
          <p className="text-base sm:text-lg text-[#6B726B] font-light max-w-xl leading-relaxed">
            We welcome direct enquiries for private consultations in Mayfair or online worldwide.
          </p>
        </Reveal>
      </section>

      {/* Split Layout: Left Info, Right Form */}
      <section className="px-4 sm:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5 space-y-12">
          <Reveal variants={slideRight} delay={0.2}>
            <ContactInfo />
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal variants={slideLeft} delay={0.2}>
            <AppointmentForm />
          </Reveal>
        </div>
      </section>

      {/* Location Map Section */}
      <section className="px-4 sm:px-8 max-w-7xl mx-auto">
        <Reveal variants={fadeUp} delay={0.3}>
          <Map />
        </Reveal>
      </section>
    </div>
  );
}
