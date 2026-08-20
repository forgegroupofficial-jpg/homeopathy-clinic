"use me";
"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, Calendar } from "lucide-react";
import { DOCTOR_CONFIG } from "@/config/doctor";

export const MobileBottomBar: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-3 bg-[#F7F4EE]/90 backdrop-blur-lg border-t border-[#1C201D]/10 shadow-[0_-5px_20px_rgba(0,0,0,0.04)]">
      <div className="grid grid-cols-3 gap-2 text-center">
        <a
          href={`tel:${DOCTOR_CONFIG.phone.replace(/[^0-9+]/g, "")}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#FBF9F5] border border-[#1C201D]/08 text-[#1C201D] hover:bg-[#EAEFE8] transition-colors"
        >
          <Phone className="w-4 h-4 text-[#5C6B57] mb-1" />
          <span className="text-[10px] font-medium uppercase tracking-wider">Call</span>
        </a>

        <a
          href={`https://wa.me/${DOCTOR_CONFIG.whatsapp.replace(/[^0-9]/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#FBF9F5] border border-[#1C201D]/08 text-[#1C201D] hover:bg-[#EAEFE8] transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#5C6B57] mb-1" />
          <span className="text-[10px] font-medium uppercase tracking-wider">WhatsApp</span>
        </a>

        <Link
          href="/contact"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#1C201D] text-[#FBF9F5] hover:bg-[#343D37] transition-colors shadow-sm"
        >
          <Calendar className="w-4 h-4 text-[#FBF9F5] mb-1" />
          <span className="text-[10px] font-medium uppercase tracking-wider">Book</span>
        </Link>
      </div>
    </div>
  );
};
