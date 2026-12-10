"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Mountain,
  Compass,
  Users,
  CheckCircle2,
  Calendar,
  MapPin,
  Camera,
  ShieldCheck,
  Sparkles,
  Phone,
  Flame,
  Waves,
} from "lucide-react";
import {
  ASTRAJINGGA_PACKAGES,
  OPTIONAL_ADDONS,
  INCLUDED_FACILITIES,
} from "@/data/astrajingga";

function formatIDR(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function Tilt3DCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hover: false });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (y - 0.5) * -10,
      ry: (x - 0.5) * 10,
      gx: x * 100,
      gy: y * 100,
      hover: true,
    });
  };

  return (
    <div className="[perspective:1100px]">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() =>
          setTilt((t) => ({ ...t, rx: 0, ry: 0, hover: false }))
        }
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className={`relative overflow-hidden ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.hover ? 1 : 0,
            background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(250,204,21,0.16), transparent 70%)`,
          }}
        />
        {children}
      </motion.div>
    </div>
  );
}

export default function AstrajinggaTourPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // 3D Multi-layer scroll parallax transforms
  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const farMountainY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const midMountainY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const heroContentY = useTransform(scrollYProgress, [0, 1], ["0%", "36%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  // Interactive Catalog & Calculator State
  const [duration, setDuration] = useState<"1D" | "2D1N">("1D");
  const [selectedPkgId, setSelectedPkgId] = useState("1d-op3");
  const [origin, setOrigin] = useState<"bandung" | "jabodetabek">("bandung");
  const [selectedPax, setSelectedPax] = useState(35);
  const [addonQty, setAddonQty] = useState<Record<string, number>>({
    "kambing-guling": 0,
    "ayam-bakar": 0,
    kayaking: 0,
  });

  const filteredPackages = ASTRAJINGGA_PACKAGES.filter(
    (p) => p.duration === duration
  );

  const activePkg =
    filteredPackages.find((p) => p.id === selectedPkgId) ?? filteredPackages[0];

  const handleDurationSwitch = (next: "1D" | "2D1N") => {
    setDuration(next);
    const first = ASTRAJINGGA_PACKAGES.find((p) => p.duration === next);
    if (first) setSelectedPkgId(first.id);
  };

  const priceRow =
    activePkg.prices.find((r) => r.pax === selectedPax) ?? activePkg.prices[0];
  const pricePerPax =
    origin === "bandung" ? priceRow.bandung : priceRow.jabodetabek;
  const baseTotal = pricePerPax * selectedPax;
  const addonTotal = OPTIONAL_ADDONS.reduce(
    (sum, a) => sum + (addonQty[a.id] || 0) * a.price,
    0
  );
  const grandTotal = baseTotal + addonTotal;

  const waMessage = `Halo Astrajingga Tour, saya ingin request penawaran Gathering Pangalengan:\n- Paket: ${activePkg.name} (${duration === "1D" ? "One Day Tour" : "2 Hari 1 Malam"})\n- Start: ${origin === "bandung" ? "Bandung" : "Jabodetabek"}\n- Peserta: ${selectedPax} PAX\n- Estimasi Total: ${formatIDR(grandTotal)}`;

  return (
    <div className="min-h-screen bg-[#072617] text-white selection:bg-[#FACC15]/30">
      {/* Sticky Studio & Brand Bar */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 py-3.5 bg-[#062114]/85 backdrop-blur-xl border-b border-emerald-200/15">
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium text-emerald-100 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>DivergixStudio HQ</span>
            </Link>
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-white/15">
              <Mountain className="w-4 h-4 text-[#FACC15]" />
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-white">
                ASTRAJINGGA <span className="text-[#FACC15]">TOUR</span>
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-emerald-100/80">
            <a href="#paket" className="hover:text-[#FACC15] transition-colors">
              Paket Gathering
            </a>
            <a
              href="#kalkulator"
              className="hover:text-[#FACC15] transition-colors"
            >
              Kalkulator Harga
            </a>
            <a
              href="#fasilitas"
              className="hover:text-[#FACC15] transition-colors"
            >
              Fasilitas &amp; S&amp;K
            </a>
          </nav>

          <a
            href={`https://wa.me/6285795111522?text=${encodeURIComponent(
              waMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FACC15] hover:bg-[#fde047] text-[#062114] text-xs font-bold transition-colors shadow-[0_6px_24px_rgba(250,204,21,0.3)]"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Booking WA</span>
          </a>
        </div>
      </header>

      {/* SECTION 1: 3D MULTI-LAYER PARALLAX HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[96vh] flex items-center justify-center overflow-hidden pt-24 pb-20 px-5 sm:px-10"
      >
        {/* Layer 1: Nano Banana Situ Cileunca Aerial Photo (3D Scroll Parallax) */}
        <motion.div
          style={{ y: skyY }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src="/images/astrajingga-hero.jpg"
            alt="Situ Cileunca Pangalengan Gathering"
            className="w-full h-[118%] object-cover object-center scale-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,33,20,0.58) 0%, rgba(7,38,23,0.42) 45%, rgba(7,38,23,0.92) 92%, #072617 100%)",
            }}
          />
        </motion.div>

        {/* Layer 2: Distant Pangalengan Peaks (Parallax Medium) */}
        <motion.div
          style={{ y: farMountainY }}
          className="absolute inset-x-0 bottom-0 h-[62vh] pointer-events-none"
        >
          <svg
            viewBox="0 0 1440 520"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <defs>
              <linearGradient id="aj-mtn-far" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#196E47" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#09331E" />
              </linearGradient>
              <linearGradient id="aj-lake" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.42" />
                <stop offset="50%" stopColor="#0E5A7A" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#072617" />
              </linearGradient>
            </defs>
            <path
              d="M0 240 L160 145 L330 205 L520 95 L720 185 L940 80 L1140 165 L1310 110 L1440 160 L1440 520 L0 520 Z"
              fill="url(#aj-mtn-far)"
            />
            {/* Situ Cileunca Lake Reflection */}
            <rect x="0" y="315" width="1440" height="205" fill="url(#aj-lake)" />
          </svg>
        </motion.div>

        {/* Layer 3: Foreground Emerald Pine Ridge & A-Frame Glamping Silhouettes */}
        <motion.div
          style={{ y: midMountainY }}
          className="absolute inset-x-0 bottom-0 h-[36vh] pointer-events-none"
        >
          <svg
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <path
              d="M0 160 Q280 95 560 155 T1120 135 T1440 150 L1440 320 L0 320 Z"
              fill="#072617"
            />
            {/* A-Frame Lakeside Cabins on right */}
            <g fill="#0D4228" stroke="#FACC15" strokeOpacity="0.45" strokeWidth="1.5">
              <polygon points="1160,150 1190,102 1220,150" />
              <polygon points="1225,152 1255,104 1285,152" />
              <polygon points="1290,154 1320,106 1350,154" />
            </g>
          </svg>
        </motion.div>

        {/* Foreground Hero Content with 3D Depth */}
        <motion.div
          style={{ y: heroContentY, opacity: heroOpacity }}
          className="relative z-10 max-w-[1260px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FACC15] text-[#062114] text-xs font-extrabold tracking-[0.16em] uppercase shadow-[0_6px_25px_rgba(250,204,21,0.35)]">
              <Compass className="w-3.5 h-3.5" />
              <span>PT. Astrajingga Ceria Wisata · Katalog Resmi 2026–2027</span>
            </div>

            <h1 className="text-[42px] sm:text-[62px] lg:text-[72px] font-extrabold tracking-[-0.03em] leading-[1.02] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.4)]">
              Gathering
              <span className="block text-[#FACC15]">Pangalengan</span>
            </h1>

            <p className="text-base sm:text-lg text-emerald-50/90 max-w-xl leading-relaxed">
              Bersama menciptakan pengalaman tak terlupakan di ketinggian
              1400–1500 Mdpl Situ Cileunca. Paket Corporate Outbound, Rafting
              Sungai Palayangan 5Km, Flying Fox, Paintball &amp; Glamping Tepi
              Danau — <strong className="text-[#FACC15]">No Hidden Cost</strong>.
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                "Team Building",
                "Rafting 5Km",
                "Flying Fox 200m",
                "Paintball War",
                "Glamping Danau",
                "Video Drone",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full bg-[#062114]/70 border border-emerald-200/25 text-xs font-medium text-emerald-50 backdrop-blur-md"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#kalkulator"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FACC15] hover:bg-[#fde047] text-[#062114] text-sm font-extrabold transition-all shadow-[0_10px_30px_rgba(250,204,21,0.35)]"
              >
                <span>Hitung Budget Gathering</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#paket"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/25 text-white text-sm font-semibold backdrop-blur-md transition-all"
              >
                <span>Lihat 6 Paket Tour</span>
              </a>
            </div>
          </div>

          {/* Right: 3D Floating Highlight Card */}
          <div className="lg:col-span-5">
            <Tilt3DCard className="rounded-[28px] p-5 sm:p-6 bg-[#062114]/85 border border-emerald-200/20 backdrop-blur-xl shadow-[0_32px_90px_rgba(0,0,0,0.55)]">
              <div className="relative h-40 rounded-2xl overflow-hidden mb-4 border border-white/15">
                <img
                  src="/images/astrajingga-rafting.jpg"
                  alt="Rafting Sungai Palayangan Pangalengan"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062114] via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 px-2.5 py-1 rounded-full bg-[#FACC15] text-[#062114] text-[10px] font-extrabold uppercase tracking-wider">
                  Rafting Sungai Palayangan 5Km
                </span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#FACC15] uppercase">
                  Start Bandung &amp; Jabodetabek
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-[10px] font-semibold text-emerald-200">
                  VALID S/D DES 2027
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/10">
                  <Waves className="w-5 h-5 text-sky-300 mb-2" />
                  <p className="text-xs text-emerald-100/70">One Day Tour</p>
                  <p className="text-lg font-bold text-white mt-0.5">
                    Mulai Rp 360rb
                  </p>
                  <p className="text-[10px] text-emerald-200/70">/ pax (55 PAX)</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/10">
                  <Flame className="w-5 h-5 text-[#FACC15] mb-2" />
                  <p className="text-xs text-emerald-100/70">2 Hari 1 Malam</p>
                  <p className="text-lg font-bold text-white mt-0.5">
                    Mulai Rp 588rb
                  </p>
                  <p className="text-[10px] text-emerald-200/70">
                    / pax + Glamping
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-emerald-50/90 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#FACC15] shrink-0" />
                  <span>
                    Termasuk <strong>Profesional Photo, Videographer &amp; Video Drone</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                  <span>
                    Harga mengikat, asuransi standar &amp; <strong>No Hidden Cost</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-sky-300 shrink-0" />
                  <span>Penjemputan Bandung (07.00) &amp; Jabodetabek (05.00)</span>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: INTERACTIVE PACKAGE SHOWCASE (3D TILT CARDS) */}
      <section
        id="paket"
        className="py-20 px-5 sm:px-10 bg-gradient-to-b from-[#072617] to-[#0A3520]"
      >
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold tracking-[0.22em] text-[#FACC15] uppercase mb-2">
                Katalog Paket Gathering Pangalengan
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                Pilih Durasi &amp; Paket Outbound
              </h2>
            </div>

            {/* Duration Switcher */}
            <div className="inline-flex p-1.5 rounded-full bg-[#051B10] border border-emerald-200/20 self-start">
              <button
                onClick={() => handleDurationSwitch("1D")}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  duration === "1D"
                    ? "bg-[#FACC15] text-[#062114] shadow-md"
                    : "text-emerald-100/80 hover:text-white"
                }`}
              >
                One Day Tour (3 Paket)
              </button>
              <button
                onClick={() => handleDurationSwitch("2D1N")}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  duration === "2D1N"
                    ? "bg-[#FACC15] text-[#062114] shadow-md"
                    : "text-emerald-100/80 hover:text-white"
                }`}
              >
                2 Hari 1 Malam (3 Paket)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {filteredPackages.map((pkg) => {
              const isSelected = pkg.id === activePkg.id;
              const lowest = pkg.prices[pkg.prices.length - 1];
              return (
                <Tilt3DCard
                  key={pkg.id}
                  className={`rounded-[26px] p-6 sm:p-7 border transition-all flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#0D4A2B] border-[#FACC15] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                      : "bg-[#062114]/80 border-emerald-200/15 hover:border-emerald-200/40"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-[#FACC15]/15 border border-[#FACC15]/35 text-[10px] font-bold tracking-[0.16em] text-[#FACC15] uppercase">
                        {pkg.code}
                      </span>
                      <span className="text-[11px] font-medium text-emerald-200">
                        {pkg.highlight}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white">{pkg.name}</h3>
                    <p className="text-sm text-emerald-100/75 mt-2 leading-relaxed">
                      {pkg.subtitle}
                    </p>

                    <div className="mt-5 space-y-2">
                      {pkg.activities.map((act) => (
                        <div
                          key={act}
                          className="flex items-center gap-2 text-xs sm:text-sm text-emerald-50"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0" />
                          <span>{act}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/10">
                    <div className="flex items-end justify-between mb-4">
                      <div>
                        <p className="text-[11px] text-emerald-200/70">
                          Mulai dari (55 PAX · Bandung)
                        </p>
                        <p className="text-2xl font-extrabold text-[#FACC15]">
                          {formatIDR(lowest.bandung)}
                          <span className="text-xs font-normal text-emerald-100/75">
                            {" "}
                            / pax
                          </span>
                        </p>
                      </div>
                    </div>
                    <a
                      href="#kalkulator"
                      onClick={() => setSelectedPkgId(pkg.id)}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all ${
                        isSelected
                          ? "bg-[#FACC15] text-[#062114]"
                          : "bg-white/10 hover:bg-white/15 text-white border border-white/15"
                      }`}
                    >
                      <span>
                        {isSelected
                          ? "Terpilih · Lihat Itinerary & Harga"
                          : "Pilih & Hitung Harga"}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE BUDGET CALCULATOR & ITINERARY */}
      <section
        id="kalkulator"
        className="py-20 px-5 sm:px-10 bg-[#062114] border-t border-emerald-200/10"
      >
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Calculator Controls */}
          <div className="lg:col-span-7 rounded-[28px] p-6 sm:p-8 bg-[#0A3520]/85 border border-emerald-200/20 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] text-[#FACC15] uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Kalkulator Instan · Real Catalog Pricing</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1.5">
                {activePkg.name} (
                {duration === "1D" ? "One Day Tour" : "2 Hari 1 Malam"})
              </h3>
            </div>

            {/* Origin Selector */}
            <div>
              <label className="block text-xs font-semibold text-emerald-200 uppercase tracking-wider mb-2.5">
                1. Kota Penjemputan
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    { id: "bandung", label: "Start Bandung (07.00 WIB)" },
                    { id: "jabodetabek", label: "Start Jabodetabek (05.00 WIB)" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setOrigin(item.id)}
                    className={`p-3.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                      origin === item.id
                        ? "bg-[#FACC15] text-[#062114] border-[#FACC15]"
                        : "bg-[#062114] text-emerald-100 border-emerald-200/20 hover:border-emerald-200/45"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* PAX Selector */}
            <div>
              <label className="block text-xs font-semibold text-emerald-200 uppercase tracking-wider mb-2.5">
                2. Jumlah Peserta (PAX)
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {activePkg.prices.map((row) => (
                  <button
                    key={row.pax}
                    onClick={() => setSelectedPax(row.pax)}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      selectedPax === row.pax
                        ? "bg-white text-[#062114] border-white"
                        : "bg-[#062114] text-emerald-100 border-emerald-200/20 hover:border-[#FACC15]/50"
                    }`}
                  >
                    {row.pax}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Add-ons */}
            <div>
              <label className="block text-xs font-semibold text-emerald-200 uppercase tracking-wider mb-2.5">
                3. Tambahan Opsional (Sesuai Katalog)
              </label>
              <div className="space-y-2.5">
                {OPTIONAL_ADDONS.map((addon) => {
                  const qty = addonQty[addon.id] || 0;
                  return (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#062114]/80 border border-emerald-200/15"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {addon.name}
                        </p>
                        <p className="text-xs text-emerald-200/75">
                          {formatIDR(addon.price)} / {addon.unit}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            setAddonQty((prev) => ({
                              ...prev,
                              [addon.id]: Math.max(0, (prev[addon.id] || 0) - 1),
                            }))
                          }
                          className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm font-bold text-[#FACC15]">
                          {qty}
                        </span>
                        <button
                          onClick={() =>
                            setAddonQty((prev) => ({
                              ...prev,
                              [addon.id]: (prev[addon.id] || 0) + 1,
                            }))
                          }
                          className="w-8 h-8 rounded-lg bg-[#FACC15] text-[#062114] font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Itinerary Breakdown */}
            <div className="pt-4 border-t border-white/10 space-y-4">
              <p className="text-xs font-bold tracking-[0.2em] text-[#FACC15] uppercase flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Rundown / Itinerary {activePkg.name}</span>
              </p>
              {activePkg.itinerary.map((day) => (
                <div
                  key={day.day}
                  className="rounded-2xl p-4 bg-[#062114]/70 border border-emerald-200/15 space-y-2"
                >
                  <p className="text-xs font-bold text-[#FACC15] uppercase">
                    {day.day}
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-50/90 list-disc pl-4">
                    {day.items.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live Summary Card */}
          <div className="lg:col-span-5 rounded-[28px] p-6 sm:p-8 bg-gradient-to-b from-[#0E4F2F] to-[#082E1B] border border-[#FACC15]/40 shadow-[0_24px_70px_rgba(0,0,0,0.45)] sticky top-24 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.2em] text-[#FACC15] uppercase">
                Ringkasan Estimasi
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-emerald-100">
                <Users className="w-3.5 h-3.5 text-[#FACC15]" />
                {selectedPax} PAX
              </span>
            </div>

            <div className="space-y-3 text-sm border-y border-white/15 py-5">
              <div className="flex justify-between">
                <span className="text-emerald-100/75">Paket</span>
                <span className="font-semibold text-white">{activePkg.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-100/75">Harga / Peserta</span>
                <span className="font-semibold text-white">
                  {formatIDR(pricePerPax)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-100/75">
                  Subtotal ({selectedPax} PAX)
                </span>
                <span className="font-semibold text-white">
                  {formatIDR(baseTotal)}
                </span>
              </div>
              {addonTotal > 0 && (
                <div className="flex justify-between">
                  <span className="text-emerald-100/75">Tambahan Opsional</span>
                  <span className="font-semibold text-[#FACC15]">
                    {formatIDR(addonTotal)}
                  </span>
                </div>
              )}
            </div>

            <div>
              <p className="text-xs text-emerald-100/75">
                Total Estimasi (No Hidden Cost)
              </p>
              <p className="text-3xl sm:text-4xl font-extrabold text-[#FACC15] mt-1">
                {formatIDR(grandTotal)}
              </p>
            </div>

            <a
              href={`https://wa.me/6285795111522?text=${encodeURIComponent(
                waMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#FACC15] hover:bg-[#fde047] text-[#062114] text-sm font-extrabold transition-all shadow-[0_10px_30px_rgba(250,204,21,0.35)]"
            >
              <Phone className="w-4 h-4" />
              <span>Kirim Penawaran ke WhatsApp Astrajingga</span>
            </a>

            <p className="text-[11px] text-emerald-100/70 leading-relaxed text-center">
              Hotline resmi: +62 85795111522 · Valid s/d 20 Desember 2027 (Low
              Season). Web App Demo built by{" "}
              <Link href="/" className="text-[#FACC15] underline">
                DivergixStudio
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: INCLUDED FACILITIES & TERMS */}
      <section
        id="fasilitas"
        className="py-20 px-5 sm:px-10 bg-[#051B10] border-t border-emerald-200/10"
      >
        <div className="max-w-[1360px] mx-auto space-y-10">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-[#FACC15] uppercase mb-2">
              Fasilitas Lengkap &amp; Transparan
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Semua Sudah Termasuk Dalam Paket
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {INCLUDED_FACILITIES.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 p-4 rounded-2xl bg-[#0A3520]/60 border border-emerald-200/15 text-sm text-emerald-50"
              >
                <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/70">
            <p>
              PT. Astrajingga Ceria Wisata · www.astrajingga-tour.com ·
              @astrajingga_tour
            </p>
            <Link
              href="/"
              className="text-[#FACC15] hover:underline font-semibold"
            >
              ← Kembali ke DivergixStudio HQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
