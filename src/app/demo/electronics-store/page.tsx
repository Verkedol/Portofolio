"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

interface HardwareItem {
  id: string;
  num: string;
  name: string;
  category: "Audio" | "Computing" | "Mobile" | "Desk";
  price: number;
  specLine: string;
  battery: string;
  warranty: string;
  image: string;
}

const HARDWARE: HardwareItem[] = [
  {
    id: "h1",
    num: "N.01",
    name: "ORVEL Studio ANC One",
    category: "Audio",
    price: 4299000,
    specLine: "40MM TITANIUM · SPATIAL LOSSLESS",
    battery: "40H POWER",
    warranty: "2YR OFFICIAL",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "h2",
    num: "N.02",
    name: "AeroBook 14 OLED M-Pro",
    category: "Computing",
    price: 22999000,
    specLine: "32GB UNIFIED · 3K 120HZ OLED",
    battery: "20H ENDURANCE",
    warranty: "2YR OFFICIAL",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "h3",
    num: "N.03",
    name: "TitanPhone 16 Pro 512GB",
    category: "Mobile",
    price: 18499000,
    specLine: "GRADE-5 TITANIUM · 200MP OPTICS",
    battery: "100W CHARGE",
    warranty: "2YR IMEI",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "h4",
    num: "N.04",
    name: "VisionWatch Ultra 49mm",
    category: "Mobile",
    price: 9499000,
    specLine: "SAPPHIRE CRYSTAL · DUAL-FREQ GPS",
    battery: "72H POWER",
    warranty: "2YR OFFICIAL",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "h5",
    num: "N.05",
    name: "Chrono 75% CNC Keyboard",
    category: "Desk",
    price: 2499000,
    specLine: "6063 ALUMINUM · 8KHZ WIRELESS",
    battery: "180H POWER",
    warranty: "1YR REPLACE",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "h6",
    num: "N.06",
    name: "ApexView 32\" Reference Display",
    category: "Desk",
    price: 14999000,
    specLine: "4K QD-OLED · 99% DCI-P3",
    battery: "90W USB-C HUB",
    warranty: "3YR BURN-IN",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80",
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
  const [tenor, setTenor] = useState<1 | 6 | 12>(12);
  const [compareIds, setCompareIds] = useState<string[]>(["h1", "h2"]);
  const [bagIds, setBagIds] = useState<string[]>(["h1"]);

  const toggleBag = (id: string) => {
    setBagIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length >= 2
        ? [prev[1], id]
        : [...prev, id]
    );
  };

  const bagItems = HARDWARE.filter((h) => bagIds.includes(h.id));
  const bagTotal = bagItems.reduce((s, h) => s + h.price, 0);
  const compareItems = HARDWARE.filter((h) => compareIds.includes(h.id));

  const waOrder = `Halo VOLTIX® Hardware Lab, saya ingin order (${
    tenor === 1 ? "Cash" : `Cicilan 0% ${tenor} Bln`
  }):\n${bagItems
    .map((i) => `- ${i.num} ${i.name} (${formatIDR(i.price)})`)
    .join("\n")}\nTotal: ${formatIDR(bagTotal)}`;

  return (
    <div className="min-h-screen bg-[#E4E2DD] text-[#141414] selection:bg-[#7C3AED] selection:text-white">
      {/* ORVEL HEADPHONES STYLE: SWISS MICRO-COLUMNAR DIRECTORY NAVBAR (NO GENERIC BAR!) */}
      <header className="px-6 sm:px-12 pt-6 pb-8 border-b border-[#141414]/12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 sm:grid-cols-5 gap-6 text-[10px] font-mono uppercase tracking-[0.14em] leading-relaxed">
          <div className="space-y-0.5">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 font-bold hover:text-[#7C3AED]"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Divergix HQ</span>
            </Link>
            <p className="text-[#141414]/50">SYS.04 — 2026</p>
          </div>

          <div className="hidden sm:block space-y-0.5 text-[#141414]/70">
            <a href="#devices" className="block hover:text-[#141414]">
              Audio / Computing
            </a>
            <a href="#compare" className="block hover:text-[#141414]">
              Spec Matrix
            </a>
          </div>

          <div className="hidden sm:block space-y-0.5 text-[#141414]/70">
            <p>IMEI Verified</p>
            <p>0% Installment</p>
          </div>

          <div className="hidden sm:block space-y-0.5">
            <span className="text-[#141414]/50 block">Plan Mode</span>
            <div className="flex gap-2">
              {([1, 6, 12] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setTenor(m)}
                  className={`cursor-pointer ${
                    tenor === m
                      ? "text-[#7C3AED] font-bold underline"
                      : "text-[#141414]/60"
                  }`}
                >
                  {m === 1 ? "CASH" : `${m}M`}
                </button>
              ))}
            </div>
          </div>

          <div className="text-right space-y-0.5">
            <a
              href="#voltix-bag"
              className="font-bold hover:text-[#7C3AED] transition-colors"
            >
              Cart ({bagItems.length})
            </a>
            <p className="text-[#7C3AED] font-bold">{formatIDR(bagTotal)}</p>
          </div>
        </div>
      </header>

      {/* ORVEL EDITORIAL HERO: MONOCHROME PHOTOGRAPHY + SINGLE SELECTIVE VIOLET GLOW + CORNER SPECS */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 py-10">
        <div className="relative min-h-[68vh] grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Dramatic Monochrome Hardware Hero Frame with Selective Violet Aura */}
          <div className="lg:col-span-7 relative overflow-hidden bg-[#161618] min-h-[420px]">
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=85"
              alt="Voltix Acoustic & Flagship Hardware"
              className="w-full h-full object-cover grayscale contrast-125 brightness-90"
            />
            {/* Single selective electric violet glow (ORVEL signature!) */}
            <div
              aria-hidden="true"
              className="absolute left-[46%] top-[44%] w-40 h-40 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl opacity-75 mix-blend-screen pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, #C084FC 0%, #7C3AED 45%, transparent 75%)",
              }}
            />
            <span className="absolute top-5 left-5 text-[10px] font-mono uppercase tracking-[0.2em] text-white/75">
              ACTIVE NOISE · 40H POWER
            </span>
            <span className="absolute bottom-5 left-5 text-[10px] font-mono uppercase tracking-[0.2em] text-white/75">
              N.01 — STUDIO ACOUSTICS
            </span>
          </div>

          {/* Right Swiss Typographic Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div className="lg:text-right">
              <h1 className="text-[56px] sm:text-[82px] lg:text-[96px] font-bold tracking-[-0.05em] leading-[0.88] text-[#141414]">
                VOLTIX<span className="text-[#7C3AED] align-top text-3xl">®</span>
              </h1>
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#141414]/60 mt-4">
                FLAGSHIP ELECTRONICS · AUTHORIZED INDONESIA
              </p>
            </div>

            <div className="space-y-6 mt-12 lg:mt-0">
              <p className="text-sm sm:text-base leading-relaxed text-[#141414]/80 max-w-md lg:ml-auto lg:text-right">
                Engineered tools for creators and engineers. Every device ships
                with verified Indonesian IMEI warranty, instant trade-in, and 0%
                installments up to 12 months.
              </p>
              <div className="flex flex-wrap lg:justify-end gap-3">
                <a
                  href="#devices"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#141414] hover:bg-[#7C3AED] text-white text-[11px] font-mono uppercase tracking-[0.2em] transition-colors"
                >
                  <span>Index 06 Devices</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SWISS HAIRLINE 6-DEVICE PHOTOGRAPHY GALLERY */}
      <section
        id="devices"
        className="max-w-[1440px] mx-auto px-6 sm:px-12 py-16 border-t border-[#141414]/15"
      >
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#7C3AED] font-bold">
              Hardware Index · 2026
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] mt-1">
              Selected Devices
            </h2>
          </div>
          <p className="text-[11px] font-mono uppercase text-[#141414]/55">
            {tenor === 1 ? "Cash Pricing" : `Showing 0% / ${tenor} Mo`}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#141414]/15">
          {HARDWARE.map((item) => {
            const inBag = bagIds.includes(item.id);
            const inCompare = compareIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="group border-r border-b border-[#141414]/15 p-6 bg-[#E4E2DD] hover:bg-[#ECEAE5] transition-colors flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#141414]/60 mb-4">
                    <span>
                      {item.num} · {item.category}
                    </span>
                    <button
                      onClick={() => toggleCompare(item.id)}
                      className={`uppercase cursor-pointer ${
                        inCompare
                          ? "text-[#7C3AED] font-bold underline"
                          : "hover:text-[#141414]"
                      }`}
                    >
                      {inCompare ? "Comparing" : "+ Compare"}
                    </button>
                  </div>

                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#161618] mb-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight">
                    {item.name}
                  </h3>
                  <p className="text-[11px] font-mono text-[#141414]/60 mt-1">
                    {item.specLine}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#141414]/12 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-base font-mono font-bold">
                      {formatIDR(item.price)}
                    </p>
                    {tenor > 1 && (
                      <p className="text-[10px] font-mono text-[#7C3AED]">
                        {formatIDR(Math.round(item.price / tenor))} / mo ×{" "}
                        {tenor}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => toggleBag(item.id)}
                    className={`px-4 py-2 text-[10px] font-mono uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                      inBag
                        ? "bg-[#7C3AED] text-white"
                        : "bg-[#141414] text-white hover:bg-[#7C3AED]"
                    }`}
                  >
                    {inBag ? "Selected" : "Add"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* MINIMAL SPEC COMPARE + CHECKOUT BAR */}
      <section
        id="compare"
        className="max-w-[1440px] mx-auto px-6 sm:px-12 pb-16 space-y-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#141414]/15 pt-10">
          {compareItems.map((d) => (
            <div key={d.id} className="space-y-2 font-mono text-xs">
              <p className="text-[10px] text-[#7C3AED] font-bold">
                COMPARE · {d.num}
              </p>
              <p className="text-lg font-sans font-semibold">{d.name}</p>
              <p className="text-[#141414]/70">{d.specLine}</p>
              <p className="text-[#141414]/70">
                {d.battery} · {d.warranty}
              </p>
              <p className="font-bold">{formatIDR(d.price)}</p>
            </div>
          ))}
        </div>

        <div
          id="voltix-bag"
          className="p-6 sm:p-8 bg-[#141414] text-[#E4E2DD] flex flex-col sm:flex-row items-center justify-between gap-5"
        >
          <div className="font-mono">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#C084FC]">
              Voltix Order Sheet ({bagItems.length} Devices)
            </p>
            <p className="text-2xl sm:text-3xl font-bold mt-1">
              {formatIDR(bagTotal)}
            </p>
          </div>
          <a
            href={`https://wa.me/6283177037431?text=${encodeURIComponent(waOrder)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 bg-[#7C3AED] hover:bg-white hover:text-[#141414] text-white text-[11px] font-mono uppercase tracking-[0.2em] font-bold transition-colors"
          >
            Reserve via WhatsApp →
          </a>
        </div>
      </section>
    </div>
  );
}
