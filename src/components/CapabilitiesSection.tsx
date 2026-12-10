"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Cpu, Layers, Globe, ArrowUpRight } from "lucide-react";
import { DivergixMark } from "./DivergixLogo";

const CAPABILITIES = [
  {
    icon: Globe,
    title: "Web App Engineering",
    desc: "Flagship Next.js, SaaS platforms, real-time dashboards, and high-throughput APIs engineered with sub-second edge performance.",
    tag: "NEXT.JS · EDGE · TYPESCRIPT",
  },
  {
    icon: Cpu,
    title: "AI Agency & Autonomous Systems",
    desc: "Production multi-agent workflows, custom LLM integrations, voice/vision pipelines, and intelligent enterprise automation.",
    tag: "AI AGENTS · RAG · WORKFLOWS",
  },
  {
    icon: Layers,
    title: "Luxury Design Systems",
    desc: "Editorial brand identities, interactive motion choreography, and scalable component libraries crafted for category leaders.",
    tag: "DESIGN OPS · MOTION · 3D UI",
  },
];

export function CapabilitiesSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ x: 68, y: 36, active: false });
  const [showSpecs, setShowSpecs] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y, active: true });
  };

  return (
    <section
      id="capabilities"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden py-24 sm:py-28 px-5 sm:px-10 bg-[#04060A]"
    >
      {/* Subtle deep midnight-navy studio ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 50%, rgba(15, 29, 52, 0.55) 0%, rgba(4, 6, 10, 0.96) 72%, #04060A 100%)",
        }}
      />

      {/* Oversized Edge-to-Edge Ultra-Low-Opacity DIVERGIXSTUDIO Watermark (Financial Suite signature) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none select-none"
      >
        <span className="text-[14vw] font-bold tracking-[-0.04em] uppercase text-white/[0.032] whitespace-nowrap leading-none">
          DIVERGIXSTUDIO
        </span>
      </div>

      {/* Top Row: Upper-Left Diagonal Headline + Top-Right "+ More" Utility Pill */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto flex items-start justify-between gap-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-[38px] sm:text-[54px] lg:text-[66px] font-normal tracking-[-0.035em] leading-[1.04] text-white"
        >
          Engineered Fast
        </motion.h2>

        <button
          onClick={() => setShowSpecs((v) => !v)}
          className="glass-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium text-slate-200 hover:text-white hover:border-sky-300/35 transition-all cursor-pointer shrink-0"
        >
          {showSpecs ? (
            <Minus className="w-3.5 h-3.5 text-sky-300" />
          ) : (
            <Plus className="w-3.5 h-3.5 text-sky-300" />
          )}
          <span>{showSpecs ? "Hide Specs" : "More"}</span>
        </button>
      </div>

      {/* Centerpiece: Tilted Horizontal Matte Dark-Navy Metal Studio Card with Cursor-Reactive Cyan Wireframe */}
      <div className="relative z-10 my-14 sm:my-16 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: -18 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -14 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Soft ice-blue rim glow on bottom-left corner (Financial Suite signature) */}
          <div
            className="absolute -bottom-8 -left-10 w-64 h-44 rounded-full blur-3xl pointer-events-none transition-opacity duration-500"
            style={{
              opacity: cursor.active ? 0.65 : 0.42,
              background:
                "radial-gradient(circle, rgba(125,211,252,0.5) 0%, rgba(56,118,184,0.12) 60%, transparent 80%)",
            }}
          />

          {/* Matte Metal Card */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setCursor((c) => ({ ...c, active: false }))}
            className="relative w-[320px] sm:w-[480px] md:w-[540px] h-[205px] sm:h-[295px] md:h-[325px] rounded-[24px] overflow-hidden cursor-crosshair select-none"
            style={{
              background:
                "linear-gradient(135deg, #0D1729 0%, #070C16 48%, #04070D 100%)",
              boxShadow:
                "inset 0 0 0 1px rgba(255,255,255,0.12), inset 0 1px 18px rgba(186,230,253,0.1), 0 40px 100px rgba(0,0,0,0.85)",
            }}
          >
            {/* Subtle brushed metal diagonal texture */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                background:
                  "repeating-linear-gradient(125deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 5px)",
              }}
            />

            {/* Cursor-Reactive Glowing Cyan Geometric Wireframe / Polygonal Mesh */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{
                opacity: cursor.active ? 1 : 0.55,
                maskImage: `radial-gradient(230px circle at ${cursor.x}% ${cursor.y}%, black 0%, rgba(0,0,0,0.45) 45%, transparent 78%)`,
                WebkitMaskImage: `radial-gradient(230px circle at ${cursor.x}% ${cursor.y}%, black 0%, rgba(0,0,0,0.45) 45%, transparent 78%)`,
              }}
            >
              <svg
                viewBox="0 0 540 325"
                className="w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g stroke="#7DD3FC" strokeWidth="1" strokeOpacity="0.9">
                  {/* Polygonal neural wireframe lattice */}
                  <polygon points="270,15 390,72 340,168 215,135" fill="rgba(125,211,252,0.05)" />
                  <polygon points="390,72 525,35 495,180 340,168" fill="rgba(125,211,252,0.04)" />
                  <polygon points="340,168 495,180 435,295 275,260" fill="rgba(125,211,252,0.05)" />
                  <polygon points="215,135 340,168 275,260 125,240" fill="rgba(125,211,252,0.03)" />
                  <polygon points="70,45 270,15 215,135 55,155" />
                  <polygon points="55,155 215,135 125,240 20,285" />
                  <line x1="270" y1="15" x2="340" y2="168" stroke="#E0F2FE" strokeWidth="1.2" />
                  <line x1="390" y1="72" x2="215" y2="135" stroke="#E0F2FE" strokeWidth="1.1" />
                  <line x1="495" y1="180" x2="275" y2="260" stroke="#7DD3FC" />
                  <line x1="215" y1="135" x2="275" y2="260" stroke="#E0F2FE" />
                </g>
                {/* Glowing vertex nodes */}
                {[
                  [270, 15],
                  [390, 72],
                  [340, 168],
                  [215, 135],
                  [495, 180],
                  [275, 260],
                  [125, 240],
                ].map(([cx, cy], i) => (
                  <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r="3"
                    fill="#E0F2FE"
                    style={{ filter: "drop-shadow(0 0 6px #7DD3FC)" }}
                  />
                ))}
              </svg>
            </div>

            {/* Soft spotlight glow following cursor */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{
                opacity: cursor.active ? 0.85 : 0.35,
                background: `radial-gradient(210px circle at ${cursor.x}% ${cursor.y}%, rgba(125, 211, 252, 0.22), transparent 70%)`,
              }}
            />

            {/* Bottom-left luminous cyan edge accent */}
            <div
              className="absolute inset-0 rounded-[24px] pointer-events-none"
              style={{
                boxShadow:
                  "inset 2px -2px 16px rgba(125,211,252,0.38), inset -1px 1px 10px rgba(255,255,255,0.08)",
              }}
            />

            {/* Card Content: Top-Right Etched Silver Logo + Wordmark */}
            <div className="absolute top-6 right-7 flex items-center gap-2.5">
              <DivergixMark className="w-5 h-5 opacity-90" />
              <span className="text-[12px] sm:text-[13px] font-semibold tracking-[0.24em] text-slate-200 uppercase">
                DIVERGIXSTUDIO
              </span>
            </div>

            {/* Card Content: Metallic Silver EMV/AI Core Chip on Left */}
            <div className="absolute top-1/2 -translate-y-1/2 left-8 sm:left-10 w-12 sm:w-14 h-9 sm:h-11 rounded-lg border border-white/30 bg-gradient-to-br from-slate-200 via-slate-400 to-slate-600 shadow-[0_4px_16px_rgba(0,0,0,0.6)] grid grid-cols-3 grid-rows-3 overflow-hidden opacity-90">
              <div className="border-r border-b border-slate-800/50" />
              <div className="border-r border-b border-slate-800/50" />
              <div className="border-b border-slate-800/50" />
              <div className="border-r border-b border-slate-800/50" />
              <div className="border-r border-b border-slate-800/50 bg-slate-200/60" />
              <div className="border-b border-slate-800/50" />
              <div className="border-r border-slate-800/50" />
              <div className="border-r border-slate-800/50" />
              <div />
            </div>

            {/* Card Content: Bottom Left & Right Etched Metadata */}
            <div className="absolute bottom-6 left-8 sm:left-10 right-7 flex items-end justify-between">
              <div>
                <p className="text-[9px] sm:text-[10px] tracking-[0.26em] text-sky-300/75 uppercase">
                  AUTONOMOUS STUDIO PASS
                </p>
                <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.18em] text-slate-300 mt-1">
                  WEB APP · AI · DESIGN HQ
                </p>
              </div>
              <span className="text-[10px] tracking-[0.22em] text-slate-500 uppercase">
                HQ // 01
              </span>
            </div>
          </div>
        </motion.div>

        <p className="mt-16 sm:mt-20 text-[12px] tracking-[0.2em] uppercase text-slate-500">
          Hover over the monolith card to inspect neural wireframe
        </p>
      </div>

      {/* Expandable Capability Specs Drawer */}
      <AnimatePresence>
        {showSpecs && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="relative z-10 max-w-[1400px] w-full mx-auto overflow-hidden mb-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 pb-4">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="rounded-2xl p-6 bg-white/[0.025] border border-white/10 hover:border-sky-300/30 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-300/20 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-sky-300" />
                    </div>
                    <p className="text-[10px] tracking-[0.22em] text-sky-300/80 uppercase mb-2">
                      {cap.tag}
                    </p>
                    <h3 className="text-lg font-medium text-white mb-2">
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-400">
                      {cap.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Row: Left Copy + Metallic CTA, Right Diagonal Split Headline */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
          <p className="text-[14px] sm:text-[15px] leading-[1.68] text-slate-400 max-w-md">
            Launch production web apps, bespoke design systems, and autonomous
            AI agents in weeks—with zero bloat, obsessive visual polish, and
            architecture ready for global scale.
          </p>
          <a
            href="#contact"
            className="btn-metallic inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold tracking-tight"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="lg:col-span-7 lg:text-right order-1 lg:order-2">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="text-[38px] sm:text-[54px] lg:text-[66px] font-normal tracking-[-0.035em] leading-[1.04] text-white"
          >
            Built to Scale
          </motion.h2>
        </div>
      </div>
    </section>
  );
}
