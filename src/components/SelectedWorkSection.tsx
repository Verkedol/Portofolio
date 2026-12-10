"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Wand2,
  Share2,
  Palette,
  Play,
  TrendingUp,
  Layers,
} from "lucide-react";

const PROJECTS = [
  {
    id: "content-creator-agent",
    category: "AGENTIC AI · CONTENT CREATOR",
    title: "Autonomous Content Creator Studio",
    description:
      "End-to-end AI agent pipeline that detects trending topics, writes viral video scripts, generates visual scenes & captions, and auto-schedules short-form content.",
    metrics: "120+ assets/mo · 90% time saved",
    stack: ["AI Video Pipeline", "Script Agents", "Auto-Scheduler", "Next.js"],
    icon: Wand2,
    visualType: "creator" as const,
  },
  {
    id: "social-marketing-agent",
    category: "AI MARKETING · MULTI-CHANNEL",
    title: "Social Media Marketing & Growth Engine",
    description:
      "Multi-agent social marketing web app that turns one brief into daily Instagram, TikTok, LinkedIn & X campaigns with automated DM lead capture and live ROI analytics.",
    metrics: "+340% organic reach · 24/7 active",
    stack: ["Multi-Agent AI", "Social APIs", "Campaign OS", "Analytics"],
    icon: Share2,
    visualType: "social" as const,
  },
  {
    id: "auto-branding-webapp",
    category: "AUTO-BRANDING · WEB APP HQ",
    title: "Automated Branding & Web App Suite",
    description:
      "Intelligent brand engine & custom web app platform that generates cohesive brand kits, social templates, ad creatives, and landing pages locked to your visual identity.",
    metrics: "100% brand consistency · 3× faster launch",
    stack: ["Brand AI", "Design Tokens", "Web App HQ", "Vercel Edge"],
    icon: Palette,
    visualType: "branding" as const,
  },
];

function ProjectVisual({ type }: { type: "creator" | "social" | "branding" }) {
  if (type === "creator") {
    return (
      <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-[#060B14] border border-white/10 p-4 flex flex-col justify-between">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 75% 25%, rgba(125,211,252,0.2), transparent 60%)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.18em] text-sky-200 uppercase">
          <span>AI CREATOR TIMELINE</span>
          <span className="px-2 py-0.5 rounded-full bg-sky-400/15 border border-sky-300/30">
            AUTO-RENDER
          </span>
        </div>

        {/* Simulated Video / Script Timeline Web App UI */}
        <div className="relative z-10 space-y-2.5 my-2">
          <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
            <div className="w-8 h-8 rounded-lg bg-sky-300/15 border border-sky-300/30 flex items-center justify-center shrink-0">
              <Play className="w-3.5 h-3.5 text-sky-200 fill-sky-200" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-medium text-white truncate">
                Reel_Hook_04_AI_Launch.mp4
              </p>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-sky-400 to-sky-100" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-slate-300">
              <span className="text-sky-300 block">01. Script</span>
              Ready
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-slate-300">
              <span className="text-sky-300 block">02. Voice/Cut</span>
              Synced
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-slate-300">
              <span className="text-emerald-300 block">03. Queue</span>
              Scheduled
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "social") {
    return (
      <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-[#060B14] border border-white/10 p-4 flex flex-col justify-between">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 28% 72%, rgba(125,211,252,0.18), transparent 60%)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[10px] tracking-[0.18em] text-sky-200 uppercase">
            SOCIAL GROWTH ENGINE
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+340%</span>
          </span>
        </div>

        {/* Multi-channel growth bars + channel badges */}
        <div className="relative z-10 rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-3">
          <div className="flex items-end gap-1.5 h-16">
            {[28, 42, 38, 56, 62, 78, 86, 100].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-sky-400/20 to-sky-200/85"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>IG Reels</span>
            <span>TikTok</span>
            <span>LinkedIn</span>
            <span className="text-sky-200">Auto-DM</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-[#060B14] border border-white/10 p-4 flex flex-col justify-between">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 20%, rgba(224,242,254,0.16), transparent 60%)",
        }}
      />
      <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.18em] text-sky-200 uppercase">
        <span>AUTO-BRANDING SYSTEM</span>
        <Layers className="w-3.5 h-3.5 text-sky-300" />
      </div>

      {/* Live Brand Kit & Web UI Preview */}
      <div className="relative z-10 grid grid-cols-12 gap-2.5 my-1">
        <div className="col-span-5 rounded-xl p-3 bg-white/[0.04] border border-white/10 flex flex-col justify-between">
          <p className="text-[10px] text-slate-400">Palette Tokens</p>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            <div className="h-7 rounded-md bg-[#04060A] border border-white/20" />
            <div className="h-7 rounded-md bg-[#0E1B30] border border-white/15" />
            <div className="h-7 rounded-md bg-sky-300/85" />
            <div className="h-7 rounded-md bg-slate-200" />
          </div>
        </div>
        <div className="col-span-7 rounded-xl p-3 bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-sky-300/25 flex flex-col justify-between">
          <p className="text-[10px] text-sky-200 uppercase tracking-wider">
            Brand Kit Synced
          </p>
          <div className="space-y-1.5 mt-2">
            <div className="h-2 w-4/5 rounded-full bg-white/80" />
            <div className="h-1.5 w-3/5 rounded-full bg-slate-400/50" />
            <div className="h-6 w-24 rounded-full bg-white/15 border border-white/20 mt-2" />
          </div>
        </div>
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
              <span>Web Apps &amp; Agentic AI Automations</span>
            </div>
            <h2 className="text-[34px] sm:text-[48px] font-normal tracking-[-0.03em] leading-[1.08] text-white">
              Systems That Create, Market &amp; Scale.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-slate-400 max-w-md leading-relaxed">
            Real-world web applications and autonomous AI agents engineered for
            automated content creation, social media marketing, and branding.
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
                      <span>Build Similar</span>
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
