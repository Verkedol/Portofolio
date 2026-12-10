"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Calendar,
  Users,
  Phone,
  Sparkles,
} from "lucide-react";
import {
  ASTRAJINGGA_PACKAGES,
  OPTIONAL_ADDONS,
  INCLUDED_FACILITIES,
} from "@/data/astrajingga";
import { RetreatMistCanvas } from "@/components/RetreatMistCanvas";

function formatIDR(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function TiltCard({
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
      rx: (y - 0.5) * -8,
      ry: (x - 0.5) * 8,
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
        transition={{ type: "spring", stiffness: 240, damping: 22 }}
        className={`relative overflow-hidden ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.hover ? 1 : 0,
            background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(217,155,38,0.16), transparent 70%)`,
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

  // Norvik Slowhouse sticky 175vh cinematic drone-zoom + parallax choreography
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.24]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 115]);
  const titleOpacity = useTransform(scrollYProgress, [0.45, 0.92], [1, 0.08]);
  const hotspotLeftY = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const hotspotRightY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const bottomOpacity = useTransform(scrollYProgress, [0.5, 0.95], [1, 0.1]);

  const [duration, setDuration] = useState<"1D" | "2D1N">("2D1N");
  const [selectedPkgId, setSelectedPkgId] = useState("2d-op3");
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
    <div className="min-h-screen bg-[#141618] text-white selection:bg-[#D99B26]/30">
      {/* SECTION 1: MOUNTAIN RETREAT (NORVIK SLOWHOUSE STYLE) 175VH STICKY SCROLL HERO */}
      <section
        ref={heroRef}
        className="relative h-[175vh] w-full bg-[#141618]"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between p-5 sm:p-9 lg:p-11">
          {/* Full-bleed Moody Pangalengan Retreat Photo with 3D Scroll Drone Zoom */}
          <motion.div
            style={{ y: bgY, scale: bgScale }}
            className="absolute inset-0 pointer-events-none"
          >
            <img
              src="/images/astrajingga-retreat-hero.jpg"
              alt="Astrajingga Pangalengan Lakeside Mountain Retreat"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(20,22,24,0.34) 0%, rgba(20,22,24,0.16) 42%, rgba(20,22,24,0.74) 86%, #141618 100%)",
              }}
            />
          </motion.div>

          {/* Real-time Three.js Golden Fireflies & Highland Mist */}
          <RetreatMistCanvas />

          {/* TOP BAR: Oversized Display Title (Left) + Glassmorphic Lowercase Pill Cluster & White Phone CTA (Right) */}
          <div className="relative z-20 flex flex-col lg:flex-row items-start justify-between gap-6">
            <motion.div style={{ y: titleY, opacity: titleOpacity }} className="space-y-3">
              <Link
                href="/#work"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141618]/55 backdrop-blur-md border border-white/15 text-[11px] text-white/80 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>divergixstudio hq</span>
              </Link>
              <h1 className="text-[52px] sm:text-[78px] lg:text-[98px] font-semibold tracking-[-0.04em] leading-[0.9] text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.42)]">
                Astrajingga
                <br />
                Pangalengan
              </h1>
            </motion.div>

            <nav
              aria-label="Astrajingga Navigation"
              className="flex flex-wrap items-center gap-2 self-start lg:self-auto"
            >
              {[
                { href: "#packages", label: "packages" },
                { href: "#calculator", label: "calculator" },
                { href: "#itinerary", label: "itinerary" },
                { href: "#facilities", label: "facilities" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-4 py-2 rounded-full bg-white/[0.14] hover:bg-white/[0.24] backdrop-blur-md border border-white/15 text-[12px] font-medium text-white transition-all"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={`https://wa.me/6285795111522?text=${encodeURIComponent(
                  waMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-full bg-white hover:bg-[#F5F5F4] text-[#141618] text-[12px] font-semibold tracking-tight transition-all shadow-[0_8px_28px_rgba(0,0,0,0.35)]"
              >
                +62 (857)-9511-1522
              </a>
            </nav>
          </div>

          {/* MID-VIEWPORT: TWO FLOATING HOTSPOT CALLOUT CARDS WITH INDEPENDENT 3D PARALLAX */}
          <div className="relative z-20 my-6 lg:my-0 flex flex-col md:flex-row items-start md:items-end justify-end gap-5 lg:gap-10 pointer-events-auto">
            <motion.a
              style={{ y: hotspotLeftY }}
              href="#packages"
              className="group relative md:mr-auto md:ml-[24%] flex flex-col items-center"
            >
              <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#141618]/72 backdrop-blur-xl border border-white/20 hover:border-[#D99B26]/60 transition-all max-w-[300px] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                <div className="space-y-1 pl-1">
                  <p className="text-[12px] font-medium text-white">
                    Palayangan 5Km rapids
                  </p>
                  <p className="text-[11px] leading-[1.45] text-white/70">
                    Rafting, Flying Fox 200m &amp; Paintball War. Guided with
                    drone crew &amp; river rescue.
                  </p>
                </div>
                <img
                  src="/images/astrajingga-rafting.jpg"
                  alt="Palayangan Rafting"
                  className="w-16 h-16 rounded-xl object-cover shrink-0 border border-white/15"
                />
              </div>
              <div className="hidden md:flex flex-col items-center">
                <div className="w-px h-10 bg-white/55" />
                <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_#ffffff]" />
              </div>
            </motion.a>

            <motion.a
              style={{ y: hotspotRightY }}
              href="#calculator"
              className="group relative md:-translate-y-16 flex flex-col items-center"
            >
              <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#141618]/72 backdrop-blur-xl border border-white/20 hover:border-[#D99B26]/60 transition-all max-w-[310px] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                <img
                  src="/images/astrajingga-ridge-thumb.jpg"
                  alt="Situ Cileunca Ridge"
                  className="w-16 h-16 rounded-xl object-cover shrink-0 border border-white/15"
                />
                <div className="space-y-1 pr-1">
                  <p className="text-[12px] font-medium text-white">
                    Situ Cileunca ridge
                  </p>
                  <p className="text-[11px] leading-[1.45] text-white/70">
                    Pines at 1500 Mdpl hold the quiet. Lakeside glamping, bonfire
                    &amp; warm togetherness.
                  </p>
                </div>
              </div>
              <div className="hidden md:flex flex-col items-center">
                <div className="w-px h-12 bg-white/55" />
                <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_#ffffff]" />
              </div>
            </motion.a>
          </div>

          {/* BOTTOM BAR: Poetic Manifesto + ( 2026 ) & "keep going ↓" */}
          <motion.div
            style={{ opacity: bottomOpacity }}
            className="relative z-20 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8 pt-2"
          >
            <div className="max-w-md space-y-4">
              <p className="text-[20px] sm:text-[24px] font-normal leading-[1.22] tracking-[-0.015em] text-[#F5F5F4]">
                We shaped a gathering
                <br />
                among the pines that
                <br />
                renews teams
              </p>
              <div className="flex items-end justify-between gap-6">
                <p className="text-[11px] sm:text-[12px] leading-[1.6] text-white/65 max-w-[290px]">
                  PT. Astrajingga Ceria Wisata — curated corporate outbound,
                  lakeside glamping, and Palayangan rafting from Bandung &amp;
                  Jabodetabek. No hidden cost.
                </p>
                <span className="text-[12px] tracking-[0.12em] text-white/80 font-medium whitespace-nowrap">
                  ( 2026 )
                </span>
              </div>
            </div>

            <a
              href="#packages"
              className="group flex flex-col items-center gap-2 self-end"
            >
              <span className="text-[11px] tracking-[0.1em] text-white/75 group-hover:text-white transition-colors">
                keep going
              </span>
              <span className="w-12 h-12 rounded-full bg-white/[0.12] hover:bg-white/[0.2] backdrop-blur-md border border-white/25 flex items-center justify-center transition-all group-hover:translate-y-0.5">
                <ArrowDown className="w-4 h-4 text-white" />
              </span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: CALM CHARCOAL & AMBER GATHERING PACKAGES */}
      <section
        id="packages"
        className="py-24 px-5 sm:px-10 bg-[#141618] border-t border-white/10"
      >
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#D99B26]">
                Official Catalog · Valid s/d 20 Des 2027
              </p>
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-white">
                Curated Pangalengan Retreats.
              </h2>
            </div>

            <div className="inline-flex p-1.5 rounded-full bg-[#1C1F22] border border-white/10 self-start">
              <button
                onClick={() => handleDurationSwitch("1D")}
                className={`px-5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  duration === "1D"
                    ? "bg-white text-[#141618] font-semibold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                One Day Tour (3)
              </button>
              <button
                onClick={() => handleDurationSwitch("2D1N")}
                className={`px-5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  duration === "2D1N"
                    ? "bg-white text-[#141618] font-semibold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                2 Hari 1 Malam (3)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {filteredPackages.map((pkg) => {
              const isSelected = pkg.id === activePkg.id;
              const lowest = pkg.prices[pkg.prices.length - 1];
              return (
                <TiltCard
                  key={pkg.id}
                  className={`rounded-[26px] p-6 sm:p-7 border transition-all flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#1C221E] border-[#D99B26]/75 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                      : "bg-[#1A1D20] border-white/10 hover:border-white/25"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[10px] tracking-[0.2em] uppercase text-[#D99B26] font-semibold">
                        {pkg.code}
                      </span>
                      <span className="text-[11px] text-white/55">
                        {pkg.highlight}
                      </span>
                    </div>

                    <h3 className="text-2xl font-medium tracking-tight text-white">
                      {pkg.name}
                    </h3>
                    <p className="text-sm text-white/60 mt-2 leading-relaxed">
                      {pkg.subtitle}
                    </p>

                    <div className="mt-6 space-y-2.5">
                      {pkg.activities.map((act) => (
                        <div
                          key={act}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-white/85"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#D99B26] shrink-0" />
                          <span>{act}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10">
                    <p className="text-[11px] text-white/50">
                      Starting from (55 PAX · Start Bandung)
                    </p>
                    <p className="text-2xl font-semibold text-white mt-0.5 mb-5">
                      {formatIDR(lowest.bandung)}
                      <span className="text-xs font-normal text-white/55">
                        {" "}
                        / pax
                      </span>
                    </p>
                    <a
                      href="#calculator"
                      onClick={() => setSelectedPkgId(pkg.id)}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-full text-xs font-semibold transition-all ${
                        isSelected
                          ? "bg-white text-[#141618]"
                          : "bg-white/10 hover:bg-white/15 text-white border border-white/15"
                      }`}
                    >
                      <span>
                        {isSelected
                          ? "Selected · Calculate Budget"
                          : "Select & Configure"}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE PAX CALCULATOR & ITINERARY */}
      <section
        id="calculator"
        className="py-24 px-5 sm:px-10 bg-[#181B1E] border-t border-white/10"
      >
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-[28px] p-6 sm:p-8 bg-[#141618] border border-white/10 space-y-7">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.22em] text-[#D99B26] uppercase font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Real Catalog Budget Estimator</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-medium text-white mt-2">
                {activePkg.name} ·{" "}
                {duration === "1D" ? "One Day Tour" : "2 Hari 1 Malam"}
              </h3>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-white/55 mb-2.5">
                01 · Departure City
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
                    className={`p-3.5 rounded-2xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                      origin === item.id
                        ? "bg-white text-[#141618] border-white font-semibold"
                        : "bg-white/[0.03] text-white/80 border-white/10 hover:border-white/25"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-white/55 mb-2.5">
                02 · Group Size (PAX)
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {activePkg.prices.map((row) => (
                  <button
                    key={row.pax}
                    onClick={() => setSelectedPax(row.pax)}
                    className={`py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      selectedPax === row.pax
                        ? "bg-[#D99B26] text-[#141618] border-[#D99B26]"
                        : "bg-white/[0.03] text-white/80 border-white/10 hover:border-white/30"
                    }`}
                  >
                    {row.pax}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-white/55 mb-2.5">
                03 · Optional Retreat Add-ons
              </label>
              <div className="space-y-2.5">
                {OPTIONAL_ADDONS.map((addon) => {
                  const qty = addonQty[addon.id] || 0;
                  return (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.025] border border-white/10"
                    >
                      <div>
                        <p className="text-sm font-medium text-white">
                          {addon.name}
                        </p>
                        <p className="text-xs text-white/55">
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
                          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm font-semibold text-[#D99B26]">
                          {qty}
                        </span>
                        <button
                          onClick={() =>
                            setAddonQty((prev) => ({
                              ...prev,
                              [addon.id]: (prev[addon.id] || 0) + 1,
                            }))
                          }
                          className="w-8 h-8 rounded-full bg-white text-[#141618] font-semibold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div id="itinerary" className="pt-4 border-t border-white/10 space-y-4">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D99B26] uppercase flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Itinerary · {activePkg.name}</span>
              </p>
              {activePkg.itinerary.map((day) => (
                <div
                  key={day.day}
                  className="rounded-2xl p-5 bg-white/[0.025] border border-white/10 space-y-2.5"
                >
                  <p className="text-xs font-semibold text-[#D99B26] uppercase">
                    {day.day}
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-white/75 list-disc pl-4">
                    {day.items.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right Summary Panel */}
          <div className="lg:col-span-5 rounded-[28px] p-6 sm:p-8 bg-[#141618] border border-[#D99B26]/35 shadow-[0_24px_70px_rgba(0,0,0,0.5)] sticky top-8 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D99B26] uppercase">
                Retreat Estimate
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-white/75">
                <Users className="w-3.5 h-3.5 text-[#D99B26]" />
                {selectedPax} PAX
              </span>
            </div>

            <div className="space-y-3 text-sm border-y border-white/10 py-5">
              <div className="flex justify-between">
                <span className="text-white/60">Package</span>
                <span className="font-medium text-white">{activePkg.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Rate / Pax</span>
                <span className="font-medium text-white">
                  {formatIDR(pricePerPax)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Subtotal ({selectedPax} PAX)</span>
                <span className="font-medium text-white">
                  {formatIDR(baseTotal)}
                </span>
              </div>
              {addonTotal > 0 && (
                <div className="flex justify-between">
                  <span className="text-white/60">Optional Add-ons</span>
                  <span className="font-medium text-[#D99B26]">
                    {formatIDR(addonTotal)}
                  </span>
                </div>
              )}
            </div>

            <div>
              <p className="text-xs text-white/55">
                Total Estimate · No Hidden Cost
              </p>
              <p className="text-3xl sm:text-4xl font-semibold text-white mt-1">
                {formatIDR(grandTotal)}
              </p>
            </div>

            <a
              href={`https://wa.me/6285795111522?text=${encodeURIComponent(
                waMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-white hover:bg-[#F5F5F4] text-[#141618] text-sm font-semibold transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Reserve via WhatsApp</span>
            </a>

            <p className="text-[11px] text-white/50 text-center">
              PT. Astrajingga Ceria Wisata · Hotline +62 85795111522 · Built by{" "}
              <Link href="/" className="text-[#D99B26] underline">
                DivergixStudio
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: INCLUDED FACILITIES */}
      <section
        id="facilities"
        className="py-20 px-5 sm:px-10 bg-[#141618] border-t border-white/10"
      >
        <div className="max-w-[1360px] mx-auto space-y-10">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#D99B26] uppercase mb-2">
              All-Inclusive Transparency
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium text-white">
              Everything Included in Your Retreat
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {INCLUDED_FACILITIES.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.025] border border-white/10 text-sm text-white/80"
              >
                <CheckCircle2 className="w-4 h-4 text-[#D99B26] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p>
              PT. Astrajingga Ceria Wisata · www.astrajingga-tour.com ·
              @astrajingga_tour
            </p>
            <Link
              href="/#work"
              className="text-white hover:text-[#D99B26] transition-colors font-medium"
            >
              ← Return to DivergixStudio HQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
