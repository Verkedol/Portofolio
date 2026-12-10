"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  ArrowUpRight,
  Sparkles,
  X,
  Bot,
  Wand2,
  Share2,
  Palette,
  Activity,
} from "lucide-react";
import { HeroAtmosphere } from "./HeroAtmosphere";
import { DivergixMark } from "./DivergixLogo";

const LIVE_AGENTS = [
  {
    name: "Content Creator Agent",
    status: "Generating 12 Reels & Scripts",
    metric: "Auto-Script · Video · Hooks",
    icon: Wand2,
    progress: 92,
  },
  {
    name: "Social Media Marketing AI",
    status: "Scheduling IG · TikTok · X · LinkedIn",
    metric: "+340% Organic Reach",
    icon: Share2,
    progress: 86,
  },
  {
    name: "Auto-Branding Engine",
    status: "Synthesizing Visual Kit & Copy",
    metric: "100% Brand Consistent",
    icon: Palette,
    progress: 96,
  },
];

export function HeroSection() {
  const panelRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 50, y: 30, active: false });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [processOpen, setProcessOpen] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = panelRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMouse({ x, y, active: true });
    setTilt({
      rotateX: ((y - 50) / 50) * -5,
      rotateY: ((x - 50) / 50) * 6,
    });
  };

  const handleMouseLeave = () => {
    setMouse((m) => ({ ...m, active: false }));
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      id="studio"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden pt-24 pb-9 px-5 sm:px-10"
    >
      <HeroAtmosphere />

      {/* Centerpiece: Floating Translucent Glass Web App & Agentic AI Command Showcase */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-4 sm:py-6">
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[760px] [perspective:1400px]"
        >
          {/* Ambient ice-blue aura behind Web App showcase */}
          <div
            className="absolute -inset-8 rounded-[36px] blur-3xl transition-opacity duration-500 pointer-events-none"
            style={{
              opacity: mouse.active ? 0.65 : 0.38,
              background:
                "radial-gradient(ellipse at 50% 45%, rgba(125,211,252,0.3), rgba(56,118,184,0.12) 55%, transparent 75%)",
            }}
          />

          {/* Interactive Refractive Glass Web App Window */}
          <motion.div
            ref={panelRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
            }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
            className="relative w-full rounded-[24px] overflow-hidden cursor-default select-none"
            style={{
              background:
                "linear-gradient(155deg, rgba(255,255,255,0.11) 0%, rgba(125,211,252,0.05) 26%, rgba(10,17,30,0.62) 64%, rgba(4,6,10,0.82) 100%)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              boxShadow:
                "inset 0 0 0 1px rgba(224,242,254,0.24), inset 0 1px 22px rgba(255,255,255,0.12), 0 32px 95px rgba(0,0,0,0.72), 0 0 42px rgba(125,211,252,0.16)",
            }}
          >
            {/* Cursor-reactive luminous ice-blue rim light */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{
                opacity: mouse.active ? 1 : 0.45,
                background: `radial-gradient(320px circle at ${mouse.x}% ${mouse.y}%, rgba(224, 242, 254, 0.22), rgba(125, 211, 252, 0.08) 45%, transparent 74%)`,
              }}
            />

            {/* Top Web App Window Chrome */}
            <div className="relative z-10 flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-300/70 shadow-[0_0_8px_#7dd3fc]" />
                </div>
                <div className="h-3.5 w-px bg-white/15" />
                <div className="flex items-center gap-2">
                  <DivergixMark className="w-4 h-4" />
                  <span className="text-[11px] font-medium tracking-[0.18em] text-slate-200 uppercase">
                    DIVERGIX AI OS · WORKSPACE
                  </span>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-sky-400/10 border border-sky-300/25 text-[10px] tracking-[0.16em] text-sky-200 uppercase">
                <Activity className="w-3 h-3 text-sky-300" />
                <span>3 Agents Active</span>
              </div>
            </div>

            {/* Inner Web App Content Grid */}
            <div className="relative z-10 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Left Column: Live Autonomous Agent Pipelines */}
              <div className="md:col-span-7 space-y-2.5">
                <p className="text-[10px] tracking-[0.22em] text-slate-400 uppercase mb-1">
                  Autonomous Marketing &amp; Content Pipelines
                </p>
                {LIVE_AGENTS.map((agent) => {
                  const Icon = agent.icon;
                  return (
                    <div
                      key={agent.name}
                      className="rounded-2xl p-3.5 bg-white/[0.035] border border-white/10 hover:border-sky-300/35 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-sky-400/10 border border-sky-300/20 flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4 text-sky-300" />
                          </div>
                          <div>
                            <p className="text-[13px] font-medium text-white leading-tight">
                              {agent.name}
                            </p>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {agent.status}
                            </p>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono text-sky-200/90 whitespace-nowrap">
                          {agent.progress}%
                        </span>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between gap-3">
                        <div className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-sky-100"
                            style={{ width: `${agent.progress}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-slate-400">
                          {agent.metric}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Live Auto-Content & Brand Output Preview */}
              <div className="md:col-span-5 rounded-2xl p-4 bg-[#050912]/75 border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-sky-300 uppercase">
                      <Bot className="w-3.5 h-3.5" />
                      <span>Auto-Brand Output</span>
                    </span>
                    <span className="text-[10px] text-emerald-300/90 font-mono">
                      ● LIVE
                    </span>
                  </div>

                  {/* Mini Content & Branding Preview Card */}
                  <div className="rounded-xl p-3.5 bg-gradient-to-br from-white/[0.06] to-white/[0.01] border border-white/10 space-y-2.5">
                    <div className="flex items-center justify-between text-[10px] text-slate-400">
                      <span>CAMPAIGN #042</span>
                      <span className="text-sky-200">IG · TIKTOK · X</span>
                    </div>
                    <p className="text-xs font-medium text-white leading-snug">
                      &ldquo;Launch 30 days of branded video hooks, carousels,
                      &amp; landing pages—generated automatically.&rdquo;
                    </p>
                    <div className="flex items-center gap-1.5 pt-1">
                      <span className="w-4 h-4 rounded-full bg-[#04060A] border border-white/30" />
                      <span className="w-4 h-4 rounded-full bg-[#0B1424] border border-white/25" />
                      <span className="w-4 h-4 rounded-full bg-sky-300" />
                      <span className="w-4 h-4 rounded-full bg-slate-200" />
                      <span className="ml-auto text-[10px] text-slate-400">
                        Brand Tokens Synced
                      </span>
                    </div>
                  </div>
                </div>

                {/* Live Telemetry Footer inside App Window */}
                <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
                  <div className="rounded-xl p-2.5 bg-white/[0.03] border border-white/[0.06]">
                    <p className="text-[10px] text-slate-400">Assets / Week</p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      120+ Auto
                    </p>
                  </div>
                  <div className="rounded-xl p-2.5 bg-white/[0.03] border border-white/[0.06]">
                    <p className="text-[10px] text-slate-400">Deploy Target</p>
                    <p className="text-sm font-semibold text-sky-200 mt-0.5">
                      Web + Social
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Editorial Grid (Financial Suite exact composition) */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-2">
        {/* Bottom-Left Content Stack */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="lg:col-span-7 space-y-5"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 text-[13px] font-medium text-slate-300">
            <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#ffffff,0_0_18px_#7dd3fc]" />
            <span>Web App Studio &amp; Agentic AI Agency · 2026</span>
          </div>

          {/* 2-line Display H1 */}
          <h1 className="text-[38px] sm:text-[54px] lg:text-[64px] font-normal tracking-[-0.035em] leading-[1.03] text-white">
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
              <span>Explore AI Agents</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              onClick={() => setProcessOpen(true)}
              className="glass-pill inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-[14px] font-medium text-white hover:border-white/25 transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white text-white" />
              <span>How We Automate</span>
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
            DivergixStudio engineers custom web applications and autonomous
            agentic AI workflows—from automated content creator pipelines and
            social media marketing engines to self-running brand systems.
          </p>
        </motion.div>
      </div>

      {/* Interactive "How We Automate" Process Modal */}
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
                <span>DivergixStudio Agentic Pipeline</span>
              </div>
              <button
                onClick={() => setProcessOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-2xl font-medium tracking-tight text-white mb-4">
              Custom Web Apps &amp; Self-Running AI Workflows.
            </h3>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <p className="font-semibold text-white mb-1">
                  01 · Agentic Content Creator &amp; Branding
                </p>
                <p className="text-slate-400">
                  AI agents that monitor trends, write on-brand scripts, generate
                  visuals/videos, and maintain cohesive brand identity automatically.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <p className="font-semibold text-white mb-1">
                  02 · Autonomous Social Media Marketing
                </p>
                <p className="text-slate-400">
                  End-to-end multi-channel publishing, format adaptation for
                  Instagram, TikTok, LinkedIn &amp; X, plus automated engagement analytics.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <p className="font-semibold text-white mb-1">
                  03 · Flagship Web App &amp; SaaS Engineering
                </p>
                <p className="text-slate-400">
                  Custom Next.js web apps, interactive dashboards, and client
                  portals connecting your AI agents into one command HQ.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
