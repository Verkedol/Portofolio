"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronUp,
  ChevronDown,
  Plus,
  Minus,
  CheckCircle2,
  Sparkles,
  Phone,
  Instagram,
  Music2,
  Globe,
  MessageCircle,
  Send,
  ExternalLink,
  ShoppingBag,
  MapPin,
} from "lucide-react";
import { IndustryDemoConfig } from "@/data/industryDemos";
import { Industry3DCanvas } from "./Industry3DCanvas";
import { IndustryHeroArtwork } from "./IndustryHeroArtwork";

function formatIDR(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

const SCENE_LABELS = ["Overview", "Katalog & Order", "Live Sistem", "Kontak & Sosmed"];

export function IndustryMorphApp({ config }: { config: IndustryDemoConfig }) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const wheelLockRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);

  // Interactive Catalog / Service / Fleet State
  const [selectedOptionId, setSelectedOptionId] = useState(config.options[0].id);
  const [quantities, setQuantities] = useState<Record<string, number>>({
    [config.items[0].id]: 1,
  });
  const [customerName, setCustomerName] = useState("");
  const [customerNote, setCustomerNote] = useState("");

  const activeOption =
    config.options.find((o) => o.id === selectedOptionId) ?? config.options[0];

  const selectedEntries = config.items
    .map((item) => ({
      item,
      qty: quantities[item.id] || 0,
      unitPrice: Math.round(item.price * activeOption.multiplier),
    }))
    .filter((e) => e.qty > 0);

  const totalCount = selectedEntries.reduce((s, e) => s + e.qty, 0);
  const grandTotal = selectedEntries.reduce(
    (s, e) => s + e.unitPrice * e.qty,
    0
  );

  const goToScene = useCallback((nextIdx: number) => {
    setSceneIndex((curr) => {
      const clamped = Math.max(0, Math.min(3, nextIdx));
      return clamped === curr ? curr : clamped;
    });
  }, []);

  // 1-Page Locked Scroll-to-Morph Listener
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      const scrollable = target?.closest(
        "[data-inner-scroll='true']"
      ) as HTMLElement | null;
      if (scrollable) {
        const atTop = scrollable.scrollTop <= 0;
        const atBottom =
          scrollable.scrollTop + scrollable.clientHeight >=
          scrollable.scrollHeight - 2;
        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) return;
      }

      if (Math.abs(e.deltaY) < 18) return;
      e.preventDefault();

      const now = Date.now();
      if (now - wheelLockRef.current < 600) return;
      wheelLockRef.current = now;

      goToScene(e.deltaY > 0 ? sceneIndex + 1 : sceneIndex - 1);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goToScene(sceneIndex + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToScene(sceneIndex - 1);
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

  const isSceneDark = !config.lightMode || sceneIndex === 3;
  const surfaceBg = isSceneDark
    ? "bg-white/[0.06] border-white/15 text-white"
    : "bg-white border-black/10 text-[#181615]";
  const subTextColor = isSceneDark ? "text-slate-300" : "text-slate-600";

  const waText = `Halo ${config.brand}, saya ${
    customerName || "pelanggan"
  } ingin memesan/booking (${activeOption.label}):\n${selectedEntries
    .map((e) => `- ${e.qty}× ${e.item.name} (${formatIDR(e.unitPrice * e.qty)})`)
    .join("\n")}\nTotal Estimasi: ${formatIDR(grandTotal)}${
    customerNote ? `\nCatatan: ${customerNote}` : ""
  }`;

  const socialCards = [
    {
      name: "WhatsApp Order",
      handle: `+${config.whatsappNumber}`,
      href: `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
        waText
      )}`,
      icon: MessageCircle,
      from: { x: -110, y: 0 },
    },
    {
      name: "Instagram",
      handle: config.instagram,
      href: `https://instagram.com/${config.instagram.replace("@", "")}`,
      icon: Instagram,
      from: { x: 0, y: -85 },
    },
    {
      name: "TikTok",
      handle: config.tiktok,
      href: `https://tiktok.com/${config.tiktok}`,
      icon: Music2,
      from: { x: 0, y: 85 },
    },
    {
      name: "Website",
      handle: config.website,
      href: "#contact",
      icon: Globe,
      from: { x: 110, y: 0 },
    },
  ];

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      animate={{ backgroundColor: config.sceneBgs[sceneIndex] }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`relative h-screen w-screen overflow-hidden flex flex-col justify-between select-none ${
        isSceneDark ? "text-white" : "text-[#181615]"
      }`}
    >
      {/* Real-time Three.js 3D Industry WebGL Scene */}
      <Industry3DCanvas
        primaryHex={config.primaryHex}
        accentHex={config.accentHex}
        geometry={config.geometry}
        sceneIndex={sceneIndex}
        lightMode={!isSceneDark}
      />

      {/* PINNED TOP HEADER BAR */}
      <header
        className={`relative z-40 px-4 sm:px-8 py-3 backdrop-blur-xl border-b shrink-0 ${
          isSceneDark
            ? "bg-black/45 border-white/10 text-white"
            : "bg-white/75 border-black/10 text-[#181615]"
        }`}
      >
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/#work"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                isSceneDark
                  ? "bg-white/10 hover:bg-white/20 text-white"
                  : "bg-black/5 hover:bg-black/10 text-[#181615]"
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>DivergixStudio HQ</span>
            </Link>
            <span className="hidden sm:inline-block text-xs font-black tracking-[0.18em] uppercase pl-2 border-l border-current/20 whitespace-nowrap">
              {config.brand}
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-1">
            {SCENE_LABELS.map((label, idx) => (
              <button
                key={label}
                onClick={() => goToScene(idx)}
                style={
                  sceneIndex === idx
                    ? { backgroundColor: config.accentHex, color: "#090B10" }
                    : undefined
                }
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  sceneIndex === idx
                    ? "shadow-sm"
                    : isSceneDark
                    ? "text-white/75 hover:text-white hover:bg-white/10"
                    : "text-black/70 hover:text-black hover:bg-black/5"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap ${
                isSceneDark ? "bg-white/10 text-white" : "bg-black/5 text-black"
              }`}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: config.accentHex }}
              />
              <span>0{sceneIndex + 1}/04</span>
            </span>
            <button
              onClick={() => goToScene(1)}
              style={{ backgroundColor: config.accentHex, color: "#090B10" }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black whitespace-nowrap cursor-pointer shadow-sm"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{totalCount} Item</span>
            </button>
          </div>
        </div>
      </header>

      {/* RIGHT-EDGE 4-SCENE RAIL */}
      <div className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2">
        <button
          onClick={() => goToScene(sceneIndex - 1)}
          disabled={sceneIndex === 0}
          className={`p-1.5 rounded-full disabled:opacity-30 cursor-pointer ${
            isSceneDark ? "bg-white/15 text-white" : "bg-black/10 text-black"
          }`}
        >
          <ChevronUp className="w-4 h-4" />
        </button>
        {SCENE_LABELS.map((label, idx) => (
          <button
            key={label}
            onClick={() => goToScene(idx)}
            title={label}
            style={
              idx === sceneIndex
                ? { backgroundColor: config.accentHex }
                : undefined
            }
            className={`rounded-full transition-all cursor-pointer ${
              idx === sceneIndex
                ? "w-3 h-8"
                : isSceneDark
                ? "w-2.5 h-2.5 bg-white/30"
                : "w-2.5 h-2.5 bg-black/25"
            }`}
          />
        ))}
        <button
          onClick={() => goToScene(sceneIndex + 1)}
          disabled={sceneIndex === 3}
          className={`p-1.5 rounded-full disabled:opacity-30 cursor-pointer ${
            isSceneDark ? "bg-white/15 text-white" : "bg-black/10 text-black"
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* CENTER LOCKED 3D MULTI-AXIS MORPH STAGE */}
      <main className="relative z-20 flex-1 w-full max-w-[1320px] mx-auto px-5 sm:px-10 flex items-center justify-center overflow-hidden [perspective:1400px]">
        <AnimatePresence mode="wait">
          {/* ========================================================== */}
          {/* SCENE 01: MULTI-DIRECTIONAL 3D PARALLAX HERO               */}
          {/* ========================================================== */}
          {sceneIndex === 0 && (
            <motion.section
              key="ind-hero"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Content: Eyebrow from TOP, Headline POPS OUT, Badges from LEFT, CTA from BOTTOM */}
              <div className="lg:col-span-6 space-y-5">
                <motion.div
                  initial={{ y: -60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    backgroundColor: `${config.accentHex}24`,
                    borderColor: `${config.accentHex}55`,
                  }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-extrabold tracking-[0.14em] uppercase"
                >
                  <Sparkles className="w-3.5 h-3.5" style={{ color: config.accentHex }} />
                  <span>{config.industry}</span>
                </motion.div>

                <motion.div
                  initial={{ scale: 0.45, opacity: 0, rotateX: 24 }}
                  animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h1
                    className="text-[52px] sm:text-[74px] lg:text-[86px] font-extrabold uppercase leading-[0.9] tracking-[-0.02em]"
                    style={{ fontFamily: "var(--font-condensed), sans-serif" }}
                  >
                    <span className="block">{config.headlineTop}</span>
                    <span className="block" style={{ color: config.accentHex }}>
                      {config.headlinePop}
                    </span>
                  </h1>
                </motion.div>

                <motion.p
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.14 }}
                  className={`text-sm sm:text-base leading-relaxed max-w-lg ${subTextColor}`}
                >
                  {config.description}
                </motion.p>

                {/* 3 Highlights from LEFT */}
                <motion.div
                  initial={{ x: -110, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.2 }}
                  className="grid grid-cols-3 gap-3 max-w-md"
                >
                  {config.highlights.map((h) => (
                    <div
                      key={h.label}
                      className={`p-3 rounded-2xl border ${surfaceBg}`}
                    >
                      <p
                        className="text-lg sm:text-xl font-black"
                        style={{ color: config.accentHex }}
                      >
                        {h.value}
                      </p>
                      <p className={`text-[11px] font-medium ${subTextColor}`}>
                        {h.label}
                      </p>
                    </div>
                  ))}
                </motion.div>

                {/* Dual CTAs rise from BOTTOM */}
                <motion.div
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.24 }}
                  className="flex flex-wrap items-center gap-3 pt-1"
                >
                  <button
                    onClick={() => goToScene(1)}
                    style={{ backgroundColor: config.accentHex, color: "#090B10" }}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-black shadow-lg cursor-pointer"
                  >
                    <span>Mulai Pilih &amp; Estimasi</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => goToScene(2)}
                    className={`px-5 py-3.5 rounded-full border text-sm font-bold cursor-pointer ${surfaceBg}`}
                  >
                    Lihat Alur Sistem
                  </button>
                </motion.div>
              </div>

              {/* Right 3D Tilted Nano Banana Photo enters from FAR RIGHT */}
              <motion.div
                initial={{ x: 150, opacity: 0, rotateY: -22 }}
                animate={{
                  x: mouse.x * 24,
                  y: mouse.y * 16,
                  opacity: 1,
                  rotateY: mouse.x * 12,
                  rotateX: mouse.y * -10,
                }}
                transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6 relative"
              >
                <div
                  className="relative rounded-[32px] overflow-hidden border-2 shadow-[0_32px_90px_rgba(0,0,0,0.38)]"
                  style={{ borderColor: `${config.accentHex}66` }}
                >
                  {config.heroImage ? (
                    <img
                      src={config.heroImage}
                      alt={config.brand}
                      className="w-full h-[300px] sm:h-[420px] object-cover"
                    />
                  ) : (
                    <IndustryHeroArtwork
                      slug={config.slug}
                      accentHex={config.accentHex}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] opacity-80">
                        {config.tagline}
                      </p>
                      <p className="text-lg font-black">{config.brand}</p>
                    </div>
                    <span
                      style={{ backgroundColor: config.accentHex, color: "#090B10" }}
                      className="px-3 py-1 rounded-full text-[10px] font-black uppercase"
                    >
                      3D Live Demo
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.section>
          )}

          {/* ========================================================== */}
          {/* SCENE 02: INTERACTIVE CATALOG & CONFIGURATOR               */}
          {/* ========================================================== */}
          {sceneIndex === 1 && (
            <motion.section
              key="ind-catalog"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-full max-h-[75vh] grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              {/* Left Catalog Grid enters from LEFT */}
              <motion.div
                data-inner-scroll="true"
                initial={{ x: -130, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`lg:col-span-8 rounded-[28px] p-5 sm:p-6 border overflow-y-auto space-y-4 ${surfaceBg}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p
                      className="text-[11px] font-black uppercase tracking-[0.18em]"
                      style={{ color: config.accentHex }}
                    >
                      Scene 02 · Interactive Order &amp; Configurator
                    </p>
                    <h2 className="text-xl sm:text-2xl font-black mt-0.5">
                      {config.catalogTitle}
                    </h2>
                  </div>

                  {/* Option Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {config.options.map((opt) => {
                      const active = opt.id === selectedOptionId;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => setSelectedOptionId(opt.id)}
                          style={
                            active
                              ? { backgroundColor: config.accentHex, color: "#090B10" }
                              : undefined
                          }
                          className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold border transition-all cursor-pointer ${
                            active
                              ? "border-transparent"
                              : isSceneDark
                              ? "border-white/15 text-white/80 hover:border-white/35"
                              : "border-black/15 text-black/75 hover:border-black/40"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {config.items.map((item) => {
                    const qty = quantities[item.id] || 0;
                    const price = Math.round(item.price * activeOption.multiplier);
                    return (
                      <div
                        key={item.id}
                        className={`rounded-2xl p-4 border flex flex-col justify-between gap-3 ${
                          qty > 0
                            ? isSceneDark
                              ? "bg-white/10 border-white/35"
                              : "bg-black/[0.03] border-black/30"
                            : isSceneDark
                            ? "bg-black/25 border-white/10"
                            : "bg-slate-50 border-black/10"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className={`text-[10px] font-bold uppercase ${subTextColor}`}>
                              {item.category}
                            </span>
                            <span
                              style={{
                                backgroundColor: `${config.accentHex}26`,
                                color: isSceneDark ? config.accentHex : "#181615",
                              }}
                              className="px-2 py-0.5 rounded-full text-[10px] font-extrabold"
                            >
                              {item.badge}
                            </span>
                          </div>
                          <h3 className="text-sm sm:text-base font-extrabold leading-snug">
                            {item.name}
                          </h3>
                          <p className={`text-xs mt-1 ${subTextColor}`}>{item.spec}</p>
                        </div>

                        <div className="flex items-center justify-between pt-2.5 border-t border-current/10">
                          <p
                            className="text-base font-black"
                            style={{ color: config.accentHex }}
                          >
                            {formatIDR(price)}
                            <span className={`text-[10px] font-normal ${subTextColor}`}>
                              {" "}
                              / {item.unit}
                            </span>
                          </p>
                          <div className="flex items-center gap-1.5">
                            <button
                              disabled={qty === 0}
                              onClick={() =>
                                setQuantities((q) => ({
                                  ...q,
                                  [item.id]: Math.max(0, (q[item.id] || 0) - 1),
                                }))
                              }
                              className={`w-7 h-7 rounded-full flex items-center justify-center disabled:opacity-30 cursor-pointer ${
                                isSceneDark ? "bg-white/15" : "bg-black/10"
                              }`}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-6 text-center text-xs font-black">
                              {qty}
                            </span>
                            <button
                              onClick={() =>
                                setQuantities((q) => ({
                                  ...q,
                                  [item.id]: (q[item.id] || 0) + 1,
                                }))
                              }
                              style={{ backgroundColor: config.accentHex, color: "#090B10" }}
                              className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Right Summary Card enters from RIGHT with Total POPPING OUT */}
              <motion.div
                initial={{ x: 130, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`lg:col-span-4 rounded-[28px] p-6 border-2 flex flex-col justify-between gap-4 ${surfaceBg}`}
                style={{ borderColor: `${config.accentHex}70` }}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-black uppercase tracking-wider"
                      style={{ color: config.accentHex }}
                    >
                      Ringkasan Pesanan
                    </span>
                    <span className={`text-xs font-bold ${subTextColor}`}>
                      {activeOption.label}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs border-y border-current/10 py-3.5 max-h-40 overflow-y-auto">
                    {selectedEntries.length === 0 ? (
                      <p className={`text-center py-4 ${subTextColor}`}>
                        Klik tombol + untuk memilih item.
                      </p>
                    ) : (
                      selectedEntries.map((e) => (
                        <div key={e.item.id} className="flex justify-between gap-2">
                          <span className="font-semibold">
                            {e.qty}× {e.item.name}
                          </span>
                          <span className="font-bold shrink-0">
                            {formatIDR(e.unitPrice * e.qty)}
                          </span>
                        </div>
                      ))
                    )}
                  </div>

                  <motion.div
                    key={grandTotal}
                    initial={{ scale: 0.65, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                  >
                    <p className={`text-xs ${subTextColor}`}>Estimasi Total</p>
                    <p
                      className="text-3xl font-black mt-0.5"
                      style={{ color: config.accentHex }}
                    >
                      {formatIDR(grandTotal)}
                    </p>
                  </motion.div>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
                      waText
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: config.accentHex, color: "#090B10" }}
                    className="w-full py-3.5 rounded-2xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 shadow-md"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Checkout / Booking via WA</span>
                  </a>
                  <button
                    onClick={() => goToScene(2)}
                    className={`w-full py-2.5 rounded-xl border text-xs font-bold cursor-pointer ${surfaceBg}`}
                  >
                    Lihat Alur Live Sistem →
                  </button>
                </div>
              </motion.div>
            </motion.section>
          )}

          {/* ========================================================== */}
          {/* SCENE 03: LIVE WORKFLOW (MULTI-AXIS 4-DIRECTION CASCADE!)  */}
          {/* ========================================================== */}
          {sceneIndex === 2 && (
            <motion.section
              key="ind-workflow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col justify-center gap-6"
            >
              <motion.div
                initial={{ y: -70, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl"
              >
                <span
                  className="text-xs font-black uppercase tracking-[0.2em]"
                  style={{ color: config.accentHex }}
                >
                  Scene 03 · Smart Digital Workflow
                </span>
                <h2 className="text-3xl sm:text-4xl font-black mt-1">
                  {config.workflowTitle}
                </h2>
                <p className={`text-sm sm:text-base mt-2 ${subTextColor}`}>
                  {config.workflowSubtitle}
                </p>
              </motion.div>

              {/* 4 Cards enter from LEFT, TOP-POP, BOTTOM-POP, RIGHT! */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {config.workflowStages.map((st, idx) => {
                  const enter =
                    idx === 0
                      ? { x: -120, y: 0, scale: 0.9 }
                      : idx === 1
                      ? { x: 0, y: -90, scale: 0.7 }
                      : idx === 2
                      ? { x: 0, y: 90, scale: 0.7 }
                      : { x: 120, y: 0, scale: 0.9 };
                  return (
                    <motion.div
                      key={st.step}
                      initial={{ ...enter, opacity: 0 }}
                      animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.08 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -6 }}
                      className={`rounded-[26px] p-6 border flex flex-col justify-between gap-4 shadow-sm ${surfaceBg}`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span
                            style={{
                              backgroundColor: config.accentHex,
                              color: "#090B10",
                            }}
                            className="px-3 py-1 rounded-full text-[11px] font-black"
                          >
                            {st.step}
                          </span>
                          <CheckCircle2
                            className="w-4 h-4"
                            style={{ color: config.accentHex }}
                          />
                        </div>
                        <h3 className="text-lg font-black">{st.title}</h3>
                        <p className={`text-xs sm:text-sm mt-2 leading-relaxed ${subTextColor}`}>
                          {st.detail}
                        </p>
                      </div>
                      <span
                        className="inline-block self-start px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider"
                        style={{
                          backgroundColor: `${config.accentHex}22`,
                          color: isSceneDark ? config.accentHex : "#181615",
                        }}
                      >
                        ● {st.status}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* ========================================================== */}
          {/* SCENE 04: KONTAK & SOSMED (4 SIDES + 3D POP-OUT WA BOX)    */}
          {/* ========================================================== */}
          {sceneIndex === 3 && (
            <motion.section
              key="ind-contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col justify-center gap-6 text-white"
            >
              <motion.div
                initial={{ y: -65, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap items-end justify-between gap-3"
              >
                <div>
                  <span
                    className="text-xs font-black uppercase tracking-[0.2em]"
                    style={{ color: config.accentHex }}
                  >
                    Scene 04 · Kontak &amp; Sosial Media
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black mt-1">
                    Hubungi {config.brand}
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                  <MapPin className="w-4 h-4" style={{ color: config.accentHex }} />
                  {config.location}
                </span>
              </motion.div>

              {/* 4 Social Cards fly in from ALL 4 SIDES */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {socialCards.map((sc, idx) => {
                  const Icon = sc.icon;
                  return (
                    <motion.a
                      key={sc.name}
                      href={sc.href}
                      target={sc.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      initial={{ ...sc.from, opacity: 0 }}
                      animate={{ x: 0, y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.58,
                        delay: 0.08 + idx * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -5 }}
                      className="rounded-2xl p-5 bg-white/10 backdrop-blur-md border border-white/15 hover:border-white/40 flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="w-5 h-5" style={{ color: config.accentHex }} />
                        <ExternalLink className="w-4 h-4 text-white/45" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-white/60 font-bold">
                          {sc.name}
                        </p>
                        <p className="text-sm font-black text-white mt-0.5 truncate">
                          {sc.handle}
                        </p>
                      </div>
                    </motion.a>
                  );
                })}
              </div>

              {/* Quick WA Booking Form POPS OUT OF THE PAGE IN 3D */}
              <motion.form
                initial={{ scale: 0.5, opacity: 0, rotateX: 22 }}
                animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={(e) => {
                  e.preventDefault();
                  window.open(
                    `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
                      waText
                    )}`,
                    "_blank",
                    "noopener,noreferrer"
                  );
                }}
                className="rounded-[26px] p-5 sm:p-6 bg-white/10 backdrop-blur-xl border border-white/20 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
              >
                <div className="lg:col-span-4 space-y-1">
                  <p
                    className="text-xs font-black uppercase"
                    style={{ color: config.accentHex }}
                  >
                    Instant WhatsApp Checkout
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200">
                    Total pilihan Anda: <strong>{formatIDR(grandTotal)}</strong>{" "}
                    ({totalCount} item · {activeOption.label}).
                  </p>
                </div>
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Nama Anda *"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="px-4 py-3 rounded-xl bg-white text-[#181615] text-xs font-semibold"
                  />
                  <input
                    type="text"
                    placeholder="Alamat / jadwal / catatan..."
                    value={customerNote}
                    onChange={(e) => setCustomerNote(e.target.value)}
                    className="px-4 py-3 rounded-xl bg-white text-[#181615] text-xs font-semibold"
                  />
                </div>
                <div className="lg:col-span-3">
                  <button
                    type="submit"
                    style={{ backgroundColor: config.accentHex, color: "#090B10" }}
                    className="w-full py-3.5 rounded-xl text-xs font-black flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Pesanan via WA</span>
                  </button>
                </div>
              </motion.form>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* PINNED BOTTOM DOCK */}
      <footer
        className={`relative z-40 px-4 sm:px-8 py-2.5 border-t backdrop-blur-xl shrink-0 ${
          isSceneDark
            ? "bg-black/45 border-white/10 text-white"
            : "bg-white/80 border-black/10 text-[#181615]"
        }`}
      >
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-3">
          <span className="text-xs font-bold opacity-80">
            {config.brand} · Demo Web App by{" "}
            <Link href="/" className="underline font-extrabold">
              DivergixStudio
            </Link>
          </span>

          <button
            onClick={() => goToScene((sceneIndex + 1) % 4)}
            style={{ backgroundColor: config.accentHex, color: "#090B10" }}
            className="inline-flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full text-xs font-black cursor-pointer shadow-sm"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>
              {sceneIndex < 3
                ? `Scroll / Next: ${SCENE_LABELS[sceneIndex + 1]}`
                : "Kembali ke Overview"}
            </span>
          </button>
        </div>
      </footer>
    </motion.div>
  );
}
