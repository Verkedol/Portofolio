"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  ArrowUpRight,
  Sparkles,
  X,
  Bot,
  Wand2,
  Share2,
  Palette,
  Activity,
  ChevronDown,
} from "lucide-react";
import { HeroAtmosphere } from "./HeroAtmosphere";
import { HeroWebGLCanvas } from "./HeroWebGLCanvas";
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

const SHOWREEL_SCENES = [
  {
    code: "SCENE 01 // AGENTIC AI",
    title: "Autonomous Content Creator & Branding",
    caption:
      "AI agents detect viral hooks, author scripts, render visuals, and lock every asset to your brand DNA automatically.",
    accent: "from-sky-400/25 via-indigo-500/15 to-transparent",
    kpi: "120+ Assets / Week",
  },
  {
    code: "SCENE 02 // LIVE WEB APPS",
    title: "3D Parallax Travel, POS & Gaming Markets",
    caption:
      "From Astrajingga Mountain Retreat & Rasa UMKM POS to NusaForge.com — built in Next.js, Three.js, and Framer Motion.",
    accent: "from-emerald-400/20 via-sky-500/15 to-transparent",
    kpi: "60fps WebGL & Edge Speed",
  },
  {
    code: "SCENE 03 // IOT & HARDWARE AI",
    title: "Smart Parking ANPR, Laundry CCTV & MotoWash",
    caption:
      "Real-world hardware automation: license plate recognition gates, coinless QR laundry with Face-ID CCTV, and touchless hydraulic bays.",
    accent: "from-amber-400/20 via-sky-500/15 to-transparent",
    kpi: "Zero Staff · 24/7 Autonomous",
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Scroll-Driven Hero Choreography (155vh sticky stage)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const panelY = useTransform(scrollYProgress, [0, 0.85], [0, -70]);
  const panelScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.91]);
  const panelRotateX = useTransform(scrollYProgress, [0, 0.85], [0, 12]);
  const panelOpacity = useTransform(scrollYProgress, [0.55, 1], [1, 0.2]);

  const textY = useTransform(scrollYProgress, [0, 0.85], [0, -45]);
  const textOpacity = useTransform(scrollYProgress, [0.45, 0.95], [1, 0.15]);

  const [mouse, setMouse] = useState({ x: 50, y: 30, active: false });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [reelOpen, setReelOpen] = useState(false);
  const [reelPlaying, setReelPlaying] = useState(true);
  const [sceneIdx, setSceneIdx] = useState(0);

  // Programmatic Remotion-style kinetic showreel auto-advance
  useEffect(() => {
    if (!reelOpen || !reelPlaying) return;
    const id = setInterval(() => {
      setSceneIdx((i) => (i + 1) % SHOWREEL_SCENES.length);
    }, 3400);
    return () => clearInterval(id);
  }, [reelOpen, reelPlaying]);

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

  const currentScene = SHOWREEL_SCENES[sceneIdx];

  return (
    <section
      id="studio"
      ref={sectionRef}
      className="relative h-[155vh] w-full bg-[#04060A]"
    >
      {/* Sticky Full-Viewport Cinematic Stage */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden pt-24 pb-8 px-5 sm:px-10">
        <HeroAtmosphere />
        <HeroWebGLCanvas />

        {/* Centerpiece: Scroll-Driven 3D Floating Glass Web App & Agentic AI Workspace */}
        <div className="relative z-10 flex-1 flex items-center justify-center py-3 sm:py-5">
          <motion.div
            style={{
              y: panelY,
              scale: panelScale,
              rotateX: panelRotateX,
              opacity: panelOpacity,
            }}
            initial={{ opacity: 0, y: 26, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[760px] [perspective:1400px]"
          >
            {/* Pulsing ambient ice-blue WebGL aura */}
            <div
              className="absolute -inset-8 rounded-[36px] blur-3xl transition-opacity duration-500 pointer-events-none"
              style={{
                opacity: mouse.active ? 0.72 : 0.42,
                background:
                  "radial-gradient(ellipse at 50% 45%, rgba(125,211,252,0.34), rgba(56,118,184,0.12) 55%, transparent 75%)",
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
                  "linear-gradient(155deg, rgba(255,255,255,0.12) 0%, rgba(125,211,252,0.06) 26%, rgba(10,17,30,0.62) 64%, rgba(4,6,10,0.84) 100%)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                boxShadow:
                  "inset 0 0 0 1px rgba(224,242,254,0.26), inset 0 1px 22px rgba(255,255,255,0.14), 0 32px 95px rgba(0,0,0,0.75), 0 0 48px rgba(125,211,252,0.18)",
              }}
            >
              {/* Cursor-reactive ice-blue light */}
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                style={{
                  opacity: mouse.active ? 1 : 0.45,
                  background: `radial-gradient(320px circle at ${mouse.x}% ${mouse.y}%, rgba(224, 242, 254, 0.24), rgba(125, 211, 252, 0.08) 45%, transparent 74%)`,
                }}
              />

              {/* Top Window Chrome */}
              <div className="relative z-10 flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-300 shadow-[0_0_10px_#7dd3fc] animate-pulse" />
                  </div>
                  <div className="h-3.5 w-px bg-white/15" />
                  <div className="flex items-center gap-2">
                    <DivergixMark className="w-4 h-4" />
                    <span className="text-[11px] font-medium tracking-[0.18em] text-slate-200 uppercase">
                      DIVERGIX AI OS · 3D WEBGL LIVE
                    </span>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-sky-400/10 border border-sky-300/25 text-[10px] tracking-[0.16em] text-sky-200 uppercase">
                  <Activity className="w-3 h-3 text-sky-300 animate-pulse" />
                  <span>3 Agents Active</span>
                </div>
              </div>

              {/* Inner Web App Content Grid */}
              <div className="relative z-10 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-7 space-y-2.5">
                  <p className="text-[10px] tracking-[0.22em] text-slate-400 uppercase mb-1">
                    Autonomous Marketing &amp; Content Pipelines
                  </p>
                  {LIVE_AGENTS.map((agent, idx) => {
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
                            <motion.div
                              initial={{ width: "20%" }}
                              animate={{ width: `${agent.progress}%` }}
                              transition={{
                                duration: 1.4,
                                delay: 0.25 + idx * 0.15,
                                ease: "easeOut",
                              }}
                              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-sky-100"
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

                {/* Right Column: Live Auto-Brand Preview */}
                <div className="md:col-span-5 rounded-2xl p-4 bg-[#050912]/75 border border-white/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-sky-300 uppercase">
                        <Bot className="w-3.5 h-3.5" />
                        <span>Auto-Brand Output</span>
                      </span>
                      <span className="text-[10px] text-emerald-300/90 font-mono animate-pulse">
                        ● LIVE
                      </span>
                    </div>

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
                          Brand Synced
                        </span>
                      </div>
                    </div>
                  </div>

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

        {/* Bottom Editorial Grid with Scroll Parallax */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-1"
        >
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2.5 text-[13px] font-medium text-slate-300">
              <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#ffffff,0_0_18px_#7dd3fc]" />
              <span>Web App Studio, IoT &amp; Agentic AI Agency · 2026</span>
            </div>

            <h1 className="text-[38px] sm:text-[54px] lg:text-[64px] font-normal tracking-[-0.035em] leading-[1.03] text-white">
              One Studio, Zero
              <br />
              Limits. Built With AI.
            </h1>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#work"
                className="btn-metallic inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold tracking-tight"
              >
                <span>Explore 15 Live Systems</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => {
                  setSceneIdx(0);
                  setReelPlaying(true);
                  setReelOpen(true);
                }}
                className="glass-pill inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-[14px] font-medium text-white hover:border-sky-300/40 transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white text-white" />
                <span>Watch Motion Reel</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-8 flex flex-col lg:items-end justify-end gap-4">
            <p className="text-[14px] sm:text-[15px] leading-[1.65] text-slate-400 max-w-md lg:ml-auto">
              DivergixStudio engineers flagship 3D web apps, real-world IoT
              automations, and autonomous AI agents—from content creator
              pipelines to self-running brand ecosystems.
            </p>
            <div className="hidden sm:inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-sky-200/75">
              <span>Scroll for 3D morph</span>
              <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Remotion-Style Programmatic Kinetic Showreel Modal */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
            onClick={() => setReelOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-[28px] overflow-hidden border border-white/15 bg-[#050912] shadow-[0_32px_100px_rgba(0,0,0,0.85)]"
            >
              {/* Top Showreel Chrome */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-sky-300">
                  <Sparkles className="w-4 h-4" />
                  <span>DivergixStudio · 60fps Motion Showreel</span>
                </div>
                <button
                  onClick={() => setReelOpen(false)}
                  className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Animated 16:9 Stage */}
              <div className="relative aspect-video w-full overflow-hidden flex items-center justify-center p-8 sm:p-12 bg-[#04060A]">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${currentScene.accent} transition-all duration-700`}
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                  className="absolute w-[420px] h-[420px] rounded-full border border-sky-300/15 border-dashed pointer-events-none"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={sceneIdx}
                    initial={{ opacity: 0, y: 26, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -22, scale: 1.03 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 text-center max-w-xl space-y-5"
                  >
                    <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono tracking-[0.22em] text-sky-200">
                      {currentScene.code}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
                      {currentScene.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {currentScene.caption}
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-400/15 border border-sky-300/30 text-xs font-semibold text-sky-200">
                      <span>{currentScene.kpi}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Playback Timeline Controls */}
              <div className="px-6 py-4 bg-white/[0.02] border-t border-white/10 flex items-center justify-between gap-4">
                <button
                  onClick={() => setReelPlaying((p) => !p)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#04060A] text-xs font-bold cursor-pointer"
                >
                  {reelPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <div className="flex-1 flex items-center gap-2">
                  {SHOWREEL_SCENES.map((s, idx) => (
                    <button
                      key={s.code}
                      onClick={() => setSceneIdx(idx)}
                      className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden cursor-pointer"
                      aria-label={`Scene ${idx + 1}`}
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          idx === sceneIdx
                            ? "w-full bg-sky-300"
                            : idx < sceneIdx
                            ? "w-full bg-white/40"
                            : "w-0"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <span className="text-xs font-mono text-slate-400">
                  0{sceneIdx + 1} / 0{SHOWREEL_SCENES.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
