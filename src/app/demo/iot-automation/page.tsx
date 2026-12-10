"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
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
} from "lucide-react";

type SystemTab = "parking" | "laundry" | "motowash";

interface LaundryMachine {
  id: string;
  label: string;
  type: "Washer" | "Dryer";
  status: "READY" | "RUNNING";
  secondsLeft: number;
  member: string;
}

const INITIAL_MACHINES: LaundryMachine[] = [
  {
    id: "W-01",
    label: "Washer #01 · 12Kg",
    type: "Washer",
    status: "READY",
    secondsLeft: 0,
    member: "-",
  },
  {
    id: "W-02",
    label: "Washer #02 · 12Kg",
    type: "Washer",
    status: "RUNNING",
    secondsLeft: 1420,
    member: "Rina K. (Face ID 99.2%)",
  },
  {
    id: "D-01",
    label: "Dryer #01 · Express",
    type: "Dryer",
    status: "READY",
    secondsLeft: 0,
    member: "-",
  },
];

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

export default function IotAutomationDemoPage() {
  const [tab, setTab] = useState<SystemTab>("parking");

  // 1. SMART PARKING STATE
  const [balance, setBalance] = useState(150000);
  const [parkingStage, setParkingStage] = useState<
    "IDLE" | "ENTERED" | "SCANNING_PLATE" | "GATE_OPEN"
  >("IDLE");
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
    }, 1100);
  };

  // 2. AUTONOMOUS LAUNDRY STATE
  const [machines, setMachines] = useState<LaundryMachine[]>(INITIAL_MACHINES);

  useEffect(() => {
    const interval = setInterval(() => {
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
    setMachines((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              status: "RUNNING",
              secondsLeft: m.type === "Washer" ? 2100 : 1800,
              member: "Yusup S. (Face ID 99.6%)",
            }
          : m
      )
    );
  };

  // 3. TOUCHLESS HYDRAULIC MOTOWASH STATE
  const [washStep, setWashStep] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [washRunning, setWashRunning] = useState(false);

  const startMotoWash = () => {
    if (washRunning) return;
    setWashRunning(true);
    setWashStep(1);
    setTimeout(() => setWashStep(2), 1100);
    setTimeout(() => setWashStep(3), 2400);
    setTimeout(() => {
      setWashStep(4);
      setWashRunning(false);
    }, 3700);
  };

  return (
    <div className="min-h-screen bg-[#04060A] text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 px-4 sm:px-8 py-4 bg-[#04060A]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>DivergixStudio HQ</span>
            </Link>
            <div className="pl-2 border-l border-white/15">
              <span className="text-xs sm:text-sm font-semibold tracking-tight text-white">
                Divergix IoT &amp; Hardware Automation Suite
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
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    tab === item.id
                      ? "bg-white text-[#04060A]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="max-w-[1380px] mx-auto px-4 sm:px-8 py-10">
        <AnimatePresence mode="wait">
          {/* SYSTEM 1: PAPERLESS CASHLESS SMART PARKING */}
          {tab === "parking" && (
            <motion.section
              key="parking"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left: Nano Banana Illustration + System Architecture */}
              <div className="lg:col-span-7 space-y-6">
                <div className="relative rounded-[28px] overflow-hidden border border-sky-300/25 bg-[#070C15] shadow-[0_30px_90px_rgba(0,0,0,0.75)]">
                  <img
                    src="/images/iot-smart-parking.jpg"
                    alt="Paperless Cashless Smart Parking ANPR System"
                    className="w-full h-[340px] sm:h-[420px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04060A] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-sky-300/35 text-[11px] font-semibold text-sky-200">
                    <Camera className="w-3.5 h-3.5 text-sky-300" />
                    <span>AI ANPR Camera · Paperless &amp; Cashless</span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-sky-300">
                        Hardware + Mobile App Automation
                      </p>
                      <h1 className="text-2xl sm:text-3xl font-semibold text-white mt-1">
                        Smart Parking — Scan HP, ANPR Plat &amp; Auto-Deduct
                      </h1>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                    <QrCode className="w-5 h-5 text-sky-300 mb-2" />
                    <p className="font-semibold text-white">1. Scan Barcode HP</p>
                    <p className="text-slate-400 mt-1">
                      Tanpa karcis kertas. Pengendara scan barcode di aplikasi HP
                      saat masuk area parkir.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                    <ScanLine className="w-5 h-5 text-sky-300 mb-2" />
                    <p className="font-semibold text-white">2. Kamera ANPR Plat</p>
                    <p className="text-slate-400 mt-1">
                      Kamera AI membaca plat nomor otomatis saat mendekati gate
                      keluar dalam &lt;0.8 detik.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                    <Wallet className="w-5 h-5 text-emerald-300 mb-2" />
                    <p className="font-semibold text-white">
                      3. Gate Buka &amp; Potong Saldo
                    </p>
                    <p className="text-slate-400 mt-1">
                      Palang terbuka otomatis dan tarif langsung terpotong dari
                      Balance aplikasi pengguna.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Live Interactive Parking Simulation */}
              <div className="lg:col-span-5 rounded-[28px] p-6 sm:p-7 bg-[#09111F] border border-white/15 space-y-6">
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

                {/* App Balance Card */}
                <div className="rounded-2xl p-5 bg-gradient-to-br from-[#0F1E36] to-[#060B14] border border-sky-300/25 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">
                      Divergix Park Balance
                    </p>
                    <p className="text-2xl sm:text-3xl font-bold text-white mt-1">
                      {formatIDR(balance)}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase text-slate-400 block">
                      Registered Plate
                    </span>
                    <span className="inline-block mt-1 px-3 py-1 rounded-lg bg-white text-[#04060A] font-mono text-xs font-extrabold">
                      {plateNumber}
                    </span>
                  </div>
                </div>

                {/* Live ANPR & Gate Status Box */}
                <div className="rounded-2xl p-5 bg-black/40 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Status Barrier Gate</span>
                    <span
                      className={`px-2.5 py-1 rounded-full font-semibold ${
                        parkingStage === "GATE_OPEN"
                          ? "bg-emerald-400/15 text-emerald-300 border border-emerald-300/35"
                          : parkingStage === "SCANNING_PLATE"
                          ? "bg-sky-400/15 text-sky-200 border border-sky-300/35"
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
                    <div className="p-3.5 rounded-xl bg-emerald-400/10 border border-emerald-300/30 text-xs text-emerald-200 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        Plat <strong>{plateNumber}</strong> terverifikasi!
                        Balance otomatis terpotong{" "}
                        <strong>{formatIDR(parkingFee)}</strong>. Palang keluar
                        terbuka otomatis.
                      </span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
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
                    <div className="w-full py-3.5 rounded-2xl bg-sky-400/15 border border-sky-300/35 text-center text-sm font-semibold text-sky-200">
                      Memindai plat nomor {plateNumber} dengan kamera ANPR...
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

          {/* SYSTEM 2: AUTONOMOUS UNMANNED SMART LAUNDRY */}
          {tab === "laundry" && (
            <motion.section
              key="laundry"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 space-y-6">
                <div className="relative rounded-[28px] overflow-hidden border border-sky-300/25 bg-[#070C15] shadow-[0_30px_90px_rgba(0,0,0,0.75)]">
                  <img
                    src="/images/iot-smart-laundry.jpg"
                    alt="Autonomous Unmanned Coinless Smart Laundry"
                    className="w-full h-[340px] sm:h-[420px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04060A] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-emerald-300/35 text-[11px] font-semibold text-emerald-200">
                    <Eye className="w-3.5 h-3.5 text-emerald-300" />
                    <span>AI CCTV Face-ID · Tanpa Penjaga &amp; Tanpa Koin</span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-sky-300">
                      Unmanned 24/7 IoT Laundry System
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-semibold text-white mt-1">
                      Smart Laundry — Scan QR Unlock, Timer &amp; CCTV Member
                    </h1>
                  </div>
                </div>

                {/* Simulated AI CCTV Member Feed */}
                <div className="rounded-2xl p-5 bg-white/[0.03] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-sky-200">
                      <ShieldCheck className="w-4 h-4 text-emerald-300" />
                      <span>AI CCTV Member Registry (Live Recognition)</span>
                    </span>
                    <span className="text-emerald-300 font-mono text-[11px]">
                      ● CAM-01 ONLINE
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-black/40 border border-emerald-300/20 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-white">Yusup Suryadi</p>
                        <p className="text-slate-400">Member #M-001 · Verified</p>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300 text-[10px] font-mono">
                        Face 99.6%
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-black/40 border border-sky-300/20 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-white">Rina Kusuma</p>
                        <p className="text-slate-400">Member #M-014 · Washer #02</p>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-sky-400/15 text-sky-200 text-[10px] font-mono">
                        Face 99.2%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Live Machine QR Unlock & Timer Panel */}
              <div className="lg:col-span-5 rounded-[28px] p-6 sm:p-7 bg-[#09111F] border border-white/15 space-y-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-sky-300 font-semibold">
                    Live Coinless Machine Controller
                  </span>
                  <p className="text-xs text-slate-400 mt-1">
                    Klik <strong>Scan QR &amp; Buka</strong> pada mesin yang
                    tersedia untuk membuka kunci pintu &amp; menjalankan timer
                    otomatis.
                  </p>
                </div>

                <div className="space-y-3">
                  {machines.map((m) => (
                    <div
                      key={m.id}
                      className={`rounded-2xl p-4 border transition-all ${
                        m.status === "RUNNING"
                          ? "bg-sky-400/[0.08] border-sky-300/35"
                          : "bg-white/[0.03] border-white/10"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-sm font-semibold text-white flex items-center gap-2">
                          {m.status === "RUNNING" ? (
                            <Unlock className="w-4 h-4 text-sky-300" />
                          ) : (
                            <Lock className="w-4 h-4 text-slate-400" />
                          )}
                          {m.label}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            m.status === "RUNNING"
                              ? "bg-sky-400/20 text-sky-200"
                              : "bg-emerald-400/15 text-emerald-200"
                          }`}
                        >
                          {m.status === "RUNNING" ? "ACTIVE" : "AVAILABLE"}
                        </span>
                      </div>

                      {m.status === "RUNNING" ? (
                        <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                          <span className="text-slate-300">{m.member}</span>
                          <span className="font-mono text-base font-bold text-sky-300">
                            {formatTimer(m.secondsLeft)}
                          </span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleUnlockMachine(m.id)}
                          className="mt-2 w-full py-2.5 rounded-xl bg-white text-[#04060A] hover:bg-sky-200 text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          <span>Scan QR &amp; Buka Mesin ({m.type})</span>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {/* SYSTEM 3: TOUCHLESS HYDRAULIC MOTOWASH */}
          {tab === "motowash" && (
            <motion.section
              key="motowash"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 space-y-6">
                <div className="relative rounded-[28px] overflow-hidden border border-sky-300/25 bg-[#070C15] shadow-[0_30px_90px_rgba(0,0,0,0.75)]">
                  <img
                    src="/images/iot-touchless-motowash.jpg"
                    alt="Touchless Automated Hydraulic Motorcycle Wash"
                    className="w-full h-[340px] sm:h-[420px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04060A] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-sky-300/35 text-[11px] font-semibold text-sky-200">
                    <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                    <span>100% Touchless · Hydraulic Robotic Wash Bay</span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-sky-300">
                      Automated Hydraulic Wash Station
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-semibold text-white mt-1">
                      Touchless MotoWash — Scan QR, Bayar, Hidrolik &amp; Kering
                    </h1>
                  </div>
                </div>
              </div>

              {/* Right: Live 4-Stage Hydraulic Wash Simulator */}
              <div className="lg:col-span-5 rounded-[28px] p-6 sm:p-7 bg-[#09111F] border border-white/15 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-sky-300 font-semibold">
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
                      desc: "Pembayaran QRIS terverifikasi, pintu box pencucian terbuka otomatis.",
                      icon: QrCode,
                    },
                    {
                      step: 2,
                      title: "2. Mesin Hidrolik Snow Foam & High-Pressure",
                      desc: "Lengan hidrolik menyemprot snow foam & bilas bertekanan tanpa sentuhan fisik.",
                      icon: Droplets,
                    },
                    {
                      step: 3,
                      title: "3. Pengeringan Udara Otomatis (Air Dryer)",
                      desc: "Blower berkecepatan tinggi mengeringkan bodi & celah motor secara merata.",
                      icon: Wind,
                    },
                    {
                      step: 4,
                      title: "4. Selesai · Motor Bersih & Siap Jalan",
                      desc: "Lampu hijau menyala, pintu keluar terbuka otomatis.",
                      icon: CheckCircle2,
                    },
                  ].map((s) => {
                    const Icon = s.icon;
                    const done = washStep >= s.step;
                    const current = washStep === s.step;
                    return (
                      <div
                        key={s.step}
                        className={`p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                          current
                            ? "bg-sky-400/15 border-sky-300/60"
                            : done
                            ? "bg-emerald-400/[0.08] border-emerald-300/35"
                            : "bg-white/[0.025] border-white/10 opacity-70"
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            current
                              ? "text-sky-300"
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
                      </div>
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
                      ? "Mesin Hidrolik Sedang Berjalan..."
                      : washStep === 4
                      ? "Jalankan Siklus Cuci Lagi"
                      : "Scan QR & Mulai Cuci Touchless"}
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
