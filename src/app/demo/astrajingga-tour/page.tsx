"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  CheckCircle2,
  Users,
  Phone,
  Sparkles,
  Camera,
  ShieldCheck,
  Instagram,
  Globe,
  MessageCircle,
  Music2,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Clock,
  Compass,
  Flame,
  Waves,
  Crosshair,
  Bus,
  Send,
  ExternalLink,
} from "lucide-react";
import {
  ASTRAJINGGA_PACKAGES,
  OPTIONAL_ADDONS,
  INCLUDED_FACILITIES,
} from "@/data/astrajingga";
import { Astrajingga3DCanvas } from "@/components/Astrajingga3DCanvas";

function formatIDR(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

const SCENES = [
  { id: "hero", label: "Katalog", short: "01", bg: "#0D4F2B" },
  { id: "rute", label: "Peta Bus", short: "02", bg: "#EAF6EE" },
  { id: "paket", label: "Paket Tour", short: "03", bg: "#F3FAF6" },
  { id: "kalkulator", label: "Kalkulator", short: "04", bg: "#FFFFFF" },
  { id: "fasilitas", label: "Fasilitas", short: "05", bg: "#0B4324" },
  { id: "kontak", label: "Kontak & Sosmed", short: "06", bg: "#0D4F2B" },
] as const;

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
    from: { x: -90, y: 70 },
  },
  {
    src: "/images/astrajingga-offroad.jpg",
    caption: "Offroad Pangalengan",
    rot: 3.5,
    from: { x: 0, y: 100 },
  },
  {
    src: "/images/astrajingga-hero.jpg",
    caption: "Situ Cileunca Lakeside",
    rot: -2.5,
    from: { x: 90, y: 70 },
  },
];

const JOURNEY_STOPS = [
  {
    step: "01",
    time: "05.00 – 07.00 WIB",
    location: "Start Bandung & Jabodetabek",
    title: "Penjemputan & Boarding Bus Tour",
    desc: "Armada Executive AC siap melaju nyaman menuju dataran tinggi Pangalengan (Tol, Parkir & BBM sudah termasuk).",
    image: "/images/astrajingga-offroad.jpg",
    badge: "Departure Point",
    icon: Bus,
  },
  {
    step: "02",
    time: "09.30 – 11.30 WIB",
    location: "Situ Cileunca · 1500 Mdpl",
    title: "Welcome Drink, Team Building & Fun Games",
    desc: "Sesi Ice Breaking, Team Building & Fun Games dipandu Instruktur & Fasilitator lengkap dengan Sound System & Spanduk.",
    image: "/images/astrajingga-hero.jpg",
    badge: "Highland Lake",
    icon: Compass,
  },
  {
    step: "03",
    time: "11.30 – 13.30 WIB",
    location: "Arena Outbound Pangalengan",
    title: "Flying Fox Lintas Danau 200m & Paintball War",
    desc: "Meluncur 200m di atas danau & Paintball War 40 peluru, dilanjut makan siang hangat di Aula Gazebo tepi danau.",
    image: "/images/astrajingga-ridge-thumb.jpg",
    badge: "Adrenaline Zone",
    icon: Crosshair,
  },
  {
    step: "04",
    time: "13.30 – 16.00 WIB",
    location: "Sungai Palayangan · 5Km",
    title: "Rafting Sungai Palayangan & Video Drone",
    desc: "Arung jeram 5Km bersama River Guide & Team Rescue bersertifikat, diabadikan Profesional Photo, Videographer & Drone!",
    image: "/images/astrajingga-rafting.jpg",
    badge: "Signature Rapids",
    icon: Waves,
  },
  {
    step: "05",
    time: "18.30 WIB – Day 2",
    location: "Lakeside Glamping Resort",
    title: "Api Unggun, Jagung Bakar & Live Music (2D1N)",
    desc: "Menginap di Glamping Tent tepi danau, makan malam, Api Unggun, Jagung Bakar, Free Flow Teh/Kopi & Live Electone.",
    image: "/images/astrajingga-retreat-hero.jpg",
    badge: "2D1N Highlight",
    icon: Flame,
  },
];

const SOCIAL_CHANNELS = [
  {
    name: "WhatsApp Hotline",
    handle: "+62 857-9511-1522",
    href: "https://wa.me/6285795111522?text=Halo%20Astrajingga%20Tour%2C%20saya%20ingin%20tanya%20paket%20Gathering%20Pangalengan.",
    icon: MessageCircle,
    enterFrom: { x: -110, y: 0, scale: 0.9 },
  },
  {
    name: "Instagram Official",
    handle: "@astrajingga_tour",
    href: "https://instagram.com/astrajingga_tour",
    icon: Instagram,
    enterFrom: { x: 0, y: -90, scale: 0.9 },
  },
  {
    name: "TikTok Official",
    handle: "@astrajingga_tour",
    href: "https://tiktok.com/@astrajingga_tour",
    icon: Music2,
    enterFrom: { x: 0, y: 90, scale: 0.9 },
  },
  {
    name: "Website Resmi",
    handle: "www.astrajingga-tour.com",
    href: "https://www.astrajingga-tour.com",
    icon: Globe,
    enterFrom: { x: 110, y: 0, scale: 0.9 },
  },
];

function TourBusSVG() {
  return (
    <svg width="84" height="40" viewBox="0 0 86 42" fill="none" className="drop-shadow-[0_6px_12px_rgba(13,79,43,0.45)]">
      <polygon points="78,21 86,16 86,28" fill="url(#bus-beam-aj)" />
      <rect x="4" y="7" width="74" height="24" rx="7" fill="#0D4F2B" stroke="#FACC15" strokeWidth="2.2" />
      <rect x="14" y="3.5" width="44" height="3.5" rx="1.75" fill="#FACC15" />
      <rect x="6" y="21" width="70" height="3.5" fill="#FACC15" />
      <rect x="10" y="11" width="12" height="8" rx="2" fill="#BAE6FD" />
      <rect x="25" y="11" width="12" height="8" rx="2" fill="#BAE6FD" />
      <rect x="40" y="11" width="12" height="8" rx="2" fill="#BAE6FD" />
      <path d="M55 11 H69 C72 11 74 13 74 16 V19 H55 V11 Z" fill="#E0F2FE" />
      <circle cx="76" cy="24" r="2.2" fill="#FEF08A" />
      <circle cx="21" cy="32" r="6" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="21" cy="32" r="2.2" fill="#FACC15" />
      <circle cx="61" cy="32" r="6" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="61" cy="32" r="2.2" fill="#FACC15" />
      <defs>
        <linearGradient id="bus-beam-aj" x1="78" y1="22" x2="86" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEF08A" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FEF08A" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function AstrajinggaTourPage() {
  // 1-Page Locked 100vh Scroll-to-Morph State (6 Scenes: 0..5)
  const [sceneIndex, setSceneIndex] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const wheelLockRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);

  // Scene 02: Tour Bus Journey Stop State (0..4)
  const [stopIdx, setStopIdx] = useState(0);

  // Scene 03 & 04: Official Catalog Package & PAX Calculator State
  const [duration, setDuration] = useState<"1D" | "2D1N">("1D");
  const [selectedPkgId, setSelectedPkgId] = useState("1d-op3");
  const [origin, setOrigin] = useState<"bandung" | "jabodetabek">("bandung");
  const [selectedPax, setSelectedPax] = useState(35);
  const [addonQty, setAddonQty] = useState<Record<string, number>>({
    "kambing-guling": 0,
    "ayam-bakar": 0,
    kayaking: 0,
  });

  // Scene 06: Contact Form State
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");

  const goToScene = useCallback((nextIdx: number) => {
    setSceneIndex((curr) => {
      const clamped = Math.max(0, Math.min(SCENES.length - 1, nextIdx));
      return clamped === curr ? curr : clamped;
    });
  }, []);

  // Scroll Wheel & Keyboard trigger Scene Morph IN PLACE (NO page downward scroll!)
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      const scrollable = target?.closest("[data-inner-scroll='true']") as HTMLElement | null;
      if (scrollable) {
        const atTop = scrollable.scrollTop <= 0;
        const atBottom =
          scrollable.scrollTop + scrollable.clientHeight >=
          scrollable.scrollHeight - 2;
        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
          return;
        }
      }

      if (Math.abs(e.deltaY) < 18) return;
      e.preventDefault();

      const now = Date.now();
      if (now - wheelLockRef.current < 620) return;
      wheelLockRef.current = now;

      if (e.deltaY > 0) {
        goToScene(sceneIndex + 1);
      } else {
        goToScene(sceneIndex - 1);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA" ||
        document.activeElement?.tagName === "SELECT"
      ) {
        return;
      }
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goToScene(sceneIndex + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToScene(sceneIndex - 1);
      } else if (sceneIndex === 1 && e.key === "ArrowRight") {
        setStopIdx((s) => Math.min(JOURNEY_STOPS.length - 1, s + 1));
      } else if (sceneIndex === 1 && e.key === "ArrowLeft") {
        setStopIdx((s) => Math.max(0, s - 1));
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sceneIndex, goToScene]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0].clientY;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null) return;
    const diff = touchStartYRef.current - e.changedTouches[0].clientY;
    touchStartYRef.current = null;
    if (Math.abs(diff) > 48) {
      goToScene(diff > 0 ? sceneIndex + 1 : sceneIndex - 1);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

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

  const waMessage = `Halo PT. Astrajingga Ceria Wisata, saya ingin request penawaran Gathering Pangalengan:\n- Instansi/Nama: ${
    company || "-"
  }\n- Paket: ${activePkg.name} (${
    duration === "1D" ? "One Day Tour" : "2 Hari 1 Malam"
  })\n- Start: ${
    origin === "bandung" ? "Bandung" : "Jabodetabek"
  }\n- Peserta: ${selectedPax} PAX\n- Estimasi Total: ${formatIDR(grandTotal)}${
    notes ? `\n- Catatan: ${notes}` : ""
  }`;

  const currentScene = SCENES[sceneIndex];
  const activeStop = JOURNEY_STOPS[stopIdx];
  const ActiveStopIcon = activeStop.icon;
  const isDarkScene = sceneIndex === 0 || sceneIndex === 4 || sceneIndex === 5;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      animate={{ backgroundColor: currentScene.bg }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-screen w-screen overflow-hidden flex flex-col justify-between select-none"
    >
      {/* Persistent Real-Time Three.js 3D Mountain Peaks, Golden Sun Ring & Nature Particles */}
      <Astrajingga3DCanvas sceneIndex={sceneIndex} />

      {/* PINNED TOP HEADER BAR */}
      <header className="relative z-40 px-4 sm:px-8 py-2.5 bg-[#0D4F2B]/92 backdrop-blur-xl border-b border-white/15 shrink-0">
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-bold text-white transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>DivergixStudio HQ</span>
            </Link>
            <span className="hidden xl:inline-block text-xs font-extrabold tracking-[0.12em] uppercase text-white pl-2 border-l border-white/20 whitespace-nowrap">
              PT. ASTRAJINGGA{" "}
              <span className="text-[#FACC15]">CERIA WISATA</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-1">
            {SCENES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => goToScene(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  sceneIndex === idx
                    ? "bg-[#FACC15] text-[#0D4F2B]"
                    : "text-emerald-100 hover:text-white hover:bg-white/10"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-[11px] font-bold text-emerald-100 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-[#FACC15] animate-pulse shrink-0" />
              <span>{currentScene.short}/06</span>
            </span>
            <button
              onClick={() => goToScene(5)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FACC15] hover:bg-[#fde047] text-[#0D4F2B] text-xs font-extrabold whitespace-nowrap cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>Kontak</span>
            </button>
          </div>
        </div>
      </header>

      {/* RIGHT-EDGE VERTICAL 6-SCENE PROGRESS RAIL */}
      <div className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2">
        <button
          onClick={() => goToScene(sceneIndex - 1)}
          disabled={sceneIndex === 0}
          className="p-1.5 rounded-full bg-[#0D4F2B]/80 border border-white/20 text-white disabled:opacity-30 cursor-pointer"
          aria-label="Scene sebelumnya"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
        {SCENES.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => goToScene(idx)}
            title={s.label}
            className={`rounded-full transition-all cursor-pointer ${
              idx === sceneIndex
                ? "w-3 h-8 bg-[#FACC15] shadow-[0_0_12px_rgba(250,204,21,0.8)]"
                : isDarkScene
                ? "w-2.5 h-2.5 bg-white/35 hover:bg-white/70"
                : "w-2.5 h-2.5 bg-[#0D4F2B]/30 hover:bg-[#0D4F2B]/70"
            }`}
          />
        ))}
        <button
          onClick={() => goToScene(sceneIndex + 1)}
          disabled={sceneIndex === SCENES.length - 1}
          className="p-1.5 rounded-full bg-[#0D4F2B]/80 border border-white/20 text-white disabled:opacity-30 cursor-pointer"
          aria-label="Scene berikutnya"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* CENTER LOCKED 3D MULTI-AXIS MORPH STAGE */}
      <main className="relative z-20 flex-1 w-full overflow-hidden [perspective:1400px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {/* =============================================================== */}
          {/* SCENE 01: OFFICIAL CATALOG HEADER + 5-LAYER TRANSPARENT 3D HERO */}
          {/* =============================================================== */}
          {sceneIndex === 0 && (
            <motion.section
              key="aj-hero"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.45 }}
              className="relative w-full h-full flex flex-col justify-between overflow-hidden"
            >
              {/* Layer 0: Sunlit Situ Cileunca Backdrop */}
              <motion.div
                initial={{ scale: 1.18, opacity: 0 }}
                animate={{
                  scale: 1.05,
                  opacity: 1,
                  x: mouse.x * -18,
                  y: mouse.y * -10,
                }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -inset-6 z-0 pointer-events-none"
              >
                <img
                  src="/images/astrajingga-hero.jpg"
                  alt="Situ Cileunca Pangalengan"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(186,230,253,0.42) 0%, rgba(255,255,255,0.12) 32%, rgba(13,79,43,0.4) 100%)",
                  }}
                />
              </motion.div>

              {/* Layer 1: Multi-Axis Title Lockup (Crest from TOP, KATALOG from LEFT, GATHERING POPS OUT OF PAGE, PANGALENGAN from RIGHT!) */}
              <motion.div
                animate={{ x: mouse.x * -24 }}
                className="relative z-10 flex flex-col items-center text-center pt-3 sm:pt-5 px-4 pointer-events-none"
              >
                <motion.svg
                  initial={{ y: -60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  width="110"
                  height="38"
                  viewBox="0 0 128 44"
                  fill="none"
                  className="mb-1 drop-shadow-[0_2px_8px_rgba(255,255,255,0.85)]"
                >
                  <path d="M14 40 L48 12 L68 30 L84 18 L112 40" stroke="#0D4F2B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                  <line x1="92" y1="6" x2="96" y2="14" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="104" y1="10" x2="100" y2="17" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="112" y1="19" x2="104" y2="22" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
                </motion.svg>

                {/* KATALOG slides in from LEFT */}
                <motion.div
                  initial={{ x: -130, opacity: 0, rotate: -8 }}
                  animate={{ x: 0, opacity: 1, rotate: -2 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span
                    className="inline-block px-7 sm:px-9 py-1.5 bg-[#FACC15] text-[#0D4F2B] font-black uppercase text-xl sm:text-3xl tracking-[0.06em] shadow-lg"
                    style={{ borderRadius: "14px 28px 18px 26px / 22px 12px 24px 14px" }}
                  >
                    KATALOG
                  </span>
                </motion.div>

                {/* GATHERING POPS STRAIGHT OUT OF THE PAGE IN 3D */}
                <motion.h1
                  initial={{ scale: 0.42, opacity: 0, rotateX: 28 }}
                  animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                  transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[48px] sm:text-[78px] lg:text-[96px] font-black uppercase tracking-[-0.03em] leading-[0.88] text-[#0D4F2B] mt-1"
                  style={{
                    textShadow:
                      "0 3px 0 #FFFFFF, 0 -3px 0 #FFFFFF, 3px 0 0 #FFFFFF, -3px 0 0 #FFFFFF, 0 12px 30px rgba(13,79,43,0.32)",
                  }}
                >
                  GATHERING
                </motion.h1>

                {/* PANGALENGAN slides in from RIGHT */}
                <motion.div
                  initial={{ x: 140, opacity: 0, rotate: 6 }}
                  animate={{ x: 0, opacity: 1, rotate: -1 }}
                  transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-1 inline-flex items-center gap-2 px-6 sm:px-8 py-1.5 bg-[#0D4F2B] text-white font-extrabold uppercase text-base sm:text-xl tracking-[0.12em] shadow-lg"
                  style={{ borderRadius: "24px 14px 26px 16px / 14px 22px 12px 24px" }}
                >
                  <MapPin className="w-5 h-5 text-[#FACC15]" />
                  <span>PANGALENGAN</span>
                </motion.div>
              </motion.div>

              {/* Layer 2: Wooden Signpost slides in from FAR LEFT */}
              <motion.div
                initial={{ x: -160, opacity: 0, rotateY: 25 }}
                animate={{ x: mouse.x * 24, opacity: 1, rotateY: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="hidden lg:flex flex-col items-start absolute left-5 xl:left-8 top-[20%] z-30 pointer-events-none"
              >
                <div className="relative pl-2">
                  <div className="absolute left-10 top-0 bottom-[-140px] w-3.5 rounded-t-md bg-gradient-to-r from-[#5C3317] via-[#7A4622] to-[#4A2710] shadow-lg" />
                  <div className="relative z-10 space-y-1">
                    {SIGNPOST_BOARDS.map((b) => (
                      <div
                        key={b.label}
                        style={{ transform: `rotate(${b.rot}deg)` }}
                        className="px-3.5 py-1 bg-gradient-to-r from-[#7B4725] to-[#5E3418] border border-[#9E653E]/50 text-[#FFFDF5] text-[11px] font-extrabold tracking-[0.12em] uppercase shadow-md rounded-sm whitespace-nowrap"
                      >
                        {b.label}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Layer 3: Transparent PNG Team + Seamless Full-Bleed Grass RISES FROM BOTTOM */}
              <motion.div
                initial={{ y: 120, opacity: 0, scale: 0.94 }}
                animate={{ y: 0, opacity: 1, scale: 1, x: mouse.x * 34 }}
                transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-20 w-full flex justify-center items-end mt-auto pointer-events-none -mb-16"
              >
                <div
                  aria-hidden="true"
                  className="absolute -left-[18vw] -right-[18vw] bottom-[-64px] h-[52%] z-0"
                  style={{
                    backgroundImage: "url('/images/astrajingga-grass-strip.png')",
                    backgroundRepeat: "repeat-x",
                    backgroundPosition: "bottom center",
                    backgroundSize: "auto 100%",
                  }}
                />
                <img
                  src="/images/astrajingga-team-fg.png"
                  alt="Tim Gathering Pangalengan"
                  className="relative z-10 w-full max-w-[1180px] max-h-[39vh] object-contain object-bottom drop-shadow-[0_-8px_24px_rgba(13,79,43,0.28)]"
                />
              </motion.div>

              {/* Layer 4: 3 Tilted Polaroids fly in from BOTTOM-LEFT, BOTTOM-CENTER, BOTTOM-RIGHT */}
              <div className="relative z-30 w-full pb-4">
                <div className="hidden sm:flex items-center justify-center gap-5 px-6">
                  {POLAROIDS.map((pol, idx) => (
                    <motion.button
                      key={pol.caption}
                      onClick={() => goToScene(1)}
                      initial={{ x: pol.from.x, y: pol.from.y, opacity: 0, scale: 0.8 }}
                      animate={{
                        x: mouse.x * 36,
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        rotate: pol.rot,
                      }}
                      whileHover={{ scale: 1.08, rotate: 0, y: -6 }}
                      transition={{ duration: 0.6, delay: 0.28 + idx * 0.08 }}
                      className="w-36 md:w-44 p-1.5 pb-2 bg-white rounded-md shadow-[0_18px_38px_rgba(0,0,0,0.35)] border border-slate-200 cursor-pointer"
                    >
                      <div className="h-20 md:h-24 w-full overflow-hidden rounded-sm">
                        <img src={pol.src} alt={pol.caption} className="w-full h-full object-cover" />
                      </div>
                      <p className="text-[10px] font-bold text-[#0D4F2B] text-center mt-1">
                        {pol.caption}
                      </p>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {/* =============================================================== */}
          {/* SCENE 02: PETA PERJALANAN HORIZONTAL + ANIMASI BUS TOUR         */}
          {/* =============================================================== */}
          {sceneIndex === 1 && (
            <motion.section
              key="aj-rute"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 py-4 flex flex-col justify-center gap-5 text-[#0D4F2B]"
            >
              {/* Header drops from TOP */}
              <motion.div
                initial={{ y: -70, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-end justify-between gap-4"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FACC15] text-[#0D4F2B] text-[11px] font-black uppercase tracking-[0.16em]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Scene 02 · Peta Perjalanan &amp; Bus Tour</span>
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-black mt-1.5">
                    Rute Gathering Pangalengan (Stop 01 → 05)
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setStopIdx((s) => Math.max(0, s - 1))}
                    disabled={stopIdx === 0}
                    className="w-10 h-10 rounded-full bg-white disabled:opacity-40 border border-[#0D4F2B]/20 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      setStopIdx((s) => Math.min(JOURNEY_STOPS.length - 1, s + 1))
                    }
                    disabled={stopIdx === JOURNEY_STOPS.length - 1}
                    className="w-10 h-10 rounded-full bg-[#0D4F2B] disabled:opacity-40 text-[#FACC15] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>

              {/* Road Track + Driving Bus pops IN FROM LEFT */}
              <motion.div
                initial={{ x: -120, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative py-5"
              >
                <div className="h-3 rounded-full bg-[#0D4F2B]/15 overflow-hidden">
                  <motion.div
                    animate={{ width: `${(stopIdx / (JOURNEY_STOPS.length - 1)) * 90 + 8}%` }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#0D4F2B] via-[#15803D] to-[#FACC15]"
                  />
                </div>
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 sm:px-8">
                  {JOURNEY_STOPS.map((st, i) => (
                    <button
                      key={st.step}
                      onClick={() => setStopIdx(i)}
                      className="flex flex-col items-center cursor-pointer"
                    >
                      <span
                        className={`w-7 h-7 rounded-full border-[3px] border-[#0D4F2B] text-[10px] font-black flex items-center justify-center shadow ${
                          i <= stopIdx ? "bg-[#FACC15] text-[#0D4F2B]" : "bg-white text-[#0D4F2B]"
                        }`}
                      >
                        {st.step}
                      </span>
                      <span className="hidden md:block text-[10px] font-bold mt-1.5">
                        {st.location.split("·")[0].trim()}
                      </span>
                    </button>
                  ))}
                </div>
                {/* Driving Tour Bus */}
                <motion.div
                  animate={{
                    left: `${(stopIdx / (JOURNEY_STOPS.length - 1)) * 84 + 3}%`,
                    y: [0, -2.5, 0],
                  }}
                  transition={{
                    left: { type: "spring", stiffness: 110, damping: 18 },
                    y: { duration: 0.55, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="absolute -top-6 z-20 pointer-events-none"
                >
                  <TourBusSVG />
                </motion.div>
              </motion.div>

              {/* Center Featured Stop Split: Photo POPS OUT OF PAGE, Copy slides from RIGHT */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStop.step}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                >
                  {/* Photo pops out of the page in 3D */}
                  <motion.div
                    initial={{ scale: 0.55, opacity: 0, rotateX: 18 }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                      rotateX: mouse.y * -6,
                      rotateY: mouse.x * 8,
                    }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-6 relative h-56 sm:h-72 rounded-[28px] overflow-hidden border-4 border-white shadow-[0_24px_60px_rgba(13,79,43,0.22)]"
                  >
                    <img src={activeStop.image} alt={activeStop.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#FACC15] text-[#0D4F2B] text-xs font-black uppercase">
                      STOP {activeStop.step} · {activeStop.badge}
                    </div>
                  </motion.div>

                  {/* Details slide in from RIGHT */}
                  <motion.div
                    initial={{ x: 120, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -80, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-6 rounded-[28px] p-6 sm:p-7 bg-white border-2 border-[#0D4F2B]/15 shadow-sm space-y-4"
                  >
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#0F4C81]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {activeStop.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {activeStop.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#EAF6EE] flex items-center justify-center shrink-0">
                        <ActiveStopIcon className="w-5 h-5 text-[#0D4F2B]" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-black text-[#0D4F2B]">
                        {activeStop.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {activeStop.desc}
                    </p>
                    <div className="pt-2 flex flex-wrap gap-2">
                      {stopIdx < JOURNEY_STOPS.length - 1 ? (
                        <button
                          onClick={() => setStopIdx((s) => s + 1)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D4F2B] text-[#FACC15] text-xs font-extrabold cursor-pointer"
                        >
                          <span>Lanjut ke Stop 0{stopIdx + 2}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          onClick={() => goToScene(2)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FACC15] text-[#0D4F2B] text-xs font-extrabold cursor-pointer"
                        >
                          <span>Lihat 6 Paket Harga</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </motion.section>
          )}

          {/* =============================================================== */}
          {/* SCENE 03: 6 PAKET GATHERING (LEFT, POP-OUT CENTER, RIGHT!)      */}
          {/* =============================================================== */}
          {sceneIndex === 2 && (
            <motion.section
              key="aj-paket"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-[1300px] mx-auto px-5 sm:px-10 py-3 flex flex-col justify-center gap-5 text-[#0D4F2B]"
            >
              {/* Top header drops from TOP */}
              <motion.div
                initial={{ y: -70, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col md:flex-row md:items-end justify-between gap-4"
              >
                <div>
                  <span className="inline-block px-3.5 py-1 rounded-full bg-[#FACC15] text-[#0D4F2B] text-[11px] font-black uppercase tracking-[0.14em] mb-1.5">
                    Scene 03 · Katalog Resmi 2026–2027
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-black">
                    Pilih Paket Gathering Pangalengan
                  </h2>
                </div>
                <div className="inline-flex p-1 rounded-full bg-[#0D4F2B] self-start">
                  <button
                    onClick={() => handleDurationSwitch("1D")}
                    className={`px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer ${
                      duration === "1D" ? "bg-[#FACC15] text-[#0D4F2B]" : "text-white"
                    }`}
                  >
                    One Day Tour (3)
                  </button>
                  <button
                    onClick={() => handleDurationSwitch("2D1N")}
                    className={`px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer ${
                      duration === "2D1N" ? "bg-[#FACC15] text-[#0D4F2B]" : "text-white"
                    }`}
                  >
                    2 Hari 1 Malam (3)
                  </button>
                </div>
              </motion.div>

              {/* 3 Cards: Left enters from LEFT, Center POPS OUT OF PAGE, Right enters from RIGHT! */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {filteredPackages.map((pkg, i) => {
                  const isSelected = pkg.id === activePkg.id;
                  const lowest = pkg.prices[pkg.prices.length - 1];
                  const initialAnim =
                    i === 0
                      ? { x: -130, opacity: 0, rotateY: 18 }
                      : i === 1
                      ? { scale: 0.48, opacity: 0, rotateX: 22 }
                      : { x: 130, opacity: 0, rotateY: -18 };

                  return (
                    <motion.div
                      key={pkg.id}
                      initial={initialAnim}
                      animate={{ x: 0, scale: 1, opacity: 1, rotateX: 0, rotateY: 0 }}
                      transition={{ duration: 0.62, delay: 0.08 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -6 }}
                      className={`rounded-[26px] p-5 sm:p-6 border-2 flex flex-col justify-between ${
                        isSelected
                          ? "bg-[#0D4F2B] text-white border-[#FACC15] shadow-[0_22px_50px_rgba(13,79,43,0.28)]"
                          : "bg-white text-[#0D4F2B] border-[#0D4F2B]/15 shadow-sm"
                      }`}
                    >
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                              isSelected ? "bg-[#FACC15] text-[#0D4F2B]" : "bg-[#B91C1C] text-white"
                            }`}
                          >
                            {pkg.code}
                          </span>
                          <span className="text-[11px] font-bold opacity-80">
                            {pkg.highlight}
                          </span>
                        </div>
                        <h3 className="text-xl font-black">{pkg.name}</h3>
                        <p className={`text-xs mt-1.5 ${isSelected ? "text-emerald-100" : "text-slate-600"}`}>
                          {pkg.subtitle}
                        </p>
                        <div className="mt-4 space-y-1.5">
                          {pkg.activities.map((act) => (
                            <div key={act} className="flex items-center gap-2 text-xs font-medium">
                              <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-[#FACC15]" : "text-[#0D4F2B]"}`} />
                              <span>{act}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-current/15">
                        <p className="text-[10px] opacity-75">Mulai dari (55 PAX · Bandung)</p>
                        <p className={`text-2xl font-black mb-3 ${isSelected ? "text-[#FACC15]" : "text-[#0D4F2B]"}`}>
                          {formatIDR(lowest.bandung)}
                          <span className="text-xs font-normal"> / pax</span>
                        </p>
                        <button
                          onClick={() => {
                            setSelectedPkgId(pkg.id);
                            goToScene(3);
                          }}
                          className={`w-full py-2.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                            isSelected
                              ? "bg-[#FACC15] text-[#0D4F2B]"
                              : "bg-[#0D4F2B] text-white"
                          }`}
                        >
                          Pilih &amp; Hitung di Kalkulator →
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* =============================================================== */}
          {/* SCENE 04: KALKULATOR PAX (LEFT SLIDE + RIGHT SUMMARY + POP-OUT) */}
          {/* =============================================================== */}
          {sceneIndex === 3 && (
            <motion.section
              key="aj-calc"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-[1300px] mx-auto px-5 sm:px-10 h-full max-h-[76vh] grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch text-[#0D4F2B]"
            >
              {/* Left Configurator enters from LEFT */}
              <motion.div
                data-inner-scroll="true"
                initial={{ x: -130, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7 rounded-[28px] p-5 sm:p-6 bg-[#F3FAF6] border-2 border-[#0D4F2B]/15 overflow-y-auto space-y-4"
              >
                <div>
                  <span className="text-[11px] font-black uppercase tracking-[0.18em] text-[#0F4C81]">
                    Scene 04 · Kalkulator Harga Resmi
                  </span>
                  <h2 className="text-2xl font-black mt-0.5">
                    {activePkg.name} ({duration === "1D" ? "One Day" : "2D1N"})
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      { id: "bandung", label: "Start Bandung (07.00)" },
                      { id: "jabodetabek", label: "Start Jabodetabek (05.00)" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setOrigin(item.id)}
                      className={`p-3 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                        origin === item.id
                          ? "bg-[#0D4F2B] text-[#FACC15] border-[#0D4F2B]"
                          : "bg-white text-[#0D4F2B] border-[#0D4F2B]/15"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div>
                  <p className="text-[11px] font-extrabold uppercase mb-2">Jumlah Peserta (PAX)</p>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                    {activePkg.prices.map((row) => (
                      <button
                        key={row.pax}
                        onClick={() => setSelectedPax(row.pax)}
                        className={`py-2 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                          selectedPax === row.pax
                            ? "bg-[#FACC15] text-[#0D4F2B] border-[#0D4F2B]"
                            : "bg-white text-[#0D4F2B] border-[#0D4F2B]/15"
                        }`}
                      >
                        {row.pax}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] font-extrabold uppercase">Tambahan Opsional</p>
                  {OPTIONAL_ADDONS.map((addon) => {
                    const qty = addonQty[addon.id] || 0;
                    return (
                      <div
                        key={addon.id}
                        className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white border border-[#0D4F2B]/15"
                      >
                        <div>
                          <p className="text-xs font-extrabold">{addon.name}</p>
                          <p className="text-[11px] text-slate-500">
                            {formatIDR(addon.price)} / {addon.unit}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              setAddonQty((p) => ({
                                ...p,
                                [addon.id]: Math.max(0, (p[addon.id] || 0) - 1),
                              }))
                            }
                            className="w-7 h-7 rounded-lg bg-slate-100 font-black cursor-pointer"
                          >
                            -
                          </button>
                          <span className="w-5 text-center text-xs font-black">{qty}</span>
                          <button
                            onClick={() =>
                              setAddonQty((p) => ({
                                ...p,
                                [addon.id]: (p[addon.id] || 0) + 1,
                              }))
                            }
                            className="w-7 h-7 rounded-lg bg-[#0D4F2B] text-[#FACC15] font-black cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Right Summary enters from RIGHT with Total POPPING OUT OF PAGE */}
              <motion.div
                initial={{ x: 130, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.58, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 rounded-[28px] p-6 bg-[#0D4F2B] text-white border-4 border-[#FACC15] flex flex-col justify-between gap-4 shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black uppercase tracking-[0.18em] text-[#FACC15]">
                      Ringkasan Estimasi
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 text-xs font-bold">
                      <Users className="w-3.5 h-3.5 text-[#FACC15]" /> {selectedPax} PAX
                    </span>
                  </div>

                  <div className="space-y-2.5 text-sm border-y border-white/15 py-4">
                    <div className="flex justify-between">
                      <span className="text-emerald-100/80">Harga / Peserta</span>
                      <span className="font-bold">{formatIDR(pricePerPax)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-100/80">Subtotal ({selectedPax} PAX)</span>
                      <span className="font-bold">{formatIDR(baseTotal)}</span>
                    </div>
                    {addonTotal > 0 && (
                      <div className="flex justify-between">
                        <span className="text-emerald-100/80">Add-ons</span>
                        <span className="font-bold text-[#FACC15]">{formatIDR(addonTotal)}</span>
                      </div>
                    )}
                  </div>

                  {/* Pop-out Total */}
                  <motion.div
                    key={grandTotal}
                    initial={{ scale: 0.65, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                  >
                    <p className="text-xs text-emerald-100/80">Total · No Hidden Cost</p>
                    <p className="text-3xl sm:text-4xl font-black text-[#FACC15] mt-0.5">
                      {formatIDR(grandTotal)}
                    </p>
                  </motion.div>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={`https://wa.me/6285795111522?text=${encodeURIComponent(waMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#FACC15] hover:bg-[#fde047] text-[#0D4F2B] text-sm font-black shadow-lg"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Booking Langsung via WA</span>
                  </a>
                  <button
                    onClick={() => goToScene(4)}
                    className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-emerald-100 cursor-pointer"
                  >
                    Lihat Semua Fasilitas Termasuk →
                  </button>
                </div>
              </motion.div>
            </motion.section>
          )}

          {/* =============================================================== */}
          {/* SCENE 05: FASILITAS LENGKAP (MULTI-DIRECTIONAL CASCADE!)        */}
          {/* =============================================================== */}
          {sceneIndex === 4 && (
            <motion.section
              key="aj-fasilitas"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-[1300px] mx-auto px-5 sm:px-10 py-3 flex flex-col justify-center gap-6 text-white"
            >
              <motion.div
                initial={{ y: -70, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap items-end justify-between gap-4"
              >
                <div>
                  <span className="inline-block px-3.5 py-1 rounded-full bg-[#FACC15] text-[#0D4F2B] text-xs font-black uppercase mb-2">
                    Scene 05 · All-Inclusive · No Hidden Cost
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black">
                    Semua Fasilitas Sudah Termasuk
                  </h2>
                </div>
                <div className="flex items-center gap-4 text-xs text-emerald-100">
                  <span className="inline-flex items-center gap-1.5">
                    <Camera className="w-4 h-4 text-[#FACC15]" /> Photo + Video Drone
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#FACC15]" /> Valid s/d Des 2027
                  </span>
                </div>
              </motion.div>

              {/* 12 Facilities cascading from Left, Right, Bottom, and Pop-Out! */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {INCLUDED_FACILITIES.map((item, idx) => {
                  const mod = idx % 4;
                  const from =
                    mod === 0
                      ? { x: -90, y: 0, scale: 0.95 }
                      : mod === 1
                      ? { x: 90, y: 0, scale: 0.95 }
                      : mod === 2
                      ? { x: 0, y: 70, scale: 0.95 }
                      : { x: 0, y: 0, scale: 0.5 };
                  return (
                    <motion.div
                      key={item}
                      initial={{ ...from, opacity: 0 }}
                      animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                      transition={{ duration: 0.52, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm text-emerald-50"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* =============================================================== */}
          {/* SCENE 06 (FINAL): KONTAK RESMI & SOSMED (ALL 4 SIDES + POP-OUT) */}
          {/* =============================================================== */}
          {sceneIndex === 5 && (
            <motion.section
              key="aj-kontak"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-[1300px] mx-auto px-5 sm:px-10 py-3 flex flex-col justify-center gap-5 text-white"
            >
              {/* Title drops from TOP */}
              <motion.div
                initial={{ y: -70, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap items-end justify-between gap-3"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FACC15] text-[#0D4F2B] text-xs font-black uppercase mb-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Scene 06 · Kontak Resmi &amp; Sosial Media</span>
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black">
                    Hubungi PT. Astrajingga Ceria Wisata
                  </h2>
                </div>
                <Link
                  href="/demo/astrajingga-tour/kontak"
                  className="text-xs font-bold text-[#FACC15] underline hover:text-white"
                >
                  Buka Halaman Kontak Penuh ↗
                </Link>
              </motion.div>

              {/* 4 Social & Contact Cards fly in from ALL 4 SIDES (Left, Top, Bottom, Right!) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {SOCIAL_CHANNELS.map((ch, idx) => {
                  const Icon = ch.icon;
                  return (
                    <motion.a
                      key={ch.name}
                      href={ch.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ ...ch.enterFrom, opacity: 0 }}
                      animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.08 + idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -5, scale: 1.03 }}
                      className="rounded-2xl p-4 sm:p-5 bg-white text-[#0D4F2B] border-2 border-[#FACC15]/70 shadow-lg flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-[#EAF6EE] flex items-center justify-center">
                          <Icon className="w-5 h-5 text-[#0D4F2B]" />
                        </div>
                        <ExternalLink className="w-4 h-4 text-[#0D4F2B]/50" />
                      </div>
                      <div>
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0F4C81]">
                          {ch.name}
                        </p>
                        <p className="text-sm sm:text-base font-black mt-0.5 truncate">
                          {ch.handle}
                        </p>
                      </div>
                    </motion.a>
                  );
                })}
              </div>

              {/* Quick Custom Budget WhatsApp Box POPS OUT OF THE PAGE IN 3D! */}
              <motion.form
                initial={{ scale: 0.55, opacity: 0, rotateX: 20 }}
                animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                transition={{ duration: 0.62, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={(e) => {
                  e.preventDefault();
                  window.open(
                    `https://wa.me/6285795111522?text=${encodeURIComponent(waMessage)}`,
                    "_blank",
                    "noopener,noreferrer"
                  );
                }}
                className="rounded-[26px] p-5 sm:p-6 bg-white/10 backdrop-blur-xl border-2 border-[#FACC15]/60 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
              >
                <div className="lg:col-span-4 space-y-1">
                  <p className="text-xs font-extrabold uppercase text-[#FACC15]">
                    Request Custom Budget Cepat
                  </p>
                  <p className="text-sm text-emerald-50">
                    Masukkan nama perusahaan &amp; catatan — langsung terhubung
                    ke Hotline WA <strong>+62 857-9511-1522</strong>.
                  </p>
                </div>
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Nama / Instansi *"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="px-4 py-3 rounded-xl bg-white text-[#0D4F2B] text-xs font-semibold placeholder:text-slate-400"
                  />
                  <input
                    type="text"
                    placeholder="Tanggal / catatan budget..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="px-4 py-3 rounded-xl bg-white text-[#0D4F2B] text-xs font-semibold placeholder:text-slate-400"
                  />
                </div>
                <div className="lg:col-span-3">
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#FACC15] hover:bg-[#fde047] text-[#0D4F2B] text-xs font-black flex items-center justify-center gap-2 shadow-md cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim ke WA Resmi</span>
                  </button>
                </div>
              </motion.form>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* PINNED BOTTOM EMERALD-GOLD CATALOG DOCK */}
      <footer className="relative z-40 bg-[#0D4F2B] border-t-[4px] border-[#FACC15] px-4 sm:px-8 py-2.5 shrink-0">
        <div className="max-w-[1360px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#0D4F2B]">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[11px] font-black uppercase tracking-wide">
              Start Bandung &amp; Jabodetabek
            </span>
          </div>

          <p
            className="hidden md:block text-lg text-[#FEF9C3]"
            style={{ fontFamily: "var(--font-caveat), cursive" }}
          >
            Bersama, Menciptakan Pengalaman Tak Terlupakan
          </p>

          <button
            onClick={() => goToScene((sceneIndex + 1) % SCENES.length)}
            className="inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full bg-[#FACC15] hover:bg-[#fde047] text-[#0D4F2B] text-xs font-black transition-all cursor-pointer"
          >
            <span className="w-6 h-6 rounded-full bg-[#0D4F2B] text-[#FACC15] flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            <span>
              {sceneIndex < SCENES.length - 1
                ? `Scroll / Next: ${SCENES[sceneIndex + 1].label}`
                : "Kembali ke Katalog"}
            </span>
          </button>
        </div>
      </footer>
    </motion.div>
  );
}
