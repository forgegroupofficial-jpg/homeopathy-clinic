"use me";
"use client";

import React from "react";
import { DOCTOR_CONFIG } from "@/config/doctor";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export const ContactInfo: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Doctor Header */}
      <div>
        <span className="text-xs uppercase tracking-[0.25em] text-[#5C6B57] font-medium block mb-2">
          Private Practice
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#1C201D]">
          {DOCTOR_CONFIG.name}
        </h2>
        <p className="text-xs text-[#6B726B] font-light mt-1">
          {DOCTOR_CONFIG.qualification}
        </p>
      </div>

      <div className="space-y-6 pt-4 border-t border-[#1C201D]/10">
        {/* Address */}
        <div className="flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-[#F7F4EE] border border-[#1C201D]/10 text-[#5C6B57]">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#6B726B]">Clinic Address</p>
            <p className="text-sm font-medium text-[#1C201D] mt-0.5">
              {DOCTOR_CONFIG.clinicName}
            </p>
            <p className="text-xs text-[#6B726B] font-light">
              {DOCTOR_CONFIG.address}
            </p>
          </div>
        </div>

        {/* Telephone */}
        <div className="flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-[#F7F4EE] border border-[#1C201D]/10 text-[#5C6B57]">
            <Phone className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#6B726B]">Telephone</p>
            <a
              href={`tel:${DOCTOR_CONFIG.phone.replace(/[^0-9+]/g, "")}`}
              className="text-sm font-medium text-[#1C201D] hover:text-[#5C6B57] transition-colors block mt-0.5"
            >
              {DOCTOR_CONFIG.phone}
            </a>
          </div>
        </div>

        {/* WhatsApp */}
        <div className="flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-[#F7F4EE] border border-[#1C201D]/10 text-[#5C6B57]">
            <MessageCircle className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#6B726B]">Direct WhatsApp</p>
            <a
              href={`https://wa.me/${DOCTOR_CONFIG.whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#1C201D] hover:text-[#5C6B57] transition-colors block mt-0.5"
            >
              {DOCTOR_CONFIG.whatsapp}
            </a>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-[#F7F4EE] border border-[#1C201D]/10 text-[#5C6B57]">
            <Mail className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#6B726B]">Email Enquiries</p>
            <a
              href={`mailto:${DOCTOR_CONFIG.email}`}
              className="text-sm font-medium text-[#1C201D] hover:text-[#5C6B57] transition-colors block mt-0.5"
            >
              {DOCTOR_CONFIG.email}
            </a>
          </div>
        </div>

        {/* Hours */}
        <div className="flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-[#F7F4EE] border border-[#1C201D]/10 text-[#5C6B57]">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#6B726B]">Practice Hours</p>
            <p className="text-sm text-[#1C201D] font-light mt-0.5">
              {DOCTOR_CONFIG.openingHours}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
