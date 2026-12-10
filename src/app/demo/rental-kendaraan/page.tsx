"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowUpRight, MessageCircle, X } from "lucide-react";

type FleetCategory = "all" | "executive" | "suv" | "group";
type DriveMode = "chauffeur" | "self";

interface FleetVehicle {
  id: string;
  index: string;
  category: Exclude<FleetCategory, "all">;
  classLabel: string;
  name: string;
  year: string;
  seats: string;
  powertrain: string;
  dailyRate: number;
  image: string;
  highlight: string;
  specs: string[];
}

const FLEET: FleetVehicle[] = [
  {
    id: "alphard-hev",
    index: "01",
    category: "executive",
    classLabel: "Executive Lounge",
    name: "Toyota Alphard 2.5 HEV",
    year: "2025",
    seats: "7 Seats · Ottoman",
    powertrain: "Hybrid Automatic",
    dailyRate: 2600000,
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=85",
    highlight: "VIP Corporate & Wedding Flagship",
    specs: [
      "Dual sunroof & pilot ottoman seat",
      "Kabinet senyap peredam akustik",
      "Termasuk air mineral & USB-C 65W",
    ],
  },
  {
    id: "e300-amg",
    index: "02",
    category: "executive",
    classLabel: "Business Sedan",
    name: "Mercedes-Benz E300 AMG",
    year: "2024",
    seats: "5 Seats · Nappa",
    powertrain: "2.0L Turbo EQ Boost",
    dailyRate: 3200000,
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1600&q=85",
    highlight: "C-Suite Roadshow & Diplomatic",
    specs: [
      "Burmester surround sound system",
      "64-color ambient cabin lighting",
      "Asuransi All-Risk penuh tersedia",
    ],
  },
  {
    id: "zenix-hybrid",
    index: "03",
    category: "suv",
    classLabel: "Modern MPV",
    name: "Innova Zenix Q Hybrid",
    year: "2025",
    seats: "7 Seats · Captain",
    powertrain: "Hybrid TSS 3.0",
    dailyRate: 950000,
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=85",
    highlight: "Favorit Keluarga & Perjalanan Dinas",
    specs: [
      "Panoramic retractable roof",
      "Toyota Safety Sense & adaptive cruise",
      "Konsumsi BBM ultra-efisien 1:21",
    ],
  },
  {
    id: "pajero-dakar",
    index: "04",
    category: "suv",
    classLabel: "Touring SUV",
    name: "Pajero Sport Dakar Ultimate",
    year: "2024",
    seats: "7 Seats · Leather",
    powertrain: "2.4L MIVEC Diesel",
    dailyRate: 1150000,
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=85",
    highlight: "Highland Pangalengan & Luar Kota",
    specs: [
      "Torsi besar 430 Nm untuk rute tanjakan",
      "8-speed automatic dengan paddle shift",
      "360° around-view monitor",
    ],
  },
  {
    id: "hiace-premio",
    index: "05",
    category: "group",
    classLabel: "Corporate Group",
    name: "HiAce Premio Luxury 14-Seat",
    year: "2024",
    seats: "14 Seats · VIP Cabin",
    powertrain: "2.8L D-4D Diesel",
    dailyRate: 1650000,
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1600&q=85",
    highlight: "Gathering Tim & Airport Charter",
    specs: [
      "Kabin tinggi + bagasi ekstra lega",
      "Smart TV & karaoke Bluetooth onboard",
      "Wajib dengan chauffeur berlisensi",
    ],
  },
  {
    id: "xmax-250",
    index: "06",
    category: "group",
    classLabel: "Urban Touring",
    name: "Yamaha XMAX 250 Connected",
    year: "2025",
    seats: "2 Riders · ABS",
    powertrain: "250cc Blue Core",
    dailyRate: 280000,
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=85",
    highlight: "Solo Explorer & City Hopping",
    specs: [
      "Termasuk 2 helm full-face & jas hujan",
      "Bagasi bawah jok muat 2 helm",
      "Phone holder + USB fast charger",
    ],
  },
];

const PICKUP_HUBS = [
  "Bandung Kota",
  "Stasiun Whoosh Padalarang",
  "Bandara Soetta (CGK)",
  "Bali Ngurah Rai (DPS)",
];

const formatIDR = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

export default function RentalKendaraanVoyagerPage() {
  const [category, setCategory] = useState<FleetCategory>("all");
  const [pickupHub, setPickupHub] = useState<string>(PICKUP_HUBS[0]);
  const [driveMode, setDriveMode] = useState<DriveMode>("chauffeur");
  const [days, setDays] = useState<number>(3);
  const [selectedVehicle, setSelectedVehicle] = useState<FleetVehicle | null>(
    null
  );
  const [airportMeet, setAirportMeet] = useState<boolean>(false);

  const filteredFleet = useMemo(() => {
    if (category === "all") return FLEET;
    return FLEET.filter((v) => v.category === category);
  }, [category]);

  const computeQuote = (vehicle: FleetVehicle) => {
    const chauffeurRate =
      driveMode === "chauffeur" && vehicle.id !== "xmax-250" ? 250000 : 0;
    const rawTotal = (vehicle.dailyRate + chauffeurRate) * days;
    const weeklyDiscount = days >= 5 ? Math.round(rawTotal * 0.1) : 0;
    const meetFee = airportMeet ? 150000 : 0;
    return {
      chauffeurRate,
      weeklyDiscount,
      meetFee,
      total: rawTotal - weeklyDiscount + meetFee,
    };
  };

  const buildWaUrl = (vehicle: FleetVehicle) => {
    const q = computeQuote(vehicle);
    const msg = [
      `Halo VOYAGER Executive Fleet, saya ingin reservasi unit:`,
      `Armada: ${vehicle.name} (${vehicle.year})`,
      `Titik Jemput: ${pickupHub}`,
      `Durasi: ${days} Hari`,
      `Mode: ${driveMode === "chauffeur" && vehicle.id !== "xmax-250" ? "Dengan Chauffeur" : "Lepas Kunci (Self-Drive)"}`,
      airportMeet ? `Tambahan: VIP Airport / Station Meet & Greet` : null,
      `Estimasi Total: ${formatIDR(q.total)}${q.weeklyDiscount > 0 ? " (sudah termasuk diskon 10%)" : ""}`,
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/6283177037431?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="min-h-screen bg-[#060608] text-white selection:bg-white selection:text-black">
      {/* CORNER-PINNED MINIMALIST NAVBAR (MotionSites Avelon Drive Style) */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-[#060608]/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:px-12">
          <div className="flex items-center gap-5">
            <Link
              href="/#work"
              className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-white/45 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>HQ</span>
            </Link>
            <span className="h-3.5 w-px bg-white/15" />
            <span className="text-xs font-medium tracking-[0.34em] uppercase text-white">
              VOYAGER
            </span>
          </div>

          <div className="flex items-center gap-7">
            <a
              href="#fleet-gallery"
              className="hidden text-[11px] uppercase tracking-[0.22em] text-white/55 transition-colors hover:text-white sm:inline"
            >
              Fleet
            </a>
            <a
              href="#concierge-band"
              className="hidden text-[11px] uppercase tracking-[0.22em] text-white/55 transition-colors hover:text-white sm:inline"
            >
              Concierge
            </a>
            <button
              onClick={() => setSelectedVehicle(FLEET[0])}
              className="border border-white/30 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              Reserve
            </button>
          </div>
        </div>
      </header>

      {/* FULL-SCREEN AVELON DRIVE HERO WITH Z-AXIS EDITORIAL SERIF LAYERING */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-16">
        {/* Dramatic Night Studio Luxury Car Background */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=2000&q=85"
            alt="Voyager Executive Night Fleet"
            className="h-full w-full object-cover object-center opacity-55 brightness-[0.72] contrast-[1.12]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060608]/85 via-[#060608]/35 to-[#060608]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060608]/80 via-transparent to-[#060608]/80" />
        </div>

        {/* Top Whisper Metadata */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-8 md:px-12">
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
            01 / Chauffeur & Self-Drive Mobility
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.28em] text-white/45 md:inline">
            Bandung · Jakarta · Bali — 24/7 Dispatch
          </span>
        </div>

        {/* Center Z-Axis Overlapping Typography Stack */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 py-16 text-center md:px-12">
          <div className="relative flex flex-col items-center justify-center">
            {/* Layer 1 (Back): Giant Muted Editorial Serif Watermark */}
            <span
              className="pointer-events-none select-none italic leading-[0.82] tracking-[-0.02em] text-white/[0.13]"
              style={{
                fontFamily: "var(--font-serif-editorial), Georgia, serif",
                fontSize: "clamp(4.5rem, 16vw, 15rem)",
              }}
            >
              Executive
            </span>

            {/* Layer 2 (Front): Crisp Bold White Sans Intersecting */}
            <h1 className="-mt-6 text-4xl font-semibold tracking-[-0.04em] text-white sm:-mt-12 sm:text-6xl md:-mt-16 md:text-7xl lg:text-8xl">
              Fleet Rental
            </h1>
          </div>

          <p className="mt-6 max-w-md text-xs leading-relaxed tracking-wide text-white/60 sm:text-sm">
            Armada tahun muda terawat standar dealer, pengiriman tepat waktu ke
            stasiun Whoosh, bandara, atau hotel Anda.
          </p>
        </div>

        {/* Bottom Minimalist Floating Reservation Strip */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pb-10 md:px-12">
          <div className="grid grid-cols-1 divide-y divide-white/10 border border-white/12 bg-[#09090C]/85 backdrop-blur-xl md:grid-cols-12 md:divide-x md:divide-y-0">
            {/* Pickup Hub */}
            <div className="p-4 md:col-span-4">
              <label className="block font-mono text-[9px] uppercase tracking-[0.24em] text-white/40">
                Pickup Hub
              </label>
              <select
                value={pickupHub}
                onChange={(e) => setPickupHub(e.target.value)}
                className="mt-1.5 w-full bg-transparent text-xs font-medium text-white outline-none"
              >
                {PICKUP_HUBS.map((hub) => (
                  <option key={hub} value={hub} className="bg-[#09090C] text-white">
                    {hub}
                  </option>
                ))}
              </select>
            </div>

            {/* Drive Mode */}
            <div className="p-4 md:col-span-3">
              <div className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/40">
                Service Mode
              </div>
              <div className="mt-1.5 flex items-center gap-4 text-xs">
                <button
                  onClick={() => setDriveMode("chauffeur")}
                  className={`transition-colors ${
                    driveMode === "chauffeur"
                      ? "font-medium text-white underline underline-offset-4"
                      : "text-white/40 hover:text-white/75"
                  }`}
                >
                  Chauffeur
                </button>
                <button
                  onClick={() => setDriveMode("self")}
                  className={`transition-colors ${
                    driveMode === "self"
                      ? "font-medium text-white underline underline-offset-4"
                      : "text-white/40 hover:text-white/75"
                  }`}
                >
                  Lepas Kunci
                </button>
              </div>
            </div>

            {/* Duration Slider / Stepper */}
            <div className="p-4 md:col-span-3">
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.24em] text-white/40">
                <span>Duration</span>
                {days >= 5 && (
                  <span className="text-[#DC2626]">-10% Weekly</span>
                )}
              </div>
              <div className="mt-1.5 flex items-center justify-between">
                <button
                  onClick={() => setDays((d) => Math.max(1, d - 1))}
                  className="h-6 w-6 border border-white/15 text-xs text-white/70 transition-colors hover:border-white hover:text-white"
                >
                  −
                </button>
                <span className="font-mono text-xs tabular-nums text-white">
                  {days} {days === 1 ? "Hari" : "Hari"}
                </span>
                <button
                  onClick={() => setDays((d) => Math.min(14, d + 1))}
                  className="h-6 w-6 border border-white/15 text-xs text-white/70 transition-colors hover:border-white hover:text-white"
                >
                  +
                </button>
              </div>
            </div>

            {/* Jump CTA */}
            <a
              href="#fleet-gallery"
              className="flex items-center justify-center gap-2 bg-white px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-black transition-colors hover:bg-white/90 md:col-span-2"
            >
              <span>Browse</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* EDITORIAL 6-VEHICLE FLEET GALLERY */}
      <section
        id="fleet-gallery"
        className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
              Curated 2024–2025 Inventory
            </span>
            <h2 className="mt-3 text-3xl font-light tracking-[-0.02em] text-white sm:text-5xl">
              Select your{" "}
              <span
                className="italic font-normal text-white/85"
                style={{
                  fontFamily: "var(--font-serif-editorial), Georgia, serif",
                }}
              >
                vehicle.
              </span>
            </h2>
          </div>

          {/* Minimalist Text Tabs */}
          <div className="flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-[0.22em]">
            {(
              [
                { id: "all", label: "All Fleet (06)" },
                { id: "executive", label: "Executive" },
                { id: "suv", label: "SUV & MPV" },
                { id: "group", label: "Group & Moto" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCategory(tab.id)}
                className={`pb-1 transition-colors ${
                  category === tab.id
                    ? "border-b border-white text-white"
                    : "text-white/40 hover:text-white/80"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Editorial Plate Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {filteredFleet.map((vehicle) => {
            const quote = computeQuote(vehicle);
            return (
              <article
                key={vehicle.id}
                onClick={() => setSelectedVehicle(vehicle)}
                className="group cursor-pointer"
              >
                {/* Wide 16:10 Editorial Photograph */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0E0E11]">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="h-full w-full object-cover brightness-[0.86] transition-transform duration-700 ease-out group-hover:scale-[1.04] group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/75 via-transparent to-transparent" />

                  <div className="absolute top-4 left-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-white/75">
                    <span>{vehicle.index}</span>
                    <span className="h-px w-5 bg-white/30" />
                    <span>{vehicle.classLabel}</span>
                  </div>

                  <div className="absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center border border-white/30 bg-black/50 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                {/* Below-Image Editorial Caption */}
                <div className="mt-5 flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <h3 className="text-xl font-medium tracking-[-0.01em] text-white transition-colors group-hover:text-white">
                      {vehicle.name}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/50">
                      <span>{vehicle.year}</span>
                      <span>·</span>
                      <span>{vehicle.seats}</span>
                      <span>·</span>
                      <span>{vehicle.powertrain}</span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono text-base font-medium tabular-nums text-white">
                      {formatIDR(vehicle.dailyRate)}
                      <span className="text-[11px] font-normal text-white/45">
                        /hari
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[10px] tabular-nums text-white/45">
                      {days} Hari: {formatIDR(quote.total)}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* QUIET CONCIERGE EDITORIAL BAND */}
      <section
        id="concierge-band"
        className="border-t border-white/10 bg-[#09090C]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-20 md:grid-cols-12 md:px-12">
          <div className="md:col-span-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#DC2626]">
              Corporate & Airport Dispatch
            </span>
            <h2 className="mt-3 text-3xl font-light tracking-[-0.02em] text-white">
              Unit siap di lobby dalam{" "}
              <span
                className="italic"
                style={{
                  fontFamily: "var(--font-serif-editorial), Georgia, serif",
                }}
              >
                60 menit.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:col-span-7">
            <div className="border-t border-white/15 pt-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                01 · Transparent Rate
              </div>
              <p className="mt-2 text-xs leading-relaxed text-white/60">
                Tarif harian jelas, otomatis diskon 10% untuk sewa 5 hari ke
                atas tanpa biaya tersembunyi.
              </p>
            </div>
            <div className="border-t border-white/15 pt-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                02 · Verified Chauffeur
              </div>
              <p className="mt-2 text-xs leading-relaxed text-white/60">
                Pengemudi berseragam rapi, menguasai rute Bandung–Jakarta–Bali,
                dan siap standby 24 jam.
              </p>
            </div>
            <div className="border-t border-white/15 pt-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                03 · Instant Replacement
              </div>
              <p className="mt-2 text-xs leading-relaxed text-white/60">
                Asuransi All-Risk penuh serta jaminan unit pengganti setara jika
                terjadi kendala di perjalanan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MINIMAL FOOTER */}
      <footer className="border-t border-white/10 bg-[#060608]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-6 py-8 text-[11px] text-white/40 md:flex-row md:px-12">
          <span className="font-mono uppercase tracking-[0.26em]">
            VOYAGER · EXECUTIVE MOBILITY COLLECTION
          </span>
          <Link
            href="/#work"
            className="font-mono uppercase tracking-[0.22em] text-white/60 transition-colors hover:text-white"
          >
            ← Back to DivergixStudio HQ
          </Link>
        </div>
      </footer>

      {/* SLIDE-OVER RESERVATION DRAWER */}
      <AnimatePresence>
        {selectedVehicle && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedVehicle(null)}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-white/15 bg-[#09090C] p-7 sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-white/45">
                    Reservation · {selectedVehicle.index}
                  </span>
                  <button
                    onClick={() => setSelectedVehicle(null)}
                    className="flex h-8 w-8 items-center justify-center border border-white/15 text-white/60 transition-colors hover:border-white hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-6 aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={selectedVehicle.image}
                    alt={selectedVehicle.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#DC2626]">
                    {selectedVehicle.highlight}
                  </div>
                  <h3 className="mt-1.5 text-2xl font-medium tracking-[-0.02em] text-white">
                    {selectedVehicle.name}
                  </h3>
                  <p className="mt-1 text-xs text-white/50">
                    {selectedVehicle.year} · {selectedVehicle.seats} ·{" "}
                    {selectedVehicle.powertrain}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-y border-white/10 py-5">
                  {selectedVehicle.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center gap-2.5 text-xs text-white/70"
                    >
                      <span className="h-1 w-1 rounded-full bg-white/50" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                {/* Live Quote Controls inside Drawer */}
                <div className="mt-5 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/50">Titik Jemput</span>
                    <span className="font-medium text-white">{pickupHub}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/50">Durasi Sewa</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setDays((d) => Math.max(1, d - 1))}
                        className="h-6 w-6 border border-white/20 text-white"
                      >
                        −
                      </button>
                      <span className="font-mono tabular-nums text-white">
                        {days} Hari
                      </span>
                      <button
                        onClick={() => setDays((d) => Math.min(14, d + 1))}
                        className="h-6 w-6 border border-white/20 text-white"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/50">
                      VIP Airport / Station Meet & Greet
                    </span>
                    <button
                      onClick={() => setAirportMeet((prev) => !prev)}
                      className={`border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] ${
                        airportMeet
                          ? "border-white bg-white text-black"
                          : "border-white/20 text-white/55"
                      }`}
                    >
                      {airportMeet ? "+Rp 150k" : "Add"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Drawer Total + WhatsApp Reserve */}
              {(() => {
                const quote = computeQuote(selectedVehicle);
                return (
                  <div className="mt-8 border-t border-white/15 pt-6">
                    {quote.weeklyDiscount > 0 && (
                      <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[#DC2626]">
                        <span>Weekly Privilege (-10%)</span>
                        <span>− {formatIDR(quote.weeklyDiscount)}</span>
                      </div>
                    )}
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                        Total ({days} Hari)
                      </span>
                      <span className="font-mono text-2xl font-medium tabular-nums text-white">
                        {formatIDR(quote.total)}
                      </span>
                    </div>

                    <a
                      href={buildWaUrl(selectedVehicle)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex w-full items-center justify-center gap-2.5 bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-black transition-colors hover:bg-white/90"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Confirm via WhatsApp</span>
                    </a>
                  </div>
                );
              })()}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
