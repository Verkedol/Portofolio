"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  CheckCircle2,
  Calendar,
  Users,
  Phone,
  Sparkles,
  Camera,
  ShieldCheck,
  Instagram,
} from "lucide-react";
import {
  ASTRAJINGGA_PACKAGES,
  OPTIONAL_ADDONS,
  INCLUDED_FACILITIES,
} from "@/data/astrajingga";
import { AstrajinggaJourneySlide } from "@/components/AstrajinggaJourneySlide";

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
      rx: (y - 0.5) * -7,
      ry: (x - 0.5) * 7,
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
        transition={{ type: "spring", stiffness: 250, damping: 22 }}
        className={`relative overflow-hidden ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.hover ? 1 : 0,
            background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(250,204,21,0.18), transparent 70%)`,
          }}
        />
        {children}
      </motion.div>
    </div>
  );
}

const SIGNPOST_BOARDS = [
  { label: "TEAM BUILDING", rot: -3.5 },
  { label: "OUTBOUND", rot: 2.2 },
  { label: "FUN GAMES", rot: -2.6 },
  { label: "OFFROAD", rot: 3.1 },
  { label: "NATURE", rot: -1.8 },
];

const POLAROIDS = [
  {
    src: "/images/astrajingga-rafting.jpg",
    caption: "Rafting Palayangan 5Km",
    rot: -5,
  },
  {
    src: "/images/astrajingga-offroad.jpg",
    caption: "Offroad Pangalengan",
    rot: 3.5,
  },
  {
    src: "/images/astrajingga-hero.jpg",
    caption: "Situ Cileunca Lakeside",
    rot: -2.5,
  },
];

export default function AstrajinggaTourPage() {
  const heroStageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroStageRef,
    offset: ["start start", "end start"],
  });

  // Smooth spring-damped scroll progress for ultra-silky 3D depth separation
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.4,
  });

  // Multi-plane scroll parallax transforms (Far -> Mid -> Foreground)
  const bgScale = useTransform(smoothScroll, [0, 1], [1.04, 1.22]);
  const bgY = useTransform(smoothScroll, [0, 1], ["0%", "10%"]);
  const titleY = useTransform(smoothScroll, [0, 1], [0, 170]);
  const titleScale = useTransform(smoothScroll, [0, 1], [1, 0.88]);
  const titleOpacity = useTransform(smoothScroll, [0.45, 0.95], [1, 0.15]);
  const signpostY = useTransform(smoothScroll, [0, 1], [0, -55]);
  const teamY = useTransform(smoothScroll, [0, 1], [0, -28]);
  const teamScale = useTransform(smoothScroll, [0, 1], [1, 1.09]);
  const polaroidY = useTransform(smoothScroll, [0, 1], [0, -70]);

  // Interactive 3D mouse depth parallax
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({ x: nx, y: ny });
  };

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
    <div className="min-h-screen bg-[#F3FAF6] text-[#0B3B21] selection:bg-[#FACC15]/40">
      {/* Top Sticky Brand Bar (Catalog Emerald & Gold Theme) */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 py-3 bg-[#0D4F2B]/90 backdrop-blur-xl border-b border-white/15 shadow-md">
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-semibold text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>DivergixStudio HQ</span>
            </Link>
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-white/20">
              <span className="text-xs font-extrabold tracking-[0.12em] uppercase text-white">
                PT. ASTRAJINGGA{" "}
                <span className="text-[#FACC15]">CERIA WISATA</span>
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-5 text-xs font-bold text-emerald-50 whitespace-nowrap">
            <a
              href="#peta-perjalanan"
              className="hover:text-[#FACC15] transition-colors"
            >
              Peta Perjalanan
            </a>
            <a href="#paket" className="hover:text-[#FACC15] transition-colors">
              Paket Gathering
            </a>
            <a
              href="#kalkulator"
              className="hover:text-[#FACC15] transition-colors"
            >
              Kalkulator PAX
            </a>
            <Link
              href="/demo/astrajingga-tour/kontak"
              className="hover:text-[#FACC15] transition-colors"
            >
              Kontak &amp; Sosmed
            </Link>
          </nav>

          <Link
            href="/demo/astrajingga-tour/kontak"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FACC15] hover:bg-[#fde047] text-[#0A3B20] text-xs font-extrabold shadow-sm transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Kontak &amp; Sosmed</span>
          </Link>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* SECTION 1: EXACT CATALOG HEADER WITH 5-LAYER 3D MULTI-PLANE PARALLAX */}
      {/* ===================================================================== */}
      <section
        ref={heroStageRef}
        className="relative h-[165vh] w-full bg-[#0D4F2B]"
      >
        <div
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={() => setMouse({ x: 0, y: 0 })}
          className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-16"
        >
          {/* LAYER 0 (FAR BACKGROUND): Sunlit Situ Cileunca Lake & Sky */}
          <motion.div
            style={{ y: bgY, scale: bgScale }}
            animate={{ x: mouse.x * -16, y: mouse.y * -10 }}
            transition={{ type: "spring", stiffness: 120, damping: 24 }}
            className="absolute -inset-6 z-0 pointer-events-none"
          >
            <img
              src="/images/astrajingga-hero.jpg"
              alt="Situ Cileunca Pangalengan Blue Sky & Pine Mountains"
              className="w-full h-full object-cover object-center"
            />
            {/* Bright airy sunlit sky gradient at top so the catalog poster title pops crisply */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(186,230,253,0.42) 0%, rgba(255,255,255,0.14) 28%, rgba(13,79,43,0.08) 65%, rgba(13,79,43,0.45) 100%)",
              }}
            />
          </motion.div>

          {/* LAYER 1 (MIDGROUND): Exact Catalog Poster Title Lockup — glides behind the team on scroll! */}
          <motion.div
            style={{ y: titleY, scale: titleScale, opacity: titleOpacity }}
            animate={{ x: mouse.x * -26 }}
            transition={{ type: "spring", stiffness: 120, damping: 24 }}
            className="relative z-10 flex flex-col items-center text-center pt-5 sm:pt-7 px-4 pointer-events-none select-none"
          >
            {/* Mountain Peaks + Golden Sunburst Crest */}
            <svg
              width="128"
              height="44"
              viewBox="0 0 128 44"
              fill="none"
              className="mb-1 drop-shadow-[0_2px_8px_rgba(255,255,255,0.85)]"
            >
              <path
                d="M14 40 L48 12 L68 30 L84 18 L112 40"
                stroke="#0D4F2B"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M42 22 L48 16 L55 23"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <line x1="92" y1="6" x2="96" y2="14" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="104" y1="10" x2="100" y2="17" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="112" y1="19" x2="104" y2="22" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
            </svg>

            {/* Golden-Yellow Brush Banner: KATALOG */}
            <div className="relative inline-flex items-center gap-3 -rotate-2">
              <span className="hidden sm:block text-[#0D4F2B] font-black text-2xl">
                彡
              </span>
              <span
                className="px-7 sm:px-10 py-1.5 sm:py-2 bg-[#FACC15] text-[#0D4F2B] font-black uppercase text-2xl sm:text-4xl tracking-[0.06em] shadow-[0_10px_28px_rgba(13,79,43,0.22)]"
                style={{
                  borderRadius: "14px 28px 18px 26px / 22px 12px 24px 14px",
                }}
              >
                KATALOG
              </span>
              <span className="hidden sm:block text-[#0D4F2B] font-black text-2xl -scale-x-100">
                彡
              </span>
            </div>

            {/* Giant Bold Forest-Green Display Title: GATHERING */}
            <h1
              className="text-[54px] sm:text-[86px] lg:text-[106px] font-black uppercase tracking-[-0.03em] leading-[0.9] text-[#0D4F2B] mt-1"
              style={{
                textShadow:
                  "0 3px 0 #FFFFFF, 0 -3px 0 #FFFFFF, 3px 0 0 #FFFFFF, -3px 0 0 #FFFFFF, 0 12px 30px rgba(13,79,43,0.32)",
              }}
            >
              GATHERING
            </h1>

            {/* Forest-Green Brush Ribbon: 📍 PANGALENGAN */}
            <div
              className="mt-1.5 inline-flex items-center gap-2 px-7 sm:px-9 py-2 bg-[#0D4F2B] text-white font-extrabold uppercase text-lg sm:text-2xl tracking-[0.12em] shadow-[0_12px_30px_rgba(13,79,43,0.35)] -rotate-1"
              style={{
                borderRadius: "24px 14px 26px 16px / 14px 22px 12px 24px",
              }}
            >
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-[#FACC15] fill-[#FACC15]/20 shrink-0" />
              <span>PANGALENGAN</span>
            </div>
          </motion.div>

          {/* LAYER 2 (FOREGROUND LEFT): Rustic Wooden Signpost from Catalog Page 1 */}
          <motion.div
            style={{ y: signpostY }}
            animate={{ x: mouse.x * 26 }}
            transition={{ type: "spring", stiffness: 130, damping: 20 }}
            className="hidden lg:flex flex-col items-start absolute left-4 xl:left-8 top-[23%] z-30 pointer-events-none select-none"
          >
            <div className="relative pl-2">
              {/* Timber Post */}
              <div className="absolute left-10 top-0 bottom-[-140px] w-3.5 rounded-t-md bg-gradient-to-r from-[#5C3317] via-[#7A4622] to-[#4A2710] shadow-lg" />
              <div className="relative z-10 space-y-1">
                {SIGNPOST_BOARDS.map((b) => (
                  <div
                    key={b.label}
                    style={{ transform: `rotate(${b.rot}deg)` }}
                    className="px-3.5 py-1 bg-gradient-to-r from-[#7B4725] to-[#5E3418] border border-[#9E653E]/50 text-[#FFFDF5] text-[11px] font-extrabold tracking-[0.12em] uppercase shadow-[0_6px_16px_rgba(0,0,0,0.35)] rounded-sm whitespace-nowrap"
                  >
                    {b.label}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* LAYER 3 (FOREGROUND TRANSPARENT PNG + SEAMLESS FULL-BLEED GRASS GROUND) */}
          <motion.div
            style={{ y: teamY, scale: teamScale }}
            animate={{ x: mouse.x * 36 }}
            transition={{ type: "spring", stiffness: 130, damping: 20 }}
            className="relative z-20 w-full flex justify-center items-end mt-auto pointer-events-none select-none -mb-14"
          >
            {/* Full-bleed edge-to-edge seamless grass extension (spans beyond 100vw so mouse parallax never shows a crop edge) */}
            <div
              aria-hidden="true"
              className="absolute -left-[18vw] -right-[18vw] bottom-[-44px] h-[44%] z-0"
              style={{
                backgroundImage: "url('/images/astrajingga-grass-strip.png')",
                backgroundRepeat: "repeat-x",
                backgroundPosition: "bottom center",
                backgroundSize: "auto 100%",
              }}
            />
            <img
              src="/images/astrajingga-team-fg.png"
              alt="Tim Gathering Pangalengan Bersama Astrajingga Tour"
              className="relative z-10 w-full max-w-[1280px] max-h-[48vh] object-contain object-bottom drop-shadow-[0_-8px_24px_rgba(13,79,43,0.28)]"
            />
          </motion.div>

          {/* LAYER 4 (FOREGROUND FLOATING POLAROID STRIP + GOLDEN/EMERALD CATALOG CURVE) */}
          <div className="relative z-30 w-full">
            {/* Floating Tilted Polaroid Cards */}
            <motion.div
              style={{ y: polaroidY }}
              animate={{ x: mouse.x * 42 }}
              transition={{ type: "spring", stiffness: 140, damping: 22 }}
              className="hidden sm:flex items-center justify-center gap-5 -mb-7 px-6 relative z-30"
            >
              {POLAROIDS.map((pol) => (
                <motion.a
                  key={pol.caption}
                  href="#paket"
                  whileHover={{ scale: 1.08, rotate: 0, y: -8 }}
                  style={{ rotate: `${pol.rot}deg` }}
                  className="w-36 md:w-44 p-1.5 pb-2.5 bg-white rounded-md shadow-[0_18px_38px_rgba(0,0,0,0.35)] border border-slate-200 transition-shadow hover:shadow-[0_24px_50px_rgba(0,0,0,0.45)]"
                >
                  <div className="h-20 md:h-24 w-full overflow-hidden rounded-sm">
                    <img
                      src={pol.src}
                      alt={pol.caption}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-[10px] font-bold text-[#0D4F2B] text-center mt-1 tracking-tight">
                    {pol.caption}
                  </p>
                </motion.a>
              ))}
            </motion.div>

            {/* Exact Catalog Golden-Yellow + Forest-Emerald Bottom Wave Banner */}
            <div className="relative bg-[#0D4F2B] pt-8 pb-3.5 px-5 sm:px-10 border-t-[6px] border-[#FACC15] shadow-[0_-16px_40px_rgba(13,79,43,0.45)]">
              <div className="max-w-[1360px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                {/* Left: Start Bandung & Jabodetabek Badge */}
                <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white text-[#0D4F2B] shadow-md">
                  <MapPin className="w-4 h-4 text-[#0D4F2B] shrink-0" />
                  <span className="text-xs sm:text-sm font-black uppercase tracking-wide">
                    Start Bandung &amp; Jabodetabek
                  </span>
                </div>

                {/* Center: Catalog Tagline */}
                <p
                  className="text-xl sm:text-2xl text-[#FEF9C3] text-center"
                  style={{ fontFamily: "var(--font-caveat), cursive" }}
                >
                  Bersama, Menciptakan Pengalaman Tak Terlupakan
                </p>

                {/* Right: Dedicated Contact & Social Page CTA */}
                <Link
                  href="/demo/astrajingga-tour/kontak"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 hover:bg-[#FACC15] text-emerald-50 hover:text-[#0D4F2B] text-xs font-extrabold transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Kontak &amp; Sosmed Resmi →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 1.5: HORIZONTAL SCROLL / SLIDE ROAD-TRIP MAP + ANIMATED BUS   */}
      {/* ===================================================================== */}
      <AstrajinggaJourneySlide />

      {/* ===================================================================== */}
      {/* SECTION 2: BRIGHT CATALOG-THEMED PACKAGE SHOWCASE (3D TILT CARDS)     */}
      {/* ===================================================================== */}
      <section id="paket" className="py-20 px-5 sm:px-10 bg-[#F3FAF6]">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#FACC15] text-[#0D4F2B] text-xs font-extrabold tracking-[0.14em] uppercase mb-2.5">
                Katalog Resmi · Valid s/d 20 Desember 2027
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0D4F2B]">
                Pilih Paket Gathering Pangalengan
              </h2>
            </div>

            {/* Duration Switcher */}
            <div className="inline-flex p-1.5 rounded-full bg-[#0D4F2B] shadow-md self-start">
              <button
                onClick={() => handleDurationSwitch("1D")}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  duration === "1D"
                    ? "bg-[#FACC15] text-[#0D4F2B] shadow-sm"
                    : "text-white/85 hover:text-white"
                }`}
              >
                One Day Tour (3 Paket)
              </button>
              <button
                onClick={() => handleDurationSwitch("2D1N")}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  duration === "2D1N"
                    ? "bg-[#FACC15] text-[#0D4F2B] shadow-sm"
                    : "text-white/85 hover:text-white"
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
                  className={`rounded-[26px] p-6 sm:p-7 border-2 transition-all flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#0D4F2B] text-white border-[#FACC15] shadow-[0_24px_55px_rgba(13,79,43,0.28)]"
                      : "bg-white text-[#0B3B21] border-[#0D4F2B]/15 hover:border-[#0D4F2B]/45 shadow-sm"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-extrabold tracking-[0.14em] uppercase ${
                          isSelected
                            ? "bg-[#FACC15] text-[#0D4F2B]"
                            : "bg-[#B91C1C] text-white"
                        }`}
                      >
                        {pkg.code}
                      </span>
                      <span
                        className={`text-[11px] font-bold ${
                          isSelected ? "text-[#FEF08A]" : "text-[#0F4C81]"
                        }`}
                      >
                        {pkg.highlight}
                      </span>
                    </div>

                    <h3 className="text-2xl font-black">{pkg.name}</h3>
                    <p
                      className={`text-sm mt-2 leading-relaxed ${
                        isSelected ? "text-emerald-100" : "text-slate-600"
                      }`}
                    >
                      {pkg.subtitle}
                    </p>

                    <div className="mt-5 space-y-2.5">
                      {pkg.activities.map((act) => (
                        <div
                          key={act}
                          className="flex items-center gap-2 text-xs sm:text-sm font-medium"
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 ${
                              isSelected ? "text-[#FACC15]" : "text-[#0D4F2B]"
                            }`}
                          />
                          <span>{act}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`mt-7 pt-5 border-t ${
                      isSelected ? "border-white/15" : "border-slate-200"
                    }`}
                  >
                    <p
                      className={`text-[11px] font-semibold ${
                        isSelected ? "text-emerald-200" : "text-slate-500"
                      }`}
                    >
                      Mulai dari (55 PAX · Start Bandung)
                    </p>
                    <p
                      className={`text-2xl font-black mt-0.5 mb-4 ${
                        isSelected ? "text-[#FACC15]" : "text-[#0D4F2B]"
                      }`}
                    >
                      {formatIDR(lowest.bandung)}
                      <span className="text-xs font-medium opacity-80">
                        {" "}
                        / pax
                      </span>
                    </p>
                    <a
                      href="#kalkulator"
                      onClick={() => setSelectedPkgId(pkg.id)}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-extrabold transition-all ${
                        isSelected
                          ? "bg-[#FACC15] hover:bg-[#fde047] text-[#0D4F2B]"
                          : "bg-[#0D4F2B] hover:bg-[#093A20] text-white"
                      }`}
                    >
                      <span>
                        {isSelected
                          ? "Terpilih · Lihat Tabel & Hitung Harga"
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

      {/* ===================================================================== */}
      {/* SECTION 3: INTERACTIVE PAX CALCULATOR, CATALOG TABLE & ITINERARY      */}
      {/* ===================================================================== */}
      <section
        id="kalkulator"
        className="py-20 px-5 sm:px-10 bg-white border-t border-emerald-900/10"
      >
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Calculator Controls + Catalog Price Matrix */}
          <div className="lg:col-span-7 rounded-[28px] p-6 sm:p-8 bg-[#F3FAF6] border-2 border-[#0D4F2B]/15 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.18em] text-[#0F4C81] uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Kalkulator Instan · Harga Resmi Katalog</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#0D4F2B] mt-1.5">
                {activePkg.name} (
                {duration === "1D" ? "One Day Tour" : "2 Hari 1 Malam"})
              </h3>
            </div>

            {/* 1. Kota Penjemputan */}
            <div>
              <label className="block text-xs font-extrabold text-[#0D4F2B] uppercase tracking-wider mb-2.5">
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
                    className={`p-3.5 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition-all cursor-pointer ${
                      origin === item.id
                        ? "bg-[#0D4F2B] text-[#FACC15] border-[#0D4F2B]"
                        : "bg-white text-[#0D4F2B] border-[#0D4F2B]/15 hover:border-[#0D4F2B]/40"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Jumlah Peserta (PAX) */}
            <div>
              <label className="block text-xs font-extrabold text-[#0D4F2B] uppercase tracking-wider mb-2.5">
                2. Jumlah Peserta (PAX)
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {activePkg.prices.map((row) => (
                  <button
                    key={row.pax}
                    onClick={() => setSelectedPax(row.pax)}
                    className={`py-2.5 rounded-xl text-xs font-extrabold border-2 transition-all cursor-pointer ${
                      selectedPax === row.pax
                        ? "bg-[#FACC15] text-[#0D4F2B] border-[#0D4F2B]"
                        : "bg-white text-[#0D4F2B] border-[#0D4F2B]/15 hover:border-[#0D4F2B]/45"
                    }`}
                  >
                    {row.pax}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Tambahan Opsional */}
            <div>
              <label className="block text-xs font-extrabold text-[#0D4F2B] uppercase tracking-wider mb-2.5">
                3. Tambahan Opsional (Sesuai Katalog)
              </label>
              <div className="space-y-2.5">
                {OPTIONAL_ADDONS.map((addon) => {
                  const qty = addonQty[addon.id] || 0;
                  return (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#0D4F2B]/15"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-[#0D4F2B]">
                          {addon.name}
                        </p>
                        <p className="text-xs text-slate-500">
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
                          className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0D4F2B] font-black cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm font-black text-[#0D4F2B]">
                          {qty}
                        </span>
                        <button
                          onClick={() =>
                            setAddonQty((prev) => ({
                              ...prev,
                              [addon.id]: (prev[addon.id] || 0) + 1,
                            }))
                          }
                          className="w-8 h-8 rounded-lg bg-[#0D4F2B] text-[#FACC15] font-black cursor-pointer"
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
            <div className="pt-4 border-t border-[#0D4F2B]/15 space-y-4">
              <p className="text-xs font-extrabold tracking-[0.18em] text-[#0F4C81] uppercase flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Rundown / Itinerary {activePkg.name}</span>
              </p>
              {activePkg.itinerary.map((day) => (
                <div
                  key={day.day}
                  className="rounded-2xl p-4 bg-white border border-[#0D4F2B]/15 space-y-2"
                >
                  <p className="text-xs font-black text-[#0D4F2B] uppercase">
                    {day.day}
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                    {day.items.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Deep Emerald Summary Card */}
          <div className="lg:col-span-5 rounded-[28px] p-6 sm:p-8 bg-[#0D4F2B] text-white border-4 border-[#FACC15] shadow-[0_24px_65px_rgba(13,79,43,0.28)] sticky top-20 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-[0.18em] text-[#FACC15] uppercase">
                Ringkasan Estimasi
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-white">
                <Users className="w-3.5 h-3.5 text-[#FACC15]" />
                {selectedPax} PAX
              </span>
            </div>

            <div className="space-y-3 text-sm border-y border-white/15 py-5">
              <div className="flex justify-between">
                <span className="text-emerald-100/80">Paket</span>
                <span className="font-bold text-white">{activePkg.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-100/80">Harga / Peserta</span>
                <span className="font-bold text-white">
                  {formatIDR(pricePerPax)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-100/80">
                  Subtotal ({selectedPax} PAX)
                </span>
                <span className="font-bold text-white">
                  {formatIDR(baseTotal)}
                </span>
              </div>
              {addonTotal > 0 && (
                <div className="flex justify-between">
                  <span className="text-emerald-100/80">Tambahan Opsional</span>
                  <span className="font-bold text-[#FACC15]">
                    {formatIDR(addonTotal)}
                  </span>
                </div>
              )}
            </div>

            <div>
              <p className="text-xs text-emerald-100/80">
                Total Estimasi · Harga Mengikat (No Hidden Cost)
              </p>
              <p className="text-3xl sm:text-4xl font-black text-[#FACC15] mt-1">
                {formatIDR(grandTotal)}
              </p>
            </div>

            <div className="space-y-2 text-xs text-emerald-50">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-[#FACC15] shrink-0" />
                <span>Sudah termasuk Photo, Videographer &amp; Video Drone</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FACC15] shrink-0" />
                <span>Asuransi standar, River Guide &amp; Team Rescue</span>
              </div>
            </div>

            <a
              href={`https://wa.me/6285795111522?text=${encodeURIComponent(
                waMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#FACC15] hover:bg-[#fde047] text-[#0D4F2B] text-sm font-black transition-all shadow-lg"
            >
              <Phone className="w-4 h-4" />
              <span>Booking Sekarang via WhatsApp</span>
            </a>

            <p className="text-[11px] text-emerald-100/75 text-center">
              Hotline resmi: +62 85795111522 · Web App Demo by{" "}
              <Link href="/" className="text-[#FACC15] underline font-bold">
                DivergixStudio
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 4: INCLUDED FACILITIES & TERMS (CATALOG EMERALD FOOTER)       */}
      {/* ===================================================================== */}
      <section
        id="fasilitas"
        className="py-20 px-5 sm:px-10 bg-[#0D4F2B] text-white border-t-[6px] border-[#FACC15]"
      >
        <div className="max-w-[1360px] mx-auto space-y-10">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FACC15] text-[#0D4F2B] text-xs font-extrabold uppercase tracking-wider mb-2.5">
              Fasilitas Lengkap · No Hidden Cost
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Semua Sudah Termasuk Dalam Paket
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {INCLUDED_FACILITIES.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 p-4 rounded-2xl bg-white/10 border border-white/15 text-sm text-emerald-50"
              >
                <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-100/80">
            <p>
              PT. Astrajingga Ceria Wisata · Valid s/d 20 Desember 2027
            </p>
            <div className="flex items-center gap-5">
              <Link
                href="/demo/astrajingga-tour/kontak"
                className="text-[#FACC15] hover:underline font-bold"
              >
                Halaman Kontak &amp; Sosmed →
              </Link>
              <Link
                href="/#work"
                className="text-white hover:text-[#FACC15] font-semibold"
              >
                ← DivergixStudio HQ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
