"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Terminal, Layers } from "lucide-react";

const PROJECTS = [
  {
    id: "ai-command",
    category: "AI AGENCY · AUTONOMOUS OPS",
    title: "Aether Multi-Agent Command",
    description:
      "Enterprise AI orchestration platform coordinating autonomous research, sales intelligence, and document workflows with real-time observability.",
    metrics: "10× faster ops · 99.94% uptime",
    stack: ["Next.js", "LLM Agents", "Vector RAG", "Edge API"],
    icon: Sparkles,
    visualType: "neural" as const,
  },
  {
    id: "webapp-os",
    category: "WEB APP STUDIO · FINTECH OS",
    title: "Obsidian Treasury & Analytics",
    description:
      "Real-time multi-currency financial cockpit with sub-100ms streaming ledgers, glassmorphic spatial panels, and automated risk telemetry.",
    metrics: "$240M+ tracked · <60ms latency",
    stack: ["TypeScript", "React 19", "WebSockets", "Tailwind"],
    icon: Terminal,
    visualType: "spatial" as const,
  },
  {
    id: "design-system",
    category: "DESIGN SYSTEM · BRAND HQ",
    title: "Vanguard Monolith System",
    description:
      "Complete dark-luxury design language, 120+ interactive motion tokens, and accessible component architecture unifying 6 flagship SaaS products.",
    metrics: "3× dev velocity · 120+ tokens",
    stack: ["Figma Tokens", "Framer Motion", "Storybook", "Design Ops"],
    icon: Layers,
    visualType: "monolith" as const,
  },
];

function ProjectVisual({ type }: { type: "neural" | "spatial" | "monolith" }) {
  if (type === "neural") {
    return (
      <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-[#060B14] border border-white/10">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 68% 32%, rgba(125,211,252,0.22), transparent 60%)",
          }}
        />
        <svg viewBox="0 0 400 220" className="w-full h-full" fill="none">
          <g stroke="#7DD3FC" strokeOpacity="0.45" strokeWidth="1">
            <line x1="70" y1="110" x2="175" y2="62" />
            <line x1="70" y1="110" x2="175" y2="158" />
            <line x1="175" y1="62" x2="310" y2="85" />
            <line x1="175" y1="158" x2="310" y2="85" />
            <line x1="175" y1="62" x2="320" y2="155" />
            <line x1="175" y1="158" x2="320" y2="155" />
          </g>
          {[
            [70, 110, 18],
            [175, 62, 14],
            [175, 158, 14],
            [310, 85, 22],
            [320, 155, 12],
          ].map(([cx, cy, r], i) => (
            <g key={i}>
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="rgba(15,23,42,0.85)"
                stroke="#BAE6FD"
                strokeOpacity="0.6"
              />
              <circle cx={cx} cy={cy} r={3.5} fill="#E0F2FE" />
            </g>
          ))}
        </svg>
        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/50 border border-white/10 text-[10px] tracking-[0.2em] text-sky-200 uppercase">
          NEURAL PIPELINE LIVE
        </div>
      </div>
    );
  }

  if (type === "spatial") {
    return (
      <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-[#060B14] border border-white/10 flex items-center justify-center">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 35% 70%, rgba(125,211,252,0.18), transparent 60%)",
          }}
        />
        {/* Layered isometric glass cards */}
        <div className="relative w-56 h-32">
          <div className="absolute inset-0 translate-x-5 -translate-y-4 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-sm" />
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#0F1B31]/90 to-[#05080F]/95 border border-sky-300/25 shadow-[0_20px_50px_rgba(0,0,0,0.7)] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="w-8 h-1.5 rounded-full bg-sky-300/70" />
              <span className="text-[10px] font-mono text-slate-400">58ms</span>
            </div>
            <div className="flex items-end gap-1.5 h-12">
              {[35, 55, 42, 72, 64, 92, 84, 100].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-sky-400/20 to-sky-200/80"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-[#060B14] border border-white/10 flex items-center justify-center">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 25%, rgba(224,242,254,0.16), transparent 60%)",
        }}
      />
      {/* Architectural monolith grid */}
      <div className="grid grid-cols-3 gap-3 w-52">
        <div className="h-24 rounded-xl bg-gradient-to-b from-white/15 to-white/[0.02] border border-white/20 shadow-[0_0_25px_rgba(125,211,252,0.15)]" />
        <div className="h-24 translate-y-4 rounded-xl bg-gradient-to-b from-sky-300/25 to-slate-900/60 border border-sky-300/35" />
        <div className="h-24 rounded-xl bg-gradient-to-b from-white/10 to-white/[0.02] border border-white/15" />
      </div>
    </div>
  );
}

export function SelectedWorkSection() {
  return (
    <section
      id="work"
      className="relative py-24 sm:py-32 px-5 sm:px-10 bg-[#04060A] border-t border-white/[0.06]"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-[12px] tracking-[0.22em] text-sky-300/85 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-300" />
              <span>Selected Systems &amp; Work</span>
            </div>
            <h2 className="text-[34px] sm:text-[48px] font-normal tracking-[-0.03em] leading-[1.08] text-white">
              Flagship Digital Architecture.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-slate-400 max-w-md leading-relaxed">
            Every engagement combines obsidian-grade visual craft with resilient
            engineering and measurable AI leverage.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.1 }}
                className="group relative rounded-[26px] p-5 sm:p-6 bg-white/[0.02] border border-white/10 hover:border-sky-300/35 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Hover top-edge subtle glow */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div>
                  <ProjectVisual type={project.visualType} />

                  <div className="mt-6 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-medium tracking-[0.22em] text-sky-300/80 uppercase">
                      {project.category}
                    </span>
                    <Icon className="w-4 h-4 text-slate-500 group-hover:text-sky-300 transition-colors" />
                  </div>

                  <h3 className="mt-2.5 text-xl sm:text-2xl font-medium tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full text-[11px] text-slate-300 bg-white/[0.04] border border-white/[0.08]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-200">
                      {project.metrics}
                    </span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-sky-300 hover:text-white transition-colors font-medium"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
