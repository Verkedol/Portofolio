"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Wand2,
  Share2,
  Palette,
  Play,
  TrendingUp,
  Layers,
  Compass,
  Gamepad2,
  UtensilsCrossed,
  ExternalLink,
  Car,
  Timer,
  Droplets,
  Shirt,
  Cat,
  Laptop,
  Wrench,
  Gauge,
  KeyRound,
  Mic2,
} from "lucide-react";

type FilterType = "all" | "webapp" | "business" | "iot" | "ai";

interface ShowcaseItem {
  id: string;
  group: "webapp" | "business" | "iot" | "ai";
  category: string;
  title: string;
  description: string;
  metrics: string;
  stack: string[];
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  external?: boolean;
  ctaLabel: string;
  image?: string;
  badgeText?: string;
  artworkSlug?: string;
  artworkAccent?: string;
  visualType:
    | "image"
    | "artwork"
    | "nusaforge"
    | "creator"
    | "social"
    | "branding";
}

const PROJECTS: ShowcaseItem[] = [
  {
    id: "panggunghub-bandung",
    group: "webapp",
    category: "READING LIBRARY UI · FULL-STACK MARKETPLACE",
    title: "PanggungHub Bandung — One-Stop Event Ecosystem",
    description:
      "Full-stack Bandung Raya event ecosystem connecting Clients, Talents (Band, Singer, MC, DJ) & Verified EO/WO in a spatial Reading Library layout with 5% Escrow Booking, Event Brief Mini-Tender, Open Gigs, Supabase SQL/RLS & 3-Role Dashboard.",
    metrics: "3 Roles · Escrow 5% · Supabase SQL & RLS",
    stack: ["Next.js + Supabase", "Reading Library UI", "Escrow 5%", "3-Role Auth"],
    icon: Mic2,
    href: "/demo/panggunghub",
    ctaLabel: "Launch Ecosystem",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=85",
    badgeText: "Full-Stack · Bandung",
    visualType: "image",
  },
  {
    id: "astrajingga-tour",
    group: "webapp",
    category: "1-PAGE 3D MORPH · TRAVEL CATALOG",
    title: "Astrajingga Tour — Gathering Pangalengan",
    description:
      "6-scene 1-page 3D scroll-to-morph travel app for PT. Astrajingga Ceria Wisata with transparent foreground parallax, animated Tour Bus map, 6 1D/2D1N packages & PAX calculator.",
    metrics: "6 Scenes · Three.js 3D + Tour Bus",
    stack: ["1-Page Morph", "Three.js 3D", "Tour Bus Map", "WhatsApp API"],
    icon: Compass,
    href: "/demo/astrajingga-tour",
    ctaLabel: "Launch 3D Demo",
    image: "/images/astrajingga-hero.jpg",
    badgeText: "6-Scene 3D Morph",
    visualType: "image",
  },
  {
    id: "umkm-resto",
    group: "webapp",
    category: "1-PAGE 3D MORPH · D2C RESTO POS",
    title: "Rasa — UMKM Smart Resto & Kitchen OS",
    description:
      "Locked 100vh 5-scene scroll-to-morph F&B web app: QR table self-order, QRIS payment, instant cashier notification, Kitchen Display System (KDS), delivery & auto stock control.",
    metrics: "5 Morph Scenes · 4 Connected Stations",
    stack: ["1-Page Morph", "QR Self-Order", "Cashier POS", "Kitchen KDS"],
    icon: UtensilsCrossed,
    href: "/demo/umkm-resto",
    ctaLabel: "Try Interactive POS",
    image: "/images/resto-dish-nasgor.jpg",
    badgeText: "5-Scene 3D POS",
    visualType: "image",
  },
  {
    id: "nusaforge",
    group: "webapp",
    category: "LIVE PRODUCTION · GAMING MARKETPLACE",
    title: "NusaForge — Multivendor Gaming Market",
    description:
      "Automated multivendor marketplace engineered for gamers with structured buy/sell workflows, vendor storefronts, automated order routing, and escrow-ready transaction flows.",
    metrics: "Live at nusaforge.com · Multivendor",
    stack: ["Multivendor", "Automated Escrow", "Gamer Market", "Web App"],
    icon: Gamepad2,
    href: "https://nusaforge.com",
    external: true,
    ctaLabel: "Visit nusaforge.com",
    visualType: "nusaforge",
  },
  // 6 DISTINCT BESPOKE INDUSTRY WEB APPS (MotionSites-Inspired Art Direction & Real Photography)
  {
    id: "fashion-store",
    group: "business",
    category: "PERFUME STUDIO · TOKO BAJU",
    title: "VELORA — Luxury Fashion Atelier",
    description:
      "Blush ivory & deep oxblood editorial boutique with a 5-strip interactive photography accordion hero, Playfair serif typography, 6 real-photo garments with hover size-add bar & slide-over bag.",
    metrics: "5-Strip Editorial Hero · 6 Garments",
    stack: ["Editorial Accordion", "Playfair Serif", "Quick Size Bar", "Slide Bag"],
    icon: Shirt,
    href: "/demo/fashion-store",
    ctaLabel: "Launch Boutique",
    image: "/images/demo-fashion.jpg",
    badgeText: "Editorial Atelier",
    visualType: "image",
  },
  {
    id: "pet-food",
    group: "business",
    category: "SMOOTHIE SLIDER · MAKANAN KUCING",
    title: "purra. — Feline Nutrition & Treats",
    description:
      "Full-viewport pastel flavor-morph hero (Lavender, Coral, Butter) with 21vw display typography sliced behind real cat photography, interactive Cat Weight Daily Gram slider & -15% auto-refill.",
    metrics: "3-Flavor Morph · Daily Gram Slider",
    stack: ["Flavor Morph", "Z-Axis Type", "Weight Calculator", "Auto-Refill"],
    icon: Cat,
    href: "/demo/pet-food",
    ctaLabel: "Launch Pet Store",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80",
    badgeText: "Flavor-Morph D2C",
    visualType: "image",
  },
  {
    id: "electronics-store",
    group: "business",
    category: "SWISS HARDWARE · ELEKTRONIK",
    title: "VOLTIX® — Swiss Tech & Audio Lab",
    description:
      "Warm concrete Swiss hardware showroom with a 5-column micro-columnar directory navbar, monochrome device hero with selective violet accent, 6-device gallery, 0% installment & spec compare.",
    metrics: "Swiss Grid · 6 Devices & Compare",
    stack: ["Swiss Directory", "0% Installment", "Spec Compare", "Hardware Grid"],
    icon: Laptop,
    href: "/demo/electronics-store",
    ctaLabel: "Launch Tech Lab",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    badgeText: "Swiss Hardware",
    visualType: "image",
  },
  {
    id: "bengkel-motor",
    group: "business",
    category: "CAFE RACER · BENGKEL MOTOR",
    title: "Apex Moto — Custom Garage & Pit Bay",
    description:
      "Desert parchment & matte charcoal workshop crafted in Cafe Volt style with hand-brushed display title, hydraulic lift photography, live 3-Pit Bay selector & 6-item parts/services gallery.",
    metrics: "Live 3 Pit Bays · 6 Parts & Services",
    stack: ["Desert Editorial", "Live Pit Queue", "Parts Gallery", "WA Booking"],
    icon: Wrench,
    href: "/demo/bengkel-motor",
    ctaLabel: "Launch Moto Pit",
    image: "/images/demo-bengkel-motor.jpg",
    badgeText: "Custom Moto Pit",
    visualType: "image",
  },
  {
    id: "bengkel-mobil",
    group: "business",
    category: "CAR CONFIGURATOR · BENGKEL MOBIL",
    title: "KRONOS — Car Service Configurator",
    description:
      "Void-black studio car configurator with a functional 5-step top stepper bar, live chassis class multiplier (City, MPV, SUV/Euro), Home Pickup Valet toggle & 6-module real-photo service studio.",
    metrics: "5-Step Configurator · 6 Modules",
    stack: ["5-Step Bar", "Class Multiplier", "Home Valet", "9H Detailing"],
    icon: Gauge,
    href: "/demo/bengkel-mobil",
    ctaLabel: "Launch Configurator",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=85",
    badgeText: "Car Configurator",
    visualType: "image",
  },
  {
    id: "rental-kendaraan",
    group: "business",
    category: "AVELON DRIVE · RENTAL KENDARAAN",
    title: "VOYAGER — Executive Fleet Rental",
    description:
      "Obsidian night-studio mobility showcase with giant italic serif Z-axis typography behind crisp sans headlines, floating pickup/duration bar, 6 real-photo fleet plates & slide-over reservation drawer.",
    metrics: "6 Executive Units · Weekly -10%",
    stack: ["Night Editorial", "Chauffeur / Self", "1–14 Day Rate", "WA Concierge"],
    icon: KeyRound,
    href: "/demo/rental-kendaraan",
    ctaLabel: "Launch Fleet App",
    image:
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=85",
    badgeText: "Executive Fleet",
    visualType: "image",
  },
  // 3 IOT & HARDWARE AUTOMATIONS
  {
    id: "iot-smart-parking",
    group: "iot",
    category: "IOT AUTOMATION · ANPR & CASHLESS",
    title: "Paperless Cashless Smart Parking System",
    description:
      "Zero-ticket parking automation: scan barcode on phone at entry, AI ANPR camera automatically reads license plate at exit, opens barrier gate, and auto-deducts fee from app balance.",
    metrics: "<0.8s ANPR Plate Scan · 100% Paperless",
    stack: ["AI ANPR Camera", "Auto Barrier Gate", "App Balance", "QR Entry"],
    icon: Car,
    href: "/demo/iot-automation?system=parking",
    ctaLabel: "Try Gate Simulator",
    image: "/images/iot-smart-parking.jpg",
    badgeText: "IoT · ANPR Parking",
    visualType: "image",
  },
  {
    id: "iot-smart-laundry",
    group: "iot",
    category: "IOT AUTOMATION · UNMANNED FACE-ID CCTV",
    title: "Autonomous Coinless Smart Laundry",
    description:
      "24/7 unmanned self-service laundry: scan QR to instantly unlock washer/dryer with live wash & dry countdown timers, zero on-site staff, monitored via AI Face-ID member CCTV.",
    metrics: "Zero Staff Needed · AI Face-ID CCTV",
    stack: ["QR Door Unlock", "Live Timers", "Face-ID CCTV", "IoT Relay"],
    icon: Timer,
    href: "/demo/iot-automation?system=laundry",
    ctaLabel: "Try Laundry Demo",
    image: "/images/iot-smart-laundry.jpg",
    badgeText: "IoT · Smart Laundry",
    visualType: "image",
  },
  {
    id: "iot-touchless-motowash",
    group: "iot",
    category: "IOT AUTOMATION · HYDRAULIC TOUCHLESS",
    title: "Touchless Hydraulic Motorcycle Wash",
    description:
      "Fully automated touchless wash bay: scan QR, pay cashless, motorcycle enters wash enclosure, robotic hydraulic arms spray snow foam & high-pressure rinse, air-dry, and finish.",
    metrics: "100% Touchless · Automated Hydraulic Bay",
    stack: ["QR Pay Trigger", "Hydraulic Arms", "Auto Air-Dry", "PLC + Web"],
    icon: Droplets,
    href: "/demo/iot-automation?system=motowash",
    ctaLabel: "Try Wash Simulator",
    image: "/images/iot-touchless-motowash.jpg",
    badgeText: "IoT · Hydraulic Wash",
    visualType: "image",
  },
  // 3 AGENTIC AI SYSTEMS
  {
    id: "content-creator-agent",
    group: "ai",
    category: "AGENTIC AI · CONTENT CREATOR",
    title: "Autonomous Content Creator Studio",
    description:
      "End-to-end AI agent pipeline that detects trending topics, writes viral video scripts, generates visual scenes & captions, and auto-schedules short-form content.",
    metrics: "120+ assets/mo · 90% time saved",
    stack: ["AI Video Pipeline", "Script Agents", "Auto-Scheduler", "Next.js"],
    icon: Wand2,
    href: "#contact",
    ctaLabel: "Build Similar",
    visualType: "creator",
  },
  {
    id: "social-marketing-agent",
    group: "ai",
    category: "AI MARKETING · MULTI-CHANNEL",
    title: "Social Media Marketing & Growth Engine",
    description:
      "Multi-agent social marketing web app that turns one brief into daily Instagram, TikTok, LinkedIn & X campaigns with automated DM lead capture and live ROI analytics.",
    metrics: "+340% organic reach · 24/7 active",
    stack: ["Multi-Agent AI", "Social APIs", "Campaign OS", "Analytics"],
    icon: Share2,
    href: "#contact",
    ctaLabel: "Build Similar",
    visualType: "social",
  },
  {
    id: "auto-branding-webapp",
    group: "ai",
    category: "AUTO-BRANDING · BRAND SYSTEM AI",
    title: "Automated Branding & Web App Suite",
    description:
      "Intelligent brand engine that generates cohesive brand kits, social templates, ad creatives, and landing pages automatically locked to your visual identity.",
    metrics: "100% brand consistency · 3× faster launch",
    stack: ["Brand AI", "Design Tokens", "Web App HQ", "Vercel Edge"],
    icon: Palette,
    href: "#contact",
    ctaLabel: "Build Similar",
    visualType: "branding",
  },
];

function ProjectVisual({ item }: { item: ShowcaseItem }) {
  if (item.visualType === "image" && item.image) {
    return (
      <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-[#060B14] border border-white/15">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04060A]/90 via-[#04060A]/20 to-transparent" />
        {item.badgeText && (
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-[10px] font-semibold tracking-wider uppercase text-sky-200">
            {item.badgeText}
          </div>
        )}
      </div>
    );
  }

  if (item.visualType === "nusaforge") {
    return (
      <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-[#070B16] border border-violet-400/25 p-4 flex flex-col justify-between">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 78% 22%, rgba(167,139,250,0.24), transparent 58%), radial-gradient(circle at 18% 82%, rgba(56,189,248,0.18), transparent 55%)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.18em] uppercase">
          <span className="text-violet-200 font-semibold">NUSAFORGE.COM</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-emerald-200">
            ● LIVE MARKET
          </span>
        </div>
        <div className="relative z-10 space-y-2.5">
          <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-white">
                Automated Multivendor Escrow
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Buyer → Auto-Verify → Vendor Delivery → Payout
              </p>
            </div>
            <Gamepad2 className="w-5 h-5 text-violet-300 shrink-0" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 text-slate-300">
              <span className="text-violet-300 block font-semibold">Vendors</span>
              Verified
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 text-slate-300">
              <span className="text-sky-300 block font-semibold">Orders</span>
              Auto-Route
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 text-slate-300">
              <span className="text-emerald-300 block font-semibold">Trade</span>
              Structured
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (item.visualType === "creator") {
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

  if (item.visualType === "social") {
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
  const [filter, setFilter] = useState<FilterType>("all");

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.group === filter);

  return (
    <section
      id="work"
      className="relative py-24 sm:py-32 px-5 sm:px-10 bg-[#04060A] border-t border-white/[0.06]"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-[12px] tracking-[0.22em] text-sky-300/85 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-300" />
              <span>16 Live Web Apps, Business Demos, IoT &amp; Agentic AI</span>
            </div>
            <h2 className="text-[34px] sm:text-[48px] font-normal tracking-[-0.03em] leading-[1.08] text-white">
              Live Web Apps, IoT &amp; Autonomous Systems.
            </h2>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1.5 rounded-full glass-pill self-start lg:self-auto shrink-0">
            {(
              [
                { id: "all", label: "All (16)" },
                { id: "webapp", label: "Flagship (4)" },
                { id: "business", label: "Business & UMKM (6)" },
                { id: "iot", label: "IoT (3)" },
                { id: "ai", label: "Agentic AI (3)" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  filter === tab.id
                    ? "bg-white text-[#05070C] font-semibold"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                className="group relative rounded-[26px] p-5 sm:p-6 bg-white/[0.02] border border-white/10 hover:border-sky-300/35 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div>
                  <ProjectVisual item={project} />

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
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-slate-200">
                      {project.metrics}
                    </span>
                    {project.external ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#05070C] font-semibold hover:bg-sky-200 transition-colors shrink-0"
                      >
                        <span>{project.ctaLabel}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : project.href.startsWith("/") ? (
                      <Link
                        href={project.href}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#05070C] font-semibold hover:bg-sky-200 transition-colors shrink-0"
                      >
                        <span>{project.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <a
                        href={project.href}
                        className="inline-flex items-center gap-1 text-sky-300 hover:text-white transition-colors font-medium shrink-0"
                      >
                        <span>{project.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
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
