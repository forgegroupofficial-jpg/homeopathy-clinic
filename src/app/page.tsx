"use me";
"use client";

import { Hero } from "@/components/Hero";
import { DoctorIntro } from "@/components/DoctorIntro";
import { TrustSection } from "@/components/TrustSection";
import { ApproachSection } from "@/components/ApproachSection";
import { AreasOfCare } from "@/components/AreasOfCare";
import { ConsultationJourney } from "@/components/ConsultationJourney";
import { Testimonial } from "@/components/Testimonial";
import { CTASection } from "@/components/CTASection";

export default function Home() {
  return (
    <article className="space-y-0">
      <Hero />
      <DoctorIntro />
      <TrustSection />
      <ApproachSection />
      <AreasOfCare />
      <ConsultationJourney />
      <Testimonial />
      <CTASection />
    </article>
  );
}
