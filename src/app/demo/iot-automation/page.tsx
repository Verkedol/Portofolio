"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Car,
  Camera,
  QrCode,
  Wallet,
  ShieldCheck,
  Timer,
  Eye,
  Droplets,
  Wind,
  Sparkles,
  CheckCircle2,
  Lock,
  Unlock,
  ScanLine,
  Play,
  RotateCcw,
  Radio,
  Cpu,
} from "lucide-react";
import { IotWebGLCanvas } from "@/components/IotWebGLCanvas";

type SystemTab = "parking" | "laundry" | "motowash";

interface LaundryMachine {
  id: string;
  label: string;
  type: "Washer" | "Dryer";
  status: "READY" | "RUNNING";
  secondsLeft: number;
  totalSeconds: number;
  member: string;
}

const INITIAL_MACHINES: LaundryMachine[] = [
  {
    id: "W-01",
    label: "Washer #01 · 12Kg",
    type: "Washer",
    status: "READY",
    secondsLeft: 0,
    totalSeconds: 2100,
    member: "-",
  },
  {
    id: "W-02",
    label: "Washer #02 · 12Kg",
    type: "Washer",
    status: "RUNNING",
    secondsLeft: 1420,
    totalSeconds: 2100,
    member: "Rina K. (Face ID 99.2%)",
  },
  {
    id: "D-01",
    label: "Dryer #01 · Express",
    type: "Dryer",
    status: "READY",
    secondsLeft: 0,
    totalSeconds: 1800,
    member: "-",
  },
];

const TAB_ACCENT: Record<SystemTab, string> = {
  parking: "#38bdf8",
  laundry: "#34d399",
  motowash: "#22d3ee",
};

function formatIDR(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

function formatTimer(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function TiltStage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, on: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (y - 0.5) * -6,
      ry: (x - 0.5) * 6,
      gx: x * 100,
      gy: y * 100,
      on: true,
    });
  };

  return (
    <div className="[perspective:1300px]">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt((t) => ({ ...t, rx: 0, ry: 0, on: false }))}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        className={`relative overflow-hidden ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: tilt.on ? 1 : 0,
            background: `radial-gradient(340px circle at ${tilt.gx}% ${tilt.gy}%, rgba(125,211,252,0.16), transparent 68%)`,
          }}
        />
        {children}
      </motion.div>
    </div>
  );
}

function IotAutomationContent() {
  const searchParams = useSearchParams();
  const initialSystem = searchParams.get("system") as SystemTab | null;

  const [tab, setTab] = useState<SystemTab>(
    initialSystem && ["parking", "laundry", "motowash"].includes(initialSystem)
      ? initialSystem
      : "parking"
  );

  // Sync tab if URL query param changes
  useEffect(() => {
    if (
      initialSystem &&
      ["parking", "laundry", "motowash"].includes(initialSystem)
    ) {
      setTab(initialSystem);
    }
  }, [initialSystem]);

  // 1. SMART PARKING STATE
  const [balance, setBalance] = useState(150000);
  const [parkingStage, setParkingStage] = useState<
    "IDLE" | "ENTERED" | "SCANNING_PLATE" | "GATE_OPEN"
  >("IDLE");
  const [deductFlash, setDeductFlash] = useState(false);
  const [plateNumber] = useState("D 1984 DVX");
  const parkingFee = 8000;

  const handleParkingEntry = () => {
    setParkingStage("ENTERED");
  };

  const handleParkingExit = () => {
    setParkingStage("SCANNING_PLATE");
    setTimeout(() => {
      setBalance((b) => Math.max(0, b - parkingFee));
      setParkingStage("GATE_OPEN");
      setDeductFlash(true);
      setTimeout(() => setDeductFlash(false), 2200);
    }, 1250);
  };

  // 2. AUTONOMOUS LAUNDRY STATE
  const [machines, setMachines] = useState<LaundryMachine[]>(INITIAL_MACHINES);
  const [lastUnlocked, setLastUnlocked] = useState<string | null>(null);
  const [cctvClock, setCctvClock] = useState("15:42:08");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCctvClock(
        now.toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
      setMachines((prev) =>
        prev.map((m) =>
          m.status === "RUNNING" && m.secondsLeft > 0
            ? { ...m, secondsLeft: m.secondsLeft - 1 }
            : m
        )
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleUnlockMachine = (id: string) => {
    setLastUnlocked(id);
    setTimeout(() => setLastUnlocked(null), 1800);
    setMachines((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              status: "RUNNING",
              secondsLeft: m.totalSeconds,
              member: "Yusup S. (Face ID 99.6%)",
            }
          : m
      )
    );
  };

  // 3. TOUCHLESS HYDRAULIC MOTOWASH STATE
  const [washStep, setWashStep] = useState<0 | 1 | 2 | 3 | 4>(2); // start in live animated showcase state!
  const [washRunning, setWashRunning] = useState(false);

  const startMotoWash = () => {
    if (washRunning) return;
    setWashRunning(true);
    setWashStep(1);
    setTimeout(() => setWashStep(2), 1300);
    setTimeout(() => setWashStep(3), 3000);
    setTimeout(() => {
      setWashStep(4);
      setWashRunning(false);
    }, 4600);
  };

  return (
    <div className="relative min-h-screen bg-[#04060A] text-white overflow-x-hidden">
      {/* Real-time Three.js 3D Lidar & Sensor Telemetry Field */}
      <IotWebGLCanvas accentHex={TAB_ACCENT[tab]} />

      {/* Top Glass Header */}
      <header className="sticky top-0 z-50 px-4 sm:px-8 py-4 bg-[#04060A]/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>DivergixStudio HQ</span>
            </Link>
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-white/15">
              <Cpu className="w-4 h-4 text-sky-300" />
              <span className="text-xs sm:text-sm font-semibold tracking-tight text-white">
                IoT &amp; Hardware AI Command Suite
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white/[0.04] border border-white/10">
            {(
              [
                { id: "parking", label: "Smart Parking ANPR", icon: Car },
                { id: "laundry", label: "Autonomous Laundry", icon: Timer },
                { id: "motowash", label: "Touchless MotoWash", icon: Droplets },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    tab === item.id
                      ? "text-[#04060A]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {tab === item.id && (
                    <motion.span
                      layoutId="iot-active-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_0_20px_rgba(125,211,252,0.45)]"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-8 py-9">
        {/* Live Animated Horizontal Hardware Telemetry Track (Moving Sensor Node across all 3 IoT Systems) */}
        <div className="mb-7 rounded-2xl p-4 sm:p-5 bg-white/[0.03] backdrop-blur-md border border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
            <div className="flex items-center gap-2.5 text-sky-200">
              <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>3D LIDAR &amp; HARDWARE TELEMETRY ACTIVE</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-slate-400">
              <span>LATENCY: 14ms</span>
              <span>EDGE AI: ONLINE</span>
              <span className="text-emerald-300">● ZERO MANUAL OPERATOR</span>
            </div>
          </div>

          {/* Animated Rail with Moving IoT Shuttle */}
          <div className="relative pt-2 pb-1">
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                animate={{
                  width:
                    tab === "parking"
                      ? "18%"
                      : tab === "laundry"
                      ? "56%"
                      : "100%",
                  backgroundColor: TAB_ACCENT[tab],
                }}
                transition={{ type: "spring", stiffness: 150, damping: 22 }}
                className="h-full rounded-full shadow-[0_0_16px_currentColor]"
              />
            </div>
            <motion.div
              animate={{
                left:
                  tab === "parking"
                    ? "14%"
                    : tab === "laundry"
                    ? "52%"
                    : "92%",
              }}
              transition={{ type: "spring", stiffness: 150, damping: 22 }}
              className="absolute top-0 -translate-x-1/2 w-6 h-6 rounded-full bg-[#04060A] border-2 border-white flex items-center justify-center shadow-[0_0_18px_rgba(125,211,252,0.85)]"
            >
              <span
                className="w-2.5 h-2.5 rounded-full animate-pulse"
                style={{ backgroundColor: TAB_ACCENT[tab] }}
              />
            </motion.div>
            <div className="mt-2.5 flex justify-between text-[10px] font-mono text-slate-400">
              <button
                onClick={() => setTab("parking")}
                className={`cursor-pointer hover:text-white ${tab === "parking" ? "text-sky-300 font-bold" : ""}`}
              >
                01 · ANPR PARKING GATE
              </button>
              <button
                onClick={() => setTab("laundry")}
                className={`cursor-pointer hover:text-white ${tab === "laundry" ? "text-emerald-300 font-bold" : ""}`}
              >
                02 · FACE-ID LAUNDRY
              </button>
              <button
                onClick={() => setTab("motowash")}
                className={`cursor-pointer hover:text-white ${tab === "motowash" ? "text-cyan-300 font-bold" : ""}`}
              >
                03 · HYDRAULIC MOTOWASH
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* ========================================================= */}
          {/* SYSTEM 1: PAPERLESS CASHLESS SMART PARKING (LIVE ANPR HUD) */}
          {/* ========================================================= */}
          {tab === "parking" && (
            <motion.section
              key="parking"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left: 3D Tilted Interactive ANPR Camera Feed + Animated Gate Arm */}
              <div className="lg:col-span-7 space-y-6">
                <TiltStage className="rounded-[28px] border border-sky-300/30 bg-[#070C15] shadow-[0_32px_95px_rgba(0,0,0,0.85)]">
                  <div className="relative h-[360px] sm:h-[440px] w-full overflow-hidden">
                    <motion.img
                      src="/images/iot-smart-parking.jpg"
                      alt="Paperless Cashless Smart Parking ANPR System"
                      animate={{
                        scale: parkingStage === "SCANNING_PLATE" ? 1.07 : 1.02,
                      }}
                      transition={{ duration: 0.8 }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#04060A] via-[#04060A]/25 to-[#04060A]/40" />

                    {/* LIVE ANIMATED CYAN LASER SCANLINE */}
                    <motion.div
                      animate={{ top: ["8%", "88%", "8%"] }}
                      transition={{
                        duration: parkingStage === "SCANNING_PLATE" ? 1.1 : 3.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-x-0 h-[2px] z-10 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent 0%, #38bdf8 30%, #e0f2fe 50%, #38bdf8 70%, transparent 100%)",
                        boxShadow: "0 0 18px #38bdf8, 0 0 36px #38bdf8",
                      }}
                    />

                    {/* AI ANPR BOUNDING BOX OVER LICENSE PLATE */}
                    <motion.div
                      animate={{
                        scale: parkingStage === "SCANNING_PLATE" ? [1, 1.06, 1] : 1,
                        borderColor:
                          parkingStage === "GATE_OPEN"
                            ? "rgba(52,211,153,0.9)"
                            : "rgba(56,189,248,0.85)",
                      }}
                      transition={{ duration: 0.6, repeat: parkingStage === "SCANNING_PLATE" ? Infinity : 0 }}
                      className="absolute left-[34%] sm:left-[38%] top-[52%] z-10 px-3.5 py-2 rounded-lg border-2 bg-black/55 backdrop-blur-md shadow-[0_0_28px_rgba(56,189,248,0.4)]"
                    >
                      <div className="flex items-center gap-2">
                        <ScanLine className="w-3.5 h-3.5 text-sky-300 animate-pulse" />
                        <span className="font-mono text-xs sm:text-sm font-extrabold tracking-widest text-white">
                          {plateNumber}
                        </span>
                      </div>
                      <p className="text-[9px] font-mono text-emerald-300 mt-0.5">
                        {parkingStage === "GATE_OPEN"
                          ? "MATCH 99.6% · GATE UNLOCKED"
                          : parkingStage === "SCANNING_PLATE"
                          ? "OCR READING PLATE..."
                          : "ANPR CAMERA READY · 0.62s"}
                      </p>
                    </motion.div>

                    {/* LIVE ANIMATED MECHANICAL BARRIER GATE INDICATOR */}
                    <div className="absolute top-4 right-4 z-10 px-3.5 py-2.5 rounded-2xl bg-black/70 backdrop-blur-md border border-white/15 flex items-center gap-3">
                      <div className="relative w-12 h-8 flex items-end">
                        {/* Gate Pillar */}
                        <div className="w-2.5 h-6 rounded-sm bg-slate-300" />
                        {/* Rotating Barrier Arm */}
                        <motion.div
                          animate={{
                            rotate: parkingStage === "GATE_OPEN" ? -78 : 0,
                            backgroundColor:
                              parkingStage === "GATE_OPEN" ? "#34d399" : "#f43f5e",
                          }}
                          transition={{ type: "spring", stiffness: 120, damping: 14 }}
                          style={{ transformOrigin: "left center" }}
                          className="w-9 h-1.5 rounded-full mb-4 -ml-0.5 shadow-[0_0_12px_currentColor]"
                        />
                      </div>
                      <div className="text-[10px] font-mono">
                        <p className="text-slate-400">EXIT GATE</p>
                        <p
                          className={
                            parkingStage === "GATE_OPEN"
                              ? "text-emerald-300 font-bold"
                              : "text-rose-300 font-bold"
                          }
                        >
                          {parkingStage === "GATE_OPEN" ? "OPEN (82°)" : "CLOSED"}
                        </p>
                      </div>
                    </div>

                    {/* Top-Left Camera HUD Pill */}
                    <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-sky-300/35 text-[11px] font-semibold text-sky-200">
                      <Camera className="w-3.5 h-3.5 text-sky-300 animate-pulse" />
                      <span>ANPR CAM-02 · PAPERLESS &amp; CASHLESS</span>
                    </div>

                    {/* Bottom Title */}
                    <div className="absolute bottom-5 left-5 right-5 z-10">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-sky-300">
                        Hardware + Mobile Wallet Automation
                      </p>
                      <h1 className="text-2xl sm:text-3xl font-semibold text-white mt-1">
                        Smart Parking — Scan HP, ANPR Plat &amp; Auto-Deduct
                      </h1>
                    </div>
                  </div>
                </TiltStage>

                {/* 3 Flow Steps */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-sky-300/35 transition-colors">
                    <QrCode className="w-5 h-5 text-sky-300 mb-2" />
                    <p className="font-semibold text-white">1. Scan Barcode HP</p>
                    <p className="text-slate-400 mt-1">
                      Tanpa karcis kertas. Scan barcode aplikasi di gate masuk.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-sky-300/35 transition-colors">
                    <ScanLine className="w-5 h-5 text-sky-300 mb-2" />
                    <p className="font-semibold text-white">2. Kamera ANPR Plat</p>
                    <p className="text-slate-400 mt-1">
                      Kamera AI membaca plat nomor otomatis dalam &lt;0.8 detik.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-emerald-300/35 transition-colors">
                    <Wallet className="w-5 h-5 text-emerald-300 mb-2" />
                    <p className="font-semibold text-white">
                      3. Gate Buka &amp; Potong Saldo
                    </p>
                    <p className="text-slate-400 mt-1">
                      Palang keluar terbuka otomatis &amp; saldo Balance terpotong.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Live Gate & Auto-Balance Simulator */}
              <div className="lg:col-span-5 rounded-[28px] p-6 sm:p-7 bg-[#09111F]/90 backdrop-blur-xl border border-white/15 space-y-6 shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-sky-300 font-semibold">
                    Live Gate &amp; Wallet Simulator
                  </span>
                  <button
                    onClick={() => {
                      setParkingStage("IDLE");
                      setBalance(150000);
                    }}
                    className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </div>

                {/* App Balance Card with animated deduction badge */}
                <div className="relative rounded-2xl p-5 bg-gradient-to-br from-[#0F1E36] to-[#060B14] border border-sky-300/30 flex items-center justify-between overflow-hidden">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">
                      Divergix Park Balance
                    </p>
                    <motion.p
                      key={balance}
                      initial={{ scale: 1.08, color: "#7dd3fc" }}
                      animate={{ scale: 1, color: "#ffffff" }}
                      className="text-2xl sm:text-3xl font-bold mt-1"
                    >
                      {formatIDR(balance)}
                    </motion.p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase text-slate-400 block">
                      Registered Plate
                    </span>
                    <span className="inline-block mt-1 px-3 py-1 rounded-lg bg-white text-[#04060A] font-mono text-xs font-extrabold">
                      {plateNumber}
                    </span>
                  </div>

                  <AnimatePresence>
                    {deductFlash && (
                      <motion.span
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: -6 }}
                        exit={{ opacity: 0, y: -22 }}
                        className="absolute right-5 top-2 px-2.5 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-300/50 text-emerald-200 font-mono text-xs font-bold"
                      >
                        - {formatIDR(parkingFee)} AUTO
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Status Box */}
                <div className="rounded-2xl p-5 bg-black/45 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Status Barrier Gate</span>
                    <span
                      className={`px-2.5 py-1 rounded-full font-semibold ${
                        parkingStage === "GATE_OPEN"
                          ? "bg-emerald-400/15 text-emerald-300 border border-emerald-300/35"
                          : parkingStage === "SCANNING_PLATE"
                          ? "bg-sky-400/15 text-sky-200 border border-sky-300/35 animate-pulse"
                          : "bg-white/10 text-slate-300"
                      }`}
                    >
                      {parkingStage === "IDLE" && "STANDBY · MENUNGGU SCAN"}
                      {parkingStage === "ENTERED" && "TERPARKIR · SESI AKTIF"}
                      {parkingStage === "SCANNING_PLATE" &&
                        "AI ANPR MEMBACA PLAT..."}
                      {parkingStage === "GATE_OPEN" &&
                        "GATE TERBUKA · SALDO TERPOTONG"}
                    </span>
                  </div>

                  {parkingStage === "GATE_OPEN" && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3.5 rounded-xl bg-emerald-400/10 border border-emerald-300/30 text-xs text-emerald-200 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        Plat <strong>{plateNumber}</strong> terverifikasi!
                        Balance otomatis terpotong{" "}
                        <strong>{formatIDR(parkingFee)}</strong> dan palang
                        terbuka otomatis.
                      </span>
                    </motion.div>
                  )}
                </div>

                <div className="space-y-3">
                  {parkingStage === "IDLE" && (
                    <button
                      onClick={handleParkingEntry}
                      className="btn-metallic w-full py-3.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <QrCode className="w-4 h-4" />
                      <span>1. Scan Barcode HP (Masuk Parkir)</span>
                    </button>
                  )}
                  {parkingStage === "ENTERED" && (
                    <button
                      onClick={handleParkingExit}
                      className="btn-metallic w-full py-3.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Camera className="w-4 h-4" />
                      <span>2. Deteksi Kamera Plat &amp; Buka Gate Keluar</span>
                    </button>
                  )}
                  {parkingStage === "SCANNING_PLATE" && (
                    <div className="w-full py-3.5 rounded-2xl bg-sky-400/15 border border-sky-300/35 text-center text-sm font-semibold text-sky-200 animate-pulse">
                      Memindai plat {plateNumber} dengan AI ANPR...
                    </div>
                  )}
                  {parkingStage === "GATE_OPEN" && (
                    <button
                      onClick={() => setParkingStage("IDLE")}
                      className="glass-pill w-full py-3.5 rounded-2xl text-sm font-semibold text-white cursor-pointer"
                    >
                      Simulasi Kendaraan Berikutnya
                    </button>
                  )}
                </div>
              </div>
            </motion.section>
          )}

          {/* ========================================================= */}
          {/* SYSTEM 2: AUTONOMOUS LAUNDRY (AI FACE-ID CCTV + SPINNING DRUMS) */}
          {/* ========================================================= */}
          {tab === "laundry" && (
            <motion.section
              key="laundry"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 space-y-6">
                <TiltStage className="rounded-[28px] border border-emerald-300/30 bg-[#070C15] shadow-[0_32px_95px_rgba(0,0,0,0.85)]">
                  <div className="relative h-[360px] sm:h-[440px] w-full overflow-hidden">
                    <img
                      src="/images/iot-smart-laundry.jpg"
                      alt="Autonomous Unmanned Coinless Smart Laundry"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#04060A] via-[#04060A]/20 to-[#04060A]/45" />

                    {/* CCTV VIEWFINDER CORNER BRACKETS */}
                    <div className="absolute inset-4 border border-emerald-300/20 rounded-2xl pointer-events-none z-10" />

                    {/* Top CCTV REC HUD */}
                    <div className="absolute top-6 left-6 right-6 z-10 flex items-center justify-between text-[11px] font-mono">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-emerald-300/35 text-emerald-200">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                        <span>REC · AI CCTV FACE-ID · {cctvClock}</span>
                      </span>
                      <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-black/65 border border-white/15 text-slate-200">
                        UNMANNED · 0 STAFF
                      </span>
                    </div>

                    {/* ANIMATED FACE-ID RECOGNITION RETICLES */}
                    <motion.div
                      animate={{ x: [0, 12, -8, 0], y: [0, -6, 6, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute left-[14%] top-[34%] z-10 p-2.5 rounded-xl border-2 border-emerald-300/80 bg-black/55 backdrop-blur-md shadow-[0_0_24px_rgba(52,211,153,0.35)]"
                    >
                      <div className="flex items-center gap-2">
                        <Eye className="w-3.5 h-3.5 text-emerald-300 animate-pulse" />
                        <span className="text-[11px] font-mono font-bold text-white">
                          YUSUP S. · #M-001
                        </span>
                      </div>
                      <p className="text-[9px] font-mono text-emerald-300 mt-0.5">
                        FACE VERIFIED 99.6% · MEMBER AKTIF
                      </p>
                    </motion.div>

                    <motion.div
                      animate={{ x: [0, -10, 8, 0], y: [0, 8, -4, 0] }}
                      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                      className="hidden sm:block absolute right-[12%] top-[44%] z-10 p-2.5 rounded-xl border border-sky-300/75 bg-black/55 backdrop-blur-md"
                    >
                      <p className="text-[10px] font-mono font-bold text-sky-200">
                        WASHER #02 · RUNNING
                      </p>
                      <p className="text-[9px] font-mono text-slate-300">
                        RINA K. · FACE 99.2%
                      </p>
                    </motion.div>

                    {/* Subtle vertical scan shimmer */}
                    <motion.div
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-emerald-300/12 to-transparent pointer-events-none z-10"
                    />

                    <div className="absolute bottom-5 left-6 right-6 z-10">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-emerald-300">
                        Unmanned 24/7 Coinless IoT Laundry
                      </p>
                      <h1 className="text-2xl sm:text-3xl font-semibold text-white mt-1">
                        Smart Laundry — Scan QR Unlock, Timer &amp; CCTV Member
                      </h1>
                    </div>
                  </div>
                </TiltStage>

                {/* Member Registry Summary */}
                <div className="rounded-2xl p-5 bg-white/[0.03] border border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-black/45 border border-emerald-300/25 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-300" />
                      <div>
                        <p className="font-semibold text-white">Yusup Suryadi</p>
                        <p className="text-slate-400">Terdata CCTV · Member #M-001</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300 text-[10px] font-mono">
                      99.6%
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-black/45 border border-sky-300/25 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-sky-300" />
                      <div>
                        <p className="font-semibold text-white">Rina Kusuma</p>
                        <p className="text-slate-400">Terdata CCTV · Washer #02</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-sky-400/15 text-sky-200 text-[10px] font-mono">
                      99.2%
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Live Spinning Drum Machine Controllers */}
              <div className="lg:col-span-5 rounded-[28px] p-6 sm:p-7 bg-[#09111F]/90 backdrop-blur-xl border border-white/15 space-y-4 shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-emerald-300 font-semibold">
                    Live Coinless Drum &amp; Timer Controller
                  </span>
                  <p className="text-xs text-slate-400 mt-1">
                    Klik <strong>Scan QR &amp; Buka</strong> untuk memicu relay
                    kunci pintu, memutar drum 3D, dan memulai timer otomatis.
                  </p>
                </div>

                <div className="space-y-3.5">
                  {machines.map((m) => {
                    const running = m.status === "RUNNING";
                    const pct = running
                      ? Math.round(
                          ((m.totalSeconds - m.secondsLeft) / m.totalSeconds) *
                            100
                        )
                      : 0;
                    return (
                      <div
                        key={m.id}
                        className={`rounded-2xl p-4 border transition-all ${
                          running
                            ? "bg-emerald-400/[0.07] border-emerald-300/40"
                            : "bg-white/[0.03] border-white/10"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          {/* Animated Spinning Circular Drum Visual */}
                          <div className="relative w-14 h-14 rounded-full bg-black/60 border-2 border-white/15 flex items-center justify-center shrink-0">
                            <motion.div
                              animate={running ? { rotate: 360 } : { rotate: 0 }}
                              transition={
                                running
                                  ? {
                                      duration: m.type === "Washer" ? 2.2 : 1.5,
                                      repeat: Infinity,
                                      ease: "linear",
                                    }
                                  : undefined
                              }
                              className={`w-10 h-10 rounded-full border-2 border-dashed ${
                                running
                                  ? "border-emerald-300 shadow-[0_0_16px_rgba(52,211,153,0.5)]"
                                  : "border-slate-600"
                              }`}
                            />
                            <span className="absolute text-[9px] font-mono font-bold text-white">
                              {running ? `${pct}%` : "IDLE"}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-white flex items-center gap-1.5 truncate">
                                {running ? (
                                  <Unlock className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                                ) : (
                                  <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                )}
                                {m.label}
                              </span>
                              {running && (
                                <span className="font-mono text-sm font-bold text-emerald-300">
                                  {formatTimer(m.secondsLeft)}
                                </span>
                              )}
                            </div>

                            {running ? (
                              <div className="mt-2 space-y-1.5">
                                <p className="text-[11px] text-slate-300 truncate">
                                  {m.member}
                                </p>
                                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-300 transition-all duration-700"
                                    style={{ width: `${Math.max(8, pct)}%` }}
                                  />
                                </div>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleUnlockMachine(m.id)}
                                className="mt-2.5 w-full py-2 rounded-xl bg-white hover:bg-emerald-200 text-[#04060A] text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                              >
                                <QrCode className="w-3.5 h-3.5" />
                                <span>Scan QR &amp; Buka ({m.type})</span>
                              </button>
                            )}

                            {lastUnlocked === m.id && (
                              <p className="text-[10px] text-emerald-300 font-mono mt-1.5">
                                ✓ Pintu terbuka · Timer {m.type} dimulai!
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.section>
          )}

          {/* ========================================================= */}
          {/* SYSTEM 3: TOUCHLESS HYDRAULIC MOTOWASH (LIVE ROBO-SPRAY FX) */}
          {/* ========================================================= */}
          {tab === "motowash" && (
            <motion.section
              key="motowash"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 space-y-6">
                <TiltStage className="rounded-[28px] border border-cyan-300/35 bg-[#070C15] shadow-[0_32px_95px_rgba(0,0,0,0.85)]">
                  <div className="relative h-[360px] sm:h-[440px] w-full overflow-hidden">
                    <img
                      src="/images/iot-touchless-motowash.jpg"
                      alt="Touchless Automated Hydraulic Motorcycle Wash"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#04060A] via-[#04060A]/20 to-[#04060A]/40" />

                    {/* STAGE 2 FX: SWEEPING HYDRAULIC LASER/WATER SPRAY ARM + FOAM MIST */}
                    {(washStep === 2 || washStep === 1) && (
                      <>
                        <motion.div
                          animate={{ left: ["12%", "82%", "12%"] }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="absolute inset-y-0 w-16 z-10 pointer-events-none"
                          style={{
                            background:
                              "linear-gradient(90deg, transparent, rgba(34,211,238,0.38), rgba(224,242,254,0.65), rgba(34,211,238,0.38), transparent)",
                            filter: "blur(6px)",
                          }}
                        />
                        {/* Animated Snow Foam Bubbles rising */}
                        {[18, 34, 48, 62, 76].map((leftPct, i) => (
                          <motion.span
                            key={leftPct}
                            initial={{ y: 340, opacity: 0 }}
                            animate={{ y: 40, opacity: [0, 0.75, 0] }}
                            transition={{
                              duration: 2.4,
                              delay: i * 0.35,
                              repeat: Infinity,
                              ease: "easeOut",
                            }}
                            style={{ left: `${leftPct}%` }}
                            className="absolute w-3 h-3 rounded-full bg-cyan-100/80 blur-[1px] z-10 pointer-events-none"
                          />
                        ))}
                      </>
                    )}

                    {/* STAGE 3 FX: HIGH-SPEED AIR DRYER WIND STREAKS */}
                    {washStep === 3 && (
                      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
                        {[20, 38, 56, 72].map((topPct, i) => (
                          <motion.div
                            key={topPct}
                            initial={{ x: "-30%", opacity: 0 }}
                            animate={{ x: "130%", opacity: [0, 0.9, 0] }}
                            transition={{
                              duration: 0.9,
                              delay: i * 0.18,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            style={{ top: `${topPct}%` }}
                            className="absolute w-48 h-[3px] rounded-full bg-gradient-to-r from-transparent via-sky-200 to-transparent shadow-[0_0_16px_#bae6fd]"
                          />
                        ))}
                      </div>
                    )}

                    {/* STAGE 4 FX: GREEN BAY CLEAR COMPLETE GLOW */}
                    {washStep === 4 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 z-10 pointer-events-none border-4 border-emerald-400/70 rounded-[28px] shadow-[inset_0_0_50px_rgba(52,211,153,0.35)]"
                      />
                    )}

                    {/* Live Hydraulic Status HUD Badge */}
                    <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-cyan-300/40 text-[11px] font-semibold text-cyan-200">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-spin" />
                        <span>
                          {washStep === 1 && "STEP 1 · BAY GATE OPENING"}
                          {washStep === 2 &&
                            "STEP 2 · HYDRAULIC ARM 110 BAR SNOW FOAM"}
                          {washStep === 3 && "STEP 3 · TURBO AIR-DRYER 180 KM/H"}
                          {washStep === 4 && "STEP 4 · WASH COMPLETE · EXIT OPEN"}
                          {washStep === 0 && "TOUCHLESS HYDRAULIC BAY READY"}
                        </span>
                      </span>
                      <span className="hidden sm:inline-block px-3 py-1.5 rounded-full bg-black/65 border border-white/15 text-[10px] font-mono text-cyan-200">
                        100% TOUCHLESS
                      </span>
                    </div>

                    <div className="absolute bottom-5 left-5 right-5 z-10">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-cyan-300">
                        Robotic Hydraulic Wash Station
                      </p>
                      <h1 className="text-2xl sm:text-3xl font-semibold text-white mt-1">
                        Touchless MotoWash — Scan QR, Hidrolik &amp; Kering
                      </h1>
                    </div>
                  </div>
                </TiltStage>
              </div>

              {/* Right: Live 4-Stage Hydraulic Wash Simulator */}
              <div className="lg:col-span-5 rounded-[28px] p-6 sm:p-7 bg-[#09111F]/90 backdrop-blur-xl border border-white/15 space-y-5 shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-cyan-300 font-semibold">
                    Hydraulic Wash Bay Controller
                  </span>
                  <span className="text-xs font-bold text-white">
                    Rp 25.000 / Cuci
                  </span>
                </div>

                <div className="space-y-2.5">
                  {[
                    {
                      step: 1,
                      title: "1. Scan QR & Bayar Cashless",
                      desc: "Pembayaran QRIS terverifikasi, motor masuk ke box pencucian otomatis.",
                      icon: QrCode,
                    },
                    {
                      step: 2,
                      title: "2. Mesin Hidrolik Snow Foam & High-Pressure",
                      desc: "Lengan hidrolik bergerak menyemprot snow foam & bilas tanpa sentuhan.",
                      icon: Droplets,
                    },
                    {
                      step: 3,
                      title: "3. Pengeringan Udara Otomatis (Air Dryer)",
                      desc: "Blower turbo berkecepatan tinggi mengeringkan seluruh bodi motor.",
                      icon: Wind,
                    },
                    {
                      step: 4,
                      title: "4. Selesai · Pintu Keluar Terbuka",
                      desc: "Indikator hijau menyala, motor bersih mengkilap & siap jalan.",
                      icon: CheckCircle2,
                    },
                  ].map((s) => {
                    const Icon = s.icon;
                    const done = washStep >= s.step;
                    const current = washStep === s.step;
                    return (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => !washRunning && setWashStep(s.step as 1 | 2 | 3 | 4)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                          current
                            ? "bg-cyan-400/15 border-cyan-300/65 shadow-[0_0_24px_rgba(34,211,238,0.18)]"
                            : done
                            ? "bg-emerald-400/[0.08] border-emerald-300/35"
                            : "bg-white/[0.025] border-white/10 opacity-75 hover:opacity-100"
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            current
                              ? "text-cyan-300 animate-pulse"
                              : done
                              ? "text-emerald-300"
                              : "text-slate-500"
                          }`}
                        />
                        <div>
                          <p className="text-xs sm:text-sm font-semibold text-white">
                            {s.title}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {s.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={startMotoWash}
                  disabled={washRunning}
                  className="btn-metallic w-full py-3.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>
                    {washRunning
                      ? "Siklus Hidrolik Sedang Berjalan..."
                      : "Scan QR & Jalankan Full Cycle (1→4)"}
                  </span>
                </button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function IotAutomationDemoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#04060A] text-white flex items-center justify-center text-sm">
          Loading IoT Automation Suite...
        </div>
      }
    >
      <IotAutomationContent />
    </Suspense>
  );
}
