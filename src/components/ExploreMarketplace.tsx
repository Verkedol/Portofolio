"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Bell,
  Bookmark,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Filter,
  LayoutDashboard,
  MapPin,
  Mic2,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Ticket,
  Users,
} from "lucide-react";
import {
  BANDUNG_AREAS,
  TALENT_CATEGORIES,
  TALENT_GENRES,
  type BandungAreaFilter,
  type EoProfile,
  type EventListing,
  type TalentCategory,
  type TalentGenre,
  type TalentListing,
} from "@/types/panggunghub";
import { formatIDR, formatShortIDR } from "@/data/bandungMockData";
import { usePanggungHub } from "@/lib/panggunghubStore";
import { TalentDetailModal } from "@/components/modals/TalentDetailModal";
import { EventBriefModal } from "@/components/modals/EventBriefModal";
import { ApplyGigModal } from "@/components/modals/ApplyGigModal";

type MainTab = "talent" | "eo_wo" | "events";
type EventSubTab = "public_event" | "open_gig";
type PriceFilter = "all" | "under_2m" | "2m_to_4m" | "over_4m";

interface ExploreMarketplaceProps {
  dashboardHref?: string;
  hqBackHref?: string;
}

export function ExploreMarketplace({
  dashboardHref = "/dashboard",
  hqBackHref,
}: ExploreMarketplaceProps) {
  const {
    mode,
    currentUser,
    talents,
    eoProfiles,
    events,
    bookings,
    briefs,
    savedIds,
    toggleSaved,
  } = usePanggungHub();

  // Navigation & Filters
  const [activeTab, setActiveTab] = useState<MainTab>("talent");
  const [eventSubTab, setEventSubTab] = useState<EventSubTab>("public_event");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArea, setSelectedArea] =
    useState<BandungAreaFilter>("Semua Area Bandung");
  const [selectedCategory, setSelectedCategory] = useState<
    TalentCategory | "Semua"
  >("Semua");
  const [selectedGenre, setSelectedGenre] = useState<TalentGenre | "Semua">(
    "Semua"
  );
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [heroSlide, setHeroSlide] = useState(0);

  // Modals
  const [activeTalent, setActiveTalent] = useState<TalentListing | null>(null);
  const [briefModalOpen, setBriefModalOpen] = useState(false);
  const [briefTargetEo, setBriefTargetEo] = useState<EoProfile | null>(null);
  const [applyingGig, setApplyingGig] = useState<EventListing | null>(null);

  const openBriefForEo = (eo: EoProfile | null) => {
    setBriefTargetEo(eo);
    setBriefModalOpen(true);
  };

  // Hero Carousel Slides (Inspired by Pageturn's Featured Showcase Card)
  const heroSlides = useMemo(
    () => [
      {
        id: "slide-talent",
        pills: ["Pilihan Editor Bandung", "Bandung Pusat & Braga", "Escrow 5%"],
        title: "Senja di Braga Trio",
        subtitle: "Band Akustik · Indie & Pop · Mulai Rp 1,8 Jt",
        synopsis:
          "Temukan dan booking musisi, MC bilingual, DJ, hingga EO/WO lokal terverifikasi di Bandung Raya — dari kedai kopi Braga sampai hutan pinus Lembang dengan sistem Rekber Escrow aman.",
        image:
          "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1600&q=85",
        spotlightCardTitle: "SENJA DI BRAGA",
        spotlightCardSub: "LIVE AT BRAGA",
        primaryLabel: "Detail & Booking",
        onPrimary: () => setActiveTalent(talents[0] || null),
      },
      {
        id: "slide-eo",
        pills: ["Verified Partner WO", "Setiabudi & Lembang", "Diskon Bundle 5%"],
        title: "Kirana Pine Wedding & Event",
        subtitle: "124+ Outdoor Wedding & Corporate Gathering Selesai",
        synopsis:
          "Buat Event Brief (Tender Mini) sekali kirim dan bandingkan proposal transparan dari EO/WO Bandung Raya. Aktifkan bundling talent untuk hemat 5% dalam satu kontrak aman.",
        image:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85",
        spotlightCardTitle: "KIRANA PINE",
        spotlightCardSub: "LEMBANG EDITION",
        primaryLabel: "Ajukan Event Brief",
        onPrimary: () => openBriefForEo(eoProfiles[0] || null),
      },
      {
        id: "slide-fest",
        pills: ["Agenda Akhir Pekan", "Bandung Raya", "Open Gig Aktif"],
        title: "Lembang Pine Forest Jazz Picnic",
        subtitle: "Orchid & Pine Deck Cikole · 16 Jan · Tiket Rp 125rb",
        synopsis:
          "Jelajahi jadwal live music kafe, festival komunitas Cimahi–Dago, atau lamar langsung lowongan manggung (Open Gig) dari pengelola venue & EO Bandung.",
        image:
          "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1600&q=85",
        spotlightCardTitle: "PINE JAZZ",
        spotlightCardSub: "CIKOLE · 16:00",
        primaryLabel: "Lihat Open Gig",
        onPrimary: () => {
          setActiveTab("events");
          setEventSubTab("open_gig");
        },
      },
    ],
    [talents, eoProfiles]
  );

  const currentSlide = heroSlides[heroSlide] || heroSlides[0];

  // Filtered Lists
  const filteredTalents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return talents.filter((t) => {
      if (selectedArea !== "Semua Area Bandung" && t.area !== selectedArea)
        return false;
      if (selectedCategory !== "Semua" && t.category !== selectedCategory)
        return false;
      if (selectedGenre !== "Semua" && !t.genres.includes(selectedGenre))
        return false;
      if (priceFilter === "under_2m" && t.base_price >= 2000000) return false;
      if (
        priceFilter === "2m_to_4m" &&
        (t.base_price < 2000000 || t.base_price > 4000000)
      )
        return false;
      if (priceFilter === "over_4m" && t.base_price <= 4000000) return false;
      if (q) {
        const hay =
          `${t.stage_name} ${t.category} ${t.area} ${t.genres.join(" ")} ${t.bio}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    talents,
    selectedArea,
    selectedCategory,
    selectedGenre,
    priceFilter,
    searchQuery,
  ]);

  const filteredEos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return eoProfiles.filter((eo) => {
      if (selectedArea !== "Semua Area Bandung" && eo.area !== selectedArea)
        return false;
      if (q) {
        const hay =
          `${eo.company_name} ${eo.area} ${eo.specialties.join(" ")} ${eo.portfolio_summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [eoProfiles, selectedArea, searchQuery]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((ev) => {
      if (ev.type !== eventSubTab) return false;
      if (selectedArea !== "Semua Area Bandung" && ev.area !== selectedArea)
        return false;
      if (q) {
        const hay =
          `${ev.title} ${ev.venue} ${ev.area} ${ev.description} ${ev.creator_name}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [events, eventSubTab, selectedArea, searchQuery]);

  const openGigsSidebar = useMemo(
    () => events.filter((e) => e.type === "open_gig").slice(0, 4),
    [events]
  );

  // Progress items for Left Rail "Aktivitas & Progres Escrow" (Inspired by Pageturn's Continue Reading)
  const activityTrackers = useMemo(() => {
    const bookingItems = bookings.slice(0, 3).map((b) => {
      const pct =
        b.escrow_status === "released"
          ? 100
          : b.escrow_status === "held"
            ? 68
            : b.escrow_status === "pending"
              ? 35
              : 0;
      const label =
        b.escrow_status === "released"
          ? "Selesai"
          : b.escrow_status === "held"
            ? "Escrow Ditahan"
            : b.escrow_status === "pending"
              ? "Menunggu"
              : "Dibatalkan";
      return {
        id: b.id,
        title: b.talent_name,
        subtitle: `${label} · ${b.event_date}`,
        cover: b.talent_cover,
        pct,
        accent:
          b.escrow_status === "released" || b.escrow_status === "held"
            ? "bg-emerald-500"
            : "bg-amber-500",
      };
    });

    const briefItems = briefs.slice(0, 2).map((br) => {
      const pct =
        br.status === "awarded" ? 100 : br.status === "in_review" ? 60 : 28;
      return {
        id: br.id,
        title: br.event_type,
        subtitle: `Brief · ${br.area}`,
        cover:
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=300&q=80",
        pct,
        accent: "bg-indigo-500",
      };
    });

    return [...bookingItems, ...briefItems];
  }, [bookings, briefs]);

  const roleBadgeLabel =
    currentUser?.role === "talent"
      ? "Talent"
      : currentUser?.role === "eo_wo"
        ? "EO & WO"
        : "Klien";

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#ECEAE4] text-slate-900 selection:bg-indigo-600 selection:text-white">
      {/* SOFT ARCHITECTURAL AMBIENT BACKDROP (Inspired by Reading Library Cozy Daylight Depth) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1800&q=70"
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-110 object-cover opacity-[0.14] blur-3xl saturate-125"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 14% 12%, rgba(99,102,241,0.16), transparent 46%), radial-gradient(circle at 88% 18%, rgba(139,92,246,0.14), transparent 44%), radial-gradient(circle at 50% 90%, rgba(245,158,11,0.10), transparent 50%), linear-gradient(180deg, rgba(248,247,244,0.88) 0%, rgba(241,240,247,0.92) 100%)",
          }}
        />
      </div>

      {/* OUTER SPATIAL STAGE: DETACHED LEFT FLOATING ICON DOCK + FROSTED GLASS WORKSPACE */}
      <div className="relative z-10 mx-auto flex max-w-[1480px] items-start gap-4 px-3 py-4 sm:px-5 sm:py-6 lg:px-7">
        {/* DETACHED FLOATING VERTICAL ICON DOCK (Signature Pageturn / Reading Library Pattern) */}
        <aside
          aria-label="Navigasi cepat PanggungHub"
          className="sticky top-28 hidden shrink-0 flex-col items-center gap-2 rounded-full border border-white/80 bg-white/70 p-2 shadow-[0_20px_50px_-15px_rgba(30,27,75,0.18)] backdrop-blur-2xl lg:flex"
        >
          {hqBackHref && (
            <Link
              href={hqBackHref}
              title="Kembali ke DivergixStudio HQ"
              className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-all hover:bg-slate-900 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
          )}
          <button
            type="button"
            onClick={() => setActiveTab("talent")}
            title="Explore & Hire Talent"
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-all cursor-pointer ${
              activeTab === "talent"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/30"
                : "text-slate-500 hover:bg-white hover:text-indigo-600"
            }`}
          >
            <Compass className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("eo_wo")}
            title="Direktori EO & WO Bandung"
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-all cursor-pointer ${
              activeTab === "eo_wo"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/30"
                : "text-slate-500 hover:bg-white hover:text-indigo-600"
            }`}
          >
            <Briefcase className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("events")}
            title="List Event & Open Gig"
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-all cursor-pointer ${
              activeTab === "events"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/30"
                : "text-slate-500 hover:bg-white hover:text-indigo-600"
            }`}
          >
            <Ticket className="h-4 w-4" />
          </button>
          <div className="my-1 h-px w-6 bg-slate-200/80" />
          <button
            type="button"
            onClick={() => openBriefForEo(null)}
            title="Buat Event Brief (Tender Mini)"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-violet-700 transition-all hover:bg-violet-600 hover:text-white cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>
          <Link
            href={dashboardHref}
            title="Dashboard Role (Klien / Talent / EO)"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-all hover:bg-white hover:text-indigo-600"
          >
            <LayoutDashboard className="h-4 w-4" />
          </Link>
        </aside>

        {/* MAIN SPATIAL FROSTED-GLASS SHELL */}
        <div className="w-full min-w-0 rounded-[30px] border border-white/85 bg-white/68 shadow-[0_28px_80px_-24px_rgba(30,27,75,0.16)] backdrop-blur-2xl">
          {/* STICKY TOP NAVIGATION BAR (Search + Bandung Area Selector + 3 Tabs + CTA + User Chip) */}
          <header className="sticky top-0 z-30 rounded-t-[30px] border-b border-slate-200/70 bg-white/82 px-4 py-3.5 backdrop-blur-2xl sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Brand + Back HQ (mobile) + Search + Bandung Area Selector */}
              <div className="flex flex-1 flex-wrap items-center gap-2.5 min-w-[260px]">
                <div className="flex items-center gap-2 pr-1">
                  {hqBackHref && (
                    <Link
                      href={hqBackHref}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:text-slate-900 lg:hidden"
                      aria-label="Kembali ke HQ"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-500/30">
                    <Mic2 className="h-4 w-4" />
                  </div>
                  <div className="leading-tight">
                    <div className="text-sm font-bold tracking-tight text-slate-900">
                      PanggungHub
                    </div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-600">
                      Bandung Raya
                    </div>
                  </div>
                </div>

                {/* Quick Search Pill */}
                <div className="relative flex-1 min-w-[170px] max-w-[260px]">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari band Braga, MC, EO..."
                    className="w-full rounded-full border border-slate-200/90 bg-white/90 py-2 pl-9 pr-3.5 text-xs text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
                  />
                </div>

                {/* Bandung Area Selector */}
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-indigo-600" />
                  <select
                    aria-label="Pilih Area Bandung Raya"
                    value={selectedArea}
                    onChange={(e) =>
                      setSelectedArea(e.target.value as BandungAreaFilter)
                    }
                    className="rounded-full border border-indigo-200/80 bg-indigo-50/70 py-2 pl-8 pr-7 text-xs font-medium text-indigo-950 outline-none transition-colors hover:bg-indigo-50 focus:border-indigo-500 cursor-pointer"
                  >
                    {BANDUNG_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Center: 3 Main Category Tabs (Pageturn Pill Tabs) */}
              <nav
                aria-label="Tab utama ekosistem PanggungHub"
                className="flex items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/80 p-1"
              >
                {(
                  [
                    { id: "talent", label: "Hire Talent" },
                    { id: "eo_wo", label: "EO & WO" },
                    { id: "events", label: "Event & Open Gig" },
                  ] as const
                ).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-white text-indigo-700 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </nav>

              {/* Right: Primary CTA + User Role Chip */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openBriefForEo(null)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 transition-all hover:from-indigo-700 hover:to-violet-700 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Buat Event Brief</span>
                </button>

                <Link
                  href={dashboardHref}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 py-1 pl-1.5 pr-3 text-left transition-colors hover:border-indigo-300 hover:bg-indigo-50/40"
                >
                  <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-violet-600 text-[11px] font-bold text-white">
                    {(currentUser?.full_name || "P").charAt(0)}
                    <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                  </span>
                  <span className="hidden sm:block leading-tight">
                    <span className="block max-w-[105px] truncate text-[11px] font-semibold text-slate-900">
                      {currentUser?.full_name || "Masuk / Daftar"}
                    </span>
                    <span className="block text-[9px] font-semibold uppercase tracking-wider text-indigo-600">
                      {currentUser ? `Role: ${roleBadgeLabel}` : "Dashboard"}
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </header>

          {/* 2-COLUMN PAGETURN / READING LIBRARY CONTENT GRID */}
          <div className="grid grid-cols-1 gap-5 p-4 sm:p-6 lg:grid-cols-[272px_minmax(0,1fr)]">
            {/* LEFT RAIL: 2 STACKED FROSTED CARDS (Open Gig Terbaru + Progres Escrow) */}
            <aside className="order-2 space-y-5 lg:order-1">
              {/* Rail Card 1: Open Gig Terbaru (Pageturn "New Releases" pattern) */}
              <div className="rounded-[24px] border border-white/90 bg-white/80 p-4 shadow-[0_12px_32px_-16px_rgba(30,27,75,0.12)]">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-900">
                    Open Gig Terbaru
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("events");
                      setEventSubTab("open_gig");
                    }}
                    className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                  >
                    Lihat semua
                  </button>
                </div>

                <div className="mt-3.5 space-y-3">
                  {openGigsSidebar.map((gig) => {
                    const isSaved = savedIds.includes(gig.id);
                    return (
                      <div
                        key={gig.id}
                        className="group flex items-center gap-3 rounded-2xl p-1.5 transition-colors hover:bg-indigo-50/60"
                      >
                        <button
                          type="button"
                          onClick={() => setApplyingGig(gig)}
                          className="relative h-12 w-10 shrink-0 overflow-hidden rounded-xl bg-slate-200 cursor-pointer"
                        >
                          <img
                            src={gig.cover_image}
                            alt={gig.title}
                            className="h-full w-full object-cover"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => setApplyingGig(gig)}
                          className="min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <p className="truncate text-xs font-semibold text-slate-900 group-hover:text-indigo-700">
                            {gig.title}
                          </p>
                          <p className="truncate text-[11px] text-slate-500">
                            {gig.area} ·{" "}
                            <span className="font-semibold text-emerald-700">
                              {formatShortIDR(gig.budget)}
                            </span>
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSaved(gig.id)}
                          aria-label={`Simpan ${gig.title}`}
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer ${
                            isSaved
                              ? "bg-indigo-100 text-indigo-700"
                              : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                          }`}
                        >
                          <Bookmark
                            className={`h-3.5 w-3.5 ${isSaved ? "fill-indigo-600" : ""}`}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Rail Card 2: Aktivitas & Progres Escrow (Pageturn "Continue Reading" progress bars) */}
              <div className="rounded-[24px] border border-white/90 bg-white/80 p-4 shadow-[0_12px_32px_-16px_rgba(30,27,75,0.12)]">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-900">
                    Progres Escrow & Brief
                  </h2>
                  <Link
                    href={dashboardHref}
                    className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600 hover:bg-indigo-100 hover:text-indigo-700"
                  >
                    <Bell className="h-3 w-3" />
                    Dashboard
                  </Link>
                </div>

                <div className="mt-3.5 space-y-3.5">
                  {activityTrackers.map((item) => (
                    <Link
                      key={item.id}
                      href={dashboardHref}
                      className="flex items-center gap-3 rounded-2xl p-1 transition-colors hover:bg-slate-50"
                    >
                      <img
                        src={item.cover}
                        alt={item.title}
                        className="h-10 w-8 shrink-0 rounded-lg object-cover shadow-xs"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-xs font-semibold text-slate-900">
                            {item.title}
                          </p>
                          <span className="text-[10px] font-semibold tabular-nums text-slate-500">
                            {item.pct}%
                          </span>
                        </div>
                        <p className="truncate text-[10px] text-slate-500">
                          {item.subtitle}
                        </p>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                          <div
                            className={`h-full rounded-full ${item.accent}`}
                            style={{ width: `${item.pct}%` }}
                          />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Mode Indicator */}
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/90 px-3 py-2 text-[10px]">
                  <span className="font-medium text-slate-600">
                    Status Database
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold ${
                      mode === "supabase"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        mode === "supabase" ? "bg-emerald-500" : "bg-amber-500"
                      }`}
                    />
                    {mode === "supabase" ? "Supabase Live" : "Demo Lokal Aktif"}
                  </span>
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN STAGE: EDITORIAL HERO CAROUSEL + TAB SHELF */}
            <main className="order-1 min-w-0 space-y-6 lg:order-2">
              {/* FEATURED EDITORIAL HERO CAROUSEL (Pageturn 2:1 Featured Showcase Banner) */}
              <section className="relative overflow-hidden rounded-[26px] border border-slate-900/10 bg-slate-950 shadow-[0_24px_60px_-20px_rgba(30,27,75,0.32)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0.4, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.4 }}
                    className="relative grid min-h-[300px] grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-12"
                  >
                    {/* Full-bleed Atmospheric Background Photo */}
                    <img
                      src={currentSlide.image}
                      alt={currentSlide.title}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 brightness-[0.65]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#131128]/95 via-[#171433]/80 to-[#131128]/35" />

                    {/* Left Editorial Text Stack */}
                    <div className="relative z-10 lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-2">
                        {currentSlide.pills.map((pill, i) => (
                          <span
                            key={pill}
                            className={`rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur-md ${
                              i === 0
                                ? "bg-indigo-500/35 text-indigo-100 ring-1 ring-indigo-300/40"
                                : "bg-white/12 text-white/85 ring-1 ring-white/15"
                            }`}
                          >
                            {pill}
                          </span>
                        ))}
                      </div>

                      <h1 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                        {currentSlide.title}
                      </h1>
                      <p className="mt-1 text-xs font-medium text-indigo-200 sm:text-sm">
                        {currentSlide.subtitle}
                      </p>
                      <p className="mt-3 max-w-xl text-xs leading-relaxed text-slate-200/85 sm:text-sm">
                        {currentSlide.synopsis}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={currentSlide.onPrimary}
                          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-lg transition-all hover:bg-indigo-50 cursor-pointer"
                        >
                          <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                          {currentSlide.primaryLabel}
                        </button>
                        <button
                          type="button"
                          onClick={() => openBriefForEo(null)}
                          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20 cursor-pointer"
                        >
                          + Buat Event Brief
                        </button>
                      </div>
                    </div>

                    {/* Right Physical-Artifact Style Poster Card (Pageturn 3D Book Aesthetic) */}
                    <div className="relative z-10 hidden justify-end lg:col-span-4 lg:flex">
                      <div className="relative w-44 overflow-hidden rounded-2xl border border-white/25 bg-slate-900 shadow-[0_28px_50px_-12px_rgba(0,0,0,0.85)] ring-1 ring-white/10 -rotate-2 transition-transform duration-500 hover:rotate-0">
                        <div className="aspect-[3/4] w-full overflow-hidden">
                          <img
                            src={currentSlide.image}
                            alt={currentSlide.spotlightCardTitle}
                            className="h-full w-full object-cover brightness-90"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                          <div className="absolute inset-x-3 bottom-3 text-center">
                            <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-indigo-300">
                              {currentSlide.spotlightCardSub}
                            </p>
                            <p className="mt-1 font-serif text-lg font-semibold leading-tight text-white">
                              {currentSlide.spotlightCardTitle}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Carousel Controls Bottom-Right (Exact Pageturn Pattern) */}
                <div className="absolute bottom-4 right-5 z-20 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Slide sebelumnya"
                    onClick={() =>
                      setHeroSlide(
                        (s) => (s - 1 + heroSlides.length) % heroSlides.length
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-slate-950 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Slide berikutnya"
                    onClick={() =>
                      setHeroSlide((s) => (s + 1) % heroSlides.length)
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-slate-950 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </section>

              {/* TAB 1: HIRE TALENT */}
              {activeTab === "talent" && (
                <section className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                        Kurasi Talent Bandung Raya
                      </h2>
                      <p className="text-xs text-slate-500">
                        Menampilkan {filteredTalents.length} talent terverifikasi{" "}
                        {selectedArea !== "Semua Area Bandung"
                          ? `di ${selectedArea}`
                          : "di seluruh Bandung Raya"}
                      </p>
                    </div>

                    {/* Quick Filter Pills: Kategori, Genre, Harga */}
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/90 px-2.5 py-1 text-[11px] text-slate-500">
                        <Filter className="h-3 w-3 text-indigo-600" />
                        <select
                          aria-label="Filter kategori talent"
                          value={selectedCategory}
                          onChange={(e) =>
                            setSelectedCategory(
                              e.target.value as TalentCategory | "Semua"
                            )
                          }
                          className="bg-transparent font-semibold text-slate-800 outline-none cursor-pointer"
                        >
                          <option value="Semua">Semua Kategori</option>
                          {TALENT_CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>

                      <select
                        aria-label="Filter genre musik"
                        value={selectedGenre}
                        onChange={(e) =>
                          setSelectedGenre(
                            e.target.value as TalentGenre | "Semua"
                          )
                        }
                        className="rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-slate-800 outline-none cursor-pointer"
                      >
                        <option value="Semua">Semua Genre</option>
                        {TALENT_GENRES.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>

                      <select
                        aria-label="Filter rentang harga"
                        value={priceFilter}
                        onChange={(e) =>
                          setPriceFilter(e.target.value as PriceFilter)
                        }
                        className="rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-slate-800 outline-none cursor-pointer"
                      >
                        <option value="all">Semua Harga</option>
                        <option value="under_2m">&lt; Rp 2 Juta</option>
                        <option value="2m_to_4m">Rp 2 Jt – Rp 4 Jt</option>
                        <option value="over_4m">&gt; Rp 4 Juta</option>
                      </select>
                    </div>
                  </div>

                  {/* PAGETURN-INSPIRED PORTRAIT SHELF GRID */}
                  {filteredTalents.length === 0 ? (
                    <div className="rounded-[24px] border border-dashed border-slate-300 bg-white/75 p-10 text-center">
                      <p className="text-sm font-semibold text-slate-800">
                        Belum ada talent yang cocok dengan filter ini.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedArea("Semua Area Bandung");
                          setSelectedCategory("Semua");
                          setSelectedGenre("Semua");
                          setPriceFilter("all");
                          setSearchQuery("");
                        }}
                        className="mt-3 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                      >
                        Reset Semua Filter
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      {filteredTalents.map((talent) => {
                        const isSaved = savedIds.includes(talent.id);
                        return (
                          <article
                            key={talent.id}
                            className="group flex flex-col overflow-hidden rounded-[22px] border border-white/90 bg-white/88 p-3 shadow-[0_14px_34px_-18px_rgba(30,27,75,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-18px_rgba(79,70,229,0.22)]"
                          >
                            {/* Cover Portrait Media (Pageturn Book Card Ratio) */}
                            <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-slate-900">
                              <img
                                src={talent.cover_image}
                                alt={talent.stage_name}
                                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/15" />

                              {/* Top-left Highlight Pill */}
                              <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700 backdrop-blur-md">
                                {talent.category}
                              </span>

                              {/* Top-right Circular Bookmark Button */}
                              <button
                                type="button"
                                onClick={() => toggleSaved(talent.id)}
                                aria-label={`Simpan ${talent.stage_name}`}
                                className={`absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full shadow-sm backdrop-blur-md transition-colors cursor-pointer ${
                                  isSaved
                                    ? "bg-indigo-600 text-white"
                                    : "bg-white/90 text-slate-700 hover:bg-white"
                                }`}
                              >
                                <Bookmark
                                  className={`h-3.5 w-3.5 ${isSaved ? "fill-white" : ""}`}
                                />
                              </button>

                              {/* Bottom-left Overlapping Genre Pills */}
                              <div className="absolute bottom-2.5 left-2.5 flex flex-wrap gap-1">
                                {talent.genres.slice(0, 2).map((genre) => (
                                  <span
                                    key={genre}
                                    className="rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-md"
                                  >
                                    {genre}
                                  </span>
                                ))}
                              </div>

                              {/* Bottom-right Amber Rating Pill */}
                              <div className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[11px] font-bold text-slate-900 shadow-xs">
                                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                <span className="tabular-nums">
                                  {talent.rating.toFixed(1)}
                                </span>
                              </div>
                            </div>

                            {/* Card Footer Metadata */}
                            <div className="mt-3 flex flex-1 flex-col justify-between px-1">
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <h3 className="truncate text-sm font-bold text-slate-900">
                                    {talent.stage_name}
                                  </h3>
                                  {talent.is_verified && (
                                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                                  )}
                                </div>
                                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                                  <MapPin className="h-3 w-3 text-indigo-500 shrink-0" />
                                  <span className="truncate">{talent.area}</span>
                                </p>
                              </div>

                              <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3">
                                <div>
                                  <span className="block text-[10px] font-medium text-slate-400">
                                    Mulai dari
                                  </span>
                                  <span className="text-sm font-bold text-indigo-700 tabular-nums">
                                    {formatIDR(talent.base_price)}
                                  </span>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => setActiveTalent(talent)}
                                  className="rounded-full bg-slate-950 px-3.5 py-2 text-[11px] font-semibold text-white transition-all hover:bg-indigo-600 cursor-pointer"
                                >
                                  Detail & Booking
                                </button>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </section>
              )}

              {/* TAB 2: REKRUT EO & WO */}
              {activeTab === "eo_wo" && (
                <section className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-[22px] border border-indigo-200/80 bg-gradient-to-r from-indigo-50/90 via-violet-50/80 to-white p-4">
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                        <ShieldCheck className="h-3 w-3" />
                        Tender Mini Bandung Raya
                      </span>
                      <h2 className="mt-1 text-base font-bold text-slate-900">
                        Belum tahu pilih EO/WO mana? Buat 1 Event Brief Terbuka
                      </h2>
                      <p className="text-xs text-slate-600">
                        Ceritakan tanggal, jumlah tamu, & bujet — terima
                        penawaran dari partner EO/WO terverifikasi + diskon
                        bundling talent 5%.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openBriefForEo(null)}
                      className="rounded-full bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 hover:bg-indigo-700 cursor-pointer shrink-0"
                    >
                      + Buat Event Brief Terbuka
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {filteredEos.map((eo) => (
                      <article
                        key={eo.id}
                        className="flex flex-col overflow-hidden rounded-[22px] border border-white/90 bg-white/90 shadow-[0_14px_34px_-18px_rgba(30,27,75,0.14)]"
                      >
                        <div className="relative h-44 overflow-hidden bg-slate-900">
                          <img
                            src={eo.cover_image}
                            alt={eo.company_name}
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-500/95 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
                            <ShieldCheck className="h-3 w-3" />
                            Verified Partner
                          </span>
                          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                            <div>
                              <h3 className="text-base font-bold">
                                {eo.company_name}
                              </h3>
                              <p className="flex items-center gap-1 text-[11px] text-white/80">
                                <MapPin className="h-3 w-3 text-indigo-300" />
                                {eo.area} · {eo.completed_events}+ event selesai
                              </p>
                            </div>
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[11px] font-bold text-slate-900">
                              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                              {eo.rating.toFixed(1)}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-4">
                          <div>
                            <div className="flex flex-wrap gap-1.5">
                              {eo.specialties.map((spec) => (
                                <span
                                  key={spec}
                                  className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-semibold text-indigo-700"
                                >
                                  {spec}
                                </span>
                              ))}
                            </div>
                            <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                              {eo.portfolio_summary}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                            <div>
                              <span className="block text-[10px] text-slate-400">
                                Estimasi Bujet Proyek
                              </span>
                              <span className="text-sm font-bold text-slate-900 tabular-nums">
                                Mulai {formatShortIDR(eo.min_budget)}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => openBriefForEo(eo)}
                              className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 cursor-pointer"
                            >
                              Ajukan Brief
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {/* TAB 3: LIST EVENT & OPEN GIG */}
              {activeTab === "events" && (
                <section className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                        {eventSubTab === "public_event"
                          ? "Agenda Acara Publik & Live Music Bandung"
                          : "Lowongan Manggung (Open Gig) Bandung Raya"}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {eventSubTab === "public_event"
                          ? "Jadwal kafe akustik, rooftop session, dan festival akhir pekan."
                          : "Lamar langsung lowongan panggung yang diposting kafe & EO Bandung."}
                      </p>
                    </div>

                    {/* Sub-Filter Toggle: Acara Publik vs Open Gig */}
                    <div className="inline-flex rounded-full border border-slate-200 bg-white/90 p-1">
                      <button
                        type="button"
                        onClick={() => setEventSubTab("public_event")}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                          eventSubTab === "public_event"
                            ? "bg-indigo-600 text-white shadow-sm"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        Acara Publik (
                        {
                          events.filter((e) => e.type === "public_event").length
                        }
                        )
                      </button>
                      <button
                        type="button"
                        onClick={() => setEventSubTab("open_gig")}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                          eventSubTab === "open_gig"
                            ? "bg-amber-500 text-white shadow-sm"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        Open Gig (
                        {events.filter((e) => e.type === "open_gig").length})
                      </button>
                    </div>
                  </div>

                  {filteredEvents.length === 0 ? (
                    <div className="rounded-[24px] border border-dashed border-slate-300 bg-white/75 p-10 text-center">
                      <p className="text-sm font-semibold text-slate-800">
                        Belum ada agenda di area {selectedArea}.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedArea("Semua Area Bandung")}
                        className="mt-3 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                      >
                        Tampilkan Semua Area Bandung
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {filteredEvents.map((ev) => (
                        <article
                          key={ev.id}
                          className="flex flex-col overflow-hidden rounded-[22px] border border-white/90 bg-white/90 shadow-[0_14px_34px_-18px_rgba(30,27,75,0.14)]"
                        >
                          <div className="relative h-40 overflow-hidden bg-slate-900">
                            <img
                              src={ev.cover_image}
                              alt={ev.title}
                              className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                            <div className="absolute left-3 top-3 flex items-center gap-1.5">
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                                  ev.type === "open_gig"
                                    ? "bg-amber-400 text-amber-950"
                                    : "bg-indigo-600 text-white"
                                }`}
                              >
                                {ev.type === "open_gig"
                                  ? `Open Gig · ${ev.needed_category || "Talent"}`
                                  : "Acara Publik"}
                              </span>
                            </div>
                            <div className="absolute bottom-3 left-3 right-3 text-white">
                              <h3 className="text-sm font-bold leading-snug sm:text-base">
                                {ev.title}
                              </h3>
                              <p className="mt-0.5 text-[11px] text-white/80">
                                {ev.venue} · {ev.area}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-1 flex-col justify-between p-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-600">
                                <span className="inline-flex items-center gap-1">
                                  <Calendar className="h-3.5 w-3.5 text-indigo-500" />
                                  {ev.event_date} · {ev.event_time}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <Users className="h-3.5 w-3.5 text-slate-400" />
                                  {ev.creator_name}
                                </span>
                              </div>
                              <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                                {ev.description}
                              </p>
                            </div>

                            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                              <div>
                                <span className="block text-[10px] text-slate-400">
                                  {ev.type === "open_gig"
                                    ? "Bujet Manggung"
                                    : "HTM / Tiket"}
                                </span>
                                <span className="text-sm font-bold text-indigo-700 tabular-nums">
                                  {ev.budget === 0
                                    ? "Gratis Masuk"
                                    : formatIDR(ev.budget)}
                                </span>
                              </div>

                              {ev.type === "open_gig" ? (
                                <button
                                  type="button"
                                  onClick={() => setApplyingGig(ev)}
                                  className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 cursor-pointer"
                                >
                                  Lamar Gig
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => toggleSaved(ev.id)}
                                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                                    savedIds.includes(ev.id)
                                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                                  }`}
                                >
                                  <Bookmark
                                    className={`h-3.5 w-3.5 ${
                                      savedIds.includes(ev.id)
                                        ? "fill-emerald-600"
                                        : ""
                                    }`}
                                  />
                                  {savedIds.includes(ev.id)
                                    ? "Tersimpan"
                                    : "Simpan Jadwal"}
                                </button>
                              )}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              )}
            </main>
          </div>

          {/* FOOTER STRIP INSIDE SPATIAL SHELL */}
          <footer className="flex flex-wrap items-center justify-between gap-3 rounded-b-[30px] border-t border-slate-200/70 bg-white/60 px-6 py-4 text-[11px] text-slate-500">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-800">
                PanggungHub Bandung
              </span>
              <span>·</span>
              <span>
                Kota Bandung · Cimahi · Lembang/KBB · Kab. Bandung
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href={dashboardHref}
                className="font-semibold text-indigo-600 hover:text-indigo-800"
              >
                Dashboard 3 Role →
              </Link>
              {hqBackHref && (
                <Link
                  href={hqBackHref}
                  className="font-semibold text-slate-700 hover:text-slate-950"
                >
                  ← DivergixStudio HQ
                </Link>
              )}
            </div>
          </footer>
        </div>
      </div>

      {/* SMOOTH INTERACTIVE MODALS */}
      <TalentDetailModal
        talent={activeTalent}
        onClose={() => setActiveTalent(null)}
        dashboardHref={dashboardHref}
      />

      <EventBriefModal
        open={briefModalOpen}
        targetEo={briefTargetEo}
        defaultArea={
          selectedArea === "Semua Area Bandung"
            ? "Bandung Pusat & Braga"
            : selectedArea
        }
        onClose={() => setBriefModalOpen(false)}
        dashboardHref={dashboardHref}
      />

      <ApplyGigModal
        event={applyingGig}
        onClose={() => setApplyingGig(null)}
        dashboardHref={dashboardHref}
      />
    </div>
  );
}
