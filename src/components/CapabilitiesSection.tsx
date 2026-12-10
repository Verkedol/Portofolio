"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Minus,
  Wand2,
  Share2,
  Palette,
  AppWindow,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { WaveGridWebGL } from "./WaveGridWebGL";

const AGENT_WORKFLOWS = [
  {
    id: "content-creator",
    label: "Content Creator AI",
    icon: Wand2,
    badge: "AGENTIC PIPELINE · 01",
    title: "Autonomous Content Creator Engine",
    summary:
      "Researches viral hooks, writes scripts, generates visuals & short-form video cuts, and queues ready-to-publish content daily.",
    steps: [
      { stage: "01 · Signal", detail: "Scrapes niche trends & competitor hooks" },
      { stage: "02 · Script", detail: "Generates brand-voiced scripts & captions" },
      { stage: "03 · Render", detail: "Produces thumbnails, carousels & video scenes" },
      { stage: "04 · Publish", detail: "Auto-schedules across Reels, Shorts & TikTok" },
    ],
    output: "30+ branded posts & short videos / week with zero manual editing",
  },
  {
    id: "social-marketing",
    label: "Social Media Marketing",
    icon: Share2,
    badge: "AGENTIC PIPELINE · 02",
    title: "Self-Running Social Media Growth Agent",
    summary:
      "Turns one product brief into multi-platform campaigns, adapts copy for every channel, and optimizes posting windows in real time.",
    steps: [
      { stage: "01 · Strategy", detail: "Builds weekly campaign calendar & angles" },
      { stage: "02 · Adapt", detail: "Formats threads, carousels & ad variations" },
      { stage: "03 · Engage", detail: "Triages DMs, leads & comment replies" },
      { stage: "04 · Optimize", detail: "Feeds CTR & reach metrics into next sprint" },
    ],
    output: "4× faster campaign velocity across IG, TikTok, LinkedIn & X",
  },
  {
    id: "auto-branding",
    label: "Auto-Branding Studio",
    icon: Palette,
    badge: "AGENTIC PIPELINE · 03",
    title: "Automated Brand Identity & Asset System",
    summary:
      "Locks your typography, color palette, and tone of voice into an AI brand guard so every post, deck, and web page looks unmistakably yours.",
    steps: [
      { stage: "01 · Brand DNA", detail: "Encodes visual tokens, logo rules & voice" },
      { stage: "02 · Templates", detail: "Generates dynamic campaign layouts & ads" },
      { stage: "03 · QA Guard", detail: "Verifies contrast, spacing & tone consistency" },
      { stage: "04 · Export", detail: "Syncs brand kit directly to Web App & Social" },
    ],
    output: "100% consistent luxury brand visuals across every touchpoint",
  },
  {
    id: "web-app",
    label: "Custom Web Apps",
    icon: AppWindow,
    badge: "WEB APP STUDIO · 04",
    title: "Flagship Next.js Web Apps & AI Portals",
    summary:
      "Bespoke SaaS dashboards, internal AI control rooms, and high-converting digital headquarters engineered for sub-second speed.",
    steps: [
      { stage: "01 · UX Spec", detail: "Interactive architecture & dark-luxury UI" },
      { stage: "02 · Frontend", detail: "Next.js, TypeScript & Framer Motion" },
      { stage: "03 · AI Core", detail: "Connects LLM agents, webhooks & databases" },
      { stage: "04 · Edge", detail: "Global Vercel deployment with live telemetry" },
    ],
    output: "Production web apps shipped in weeks with full AI integration",
  },
];

export function CapabilitiesSection() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ x: 65, y: 38, active: false });
  const [activeId, setActiveId] = useState(AGENT_WORKFLOWS[0].id);
  const [showAllSpecs, setShowAllSpecs] = useState(false);

  const activeWorkflow =
    AGENT_WORKFLOWS.find((w) => w.id === activeId) ?? AGENT_WORKFLOWS[0];
  const ActiveIcon = activeWorkflow.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = showcaseRef.current?.getBoundingClientRect();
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
            "radial-gradient(ellipse 68% 52% at 50% 50%, rgba(15, 29, 52, 0.55) 0%, rgba(4, 6, 10, 0.96) 72%, #04060A 100%)",
        }}
      />
      <WaveGridWebGL />

      {/* Oversized Edge-to-Edge Ultra-Low-Opacity DIVERGIXSTUDIO Watermark */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none select-none"
      >
        <span className="text-[14vw] font-bold tracking-[-0.04em] uppercase text-white/[0.03] whitespace-nowrap leading-none">
          DIVERGIXSTUDIO
        </span>
      </div>

      {/* Top Row: Upper-Left Diagonal Headline + Top-Right "+ All Modules" Pill */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto flex items-start justify-between gap-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-[36px] sm:text-[52px] lg:text-[64px] font-normal tracking-[-0.035em] leading-[1.04] text-white"
        >
          Autonomous Studio
        </motion.h2>

        <button
          onClick={() => setShowAllSpecs((v) => !v)}
          className="glass-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium text-slate-200 hover:text-white hover:border-sky-300/35 transition-all cursor-pointer shrink-0"
        >
          {showAllSpecs ? (
            <Minus className="w-3.5 h-3.5 text-sky-300" />
          ) : (
            <Plus className="w-3.5 h-3.5 text-sky-300" />
          )}
          <span>{showAllSpecs ? "Close Overview" : "All Modules"}</span>
        </button>
      </div>

      {/* Centerpiece: Interactive Agentic AI Automation & Web App Showcase */}
      <div className="relative z-10 max-w-[1040px] w-full mx-auto my-12 sm:my-14">
        {/* Interactive Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {AGENT_WORKFLOWS.map((wf) => {
            const Icon = wf.icon;
            const isActive = wf.id === activeId;
            return (
              <button
                key={wf.id}
                onClick={() => setActiveId(wf.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-white text-[#05070C] shadow-[0_4px_22px_rgba(255,255,255,0.22)]"
                    : "glass-pill text-slate-300 hover:text-white hover:border-sky-300/30"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{wf.label}</span>
              </button>
            );
          })}
        </div>

        {/* Obsidian Studio Interactive Pipeline Console with Cursor-Reactive Cyan Wireframe */}
        <div
          ref={showcaseRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setCursor((c) => ({ ...c, active: false }))}
          className="relative rounded-[28px] overflow-hidden p-6 sm:p-8 md:p-10"
          style={{
            background:
              "linear-gradient(135deg, rgba(13,23,41,0.92) 0%, rgba(7,12,22,0.95) 52%, rgba(4,7,13,0.98) 100%)",
            boxShadow:
              "inset 0 0 0 1px rgba(255,255,255,0.12), inset 0 1px 22px rgba(186,230,253,0.1), 0 40px 100px rgba(0,0,0,0.85)",
          }}
        >
          {/* Cursor-Reactive Glowing Cyan Geometric Wireframe Overlay */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: cursor.active ? 0.95 : 0.35,
              maskImage: `radial-gradient(280px circle at ${cursor.x}% ${cursor.y}%, black 0%, rgba(0,0,0,0.4) 48%, transparent 78%)`,
              WebkitMaskImage: `radial-gradient(280px circle at ${cursor.x}% ${cursor.y}%, black 0%, rgba(0,0,0,0.4) 48%, transparent 78%)`,
            }}
          >
            <svg
              viewBox="0 0 1000 420"
              className="w-full h-full"
              fill="none"
              preserveAspectRatio="none"
            >
              <g stroke="#7DD3FC" strokeWidth="0.9" strokeOpacity="0.65">
                <polygon points="120,30 340,95 240,260 60,210" />
                <polygon points="340,95 620,40 540,220 240,260" />
                <polygon points="620,40 910,110 830,310 540,220" />
                <polygon points="240,260 540,220 460,390 150,360" />
                <polygon points="540,220 830,310 710,400 460,390" />
              </g>
            </svg>
          </div>

          {/* Cursor Spotlight */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: cursor.active ? 0.85 : 0.25,
              background: `radial-gradient(260px circle at ${cursor.x}% ${cursor.y}%, rgba(125, 211, 252, 0.16), transparent 72%)`,
            }}
          />

          {/* Active Workflow Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWorkflow.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="relative z-10 space-y-7"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-sky-400/10 border border-sky-300/25 flex items-center justify-center shrink-0">
                    <ActiveIcon className="w-6 h-6 text-sky-300" />
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.24em] text-sky-300/85 uppercase">
                      {activeWorkflow.badge}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-medium text-white mt-1">
                      {activeWorkflow.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1.5 max-w-2xl leading-relaxed">
                      {activeWorkflow.summary}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-300/25 text-[11px] font-medium text-emerald-200 whitespace-nowrap self-start md:self-center">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Fully Automated</span>
                </span>
              </div>

              {/* 4-Step Connected Agentic Automation Pipeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {activeWorkflow.steps.map((step) => (
                  <div
                    key={step.stage}
                    className="rounded-2xl p-4 bg-white/[0.03] border border-white/10 hover:border-sky-300/35 transition-colors"
                  >
                    <p className="text-[11px] font-mono tracking-wider text-sky-300 uppercase mb-2">
                      {step.stage}
                    </p>
                    <p className="text-sm text-slate-200 leading-snug">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Output Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs sm:text-sm">
                <div className="inline-flex items-center gap-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" />
                  <span>
                    <strong className="text-white font-medium">Outcome:</strong>{" "}
                    {activeWorkflow.output}
                  </span>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-sky-300 hover:text-white font-medium whitespace-nowrap"
                >
                  <span>Build this workflow</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Optional Expandable Overview of All 4 Modules */}
      <AnimatePresence>
        {showAllSpecs && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="relative z-10 max-w-[1400px] w-full mx-auto overflow-hidden mb-10"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 pb-4">
              {AGENT_WORKFLOWS.map((wf) => {
                const Icon = wf.icon;
                return (
                  <button
                    key={wf.id}
                    onClick={() => setActiveId(wf.id)}
                    className="text-left rounded-2xl p-5 bg-white/[0.025] border border-white/10 hover:border-sky-300/35 transition-colors cursor-pointer"
                  >
                    <Icon className="w-5 h-5 text-sky-300 mb-3" />
                    <p className="text-sm font-medium text-white">{wf.label}</p>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                      {wf.output}
                    </p>
                  </button>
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
            Replace repetitive manual marketing, content creation, and branding
            bottlenecks with autonomous AI agents connected directly to your
            custom web app.
          </p>
          <a
            href="#contact"
            className="btn-metallic inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold tracking-tight"
          >
            <span>Deploy Your AI Agent</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="lg:col-span-7 lg:text-right order-1 lg:order-2">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="text-[36px] sm:text-[52px] lg:text-[64px] font-normal tracking-[-0.035em] leading-[1.04] text-white"
          >
            Zero Manual Ops
          </motion.h2>
        </div>
      </div>
    </section>
  );
}
