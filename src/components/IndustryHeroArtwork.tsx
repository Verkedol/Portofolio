"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Cat,
  Laptop,
  Headphones,
  Smartphone,
  Car,
  Wrench,
  Gauge,
  Compass,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export function IndustryHeroArtwork({
  slug,
  accentHex,
  compact = false,
}: {
  slug: string;
  accentHex: string;
  compact?: boolean;
}) {
  const heightClass = compact ? "h-56" : "h-[300px] sm:h-[420px]";

  if (slug === "pet-food") {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden flex items-center justify-center p-6`}
        style={{
          background:
            "radial-gradient(circle at 60% 35%, #FED7AA 0%, #FFEDD5 48%, #FFF7ED 100%)",
        }}
      >
        {/* Crisp white D2C ring + playful nutrition badges */}
        <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full border-[12px] border-white flex flex-col items-center justify-center bg-[#FFFBF5] shadow-[0_24px_55px_rgba(67,20,7,0.14)]">
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-[#F97316]/15 border-2 border-[#F97316]/40 flex items-center justify-center mb-2"
          >
            <Cat className="w-11 h-11 sm:w-14 sm:h-14 text-[#431407]" />
          </motion.div>
          <p className="text-sm sm:text-base font-black text-[#431407]">
            PURRA SALMON
          </p>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#C2410C]">
            42% Real Protein · 0% Grain
          </p>

          <span className="absolute -left-8 top-8 px-3 py-1.5 rounded-full bg-white shadow-md text-[10px] font-black text-[#431407]">
            Omega 3 &amp; 6
          </span>
          <span className="absolute -right-8 bottom-10 px-3 py-1.5 rounded-full bg-[#431407] text-[#FED7AA] shadow-md text-[10px] font-black">
            Vet Approved ✓
          </span>
        </div>
      </div>
    );
  }

  if (slug === "electronics-store") {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden flex items-center justify-center p-6 bg-[#050810]`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 70% 25%, rgba(6,182,212,0.28), transparent 55%), radial-gradient(circle at 25% 80%, rgba(99,102,241,0.24), transparent 55%)",
          }}
        />
        <div className="relative z-10 grid grid-cols-3 gap-3.5 max-w-md w-full">
          {[
            { icon: Laptop, label: "AeroBook OLED", sub: "32GB · 120Hz" },
            { icon: Smartphone, label: "TitanPhone 16", sub: "200MP · Ti" },
            { icon: Headphones, label: "Pulse ANC", sub: "Spatial 55h" },
          ].map((g, i) => {
            const Icon = g.icon;
            return (
              <motion.div
                key={g.label}
                animate={{ y: i === 1 ? [0, -8, 0] : [0, 5, 0] }}
                transition={{ duration: 3.2 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-2xl p-4 bg-white/[0.05] border border-cyan-300/30 backdrop-blur-md flex flex-col items-center text-center gap-2 shadow-[0_14px_35px_rgba(0,0,0,0.6)]"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-400/15 border border-cyan-300/35 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-cyan-300" />
                </div>
                <p className="text-xs font-extrabold text-white leading-tight">
                  {g.label}
                </p>
                <p className="text-[10px] font-mono text-cyan-200/80">{g.sub}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  if (slug === "bengkel-mobil") {
    return (
      <div
        className={`relative w-full ${heightClass} overflow-hidden flex items-center justify-center p-6 bg-[#070B16]`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 20%, rgba(225,29,72,0.24), transparent 58%), radial-gradient(circle at 80% 80%, rgba(56,189,248,0.2), transparent 55%)",
          }}
        />
        {/* Live OBD-II Diagnostic Scanner Sweep */}
        <motion.div
          animate={{ top: ["10%", "85%", "10%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-rose-400 to-transparent shadow-[0_0_16px_#fb7185]"
        />
        <div className="relative z-10 w-full max-w-md rounded-2xl p-5 bg-white/[0.04] border border-rose-400/30 backdrop-blur-md space-y-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-rose-200">
            <span className="inline-flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-rose-400" />
              OBD-II DIAGNOSTIC LIVE
            </span>
            <span className="text-emerald-300">● 32/32 CHECKED</span>
          </div>
          <div className="flex items-center justify-center py-3">
            <Car className="w-20 h-20 text-white drop-shadow-[0_0_24px_rgba(225,29,72,0.55)]" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
            <div className="p-2 rounded-xl bg-black/45 border border-white/10">
              <Wrench className="w-3.5 h-3.5 text-rose-300 mx-auto mb-1" />
              <span className="text-white block font-bold">Engine OK</span>
            </div>
            <div className="p-2 rounded-xl bg-black/45 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-sky-300 mx-auto mb-1" />
              <span className="text-white block font-bold">Coating 9H</span>
            </div>
            <div className="p-2 rounded-xl bg-black/45 border border-white/10">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300 mx-auto mb-1" />
              <span className="text-white block font-bold">3D Laser</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // rental-kendaraan
  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden flex items-center justify-center p-6 bg-[#061714]`}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 75% 25%, ${accentHex}38, transparent 58%), radial-gradient(circle at 20% 80%, rgba(16,185,129,0.25), transparent 55%)`,
        }}
      />
      <div className="relative z-10 w-full max-w-md rounded-2xl p-5 bg-white/[0.05] border border-amber-300/30 backdrop-blur-md space-y-4">
        <div className="flex items-center justify-between text-[10px] font-mono text-amber-200">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-amber-300" />
            VOYAGER FLEET LIVE
          </span>
          <span className="text-emerald-300">● 18 UNITS READY</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.8, repeat: Infinity }}
            className="p-3.5 rounded-xl bg-black/45 border border-amber-300/25 space-y-1"
          >
            <Car className="w-7 h-7 text-amber-300" />
            <p className="text-xs font-extrabold text-white">Innova Zenix</p>
            <p className="text-[10px] text-emerald-200">Rp 750rb / hari</p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 3.1, repeat: Infinity }}
            className="p-3.5 rounded-xl bg-black/45 border border-emerald-300/25 space-y-1"
          >
            <Car className="w-7 h-7 text-emerald-300" />
            <p className="text-xs font-extrabold text-white">Pajero VRZ</p>
            <p className="text-[10px] text-amber-200">Rp 1.15jt / hari</p>
          </motion.div>
        </div>
        <div className="flex items-center justify-between text-[10px] font-semibold text-emerald-100 pt-2 border-t border-white/10">
          <span>Lepas Kunci / + Sopir</span>
          <span className="text-amber-300">Antar Whoosh &amp; Bandara 24/7</span>
        </div>
      </div>
    </div>
  );
}
