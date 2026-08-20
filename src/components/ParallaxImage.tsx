"use me";
"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  parallaxSpeed?: number; // percentage movement, e.g. 8 for 8%
  priority?: boolean;
}

export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  className = "",
  containerClassName = "",
  parallaxSpeed = 8,
  priority = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${parallaxSpeed / 2}%`, `${parallaxSpeed / 2}%`]
  );

  const y = useSpring(rawY, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${containerClassName}`}
    >
      <motion.div style={{ y }} className="relative w-full h-full scale-[1.08]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
          className={`object-cover object-center ${className}`}
        />
      </motion.div>
    </div>
  );
};
