"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Wrench,
  Gauge,
  Clock,
  CheckCircle2,
  Phone,
  Flame,
  Plus,
  Minus,
} from "lucide-react";

const PIT_BAYS = [
  {
    bay: "PIT 01",
    status: "AVAILABLE",
    bike: "Slot Kosong · Siap Naik Lift",
    est: "0 Menit",
    color: "text-emerald-400 border-emerald-400/40 bg-emerald-400/10",
  },
  {
    bay: "PIT 02",
    status: "IN SERVICE",
    bike: "Yamaha NMAX 155 · Servis CVT",
    est: "Selesai 12 mnt",
    color: "text-[#FF5500] border-[#FF5500]/40 bg-[#FF5500]/10",
  },
  {
    bay: "PIT 03",
    status: "AVAILABLE",
    bike: "Express Oil Change Bay",
    est: "0 Menit",
    color: "text-emerald-400 border-emerald-400/40 bg-emerald-400/10",
  },
];

const PARTS_AND_SERVICES = [
  {
    id: "m1",
    code: "SVC-01",
    name: "Motul 5100 10W-40 + Cek 15 Titik",
    type: "Oli & Express",
    price: 125000,
    time: "20 mnt",
  },
  {
    id: "m2",
    code: "SVC-02",
    name: "Tune-Up Injeksi + ECU Scanner + TB Clean",
    type: "Engine",
    price: 165000,
    time: "45 mnt",
  },
  {
    id: "m3",
    code: "PRT-03",
    name: "Paket Servis CVT + Roller Daytona + Grease",
    type: "CVT Matic",
    price: 215000,
    time: "40 mnt",
  },
  {
    id: "m4",
    code: "PRT-04",
    name: "Kampas Rem Brembo + Kuras DOT-4 Fluid",
    type: "Braking",
    price: 195000,
    time: "30 mnt",
  },
  {
    id: "m5",
    code: "PRT-05",
    name: "Busi NGK Laser Iridium Performance",
    type: "Ignition",
    price: 145000,
    time: "15 mnt",
  },
  {
    id: "m6",
    code: "PRT-06",
    name: "Ban Pirelli Diablo Rosso Sport (Pasang Nitrogen)",
    type: "Tires",
    price: 465000,
    time: "25 mnt",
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
  const [bikeModel, setBikeModel] = useState("Yamaha NMAX / Honda PCX");
  const [workOrder, setWorkOrder] = useState<Record<string, number>>({
    m1: 1,
    m3: 1,
  });

  const orderItems = PARTS_AND_SERVICES.map((s) => ({
    ...s,
    qty: workOrder[s.id] || 0,
  })).filter((s) => s.qty > 0);

  const totalCost = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  const waText = `Halo APEX MOTO GARAGE, saya ingin booking ${selectedPit} untuk motor ${bikeModel}:\n${orderItems
    .map((i) => `- ${i.qty}× ${i.name} (${formatIDR(i.price * i.qty)})`)
    .join("\n")}\nTotal Estimasi: ${formatIDR(totalCost)}`;

  return (
    <div className="min-h-screen bg-[#141414] text-[#FAFAFA] selection:bg-[#FF5500]/40">
      {/* Brutalist Garage Top Strip */}
      <header className="sticky top-0 z-40 bg-[#141414]/95 backdrop-blur-md border-b-2 border-[#FF5500] px-5 sm:px-10 py-3.5">
        <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-xs font-mono font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>DIVERGIX HQ</span>
          </Link>

          <span className="text-lg sm:text-xl font-black tracking-[0.14em] uppercase">
            APEX <span className="text-[#FF5500]">MOTO</span> GARAGE
          </span>

          <a
            href="#work-order"
            className="px-4 py-2 bg-[#FF5500] text-black text-xs font-mono font-black uppercase"
          >
            WO: {formatIDR(totalCost)}
          </a>
        </div>
      </header>

      {/* BRUTALIST HERO WITH REAL NANO BANANA GARAGE PHOTO + LIVE 3-PIT BAY BOARD */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-10 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#FF5500] text-black text-xs font-mono font-black uppercase">
            <Flame className="w-3.5 h-3.5" />
            DIGITAL PIT BOOKING · NO MORE LONG QUEUES
          </span>
          <h1
            className="text-5xl sm:text-7xl font-black uppercase leading-[0.9] tracking-tight"
            style={{ fontFamily: "var(--font-condensed), sans-serif" }}
          >
            BOOK YOUR PIT.
            <span className="block text-[#FF5500]">RIDE FASTER.</span>
          </h1>
          <p className="text-sm text-zinc-400 max-w-lg leading-relaxed">
            Pantau status lift hidrolik Pit Bay secara live, pilih oli &amp;
            sparepart original di galeri, lalu datang langsung naik pit tanpa
            antre!
          </p>

          {/* LIVE 3-PIT BAY TELEMETRY CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {PIT_BAYS.map((pit) => {
              const active = selectedPit === pit.bay;
              return (
                <button
                  key={pit.bay}
                  onClick={() => setSelectedPit(pit.bay)}
                  className={`text-left p-3.5 border-2 transition-all cursor-pointer ${
                    active
                      ? "bg-[#FF5500]/15 border-[#FF5500]"
                      : "bg-[#1C1C1C] border-white/10 hover:border-white/30"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-mono font-black">
                      {pit.bay}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 text-[9px] font-mono font-bold border ${pit.color}`}
                    >
                      {pit.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-300 leading-snug">
                    {pit.bike}
                  </p>
                  <p className="text-[10px] font-mono text-[#FACC15] mt-1.5">
                    WAIT: {pit.est}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative border-2 border-[#FF5500]/60 overflow-hidden bg-[#1C1C1C]">
            <img
              src="/images/demo-bengkel-motor.jpg"
              alt="Apex Moto Garage Hydraulic Pit Bay"
              className="w-full h-[320px] sm:h-[400px] object-cover"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-5 flex items-center justify-between text-xs font-mono">
              <span className="text-[#FF5500] font-bold">
                SELECTED: {selectedPit}
              </span>
              <span className="text-zinc-300">HYDRAULIC LIFT + ECU SCAN</span>
            </div>
          </div>
        </div>
      </section>

      {/* SPAREPART & SERVICE GALLERY + WORK ORDER BUILDER */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-10 py-12 border-t border-white/10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono text-[#FF5500] uppercase">
              Spareparts &amp; Service Gallery
            </p>
            <h2 className="text-3xl font-black uppercase mt-1">
              Rakit Work Order Motor Anda
            </h2>
          </div>
          <input
            type="text"
            value={bikeModel}
            onChange={(e) => setBikeModel(e.target.value)}
            placeholder="Tipe motor Anda..."
            className="px-4 py-2.5 bg-[#1F1F1F] border border-white/20 text-xs font-mono text-white w-64"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PARTS_AND_SERVICES.map((item) => {
            const qty = workOrder[item.id] || 0;
            return (
              <motion.div
                key={item.id}
                whileHover={{ y: -3 }}
                className={`p-5 border-2 flex flex-col justify-between gap-4 ${
                  qty > 0
                    ? "bg-[#1F1A17] border-[#FF5500]"
                    : "bg-[#1B1B1B] border-white/10"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono mb-3">
                    <span className="px-2 py-0.5 bg-white/10 text-zinc-300">
                      {item.code} · {item.type}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#FACC15]">
                      <Clock className="w-3 h-3" /> {item.time}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#FF5500]/15 border border-[#FF5500]/40 flex items-center justify-center shrink-0">
                      {item.type.includes("Engine") ? (
                        <Gauge className="w-5 h-5 text-[#FF5500]" />
                      ) : (
                        <Wrench className="w-5 h-5 text-[#FF5500]" />
                      )}
                    </div>
                    <h3 className="text-base font-extrabold leading-snug">
                      {item.name}
                    </h3>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-lg font-mono font-black text-[#FF5500]">
                    {formatIDR(item.price)}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      disabled={qty === 0}
                      onClick={() =>
                        setWorkOrder((w) => ({
                          ...w,
                          [item.id]: Math.max(0, (w[item.id] || 0) - 1),
                        }))
                      }
                      className="w-8 h-8 bg-white/10 disabled:opacity-30 flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-5 text-center font-mono text-sm font-bold">
                      {qty}
                    </span>
                    <button
                      onClick={() =>
                        setWorkOrder((w) => ({
                          ...w,
                          [item.id]: (w[item.id] || 0) + 1,
                        }))
                      }
                      className="w-8 h-8 bg-[#FF5500] text-black flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Work Order Booking Strip */}
        <div
          id="work-order"
          className="mt-10 p-6 sm:p-8 bg-[#FF5500] text-black flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <p className="text-xs font-mono font-black uppercase flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                WORK ORDER · {selectedPit} · {bikeModel}
              </span>
            </p>
            <p className="text-3xl font-black mt-1">
              Estimasi: {formatIDR(totalCost)}
            </p>
          </div>
          <a
            href={`https://wa.me/6283177037431?text=${encodeURIComponent(waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-black hover:bg-zinc-900 text-[#FACC15] text-xs font-mono font-black uppercase"
          >
            <Phone className="w-4 h-4" />
            <span>KUNCI SLOT {selectedPit} VIA WHATSAPP</span>
          </a>
        </div>
      </section>
    </div>
  );
}
