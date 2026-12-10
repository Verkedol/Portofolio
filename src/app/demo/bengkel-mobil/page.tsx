"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, MessageCircle, Plus, Minus } from "lucide-react";

type StepId = 1 | 2 | 3 | 4 | 5;
type CarClassId = "city" | "mpv" | "euro";

interface CarClassOption {
  id: CarClassId;
  code: string;
  label: string;
  examples: string;
  multiplier: number;
  bayTime: string;
  image: string;
  specNote: string;
}

interface ServiceItem {
  id: string;
  code: string;
  stepGroup: 2 | 3 | 4;
  category: string;
  name: string;
  subtitle: string;
  basePrice: number;
  duration: string;
  warranty: string;
  image: string;
  details: string[];
}

const CAR_CLASSES: CarClassOption[] = [
  {
    id: "city",
    code: "01",
    label: "City & Compact",
    examples: "Brio · Yaris · Raize · HRV · Civic",
    multiplier: 1,
    bayTime: "90–120 Min",
    image:
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1800&q=85",
    specNote: "4-Cyl NA / Turbo · Standard Diagnostic Protocol",
  },
  {
    id: "mpv",
    code: "02",
    label: "MPV & Executive Sedan",
    examples: "Innova Zenix · Camry · Accord · CR-V Hybrid",
    multiplier: 1.2,
    bayTime: "120–150 Min",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=85",
    specNote: "Hybrid / Mid-Size Chassis · Extended Fluid Spec",
  },
  {
    id: "euro",
    code: "03",
    label: "SUV & European",
    examples: "Fortuner · Pajero · BMW · Mercedes · Porsche",
    multiplier: 1.45,
    bayTime: "150–210 Min",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1800&q=85",
    specNote: "High-Torque / Euro Spec · OEM Launch & Autel Telemetry",
  },
];

const SERVICES: ServiceItem[] = [
  {
    id: "periodic-10k",
    code: "S-01",
    stepGroup: 2,
    category: "Maintenance",
    name: "Servis Berkala 10.000 KM",
    subtitle: "Oli Full Synthetic 0W-20, Filter Oli OEM, & OBD2 Scan 42-Titik",
    basePrice: 890000,
    duration: "90 Min",
    warranty: "10.000 KM",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=85",
    details: [
      "4L Oli Full Synthetic API SP",
      "Ganti filter oli & drain plug washer",
      "Scan ECU OBD2 & reset service interval",
    ],
  },
  {
    id: "carbon-clean",
    code: "S-02",
    stepGroup: 2,
    category: "Maintenance",
    name: "Gurita Mesin & Carbon Clean",
    subtitle: "Pembersihan kerak ruang bakar, throttle body & kalibrasi injektor",
    basePrice: 550000,
    duration: "60 Min",
    warranty: "6 Bulan",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=85",
    details: [
      "Hydro-carbon chamber decarbonizer",
      "Ultrasonic throttle & MAF cleaning",
      "Uji kompresi silinder sebelum & sesudah",
    ],
  },
  {
    id: "spooring-3d",
    code: "S-03",
    stepGroup: 3,
    category: "Alignment",
    name: "Spooring 3D & Balancing 4 Roda",
    subtitle: "Kalibrasi laser camber, caster, dan toe presisi mikron",
    basePrice: 420000,
    duration: "55 Min",
    warranty: "30 Hari",
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=85",
    details: [
      "Laser 3D alignment 4-wheel print report",
      "Dynamic wheel balancing timah tempel",
      "Inspeksi tie-rod, ball joint & bushing",
    ],
  },
  {
    id: "brake-overhaul",
    code: "S-04",
    stepGroup: 3,
    category: "Alignment",
    name: "Overhaul Rem & Flushing DOT-4",
    subtitle: "Bongkar kaliper 4 roda, bubut piringan & kuras minyak rem tekanan",
    basePrice: 680000,
    duration: "90 Min",
    warranty: "6 Bulan",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85",
    details: [
      "Pembersihan & pelumasan pin kaliper",
      "Flushing penuh minyak rem DOT-4 LV",
      "Pengukuran ketebalan kampas & rotor",
    ],
  },
  {
    id: "ac-flushing",
    code: "S-05",
    stepGroup: 4,
    category: "Detailing",
    name: "Flushing AC & Ozone Cabin Steril",
    subtitle: "Kuras freon R134a digital, oli kompresor baru & filter HEPA karbon",
    basePrice: 520000,
    duration: "75 Min",
    warranty: "6 Bulan",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85",
    details: [
      "Recovery & vacuum otomatis mesin 3R",
      "Penggantian oli kompresor PAG-46",
      "Sterilisasi kabin ozone anti-bakteri",
    ],
  },
  {
    id: "ceramic-9h",
    code: "S-06",
    stepGroup: 4,
    category: "Detailing",
    name: "Nano Ceramic Coating 9H (3 Layer)",
    subtitle: "2-stage paint correction, glass coating & proteksi UV 3 tahun",
    basePrice: 2850000,
    duration: "2 Hari",
    warranty: "3 Tahun",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1200&q=85",
    details: [
      "Paint decontamination & clay bar treatment",
      "2-step swirl & hologram removal",
      "3 layer 9H SiO2 + hydrophobic glass coat",
    ],
  },
];

const STEPS: { id: StepId; code: string; label: string }[] = [
  { id: 1, code: "01", label: "Vehicle" },
  { id: 2, code: "02", label: "Maintenance" },
  { id: 3, code: "03", label: "Alignment" },
  { id: 4, code: "04", label: "Detailing" },
  { id: 5, code: "05", label: "Concierge" },
];

const formatIDR = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

export default function BengkelMobilKronosPage() {
  const [step, setStep] = useState<StepId>(1);
  const [carClassId, setCarClassId] = useState<CarClassId>("euro");
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "periodic-10k",
    "spooring-3d",
  ]);
  const [homePickup, setHomePickup] = useState<boolean>(true);
  const [carModel, setCarModel] = useState<string>("BMW 320i / Innova Zenix");
  const [preferredSlot, setPreferredSlot] = useState<string>("Besok · 09:30 WIB");

  const activeClass =
    CAR_CLASSES.find((c) => c.id === carClassId) ?? CAR_CLASSES[2];

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedServices = useMemo(
    () => SERVICES.filter((s) => selectedIds.includes(s.id)),
    [selectedIds]
  );

  const servicesSubtotal = useMemo(
    () =>
      selectedServices.reduce(
        (acc, item) => acc + Math.round(item.basePrice * activeClass.multiplier),
        0
      ),
    [selectedServices, activeClass]
  );

  const valetFee = homePickup ? (servicesSubtotal >= 1500000 ? 0 : 150000) : 0;
  const grandTotal = servicesSubtotal + valetFee;

  const visibleStepServices = useMemo(() => {
    if (step === 2 || step === 3 || step === 4) {
      return SERVICES.filter((s) => s.stepGroup === step);
    }
    return SERVICES;
  }, [step]);

  const waHref = useMemo(() => {
    const lines = selectedServices.map(
      (s) =>
        `• ${s.code} ${s.name} (${formatIDR(s.basePrice * activeClass.multiplier)})`
    );
    const msg = [
      `Halo KRONOS Auto Lab, saya ingin booking servis mobil:`,
      `Kelas: ${activeClass.label} (${carModel})`,
      `Jadwal: ${preferredSlot}`,
      `Layanan:`,
      ...(lines.length ? lines : ["• Konsultasi Inspeksi Umum"]),
      `Home Valet Pickup: ${homePickup ? (valetFee === 0 ? "Ya (Gratis VIP)" : "Ya (+Rp 150.000)") : "Drop-off ke Workshop"}`,
      `Estimasi Total: ${formatIDR(grandTotal)}`,
    ].join("\n");
    return `https://wa.me/6283177037431?text=${encodeURIComponent(msg)}`;
  }, [
    selectedServices,
    activeClass,
    carModel,
    preferredSlot,
    homePickup,
    valetFee,
    grandTotal,
  ]);

  const handleNext = () => {
    if (step < 5) {
      setStep((prev) => (prev + 1) as StepId);
      const target = document.getElementById("configurator-workspace");
      if (target && step === 1) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      window.open(waHref, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#DC2626] selection:text-white">
      {/* FUNCTIONAL 5-STEP CONFIGURATOR NAVBAR (MotionSites Car Configurator Style) */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
          {/* Left: Back & Studio Monogram */}
          <div className="flex items-center gap-4">
            <Link
              href="/#work"
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/50 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">HQ</span>
            </Link>
            <span className="h-4 w-px bg-white/15" />
            <button
              onClick={() => setStep(1)}
              className="flex items-baseline gap-2 text-left"
            >
              <span className="text-sm font-semibold tracking-[0.28em] text-white">
                KRONOS
              </span>
              <span className="hidden text-[10px] tracking-[0.2em] text-white/35 lg:inline">
                AUTO LAB
              </span>
            </button>
          </div>

          {/* Center: Functional 5-Step Configurator Tabs */}
          <nav
            aria-label="Service configurator steps"
            className="hidden items-center gap-1 md:flex"
          >
            {STEPS.map((item) => {
              const active = step === item.id;
              const completed = step > item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setStep(item.id)}
                  className={`group relative flex items-center gap-2 px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? "text-white"
                      : completed
                        ? "text-white/65 hover:text-white"
                        : "text-white/35 hover:text-white/70"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "text-[#DC2626]" : "text-white/30"
                    }`}
                  >
                    {item.code}
                  </span>
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="kronos-step-line"
                      className="absolute inset-x-3 -bottom-[17px] h-[2px] bg-[#DC2626]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Live Tabular Total + Sharp Crimson Action */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-[9px] uppercase tracking-[0.22em] text-white/40">
                Build Estimate ({selectedServices.length})
              </div>
              <div className="font-mono text-sm font-medium tabular-nums text-white">
                {formatIDR(grandTotal)}
              </div>
            </div>
            <button
              onClick={handleNext}
              className="flex items-center gap-2 border border-[#DC2626] bg-[#DC2626] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-all hover:bg-[#b91c1c]"
            >
              <span>{step < 5 ? "Next step" : "Confirm WA"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Mobile Step Strip */}
        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 md:hidden">
          {STEPS.map((item) => (
            <button
              key={item.id}
              onClick={() => setStep(item.id)}
              className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                step === item.id ? "text-[#DC2626]" : "text-white/40"
              }`}
            >
              {item.code} {item.label.slice(0, 5)}
            </button>
          ))}
        </div>
      </header>

      {/* STUDIO CAR CONFIGURATOR HERO STAGE */}
      <section className="relative overflow-hidden border-b border-white/10">
        {/* Subtle Z-Axis Studio Watermark behind vehicle */}
        <div className="pointer-events-none absolute inset-x-0 top-10 flex justify-center overflow-hidden select-none">
          <span className="font-mono text-[20vw] font-bold leading-none tracking-[-0.06em] text-white/[0.025]">
            {activeClass.code}·LAB
          </span>
        </div>

        <div className="relative mx-auto max-w-[1440px] px-5 pt-10 pb-12 md:px-10 md:pt-14 md:pb-16">
          {/* Top Minimal Telemetry Header */}
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#DC2626]">
                Precision Automotive Studio · Bandung & Jakarta
              </p>
              <h1 className="mt-3 text-4xl font-light tracking-[-0.03em] text-white sm:text-6xl">
                Configure your{" "}
                <span className="font-normal text-white">service bay.</span>
              </h1>
            </div>
            <div className="max-w-sm border-l border-white/15 pl-4 text-xs leading-relaxed text-white/55">
              Transparansi harga per kelas kendaraan sebelum mobil masuk lift.
              Diagnostik OEM, laporan foto real-time, dan opsi antar-jemput valet.
            </div>
          </div>

          {/* Vehicle Studio Frame — Seamless Blend into #050505 */}
          <div className="relative mt-8 overflow-hidden bg-[#050505]">
            <div className="relative aspect-[16/9] max-h-[520px] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeClass.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={activeClass.image}
                    alt={activeClass.label}
                    className="h-full w-full object-cover object-center brightness-[0.82] contrast-[1.08]"
                  />
                  {/* Seamless studio floor & perimeter vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/70" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/85 via-transparent to-[#050505]/75" />
                </motion.div>
              </AnimatePresence>

              {/* Corner Spec Overlay */}
              <div className="absolute top-5 left-5 hidden border-l border-[#DC2626] pl-3 md:block">
                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
                  Active Chassis Class
                </div>
                <div className="mt-1 text-sm font-medium tracking-wide text-white">
                  {activeClass.code} / {activeClass.label}
                </div>
                <div className="mt-0.5 text-[11px] text-white/50">
                  {activeClass.specNote}
                </div>
              </div>

              <div className="absolute top-5 right-5 hidden text-right md:block">
                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
                  Multiplier · Est. Bay Time
                </div>
                <div className="mt-1 font-mono text-sm tabular-nums text-white">
                  {activeClass.multiplier.toFixed(2)}x · {activeClass.bayTime}
                </div>
              </div>
            </div>

            {/* Bottom Numbered Class Swatch Selector */}
            <div className="grid grid-cols-1 gap-px border-t border-white/10 bg-white/10 md:grid-cols-4">
              {CAR_CLASSES.map((cls) => {
                const isSelected = cls.id === carClassId;
                return (
                  <button
                    key={cls.id}
                    onClick={() => setCarClassId(cls.id)}
                    className={`flex flex-col justify-between p-5 text-left transition-colors ${
                      isSelected
                        ? "bg-[#111114] text-white"
                        : "bg-[#050505] text-white/50 hover:bg-[#0B0B0D] hover:text-white/85"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs tracking-[0.2em] ${
                          isSelected ? "text-[#DC2626]" : "text-white/30"
                        }`}
                      >
                        {cls.code}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-white/45">
                        {cls.multiplier.toFixed(2)}x
                      </span>
                    </div>
                    <div className="mt-4">
                      <div className="text-sm font-medium tracking-wide text-white">
                        {cls.label}
                      </div>
                      <div className="mt-1 text-[11px] text-white/45">
                        {cls.examples}
                      </div>
                    </div>
                  </button>
                );
              })}

              {/* Valet Home Pickup Toggle Cell */}
              <button
                onClick={() => setHomePickup((prev) => !prev)}
                className="flex flex-col justify-between bg-[#08080A] p-5 text-left transition-colors hover:bg-[#111114]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                    Valet Service
                  </span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full transition-colors ${
                      homePickup ? "bg-[#DC2626]" : "bg-white/15"
                    }`}
                  />
                </div>
                <div className="mt-4">
                  <div className="text-sm font-medium text-white">
                    Home Pickup & Delivery
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-white/50">
                    {homePickup
                      ? servicesSubtotal >= 1500000
                        ? "Aktif · Gratis VIP (> Rp 1,5jt)"
                        : "Aktif · +Rp 150.000 (Carrier / Driver)"
                      : "Nonaktif · Drop-off Workshop"}
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CONFIGURATOR WORKSPACE: 6-SERVICE REAL-PHOTO STUDIO CATALOG & CONCIERGE */}
      <section
        id="configurator-workspace"
        className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#DC2626]">
              {step === 5
                ? "Step 05 · Build Sheet & Concierge"
                : step === 1
                  ? "Full Catalog · 06 Studio Modules"
                  : `Step 0${step} · ${STEPS.find((s) => s.id === step)?.label}`}
            </span>
            <h2 className="mt-2 text-3xl font-light tracking-[-0.02em] text-white sm:text-4xl">
              {step === 5
                ? "Review & kunci slot bay Anda."
                : "Pilih modul servis & detailing."}
            </h2>
          </div>

          {/* Quick Category Filter Matching Stepper */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setStep(1)}
              className={`border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                step === 1
                  ? "border-white bg-white text-black"
                  : "border-white/15 text-white/55 hover:border-white/40 hover:text-white"
              }`}
            >
              All (06)
            </button>
            {STEPS.slice(1, 4).map((s) => (
              <button
                key={s.id}
                onClick={() => setStep(s.id)}
                className={`border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  step === s.id
                    ? "border-[#DC2626] bg-[#DC2626] text-white"
                    : "border-white/15 text-white/55 hover:border-white/40 hover:text-white"
                }`}
              >
                {s.code} {s.label}
              </button>
            ))}
            <button
              onClick={() => setStep(5)}
              className={`border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                step === 5
                  ? "border-[#DC2626] bg-[#DC2626] text-white"
                  : "border-white/15 text-white/55 hover:border-white/40 hover:text-white"
              }`}
            >
              05 Summary
            </button>
          </div>
        </div>

        {step !== 5 ? (
          /* REAL-PHOTOGRAPHY SERVICE & DETAILING STUDIO GALLERY */
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleStepServices.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              const adjustedPrice = Math.round(
                item.basePrice * activeClass.multiplier
              );
              return (
                <article
                  key={item.id}
                  onClick={() => toggleService(item.id)}
                  className={`group cursor-pointer border transition-all duration-300 ${
                    isSelected
                      ? "border-white bg-[#101013]"
                      : "border-white/10 bg-[#08080A] hover:border-white/30"
                  }`}
                >
                  {/* Real Studio Automotive Photography */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover brightness-[0.82] transition-transform duration-700 group-hover:scale-105 group-hover:brightness-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-transparent" />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/80">
                      <span>{item.code}</span>
                      <span className="text-white/30">/</span>
                      <span className="text-white/60">{item.category}</span>
                    </div>
                    <div
                      className={`absolute top-3.5 right-3.5 flex h-7 w-7 items-center justify-center border transition-colors ${
                        isSelected
                          ? "border-[#DC2626] bg-[#DC2626] text-white"
                          : "border-white/25 bg-black/50 text-white/60 group-hover:border-white"
                      }`}
                    >
                      {isSelected ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </div>
                  </div>

                  {/* Editorial Spec Body */}
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-medium tracking-[-0.01em] text-white">
                        {item.name}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-white/50">
                      {item.subtitle}
                    </p>

                    <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4">
                      {item.details.map((line) => (
                        <li
                          key={line}
                          className="flex items-center gap-2 text-[11px] text-white/60"
                        >
                          <span className="h-1 w-1 rounded-full bg-[#DC2626]" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-4">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                          {item.duration} · Garansi {item.warranty}
                        </div>
                        <div className="mt-1 font-mono text-lg font-medium tabular-nums text-white">
                          {formatIDR(adjustedPrice)}
                        </div>
                      </div>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
                          isSelected ? "text-[#DC2626]" : "text-white/45"
                        }`}
                      >
                        {isSelected ? "Selected" : "Add to bay"}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* STEP 05: STUDIO BUILD SHEET & WHATSAPP CONCIERGE */
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Vehicle & Schedule Inputs */}
            <div className="space-y-6 border border-white/10 bg-[#09090B] p-8 lg:col-span-7">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
                  Vehicle Identity
                </div>
                <label className="mt-3 block text-xs text-white/60">
                  Merek, Tipe & Tahun Kendaraan
                </label>
                <input
                  type="text"
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  className="mt-2 w-full border border-white/15 bg-black px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#DC2626]"
                />
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
                  Preferred Workshop Bay Slot
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    "Besok · 09:30 WIB",
                    "Besok · 13:30 WIB",
                    "Akhir Pekan · 10:00",
                  ].map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setPreferredSlot(slot)}
                      className={`border px-3 py-3 text-left font-mono text-[11px] transition-colors ${
                        preferredSlot === slot
                          ? "border-[#DC2626] bg-[#DC2626]/15 text-white"
                          : "border-white/15 bg-black text-white/55 hover:border-white/40"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-white">
                      Home Valet Pickup & Delivery
                    </div>
                    <p className="mt-1 text-xs text-white/45">
                      Driver bersertifikat & asuransi perjalanan menjemput mobil ke rumah atau kantor.
                    </p>
                  </div>
                  <button
                    onClick={() => setHomePickup((prev) => !prev)}
                    className={`border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                      homePickup
                        ? "border-[#DC2626] bg-[#DC2626] text-white"
                        : "border-white/20 text-white/55"
                    }`}
                  >
                    {homePickup ? "Enabled" : "Off"}
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Itemized Studio Build Sheet */}
            <div className="flex flex-col justify-between border border-white/15 bg-[#0D0D10] p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/50">
                    Bay Build Sheet
                  </span>
                  <span className="font-mono text-[11px] text-[#DC2626]">
                    {activeClass.code} · {activeClass.label}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {selectedServices.length === 0 ? (
                    <p className="text-xs text-white/45">
                      Belum ada layanan dipilih. Klik tab 02–04 untuk menambahkan paket servis.
                    </p>
                  ) : (
                    selectedServices.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-4 border-b border-white/5 pb-3"
                      >
                        <div>
                          <div className="font-mono text-[10px] text-white/40">
                            {item.code}
                          </div>
                          <div className="text-sm text-white">{item.name}</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs tabular-nums text-white/85">
                            {formatIDR(item.basePrice * activeClass.multiplier)}
                          </span>
                          <button
                            onClick={() => toggleService(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-white/35 transition-colors hover:text-[#DC2626]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}

                  {homePickup && (
                    <div className="flex items-center justify-between text-xs text-white/60">
                      <span>Home Valet Pickup & Delivery</span>
                      <span className="font-mono tabular-nums text-white">
                        {valetFee === 0 ? "FREE VIP" : formatIDR(valetFee)}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
                    Estimated Total
                  </span>
                  <span className="font-mono text-2xl font-medium tabular-nums text-white">
                    {formatIDR(grandTotal)}
                  </span>
                </div>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex w-full items-center justify-center gap-2.5 bg-[#DC2626] px-6 py-4 text-xs font-medium uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#b91c1c]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Book Bay via WhatsApp Concierge</span>
                </a>
                <p className="mt-3 text-center font-mono text-[10px] text-white/35">
                  DivergixStudio Automotive Showcase · Tanpa DP sebelum inspeksi
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* MINIMAL FOOTER */}
      <footer className="border-t border-white/10 bg-[#050505]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-5 py-8 text-[11px] text-white/40 md:flex-row md:px-10">
          <div className="font-mono tracking-[0.2em] uppercase">
            KRONOS AUTO LAB · PRECISION CAR CONFIGURATOR
          </div>
          <Link
            href="/#work"
            className="font-mono uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white"
          >
            ← Back to DivergixStudio HQ
          </Link>
        </div>
      </footer>
    </div>
  );
}
