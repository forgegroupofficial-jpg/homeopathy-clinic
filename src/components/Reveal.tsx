"use me";
"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { fadeUp, luxuryEase } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
  once?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  variants = fadeUp,
  className = "",
  delay = 0,
  once = true,
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={{
        hidden: variants.hidden,
        visible: {
          ...variants.visible,
          transition: {
            duration: 0.9,
            ease: luxuryEase,
            delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
