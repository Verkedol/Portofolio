"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 h-[2.5px] origin-left z-[60] bg-gradient-to-r from-sky-400 via-sky-200 to-white shadow-[0_0_14px_rgba(125,211,252,0.85)] pointer-events-none"
    />
  );
}
