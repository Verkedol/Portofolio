"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Sparkles,
  Wrench,
  Wind,
  Gauge,
  Car,
} from "lucide-react";

type ZoneId = "all" | "engine" | "wheels" | "cabin" | "body";

interface AutoService {
  id: string;
  zone: Exclude<ZoneId, "all">;
  name: string;
  duration: string;
  warranty: string;
  price: number;
  detail: string;
}

const CAR_SERVICES: AutoService[] = [
  {
    id: "s1",
    zone: "engine",
    name: "Servis Berkala 10.000Km + Oli Full Synthetic",
    duration: "90 Menit",
    warranty: "30 Hari",
    price: 980000,
    detail: "4L Oli Full Synthetic, Filter Oli, Tune-Up & 32-Point OBD-II Scan.",
  },
  {
    id: "s2",
    zone: "engine",
    name: "Purging Diesel / Carbon Clean Injektor",
    duration: "60 Menit",
    warranty: "30 Hari",
    price: 550000,
    detail: "Bersihkan ruang bakar & injektor tanpa bongkar mesin, BBM makin irit.",
  },
  {
    id: "s3",
    zone: "wheels",
    name: "Spooring 3D Laser + Balancing 4 Roda + Nitrogen",
    duration: "45 Menit",
    warranty: "14 Hari",
    price: 350000,
    detail: "Kalibrasi sudut roda presisi komputer agar setir lurus & ban awet.",
  },
  {
    id: "s4",
    zone: "wheels",
    name: "Service Rem 4 Roda + Bubut Disc Brake",
    duration: "75 Menit",
    warranty: "30 Hari",
    price: 480000,
    detail: "Hilangkan getar saat mengerem kecepatan tinggi & kuras minyak rem.",
  },
  {
    id: "s5",
    zone: "cabin",
    name: "Flushing AC Tanpa Bongkar + Fogging Steril",
    duration: "60 Menit",
    warranty: "30 Hari",
    price: 495000,
    detail: "Mesin AC recovery otomatis, ganti oli kompresor & filter kabin HEPA.",
  },
  {
    id: "s6",
    zone: "body",
    name: "Nano Ceramic Coating 9H + Paint Correction 3-Step",
    duration: "1 Hari",
    warranty: "3 Tahun",
    price: 3250000,
    detail: "Kilau showroom permanen, efek daun talas hydrophobic & anti UV.",
  },
];

const HOTSPOTS: {
  id: Exclude<ZoneId, "all">;
  label: string;
  top: string;
  left: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "engine", label: "Engine & OBD-II", top: "24%", left: "50%", icon: Gauge },
  { id: "wheels", label: "Kaki-Kaki & Rem", top: "48%", left: "22%", icon: Wrench },
  { id: "cabin", label: "AC & Interior", top: "52%", left: "50%", icon: Wind },
  { id: "body", label: "Paint & Coating 9H", top: "74%", left: "68%", icon: Sparkles },
];

function formatIDR(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function BengkelMobilDemoPage() {
  const [zone, setZone] = useState<ZoneId>("all");
  const [carClass, setCarClass] = useState<"City Car" | "MPV / Sedan" | "SUV / Euro">("MPV / Sedan");
  const [selectedIds, setSelectedIds] = useState<string[]>(["s1", "s3"]);
  const [pickup, setPickup] = useState(true);

  const mult =
    carClass === "City Car" ? 1 : carClass === "MPV / Sedan" ? 1.15 : 1.35;

  const visibleServices =
    zone === "all"
      ? CAR_SERVICES
      : CAR_SERVICES.filter((s) => s.zone === zone);

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const chosen = CAR_SERVICES.filter((s) => selectedIds.includes(s.id));
  const total = chosen.reduce((sum, s) => sum + Math.round(s.price * mult), 0);

  const waText = `Halo KRONOS AUTO WORKS, saya ingin booking servis (${carClass}${
    pickup ? " · Jemput-Antar Unit" : ""
  }):\n${chosen
    .map((s) => `- ${s.name} (${formatIDR(Math.round(s.price * mult))})`)
    .join("\n")}\nTotal Estimasi: ${formatIDR(total)}`;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] selection:bg-[#DC2626]/15">
      {/* Swiss Dealership Showroom Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-5 sm:px-10 py-3.5">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#0F172A]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>DivergixStudio HQ</span>
          </Link>

          <span className="text-base sm:text-lg font-black tracking-[0.22em] uppercase text-[#0F172A]">
            KRONOS <span className="text-[#DC2626]">AUTO</span> WORKS
          </span>

          <a
            href={`https://wa.me/6283177037431?text=${encodeURIComponent(waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-[#0F172A] hover:bg-[#DC2626] text-white text-xs font-bold transition-colors"
          >
            Book Concierge · {formatIDR(total)}
          </a>
        </div>
      </header>

      {/* SPLIT-SCREEN DEALERSHIP BLUEPRINT + INTERACTIVE SERVICE GALLERY */}
      <main className="max-w-[1400px] mx-auto px-5 sm:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT STICKY INTERACTIVE CAR HOTSPOT BLUEPRINT */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 rounded-3xl p-6 sm:p-7 bg-[#0F172A] text-white shadow-xl space-y-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#DC2626] text-white text-[10px] font-extrabold uppercase tracking-[0.18em]">
              Interactive Car Inspection Blueprint
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold mt-2.5 tracking-tight">
              Klik Area Mobil untuk Filter Layanan
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Standar dealer resmi dengan diagnosa komputer OBD-II &amp; garansi
              pengerjaan hingga 3 tahun.
            </p>
          </div>

          {/* Interactive Top-Down Stylized Car Blueprint with Clickable Pulsing Hotspots */}
          <div className="relative h-[340px] rounded-2xl bg-gradient-to-b from-[#1E293B] to-[#0B1120] border border-white/10 flex items-center justify-center overflow-hidden">
            {/* Blueprint grid lines */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
            {/* Top-down modern coupe/SUV vector silhouette */}
            <svg viewBox="0 0 180 320" className="h-[280px] w-auto relative z-10" fill="none">
              <rect
                x="35"
                y="22"
                width="110"
                height="276"
                rx="42"
                fill="rgba(255,255,255,0.06)"
                stroke="#94A3B8"
                strokeWidth="2"
              />
              {/* Windshield & rear glass */}
              <path d="M52 108 Q90 88 128 108 L122 146 H58 Z" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" strokeWidth="1.2" />
              <path d="M58 212 H122 L126 248 Q90 262 54 248 Z" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" strokeWidth="1.2" />
              {/* Wheels */}
              <rect x="24" y="64" width="11" height="44" rx="4" fill="#DC2626" />
              <rect x="145" y="64" width="11" height="44" rx="4" fill="#DC2626" />
              <rect x="24" y="212" width="11" height="44" rx="4" fill="#DC2626" />
              <rect x="145" y="212" width="11" height="44" rx="4" fill="#DC2626" />
            </svg>

            {/* 4 Clickable Inspection Hotspots */}
            {HOTSPOTS.map((hs) => {
              const Icon = hs.icon;
              const active = zone === hs.id;
              return (
                <button
                  key={hs.id}
                  onClick={() => setZone(active ? "all" : hs.id)}
                  style={{ top: hs.top, left: hs.left }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer shadow-lg ${
                    active
                      ? "bg-[#DC2626] text-white scale-110 ring-4 ring-[#DC2626]/35"
                      : "bg-white text-[#0F172A] hover:bg-[#DC2626] hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="whitespace-nowrap">{hs.label}</span>
                </button>
              );
            })}
          </div>

          {/* Car Class Selector + Home Pickup Toggle */}
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
              Tipe Kendaraan Anda
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(["City Car", "MPV / Sedan", "SUV / Euro"] as const).map((cls) => (
                <button
                  key={cls}
                  onClick={() => setCarClass(cls)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    carClass === cls
                      ? "bg-white text-[#0F172A] border-white"
                      : "bg-white/5 text-slate-300 border-white/15"
                  }`}
                >
                  {cls}
                </button>
              ))}
            </div>

            <button
              onClick={() => setPickup((v) => !v)}
              className={`w-full p-3 rounded-xl border text-xs font-semibold flex items-center justify-between cursor-pointer ${
                pickup
                  ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-200"
                  : "bg-white/5 border-white/15 text-slate-300"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Car className="w-4 h-4" />
                Layanan Jemput-Antar Mobil (Gratis Area Kota)
              </span>
              <span>{pickup ? "AKTIF ✓" : "OFF"}</span>
            </button>
          </div>
        </div>

        {/* RIGHT SERVICE & DETAILING GALLERY */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DC2626]">
                Service &amp; Detailing Gallery
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A]">
                {zone === "all"
                  ? "Semua Paket Perawatan Mobil (6)"
                  : `Filter Area: ${zone.toUpperCase()}`}
              </h2>
            </div>
            {zone !== "all" && (
              <button
                onClick={() => setZone("all")}
                className="text-xs font-bold text-[#DC2626] underline cursor-pointer"
              >
                Tampilkan Semua
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {visibleServices.map((svc) => {
              const checked = selectedIds.includes(svc.id);
              const price = Math.round(svc.price * mult);
              return (
                <motion.button
                  key={svc.id}
                  type="button"
                  whileHover={{ y: -3 }}
                  onClick={() => toggleService(svc.id)}
                  className={`text-left rounded-2xl p-5 border-2 transition-all flex flex-col justify-between gap-4 cursor-pointer ${
                    checked
                      ? "bg-white border-[#DC2626] shadow-[0_14px_35px_rgba(220,38,38,0.12)]"
                      : "bg-white border-slate-200 hover:border-slate-400"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase mb-2.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {svc.duration} · Garansi {svc.warranty}
                      </span>
                      {checked && (
                        <CheckCircle2 className="w-5 h-5 text-[#DC2626]" />
                      )}
                    </div>
                    <h3 className="text-base font-extrabold text-[#0F172A] leading-snug">
                      {svc.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                      {svc.detail}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-lg font-black text-[#0F172A]">
                      {formatIDR(price)}
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        checked ? "text-[#DC2626]" : "text-slate-400"
                      }`}
                    >
                      {checked ? "Dipilih ✓" : "+ Pilih Paket"}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Summary Checkout Card */}
          <div className="rounded-3xl p-6 bg-white border-2 border-[#0F172A] flex flex-col sm:flex-row items-center justify-between gap-5 shadow-md">
            <div>
              <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#DC2626]" />
                <span>
                  {chosen.length} Layanan · {carClass}
                </span>
              </p>
              <p className="text-3xl font-black text-[#0F172A] mt-0.5">
                {formatIDR(total)}
              </p>
            </div>
            <a
              href={`https://wa.me/6283177037431?text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#DC2626] hover:bg-[#0F172A] text-white text-xs font-extrabold transition-colors shadow-md"
            >
              <Phone className="w-4 h-4" />
              <span>Booking Jadwal Servis WA</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
