"use me";
"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export const ScrollBackground: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const { scrollYProgress } = useScroll();

  // Smooth scroll progress with spring physics
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    restDelta: 0.001,
  });

  // Continuous background color transform across scroll checkpoints
  const backgroundColor = useTransform(
    smoothProgress,
    [0, 0.22, 0.45, 0.7, 0.9],
    ["#FBF9F5", "#F7F4EE", "#F2EDE4", "#E9ECE6", "#19201C"]
  );

  // Decorative element background motion layers
  const shape1Y = useTransform(smoothProgress, [0, 1], ["0%", "30%"]);
  const shape2Y = useTransform(smoothProgress, [0, 1], ["0%", "-20%"]);
  const shape1Opacity = useTransform(
    smoothProgress,
    [0, 0.3, 0.75, 0.9],
    [0.4, 0.6, 0.3, 0.05]
  );

  return (
    <motion.div
      style={{ backgroundColor: reducedMotion ? "#FBF9F5" : backgroundColor }}
      className="relative min-h-screen transition-colors duration-500 selection:bg-[#5C6B57] selection:text-white"
    >
      {/* Decorative ambient background shapes (Layer 2) */}
      {!reducedMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <motion.div
            style={{ y: shape1Y, opacity: shape1Opacity }}
            className="absolute -top-[10%] right-[-5%] w-[500px] h-[500px] md:w-[800px] md:h-[800px] rounded-full bg-gradient-to-br from-[#E2E7DF]/40 to-[#D5DDD1]/20 blur-[100px]"
          />
          <motion.div
            style={{ y: shape2Y, opacity: shape1Opacity }}
            className="absolute top-[40%] left-[-10%] w-[450px] h-[450px] md:w-[700px] md:h-[700px] rounded-full bg-gradient-to-tr from-[#ECE6D9]/50 to-[#E4DDD0]/30 blur-[120px]"
          />
        </div>
      )}

      {/* Main Content (Layer 4) */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
