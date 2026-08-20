"use me";
"use client";

import React from "react";
import { motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = "",
  delay = 0,
  as = "h2",
}) => {
  const Component = motion[as];
  const lines = text.split("\n");

  const container = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: delay,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: luxuryEase },
    },
  };

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={container}
      className={className}
    >
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-1">
          <motion.span variants={item} className="block">
            {line}
          </motion.span>
        </span>
      ))}
    </Component>
  );
};
