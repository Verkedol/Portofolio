"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Minus } from "lucide-react";

const PITS = [
  { id: "PIT 01", state: "OPEN", note: "Hydraulic Lift · Express Oil", wait: "0 MIN" },
  { id: "PIT 02", state: "BUSY", note: "NMAX 155 · CVT Overhaul", wait: "12 MIN" },
  { id: "PIT 03", state: "OPEN", note: "ECU Scan & Injection Bay", wait: "0 MIN" },
];

const SERVICES = [
  {
    id: "m1",
    code: "01",
    name: "Motul 5100 Synthetic + 15-Pt Check",
    time: "20 MIN",
    price: 125000,
    image: "/images/demo-bengkel-motor.jpg",
  },
  {
    id: "m2",
    code: "02",
    name: "ECU Scanner + Throttle Body Clean",
    time: "45 MIN",
    price: 165000,
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "m3",
    code: "03",
    name: "CVT Full Service + Daytona Rollers",
    time: "40 MIN",
    price: 215000,
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "m4",
    code: "04",
    name: "Brembo Brake Pads + DOT-4 Bleed",
    time: "30 MIN",
    price: 195000,
    image:
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "m5",
    code: "05",
    name: "NGK Laser Iridium Spark Upgrade",
    time: "15 MIN",
    price: 145000,
    image:
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "m6",
    code: "06",
    name: "Pirelli Diablo Sport Tire + Nitrogen",
    time: "25 MIN",
    price: 465000,
    image:
      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=800&q=80",
  },
];

function formatIDR(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function BengkelMotorDemoPage() {
  const [selectedPit, setSelectedPit] = useState("PIT 01");
  const [order, setOrder] = useState<Record<string, number>>({ m1: 1, m3: 1 });

  const chosen = SERVICES.map((s) => ({ ...s, qty: order[s.id] || 0 })).filter(
    (s) => s.qty > 0
  );
  const total = chosen.reduce((sum, i) => sum + i.price * i.qty, 0);

  const waText = `Halo APEX MOTO Workshop, booking ${selectedPit}:\n${chosen
    .map((i) => `- ${i.qty}× ${i.name} (${formatIDR(i.price * i.qty)})`)
    .join("\n")}\nTotal: ${formatIDR(total)}`;

  return (
    <div className="min-h-screen bg-[#EFE5CE] text-[#1A1815] selection:bg-[#1A1815] selection:text-[#EFE5CE]">
      {/* CAFE VOLT INSPIRED WIDE-TRACKED ANALOG TOP BAR */}
      <header className="px-6 sm:px-12 py-6">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between text-[11px] uppercase tracking-[0.34em] font-semibold">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 opacity-70 hover:opacity-100"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>D I V E R G I X</span>
          </Link>

          <span className="hidden sm:inline-block">A P E X &nbsp; M O T O</span>

          <div className="flex items-center gap-6">
            <a href="#parts" className="hidden md:inline hover:opacity-65">
              PARTS
            </a>
            <a href="#pit-book" className="hover:opacity-65">
              {selectedPit} ({chosen.length})
            </a>
          </div>
        </div>
      </header>

      {/* CAFE VOLT ASYMMETRICAL SUN-BAKED STUDIO HERO */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 pt-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center min-h-[70vh]">
          {/* Left-of-center motorcycle studio stage casting soft shadow */}
          <div className="lg:col-span-7 relative">
            <div className="relative overflow-hidden shadow-[0_40px_70px_-20px_rgba(26,24,21,0.35)] bg-[#1A1815]">
              <img
                src="/images/demo-bengkel-motor.jpg"
                alt="Apex Moto Workshop Lift"
                className="w-full h-[360px] sm:h-[480px] object-cover"
              />
            </div>
          </div>

          {/* Right Generous Desert Parchment Negative Space + Hand-Brushed Script + Wide-Tracked Copy */}
          <div className="lg:col-span-5 space-y-7 lg:pl-4">
            <h1
              className="text-[64px] sm:text-[84px] leading-[0.88] text-[#1A1815] -rotate-2"
              style={{ fontFamily: "var(--font-caveat), cursive" }}
            >
              Apex Moto
            </h1>

            <div className="space-y-2 text-[11px] sm:text-xs uppercase tracking-[0.28em] font-semibold text-[#1A1815]/80 leading-loose">
              <p>CLASSIC CRAFT ON THE LIFT</p>
              <p className="text-[#9A6B3E]">ZERO QUEUE ON THE ROAD</p>
            </div>

            <p className="text-sm text-[#1A1815]/70 leading-relaxed max-w-sm">
              Pilih slot lift hidrolik secara langsung, rakit paket oli, CVT &amp;
              tune-up injeksi dengan part original, lalu datang tanpa antre.
            </p>

            {/* Minimal Live Pit Selector Strip */}
            <div className="grid grid-cols-3 gap-2 pt-2">
              {PITS.map((pit) => {
                const active = selectedPit === pit.id;
                return (
                  <button
                    key={pit.id}
                    onClick={() => setSelectedPit(pit.id)}
                    className={`p-3 text-left border transition-all cursor-pointer ${
                      active
                        ? "bg-[#1A1815] text-[#EFE5CE] border-[#1A1815]"
                        : "bg-transparent text-[#1A1815] border-[#1A1815]/25 hover:border-[#1A1815]"
                    }`}
                  >
                    <p className="text-[10px] font-mono font-bold tracking-widest">
                      {pit.id}
                    </p>
                    <p className="text-[10px] opacity-75 mt-1">{pit.wait}</p>
                  </button>
                );
              })}
            </div>

            {/* Cafe Volt Hair-Thin Line + Sharp Dark ORDER NOW Button */}
            <div className="pt-4 flex items-center gap-5">
              <div className="flex-1 h-px bg-[#1A1815]/25 relative">
                <div className="absolute left-0 top-0 h-[2px] w-1/3 bg-[#1A1815]" />
              </div>
              <a
                href="#parts"
                className="px-7 py-3.5 bg-[#1A1815] hover:bg-[#9A6B3E] text-[#EFE5CE] text-[11px] uppercase tracking-[0.26em] font-semibold transition-colors whitespace-nowrap"
              >
                BOOK PIT NOW
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* REAL-PHOTO SPAREPARTS & SERVICE GALLERY */}
      <section
        id="parts"
        className="bg-[#F6EFE0] border-t border-[#1A1815]/12 py-20 px-6 sm:px-12"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#9A6B3E] font-bold">
                Parts &amp; Tuning Catalog
              </p>
              <h2
                className="text-4xl sm:text-5xl font-normal mt-1"
                style={{ fontFamily: "var(--font-serif-editorial), serif" }}
              >
                Workshop Menu
              </h2>
            </div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] opacity-65">
              Active Lift: {selectedPit}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((svc) => {
              const qty = order[svc.id] || 0;
              return (
                <article
                  key={svc.id}
                  className="group bg-[#EFE5CE]/60 border border-[#1A1815]/15 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#1A1815]">
                      <img
                        src={svc.image}
                        alt={svc.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#EFE5CE] text-[#1A1815] text-[10px] font-mono font-bold">
                        {svc.code} · {svc.time}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-bold leading-snug">
                        {svc.name}
                      </h3>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#1A1815]/10 flex items-center justify-between">
                    <span className="text-sm font-mono font-bold">
                      {formatIDR(svc.price)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        disabled={qty === 0}
                        onClick={() =>
                          setOrder((o) => ({
                            ...o,
                            [svc.id]: Math.max(0, (o[svc.id] || 0) - 1),
                          }))
                        }
                        className="w-7 h-7 border border-[#1A1815]/25 disabled:opacity-30 flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-4 text-center font-mono text-xs font-bold">
                        {qty}
                      </span>
                      <button
                        onClick={() =>
                          setOrder((o) => ({
                            ...o,
                            [svc.id]: (o[svc.id] || 0) + 1,
                          }))
                        }
                        className="w-7 h-7 bg-[#1A1815] text-[#EFE5CE] flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div
            id="pit-book"
            className="mt-14 pt-8 border-t border-[#1A1815]/15 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#9A6B3E]">
                Work Order · {selectedPit}
              </p>
              <p className="text-3xl font-mono font-bold mt-1">
                {formatIDR(total)}
              </p>
            </div>
            <a
              href={`https://wa.me/6283177037431?text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#1A1815] hover:bg-[#9A6B3E] text-[#EFE5CE] text-[11px] uppercase tracking-[0.24em] font-bold transition-colors"
            >
              Lock {selectedPit} via WhatsApp →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
