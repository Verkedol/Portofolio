"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

const PILLARS = [
  { value: "HQ", label: "Design & Engineering" },
  { value: "AI-First", label: "Autonomous Workflows" },
  { value: "Global", label: "Worldwide Delivery" },
];

export function FounderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.15, 0.9]);

  return (
    <section
      id="founder"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-5 sm:px-10 bg-[#04060A] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Ambient studio moonlight behind founder portrait */}
      <motion.div
        aria-hidden="true"
        style={{ scale: glowScale }}
        className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-3xl opacity-30 pointer-events-none"
        initial={false}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(125,211,252,0.34) 0%, rgba(11,20,36,0.12) 60%, transparent 80%)",
          }}
        />
      </motion.div>

      <div className="relative z-10 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Executive Monochrome Founder Portrait with Scroll 3D Depth */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-[420px] rounded-[28px] overflow-hidden border border-white/12 bg-[#070B12] shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
            {/* Rim-light accent */}
            <div
              className="absolute inset-0 pointer-events-none z-10 rounded-[28px]"
              style={{
                boxShadow:
                  "inset 0 1px 20px rgba(224,242,254,0.16), inset 1px 0 16px rgba(125,211,252,0.18)",
              }}
            />

            <img
              src="/images/founder-portrait.jpg"
              alt="Yusup Suryadi — Founder of DivergixStudio"
              className="w-full h-[500px] sm:h-[560px] object-cover object-top"
            />

            {/* Seamless obsidian bottom fade + floating Founder badge */}
            <div
              className="absolute inset-x-0 bottom-0 h-44 z-10"
              style={{
                background:
                  "linear-gradient(to top, #04060A 14%, rgba(4,6,10,0.72) 55%, transparent 100%)",
              }}
            />
            <div className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs tracking-[0.22em] text-sky-300/90 uppercase">
                  Founder &amp; Principal Architect
                </p>
                <p className="text-lg font-medium text-white mt-0.5">
                  Yusup Suryadi
                </p>
              </div>
              <span className="glass-pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] text-slate-200 whitespace-nowrap shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                <span>Verified HQ</span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right: Leadership Philosophy & Studio Manifesto */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="lg:col-span-7 space-y-7"
        >
          <div className="inline-flex items-center gap-2 text-[12px] tracking-[0.22em] text-sky-300/85 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-300" />
            <span>Studio Leadership</span>
          </div>

          <h2 className="text-[34px] sm:text-[48px] lg:text-[54px] font-normal tracking-[-0.03em] leading-[1.06] text-white">
            Precision Design Meets Autonomous Intelligence.
          </h2>

          <p className="text-base sm:text-[17px] leading-[1.72] text-slate-300 max-w-2xl">
            Founded by <span className="text-white font-medium">Yusup Suryadi</span>,
            DivergixStudio was built on a clear conviction: the next wave of
            category-defining brands will not choose between luxury design and
            autonomous AI engineering—they will fuse both from day one.
          </p>

          <p className="text-sm sm:text-[15px] leading-[1.72] text-slate-400 max-w-2xl">
            Operating as a focused executive studio, we partner directly with
            ambitious founders and leadership teams to architect flagship web
            applications, bespoke brand interfaces, and autonomous AI systems
            built to outperform the market.
          </p>

          {/* 3 Clean Pillars */}
          <div className="grid grid-cols-3 gap-4 pt-3 border-t border-white/10">
            {PILLARS.map((item) => (
              <div key={item.label} className="pt-4">
                <p className="text-xl sm:text-2xl font-medium text-white tracking-tight">
                  {item.value}
                </p>
                <p className="text-xs sm:text-[13px] text-slate-400 mt-1">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="https://wa.me/6283177037431?text=Hi%20Yusup%2C%20I%27d%20like%20to%20discuss%20a%20project%20with%20DivergixStudio."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-metallic inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold tracking-tight"
            >
              <span>Connect With Yusup</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com/yusup.suryadi2710"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill inline-flex items-center gap-2 px-5 py-3 rounded-full text-[13px] font-medium text-slate-200 hover:text-white hover:border-sky-300/35 transition-all"
            >
              <span>@yusup.suryadi2710</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-sky-300" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
