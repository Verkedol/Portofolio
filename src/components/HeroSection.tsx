"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, ArrowUpRight, Sparkles, X } from "lucide-react";
import { HeroAtmosphere } from "./HeroAtmosphere";
import { DivergixMark } from "./DivergixLogo";

export function HeroSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 50, y: 30, active: false });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [processOpen, setProcessOpen] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMouse({ x, y, active: true });
    setTilt({
      rotateX: ((y - 50) / 50) * -8,
      rotateY: ((x - 50) / 50) * 10,
    });
  };

  const handleMouseLeave = () => {
    setMouse((m) => ({ ...m, active: false }));
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      id="studio"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden pt-28 pb-12 px-5 sm:px-10"
    >
      <HeroAtmosphere />

      {/* Centerpiece: Upright Translucent Crystal/Glass Monolith Card */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative [perspective:1200px]"
        >
          {/* Ambient ice-blue aura behind monolith */}
          <div
            className="absolute -inset-10 rounded-[40px] blur-3xl transition-opacity duration-500 pointer-events-none"
            style={{
              opacity: mouse.active ? 0.72 : 0.42,
              background:
                "radial-gradient(circle at 50% 45%, rgba(125,211,252,0.34), rgba(56,118,184,0.12) 55%, transparent 75%)",
            }}
          />

          {/* Interactive Crystal Card */}
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
            }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
            className="relative w-[235px] sm:w-[270px] h-[365px] sm:h-[420px] rounded-[24px] overflow-hidden cursor-pointer select-none"
            style={{
              background:
                "linear-gradient(155deg, rgba(255,255,255,0.14) 0%, rgba(125,211,252,0.06) 28%, rgba(11,20,36,0.34) 68%, rgba(4,6,10,0.58) 100%)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              boxShadow:
                "inset 0 0 0 1px rgba(224,242,254,0.32), inset 0 1px 24px rgba(255,255,255,0.16), 0 30px 90px rgba(0,0,0,0.65), 0 0 42px rgba(125,211,252,0.18)",
            }}
          >
            {/* Cursor-reactive luminous ice-blue rim light */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{
                opacity: mouse.active ? 1 : 0.55,
                background: `radial-gradient(240px circle at ${mouse.x}% ${mouse.y}%, rgba(224, 242, 254, 0.42), rgba(125, 211, 252, 0.14) 42%, transparent 72%)`,
              }}
            />

            {/* Illuminated crystalline left & top edge sheen */}
            <div
              className="absolute inset-0 rounded-[24px] pointer-events-none"
              style={{
                boxShadow:
                  "inset 2px 0 14px rgba(224,242,254,0.45), inset 0 2px 10px rgba(255,255,255,0.35), inset -1px -1px 12px rgba(125,211,252,0.15)",
              }}
            />

            {/* Subtle internal geometric refraction lines */}
            <svg
              viewBox="0 0 270 420"
              className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
              fill="none"
            >
              <line x1="0" y1="140" x2="270" y2="80" stroke="#E0F2FE" strokeWidth="0.6" strokeOpacity="0.4" />
              <line x1="0" y1="310" x2="270" y2="250" stroke="#7DD3FC" strokeWidth="0.6" strokeOpacity="0.35" />
              <circle cx="135" cy="210" r="90" stroke="#BAE6FD" strokeWidth="0.5" strokeOpacity="0.22" />
            </svg>

            {/* Top-Center Brushed Metallic Silver AI Chip */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 w-11 h-9 rounded-lg border border-white/40 bg-gradient-to-br from-slate-100 via-slate-300 to-slate-500 shadow-[0_2px_12px_rgba(0,0,0,0.35)] flex items-center justify-center overflow-hidden">
              <div className="w-full h-full grid grid-cols-3 grid-rows-3 opacity-55">
                <div className="border-r border-b border-slate-700/60" />
                <div className="border-r border-b border-slate-700/60" />
                <div className="border-b border-slate-700/60" />
                <div className="border-r border-b border-slate-700/60" />
                <div className="border-r border-b border-slate-700/60 bg-slate-200/70" />
                <div className="border-b border-slate-700/60" />
                <div className="border-r border-slate-700/60" />
                <div className="border-r border-slate-700/60" />
                <div />
              </div>
            </div>

            {/* Vertical DIVERGIXSTUDIO Branding (Top-Left, Financial Suite signature) */}
            <div className="absolute top-9 left-5 origin-top-left">
              <span
                className="block text-[11px] font-semibold tracking-[0.3em] text-white/90 uppercase"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                DIVERGIXSTUDIO
              </span>
            </div>

            {/* Center subtle prism emblem */}
            <div className="absolute inset-0 flex items-center justify-center opacity-45">
              <DivergixMark className="w-14 h-14 drop-shadow-[0_0_24px_rgba(125,211,252,0.5)]" />
            </div>

            {/* Bottom-Left Vertical Studio Tier Tag */}
            <div className="absolute bottom-7 left-5">
              <span
                className="block text-[10px] font-medium tracking-[0.26em] text-sky-200/80 uppercase"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                WEB · AI · HQ
              </span>
            </div>

            {/* Bottom-Right Subtle Edition Serial */}
            <div className="absolute bottom-7 right-5 text-right">
              <p className="text-[9px] tracking-[0.24em] text-slate-300/70 uppercase">
                EDITION 2026
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Editorial Grid (Financial Suite exact composition) */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-4">
        {/* Bottom-Left Content Stack */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 text-[13px] font-medium text-slate-300">
            <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#ffffff,0_0_18px_#7dd3fc]" />
            <span>Flagship Web App Studio &amp; AI Agency · 2026</span>
          </div>

          {/* 2-line Display H1 */}
          <h1 className="text-[40px] sm:text-[58px] lg:text-[68px] font-normal tracking-[-0.035em] leading-[1.03] text-white">
            One Studio, Zero
            <br />
            Limits. Built With AI.
          </h1>

          {/* Dual Pill CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <a
              href="#capabilities"
              className="btn-metallic inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold tracking-tight"
            >
              <span>See Capabilities</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              onClick={() => setProcessOpen(true)}
              className="glass-pill inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-[14px] font-medium text-white hover:border-white/25 transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white text-white" />
              <span>How We Build</span>
            </button>
          </div>
        </motion.div>

        {/* Bottom-Right Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="lg:col-span-5 lg:pl-8"
        >
          <p className="text-[14px] sm:text-[15px] leading-[1.65] text-slate-400 max-w-md lg:ml-auto">
            DivergixStudio is a next-generation design studio and AI agency built
            for founders who move fast. We craft bespoke web applications,
            autonomous AI agents, and dark-luxury digital products engineered to
            dominate globally.
          </p>
        </motion.div>
      </div>

      {/* Interactive "How We Build" Process Modal */}
      {processOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={() => setProcessOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl glass-pill p-7 sm:p-8 border border-white/15 bg-[#070C15]/95"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-sky-300">
                <Sparkles className="w-4 h-4" />
                <span>DivergixStudio Architecture</span>
              </div>
              <button
                onClick={() => setProcessOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-2xl font-medium tracking-tight text-white mb-4">
              From Vision to Autonomous Production in Weeks.
            </h3>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <p className="font-semibold text-white mb-1">01 · Brand &amp; Spatial UI Systems</p>
                <p className="text-slate-400">
                  Editorial interfaces, micro-interactions, and high-converting design tokens tailored for flagship launches.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <p className="font-semibold text-white mb-1">02 · Full-Stack Web App Engineering</p>
                <p className="text-slate-400">
                  Next.js, TypeScript, real-time dashboards, and cloud-native infrastructure deployed globally on edge networks.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <p className="font-semibold text-white mb-1">03 · Autonomous AI Workflows &amp; Agents</p>
                <p className="text-slate-400">
                  Custom LLM pipelines, RAG knowledge systems, and multi-agent automations integrated directly into your product.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
