"use me";
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { DOCTOR_CONFIG } from "@/config/doctor";
import { Menu, X, ArrowUpRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/treatments", label: "Treatments" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 sm:py-6 transition-all duration-500 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Doctor Name / Brand */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto"
          >
            <Link
              href="/"
              className="group flex flex-col focus:outline-none focus-visible:ring-1 focus-visible:ring-[#5C6B57]"
            >
              <span className="font-serif text-lg sm:text-xl tracking-tight text-[#1C201D] font-medium group-hover:text-[#5C6B57] transition-colors">
                {DOCTOR_CONFIG.name.toUpperCase()}
              </span>
              <span className="text-[10px] tracking-[0.2em] text-[#6B726B] uppercase -mt-0.5">
                Homeopathy & Integrative Care
              </span>
            </Link>
          </motion.div>

          {/* Floating Pill Menu - Desktop */}
          <motion.nav
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`hidden md:flex items-center space-x-1 px-4 py-2 rounded-full pointer-events-auto transition-all duration-500 ${
              isScrolled
                ? "bg-[#F7F4EE]/85 backdrop-blur-md border border-[#1C201D]/10 shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
                : "bg-transparent border border-transparent"
            }`}
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-1.5 text-xs tracking-wider uppercase transition-colors duration-300 ${
                    isActive
                      ? "text-[#1C201D] font-medium"
                      : "text-[#6B726B] hover:text-[#1C201D]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-4 right-4 h-[1px] bg-[#5C6B57]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </motion.nav>

          {/* Desktop Right CTA */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block pointer-events-auto"
          >
            <Link
              href="/contact"
              className={`inline-flex items-center gap-2 text-xs tracking-wider uppercase px-5 py-2.5 rounded-full transition-all duration-300 border ${
                isScrolled
                  ? "bg-[#1C201D] text-[#FBF9F5] border-[#1C201D] hover:bg-[#343D37]"
                  : "bg-[#1C201D]/90 text-[#FBF9F5] border-[#1C201D] hover:bg-[#1C201D]"
              }`}
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden pointer-events-auto p-2.5 rounded-full bg-[#F7F4EE]/90 border border-[#1C201D]/10 backdrop-blur-md text-[#1C201D]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#1C201D]/40 backdrop-blur-sm md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#F7F4EE] border-b border-[#1C201D]/10 pt-24 pb-8 px-6 space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
              <nav className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-2xl text-[#1C201D] hover:text-[#5C6B57] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="pt-4 border-t border-[#1C201D]/10">
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#1C201D] text-[#FBF9F5] text-xs uppercase tracking-widest rounded-full"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
