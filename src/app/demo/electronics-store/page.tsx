"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Laptop,
  Smartphone,
  Headphones,
  Watch,
  Keyboard,
  Monitor,
  Scale,
  ShoppingBag,
  Phone,
  ShieldCheck,
  Zap,
  Check,
} from "lucide-react";

interface Gadget {
  id: string;
  name: string;
  category: "Laptop" | "Phone" | "Audio" | "Desk";
  price: number;
  chip: string;
  display: string;
  battery: string;
  warranty: string;
  icon: React.ComponentType<{ className?: string }>;
  featured?: boolean;
}

const GADGETS: Gadget[] = [
  {
    id: "e1",
    name: "AeroBook Pro 14 OLED",
    category: "Laptop",
    price: 22999000,
    chip: "M-Core 12C · 32GB Unified",
    display: '14.2" 3K 120Hz OLED',
    battery: "20 Jam Video",
    warranty: "2 Thn Resmi",
    icon: Laptop,
    featured: true,
  },
  {
    id: "e2",
    name: "TitanPhone 16 Ultra 512GB",
    category: "Phone",
    price: 18499000,
    chip: "Snapdragon Elite · 16GB",
    display: '6.8" LTPO 120Hz · 3000 nits',
    battery: "5500 mAh · 100W",
    warranty: "2 Thn Resmi",
    icon: Smartphone,
  },
  {
    id: "e3",
    name: "Pulse Studio ANC Pro",
    category: "Audio",
    price: 4299000,
    chip: "Dual Spatial DSP",
    display: "40mm Titanium Driver",
    battery: "55 Jam ANC On",
    warranty: "1 Thn Replace",
    icon: Headphones,
  },
  {
    id: "e4",
    name: "VisionWatch Ultra Ti",
    category: "Phone",
    price: 9499000,
    chip: "Dual-Freq GPS + ECG",
    display: "Sapphire Crystal 49mm",
    battery: "72 Jam Endurance",
    warranty: "2 Thn Resmi",
    icon: Watch,
  },
  {
    id: "e5",
    name: "Chrono 75% Mechanical CNC",
    category: "Desk",
    price: 2499000,
    chip: "QMK / VIA · Tri-Mode 8KHz",
    display: "Anodized Aluminum 6063",
    battery: "4000 mAh · 180 Jam",
    warranty: "1 Thn Resmi",
    icon: Keyboard,
  },
  {
    id: "e6",
    name: "ApexView 32\" 4K QD-OLED",
    category: "Desk",
    price: 14999000,
    chip: "0.03ms GTG · 240Hz",
    display: "99% DCI-P3 · TrueBlack 400",
    battery: "USB-C 90W PD Hub",
    warranty: "3 Thn Burn-In",
    icon: Monitor,
  },
];

function formatIDR(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function ElectronicsStoreDemoPage() {
  const [cat, setCat] = useState<string>("All");
  const [tenor, setTenor] = useState<1 | 3 | 6 | 12>(12);
  const [compareIds, setCompareIds] = useState<string[]>(["e1", "e2"]);
  const [cartIds, setCartIds] = useState<string[]>(["e1"]);

  const visible =
    cat === "All" ? GADGETS : GADGETS.filter((g) => g.category === cat);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length >= 2
        ? [prev[1], id]
        : [...prev, id]
    );
  };

  const toggleCart = (id: string) => {
    setCartIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const compareDevices = compareIds
    .map((id) => GADGETS.find((g) => g.id === id))
    .filter(Boolean) as Gadget[];

  const cartDevices = cartIds
    .map((id) => GADGETS.find((g) => g.id === id))
    .filter(Boolean) as Gadget[];
  const cartTotal = cartDevices.reduce((s, g) => s + g.price, 0);

  const waText = `Halo VOLTIX LABS, saya ingin order (${
    tenor === 1 ? "Cash / QRIS" : `Cicilan 0% ${tenor} Bulan`
  }):\n${cartDevices
    .map((g) => `- ${g.name} (${formatIDR(g.price)})`)
    .join("\n")}\nTotal: ${formatIDR(cartTotal)}`;

  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-[#A3E635]/30">
      {/* Stark Industrial Black + Acid Lime Header */}
      <header className="sticky top-0 z-40 bg-black/90 backdrop-blur-xl border-b border-white/10 px-5 sm:px-10 py-4">
        <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/12 text-xs font-mono text-zinc-300"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>DIVERGIX_HQ</span>
          </Link>

          <span className="text-lg font-mono font-bold tracking-[0.26em] text-white">
            VOLTIX<span className="text-[#A3E635]">.LABS</span>
          </span>

          <a
            href="#voltix-checkout"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#A3E635] text-black text-xs font-mono font-extrabold"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>BAG [{cartDevices.length}]</span>
          </a>
        </div>
      </header>

      {/* APPLE/NOTHING-STYLE BENTO HERO */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-10 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Giant Primary Bento Card */}
          <div className="lg:col-span-8 rounded-3xl p-7 sm:p-10 bg-[#0D0D10] border border-white/10 flex flex-col justify-between gap-8 relative overflow-hidden">
            <div
              className="absolute -right-24 -top-24 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ background: "#A3E635" }}
            />
            <div className="relative z-10 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#A3E635]/15 border border-[#A3E635]/40 text-[11px] font-mono text-[#A3E635]">
                <Zap className="w-3.5 h-3.5" />
                AUTHORIZED FLAGSHIP TECH STORE · 0% INSTALLMENT
              </span>
              <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.04em] leading-[1.0]">
                Precision Hardware.
                <span className="block text-zinc-500">Zero Compromise.</span>
              </h1>
              <p className="text-sm text-zinc-400 max-w-xl leading-relaxed">
                Galeri gadget flagship bergaransi resmi dengan fitur{" "}
                <strong className="text-white">Compare Side-by-Side</strong> dan
                simulasi cicilan 0% langsung di setiap kartu produk.
              </p>
            </div>

            {/* Interactive 0% Installment Tenor Switcher */}
            <div className="relative z-10 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-zinc-400 mr-2">
                SIMULASI CICILAN 0%:
              </span>
              {([1, 3, 6, 12] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setTenor(m)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                    tenor === m
                      ? "bg-[#A3E635] text-black"
                      : "bg-white/[0.06] text-zinc-300 hover:bg-white/12"
                  }`}
                >
                  {m === 1 ? "CASH" : `${m} BLN (0%)`}
                </button>
              ))}
            </div>
          </div>

          {/* Right Stacked Bento Tiles */}
          <div className="lg:col-span-4 grid grid-rows-2 gap-4">
            <div className="rounded-3xl p-6 bg-[#111216] border border-white/10 flex flex-col justify-between">
              <span className="text-[10px] font-mono text-[#A3E635] uppercase">
                IMEI &amp; SERIAL VERIFIED
              </span>
              <div>
                <p className="text-3xl font-bold tracking-tight">100% Resmi</p>
                <p className="text-xs text-zinc-400 mt-1">
                  Garansi resmi Indonesia 1–3 tahun + segel tamper-proof.
                </p>
              </div>
            </div>
            <div className="rounded-3xl p-6 bg-[#A3E635] text-black flex flex-col justify-between">
              <span className="text-[10px] font-mono font-bold uppercase">
                INSTANT TRADE-IN
              </span>
              <div>
                <p className="text-3xl font-black tracking-tight">
                  Tukar Tambah
                </p>
                <p className="text-xs font-semibold text-black/75 mt-1">
                  Potong harga langsung dari perangkat lama Anda dalam 5 menit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GADGET GALLERY (6 DEVICES WITH COMPARE & CICILAN) */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Product Gallery{" "}
            <span className="text-zinc-500 font-mono text-lg">
              [{visible.length}]
            </span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {["All", "Laptop", "Phone", "Audio", "Desk"].map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                  cat === c
                    ? "bg-white text-black"
                    : "bg-white/[0.06] text-zinc-400 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((g) => {
            const Icon = g.icon;
            const inCompare = compareIds.includes(g.id);
            const inCart = cartIds.includes(g.id);
            const monthly = Math.round(g.price / tenor);

            return (
              <motion.div
                key={g.id}
                whileHover={{ y: -4 }}
                className="rounded-3xl p-6 bg-[#0D0D10] border border-white/10 hover:border-[#A3E635]/50 transition-all flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="h-44 rounded-2xl bg-gradient-to-br from-[#18181D] to-[#08080A] border border-white/[0.08] flex flex-col items-center justify-center relative mb-5">
                    <Icon className="w-16 h-16 text-zinc-200 drop-shadow-[0_0_24px_rgba(163,230,53,0.22)]" />
                    <span className="absolute top-3 left-3 text-[10px] font-mono text-zinc-400 uppercase">
                      {g.category}
                    </span>
                    <button
                      onClick={() => toggleCompare(g.id)}
                      className={`absolute top-3 right-3 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold cursor-pointer transition-colors ${
                        inCompare
                          ? "bg-[#A3E635] text-black"
                          : "bg-white/10 text-zinc-300 hover:bg-white/20"
                      }`}
                    >
                      {inCompare ? "✓ COMPARING" : "+ COMPARE"}
                    </button>
                  </div>

                  <h3 className="text-xl font-bold">{g.name}</h3>
                  <div className="mt-3 space-y-1 text-xs font-mono text-zinc-400">
                    <p>CPU: {g.chip}</p>
                    <p>DSP: {g.display}</p>
                    <p>PWR: {g.battery}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <div>
                    <p className="text-xl font-bold text-white">
                      {formatIDR(g.price)}
                    </p>
                    {tenor > 1 && (
                      <p className="text-xs font-mono text-[#A3E635]">
                        Cicilan 0%: {formatIDR(monthly)} / bln × {tenor}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => toggleCart(g.id)}
                    className={`w-full py-3 rounded-xl text-xs font-mono font-extrabold cursor-pointer transition-colors ${
                      inCart
                        ? "bg-[#A3E635] text-black"
                        : "bg-white text-black hover:bg-[#A3E635]"
                    }`}
                  >
                    {inCart ? "✓ ADDED TO BAG" : "+ ADD TO BAG"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SIDE-BY-SIDE SPEC COMPARISON TABLE */}
      {compareDevices.length > 0 && (
        <section className="max-w-[1380px] mx-auto px-5 sm:px-10 py-10">
          <div className="rounded-3xl p-6 sm:p-8 bg-[#0D0D10] border border-[#A3E635]/30 space-y-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#A3E635] uppercase">
                <Scale className="w-4 h-4" />
                <span>Side-by-Side Spec Comparison (Pilih Hingga 2 Produk)</span>
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {compareDevices.map((d) => (
                <div
                  key={d.id}
                  className="p-5 rounded-2xl bg-black border border-white/10 space-y-2 text-xs font-mono"
                >
                  <p className="text-base font-sans font-bold text-white">
                    {d.name}
                  </p>
                  <p className="text-[#A3E635] font-bold">
                    {formatIDR(d.price)}
                  </p>
                  <div className="pt-2 border-t border-white/10 space-y-1 text-zinc-400">
                    <p>Chipset: {d.chip}</p>
                    <p>Display: {d.display}</p>
                    <p>Battery: {d.battery}</p>
                    <p>Warranty: {d.warranty}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CHECKOUT FOOTER */}
      <footer id="voltix-checkout" className="max-w-[1380px] mx-auto px-5 sm:px-10 py-10">
        <div className="rounded-3xl p-6 sm:p-8 bg-[#111216] border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-xs font-mono text-[#A3E635] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>
                {cartDevices.length} Unit Dipilih ·{" "}
                {tenor === 1 ? "Cash" : `Cicilan 0% ${tenor} Bulan`}
              </span>
            </p>
            <p className="text-3xl font-bold">{formatIDR(cartTotal)}</p>
          </div>
          <a
            href={`https://wa.me/6283177037431?text=${encodeURIComponent(waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#A3E635] hover:bg-white text-black text-xs font-mono font-black transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>ORDER VIA VOLTIX CONCIERGE WA</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
