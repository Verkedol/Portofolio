"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plus, Minus, ArrowRight } from "lucide-react";

const FLAVORS = [
  {
    id: "salmon",
    word: "SALMON",
    name: "Wild Salmon & Taurine",
    bg: "#C8BFF0",
    ink: "#231942",
    accent: "#6D28D9",
    price: 185000,
    spec: "42% REAL PROTEIN · 0% GRAIN · 2 KG",
    note: "Norwegian wild salmon slow-baked for glossy coats and happy purrs.",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "tuna",
    word: "TUNA",
    name: "Ocean Tuna & Cranberry",
    bg: "#F8C8C4",
    ink: "#4A151B",
    accent: "#BE123C",
    price: 198000,
    spec: "HAIRBALL & URINARY CARE · 2 KG",
    note: "Low-magnesium ocean tuna formulated for calm indoor felines.",
    image:
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "kitten",
    word: "KITTEN",
    name: "First Growth Colostrum",
    bg: "#F6E48A",
    ink: "#3F2B08",
    accent: "#B45309",
    price: 165000,
    spec: "44% PROTEIN + DHA · <12 MONTHS",
    note: "Gentle goat milk colostrum & chicken breast for growing kittens.",
    image:
      "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=900&q=80",
  },
];

const GALLERY_PACKS = [
  {
    id: "p1",
    name: "Wild Salmon Kibble · 2Kg",
    sub: "Adult Glossy Coat",
    price: 185000,
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "p2",
    name: "Ocean Tuna Urinary · 2Kg",
    sub: "Indoor Hairball Control",
    price: 198000,
    image:
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "p3",
    name: "Kitten Colostrum · 1.5Kg",
    sub: "DHA Growth Formula",
    price: 165000,
    image:
      "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "p4",
    name: "Creamy Tuna Broth · Box 12",
    sub: "82% Hydration Wet Food",
    price: 132000,
    image:
      "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "p5",
    name: "Freeze-Dried Chicken · 120g",
    sub: "100% Pure Breast Cubes",
    price: 89000,
    image:
      "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "p6",
    name: "Organic Catnip Crunch · 180g",
    sub: "Omega 3 + Malt Treats",
    price: 75000,
    image:
      "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=700&q=80",
  },
];

function formatIDR(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function PetFoodDemoPage() {
  const [flavorIdx, setFlavorIdx] = useState(0);
  const [catKg, setCatKg] = useState(4.2);
  const [autoRefill, setAutoRefill] = useState(true);
  const [cart, setCart] = useState<Record<string, number>>({ p1: 1, p4: 1 });

  const active = FLAVORS[flavorIdx];
  const dailyGrams = Math.round(catKg * 14.5);
  const mult = autoRefill ? 0.85 : 1;

  const entries = GALLERY_PACKS.map((p) => ({
    p,
    qty: cart[p.id] || 0,
    unitPrice: Math.round(p.price * mult),
  })).filter((e) => e.qty > 0);
  const total = entries.reduce((s, e) => s + e.unitPrice * e.qty, 0);

  const waText = `Halo purra!, saya ingin pesan (${
    autoRefill ? "Auto-Refill -15%" : "Satuan"
  }):\n${entries
    .map((e) => `- ${e.qty}× ${e.p.name} (${formatIDR(e.unitPrice * e.qty)})`)
    .join("\n")}\nTotal: ${formatIDR(total)}`;

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#231942]">
      {/* SMOOTHIE SLIDER STYLE FULL-VIEWPORT FLAVOR MORPH HERO */}
      <motion.section
        animate={{ backgroundColor: active.bg, color: active.ink }}
        transition={{ duration: 0.55 }}
        className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 py-6 overflow-hidden"
      >
        {/* Minimal Corner Nav */}
        <header className="relative z-20 max-w-[1400px] w-full mx-auto flex items-center justify-between">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-xs font-semibold opacity-75 hover:opacity-100"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Divergix</span>
          </Link>

          <span className="text-3xl font-black tracking-[-0.05em]">purra.</span>

          <a
            href="#shelf"
            style={{ backgroundColor: active.ink, color: "#FFFFFF" }}
            className="px-5 py-2 rounded-full text-xs font-bold"
          >
            Bag ({entries.reduce((s, e) => s + e.qty, 0)})
          </a>
        </header>

        {/* CENTER Z-AXIS LAYERED GIANT TYPOGRAPHY BEHIND REAL CAT PHOTOGRAPHY */}
        <div className="relative flex-1 flex items-center justify-center my-6">
          {/* Oversized White Display Word Sliced BEHIND Focal Photo (Smoothie Slider Signature!) */}
          <AnimatePresence mode="wait">
            <motion.span
              key={active.word}
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.08, y: -24 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center text-[21vw] font-black tracking-[-0.05em] text-white/90 select-none pointer-events-none leading-none"
            >
              {active.word}
            </motion.span>
          </AnimatePresence>

          {/* Centered Real Editorial Cat Portrait Breaking the Type Plane */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 40, rotate: -6, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, rotate: -2, scale: 1 }}
              exit={{ opacity: 0, y: -35, rotate: 6, scale: 0.92 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-[260px] sm:w-[320px] aspect-[4/5] rounded-[42px] overflow-hidden border-[8px] border-white shadow-[0_36px_80px_rgba(35,25,66,0.22)]"
            >
              <img
                src={active.image}
                alt={active.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 inset-x-4 bg-white/92 backdrop-blur-md rounded-2xl px-4 py-3 text-center text-[#231942]">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-60">
                  {active.spec}
                </p>
                <p className="text-sm font-black mt-0.5">{active.name}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Flavor Switcher & Micro Copy */}
        <div className="relative z-20 max-w-[1400px] w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-5">
            <p className="text-sm sm:text-base font-medium leading-relaxed max-w-sm opacity-85">
              {active.note}
            </p>
          </div>

          {/* Interactive Flavor Switcher Dots */}
          <div className="md:col-span-4 flex items-center md:justify-center gap-2">
            {FLAVORS.map((f, idx) => (
              <button
                key={f.id}
                onClick={() => setFlavorIdx(idx)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                  idx === flavorIdx
                    ? "bg-white text-[#231942] shadow-md"
                    : "bg-white/40 hover:bg-white/70"
                }`}
              >
                {f.word}
              </button>
            ))}
          </div>

          <div className="md:col-span-3 md:text-right">
            <a
              href="#shelf"
              style={{ backgroundColor: active.ink, color: "#FFFFFF" }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold shadow-md"
            >
              <span>Shop 6 Formulas</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </motion.section>

      {/* CLEAN WARM CREAM PRODUCT GALLERY + DAILY GRAM CALCULATOR */}
      <section id="shelf" className="max-w-[1360px] mx-auto px-6 sm:px-12 py-20 space-y-16">
        {/* Whisper-clean Daily Portion Slider Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-14 border-b border-[#231942]/10">
          <div className="lg:col-span-5 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6D28D9]">
              Smart Portion Guide
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Takaran pas untuk{" "}
              <span className="text-[#6D28D9]">{catKg.toFixed(1)} Kg</span>.
            </h2>
            <p className="text-sm text-[#231942]/65">
              Rekomendasi dokter hewan: <strong>{dailyGrams}g / hari</strong>{" "}
              ({((dailyGrams * 30) / 1000).toFixed(1)} Kg per bulan).
            </p>
          </div>
          <div className="lg:col-span-4">
            <input
              type="range"
              min="1.5"
              max="8.5"
              step="0.1"
              value={catKg}
              onChange={(e) => setCatKg(parseFloat(e.target.value))}
              className="w-full accent-[#6D28D9] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-semibold text-[#231942]/50 mt-1">
              <span>1.5 Kg Kitten</span>
              <span>4.5 Kg Adult</span>
              <span>8.5 Kg Large</span>
            </div>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <button
              onClick={() => setAutoRefill((v) => !v)}
              className={`px-5 py-3 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                autoRefill
                  ? "bg-[#231942] text-white border-[#231942]"
                  : "bg-white text-[#231942] border-[#231942]/25"
              }`}
            >
              {autoRefill ? "Auto-Refill -15% On" : "Enable Auto-Refill -15%"}
            </button>
          </div>
        </div>

        {/* 6 Real-Photo Cat Food Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {GALLERY_PACKS.map((p) => {
            const qty = cart[p.id] || 0;
            const unitPrice = Math.round(p.price * mult);
            return (
              <article key={p.id} className="group flex flex-col justify-between">
                <div>
                  <div className="aspect-[4/3] rounded-[28px] overflow-hidden bg-[#F3F0FA] mb-4">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#6D28D9] font-bold">
                    {p.sub}
                  </p>
                  <h3 className="text-xl font-bold mt-1">{p.name}</h3>
                </div>

                <div className="mt-4 pt-4 border-t border-[#231942]/10 flex items-center justify-between">
                  <div>
                    {autoRefill && (
                      <span className="text-xs line-through opacity-40 mr-2">
                        {formatIDR(p.price)}
                      </span>
                    )}
                    <span className="text-base font-black">
                      {formatIDR(unitPrice)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      disabled={qty === 0}
                      onClick={() =>
                        setCart((c) => ({
                          ...c,
                          [p.id]: Math.max(0, (c[p.id] || 0) - 1),
                        }))
                      }
                      className="w-8 h-8 rounded-full border border-[#231942]/20 disabled:opacity-30 flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-4 text-center text-xs font-bold">
                      {qty}
                    </span>
                    <button
                      onClick={() =>
                        setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 }))
                      }
                      className="w-8 h-8 rounded-full bg-[#231942] text-white flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Bottom Checkout */}
        <div className="pt-10 border-t border-[#231942]/12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] opacity-55">
              Order Total ({entries.reduce((s, e) => s + e.qty, 0)} packs)
            </p>
            <p className="text-3xl font-black">{formatIDR(total)}</p>
          </div>
          <a
            href={`https://wa.me/6283177037431?text=${encodeURIComponent(waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full bg-[#231942] hover:bg-[#6D28D9] text-white text-xs uppercase tracking-[0.18em] font-bold transition-colors"
          >
            Checkout via WhatsApp →
          </a>
        </div>
      </section>
    </div>
  );
}
