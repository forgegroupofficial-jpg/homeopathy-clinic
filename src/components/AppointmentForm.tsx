"use me";
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { fadeUp, luxuryEase } from "@/lib/motion";

export const AppointmentForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    preferredDate: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      preferredDate: "",
      message: "",
    });
    setIsSubmitted(false);
  };

  return (
    <div className="relative bg-[#F7F4EE] border border-[#1C201D]/10 rounded-2xl p-6 sm:p-10 shadow-[0_15px_40px_rgba(0,0,0,0.03)]">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -15, transition: { duration: 0.4 } }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <h3 className="font-serif text-2xl text-[#1C201D] mb-1">
                Request Consultation
              </h3>
              <p className="text-xs text-[#6B726B] font-light">
                Please complete the details below. Our practice team will respond within 24 hours.
              </p>
            </div>

            {/* Full Name */}
            <div className="space-y-2">
              <label
                htmlFor="fullName"
                className="text-xs uppercase tracking-wider text-[#1C201D] font-medium block"
              >
                Full Name *
              </label>
              <input
                type="text"
                id="fullName"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="e.g. Lady Clara Seymour"
                className="w-full px-4 py-3 rounded-xl bg-[#FBF9F5] border border-[#1C201D]/15 text-sm text-[#1C201D] focus:outline-none focus:border-[#5C6B57] focus:ring-1 focus:ring-[#5C6B57] transition-all placeholder:text-[#6B726B]/50"
              />
            </div>

            {/* Grid for Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="text-xs uppercase tracking-wider text-[#1C201D] font-medium block"
                >
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+44 7000 000000"
                  className="w-full px-4 py-3 rounded-xl bg-[#FBF9F5] border border-[#1C201D]/15 text-sm text-[#1C201D] focus:outline-none focus:border-[#5C6B57] focus:ring-1 focus:ring-[#5C6B57] transition-all placeholder:text-[#6B726B]/50"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-xs uppercase tracking-wider text-[#1C201D] font-medium block"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#FBF9F5] border border-[#1C201D]/15 text-sm text-[#1C201D] focus:outline-none focus:border-[#5C6B57] focus:ring-1 focus:ring-[#5C6B57] transition-all placeholder:text-[#6B726B]/50"
                />
              </div>
            </div>

            {/* Preferred Date */}
            <div className="space-y-2">
              <label
                htmlFor="preferredDate"
                className="text-xs uppercase tracking-wider text-[#1C201D] font-medium block"
              >
                Preferred Date
              </label>
              <input
                type="date"
                id="preferredDate"
                value={formData.preferredDate}
                onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FBF9F5] border border-[#1C201D]/15 text-sm text-[#1C201D] focus:outline-none focus:border-[#5C6B57] focus:ring-1 focus:ring-[#5C6B57] transition-all"
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label
                htmlFor="message"
                className="text-xs uppercase tracking-wider text-[#1C201D] font-medium block"
              >
                Primary Health Concern / Notes
              </label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Briefly describe your health goals or specific area of care..."
                className="w-full px-4 py-3 rounded-xl bg-[#FBF9F5] border border-[#1C201D]/15 text-sm text-[#1C201D] focus:outline-none focus:border-[#5C6B57] focus:ring-1 focus:ring-[#5C6B57] transition-all placeholder:text-[#6B726B]/50 resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-3 py-4 px-8 rounded-full bg-[#1C201D] text-[#FBF9F5] text-xs uppercase tracking-widest hover:bg-[#343D37] transition-all disabled:opacity-50"
            >
              <span>{isSubmitting ? "Sending Request..." : "Request Consultation"}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: luxuryEase }}
            className="py-12 px-6 text-center space-y-6"
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-[#5C6B57]/10 flex items-center justify-center text-[#5C6B57]">
              <Check className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-3xl text-[#1C201D]">Thank You.</h3>
              <p className="text-sm text-[#6B726B] font-light max-w-sm mx-auto">
                Your consultation request has been received. Our practice manager will contact you shortly to confirm your appointment.
              </p>
            </div>

            <div className="pt-4">
              <button
                onClick={handleReset}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#1C201D]/20 text-xs uppercase tracking-widest text-[#1C201D] hover:bg-[#1C201D] hover:text-[#FBF9F5] transition-all"
              >
                Back to Website
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
