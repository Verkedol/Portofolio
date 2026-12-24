"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Bookmark,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Heart,
  LayoutDashboard,
  MapPin,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Ticket,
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
} from "@/types/panggunghub";
import { formatIDR, formatShortIDR } from "@/data/bandungMockData";
import { usePanggungHub } from "@/lib/panggunghubStore";
import { EventBriefModal } from "@/components/modals/EventBriefModal";
import { ApplyGigModal } from "@/components/modals/ApplyGigModal";

type MainTab = "talent" | "eo_wo" | "events";
type EventSubTab = "public_event" | "open_gig";
type PriceFilter = "all" | "under_2m" | "2m_to_4m" | "over_4m";

interface ExploreMarketplaceProps {
  dashboardHref?: string;
  talentBasePath?: string;
  hqBackHref?: string;
}

export function ExploreMarketplace({
  dashboardHref = "/dashboard",
  talentBasePath = "/talent",
  hqBackHref,
}: ExploreMarketplaceProps) {
  const router = useRouter();
  const {
    currentUser,
    talents,
    eoProfiles,
    events,
    bookings,
    briefs,
    savedIds,
    toggleSaved,
  } = usePanggungHub();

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
  const [savedOnly, setSavedOnly] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);

  // Modals
  const [briefModalOpen, setBriefModalOpen] = useState(false);
  const [briefTargetEo, setBriefTargetEo] = useState<EoProfile | null>(null);
  const [applyingGig, setApplyingGig] = useState<EventListing | null>(null);

  const openBriefForEo = (eo: EoProfile | null) => {
    setBriefTargetEo(eo);
    setBriefModalOpen(true);
  };

  // Hero Carousel Slides — Exact Pageturn Featured Editorial Ratio & Tone
  const heroSlides = useMemo(
    () => [
      {
        id: "slide-talent",
        pills: ["Pilihan Editor", "Bandung Pusat & Braga", "Akustik"],
        title: "Senja di Braga Trio",
        author: "Bandung Raya · Mulai Rp 1,8 Jt",
        synopsis:
          "Trio akustik asal Jalan Braga yang merangkai suasana hangat untuk coffee shop heritage, intimate wedding Lembang, dan peluncuran brand lokal dengan sistem Rekber Escrow 5%.",
        bgImage:
          "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1600&q=85",
        posterTitle: "SENJA DI BRAGA",
        posterSub: "LIVE SESSIONS · BANDUNG",
        primaryLabel: "Lihat Profil & Booking",
        secondaryLabel: "Buat Event Brief",
        onPrimary: () => {
          if (talents[0]) {
            router.push(`${talentBasePath}/${talents[0].slug}`);
          }
        },
      },
      {
        id: "slide-eo",
        pills: ["Verified Partner", "Setiabudi & Lembang", "Wedding"],
        title: "Kirana Pine Wedding & Event",
        author: "124+ Acara Selesai · Mulai Rp 35 Jt",
        synopsis:
          "Spesialis outdoor wedding hutan pinus Lembang dan corporate gathering. Kirim satu Event Brief untuk menerima proposal lengkap dengan diskon bundling talent 5%.",
        bgImage:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85",
        posterTitle: "KIRANA PINE",
        posterSub: "LEMBANG EDITION",
        primaryLabel: "Ajukan Brief",
        secondaryLabel: "Tender Terbuka",
        onPrimary: () => openBriefForEo(eoProfiles[0] || null),
      },
      {
        id: "slide-fest",
        pills: ["Akhir Pekan", "Setiabudi & Lembang", "Jazz Picnic"],
        title: "Lembang Pine Forest Jazz",
        author: "Orchid & Pine Deck Cikole · 16 Jan",
        synopsis:
          "Piknik musik senja bersama kuartet jazz Bandung dan tenant kopi artisan Cikole. Jelajahi juga 4 Open Gig aktif dari kafe & EO lokal minggu ini.",
        bgImage:
          "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1600&q=85",
        posterTitle: "PINE JAZZ",
        posterSub: "CIKOLE · 16:00 WIB",
        primaryLabel: "Lihat Open Gig",
        secondaryLabel: "Buat Event Brief",
        onPrimary: () => {
          setActiveTab("events");
          setEventSubTab("open_gig");
        },
      },
    ],
    [talents, eoProfiles, router, talentBasePath]
  );

  const currentSlide = heroSlides[heroSlide] || heroSlides[0];

  const filteredTalents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return talents.filter((t) => {
      if (savedOnly && !savedIds.includes(t.id)) return false;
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
    savedOnly,
    savedIds,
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
    () => events.filter((e) => e.type === "open_gig").slice(0, 5),
    [events]
  );

  // Left Rail bottom list — Exact Pageturn "Continue Reading" progress track
  const progressItems = useMemo(() => {
    const bItems = bookings.slice(0, 3).map((b) => ({
      id: b.id,
      title: b.talent_name,
      sub:
        b.escrow_status === "released"
          ? "Selesai · Cair"
          : b.escrow_status === "held"
            ? "Escrow Ditahan"
            : "Menunggu",
      cover: b.talent_cover,
      pct:
        b.escrow_status === "released"
          ? 100
          : b.escrow_status === "held"
            ? 68
            : 34,
    }));
    const brItems = briefs.slice(0, 3).map((br) => ({
      id: br.id,
      title: br.event_type,
      sub: br.area,
      cover:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=300&q=80",
      pct: br.status === "awarded" ? 100 : br.status === "in_review" ? 62 : 28,
    }));
    return [...bItems, ...brItems].slice(0, 5);
  }, [bookings, briefs]);

  const roleHandle =
    currentUser?.role === "talent"
      ? "@talent_bdg"
      : currentUser?.role === "eo_wo"
        ? "@eo_partner"
        : "@klien_bdg";

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#3A3028] text-[#F6F4F0] selection:bg-white selection:text-[#1A1613]">
      {/* COZY WARM WOOD / LOUNGE ATMOSPHERIC BACKGROUND (Exact Pageturn Reading Library Vibe) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=2000&q=80"
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-105 object-cover brightness-[0.68] saturate-[0.82] blur-[6px]"
        />
        {/* Warm walnut & stone-beige atmospheric wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 18% 15%, rgba(214,195,172,0.28), transparent 48%), radial-gradient(circle at 86% 24%, rgba(122,95,72,0.34), transparent 52%), linear-gradient(180deg, rgba(46,38,32,0.42) 0%, rgba(34,28,24,0.62) 100%)",
          }}
        />
      </div>

      {/* SPATIAL WINDOW FRAME */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1440px] flex-col justify-center px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
        {/* TOP SPATIAL BROWSER CHROME BAR (Subtle visionOS / Pageturn top pill bar) */}
        <div className="mx-auto mb-3 hidden w-full max-w-[1260px] items-center justify-between px-4 sm:flex">
          <div className="flex items-center gap-2">
            {hqBackHref && (
              <Link
                href={hqBackHref}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/18 bg-[#473D35]/55 px-3 text-[11px] font-normal text-white/85 backdrop-blur-xl transition-colors hover:bg-white/20"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Divergix HQ</span>
              </Link>
            )}
            <div className="flex items-center gap-1 rounded-full border border-white/15 bg-[#473D35]/48 px-2.5 py-1 text-[11px] text-white/70 backdrop-blur-xl">
              <MapPin className="h-3 w-3 text-amber-300/90" />
              <select
                aria-label="Pilih Area Bandung Raya"
                value={selectedArea}
                onChange={(e) =>
                  setSelectedArea(e.target.value as BandungAreaFilter)
                }
                className="bg-transparent pr-1 text-[11px] font-normal text-white/90 outline-none cursor-pointer"
              >
                {BANDUNG_AREAS.map((area) => (
                  <option
                    key={area}
                    value={area}
                    className="bg-[#231E1A] text-white"
                  >
                    {area}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Centered Address Pill like steary.com in Pageturn */}
          <div className="flex items-center gap-2 rounded-full border border-white/18 bg-[#473D35]/55 px-5 py-1.5 text-[11px] tracking-wide text-white/85 shadow-inner backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>panggunghub.bandung</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openBriefForEo(null)}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-3.5 text-[11px] font-medium text-[#161311] shadow-sm transition-opacity hover:opacity-90 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Buat Event Brief</span>
            </button>
          </div>
        </div>

        {/* DETACHED FLOATING LEFT VERTICAL DOCK + MAIN FROSTED GLASS CONTAINER */}
        <div className="relative mx-auto flex w-full max-w-[1320px] items-center gap-3.5">
          {/* DETACHED FLOATING VERTICAL ICON DOCK (Exact Pageturn Left Pill Capsule) */}
          <aside
            aria-label="Navigasi samping PanggungHub"
            className="hidden shrink-0 flex-col items-center gap-2.5 rounded-full border border-white/22 bg-[#564B43]/52 px-2 py-3 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.45)] backdrop-blur-2xl lg:flex"
          >
            <button
              type="button"
              title="Discover Talent Bandung"
              onClick={() => {
                setSavedOnly(false);
                setActiveTab("talent");
              }}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-all cursor-pointer ${
                activeTab === "talent" && !savedOnly
                  ? "bg-white/24 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
                  : "text-white/65 hover:bg-white/12 hover:text-white"
              }`}
            >
              <Compass className="h-[17px] w-[17px] stroke-[1.7]" />
            </button>
            <button
              type="button"
              title="Favorit Tersimpan"
              onClick={() => {
                setActiveTab("talent");
                setSavedOnly((prev) => !prev);
              }}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-all cursor-pointer ${
                savedOnly
                  ? "bg-white/24 text-white"
                  : "text-white/65 hover:bg-white/12 hover:text-white"
              }`}
            >
              <Heart className="h-[17px] w-[17px] stroke-[1.7]" />
            </button>
            <button
              type="button"
              title="Direktori EO & WO"
              onClick={() => {
                setSavedOnly(false);
                setActiveTab("eo_wo");
              }}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-all cursor-pointer ${
                activeTab === "eo_wo"
                  ? "bg-white/24 text-white"
                  : "text-white/65 hover:bg-white/12 hover:text-white"
              }`}
            >
              <Briefcase className="h-[17px] w-[17px] stroke-[1.7]" />
            </button>
            <button
              type="button"
              title="Acara Publik & Open Gig"
              onClick={() => {
                setSavedOnly(false);
                setActiveTab("events");
              }}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-all cursor-pointer ${
                activeTab === "events"
                  ? "bg-white/24 text-white"
                  : "text-white/65 hover:bg-white/12 hover:text-white"
              }`}
            >
              <Ticket className="h-[17px] w-[17px] stroke-[1.7]" />
            </button>
            <Link
              href={dashboardHref}
              title="Dashboard Role (Klien / Talent / EO)"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/65 transition-all hover:bg-white/12 hover:text-white"
            >
              <LayoutDashboard className="h-[17px] w-[17px] stroke-[1.7]" />
            </Link>
            <button
              type="button"
              title="Buat Event Brief"
              onClick={() => openBriefForEo(null)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/65 transition-all hover:bg-white/12 hover:text-white cursor-pointer"
            >
              <Settings className="h-[17px] w-[17px] stroke-[1.7]" />
            </button>
          </aside>

          {/* MAIN SMOKY WARM TAUPE GLASS APPLICATION CONTAINER */}
          <div className="w-full min-w-0 rounded-[28px] border border-white/22 bg-[#4A4038]/58 p-4 shadow-[0_36px_90px_-20px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-2xl sm:p-5">
            {/* INNER APP TOP HEADER (Exact Pageturn 3-Zone Header: Search | Center Tabs | Bell + User Chip) */}
            <header className="flex flex-wrap items-center justify-between gap-3 pb-4">
              {/* Left: Search Pill aligned over Left Rail */}
              <div className="flex w-full items-center gap-2 lg:w-[248px]">
                {hqBackHref && (
                  <Link
                    href={hqBackHref}
                    aria-label="Kembali ke HQ"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/20 text-white/80 sm:hidden"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                )}
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-2.5 h-3.5 w-3.5 text-white/45" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari talent, EO, venue..."
                    className="h-9 w-full rounded-full border border-white/12 bg-black/22 pl-9 pr-4 text-[12px] font-normal text-white placeholder:text-white/45 outline-none transition-colors focus:border-white/30 focus:bg-black/30"
                  />
                </div>
              </div>

              {/* Center: Horizontal Soft Glass Category Tabs */}
              <nav
                aria-label="Navigasi kategori utama"
                className="flex flex-wrap items-center gap-1.5"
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
                      onClick={() => {
                        setSavedOnly(false);
                        setActiveTab(tab.id);
                      }}
                      className={`rounded-full px-4 py-1.5 text-[12px] transition-all cursor-pointer ${
                        active
                          ? "bg-white/20 font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                          : "font-normal text-white/62 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}

                {/* Mobile Area Selector */}
                <select
                  aria-label="Area Bandung"
                  value={selectedArea}
                  onChange={(e) =>
                    setSelectedArea(e.target.value as BandungAreaFilter)
                  }
                  className="rounded-full border border-white/14 bg-black/20 px-3 py-1.5 text-[11px] text-white/85 outline-none sm:hidden"
                >
                  {BANDUNG_AREAS.map((area) => (
                    <option
                      key={area}
                      value={area}
                      className="bg-[#231E1A] text-white"
                    >
                      {area}
                    </option>
                  ))}
                </select>
              </nav>

              {/* Right: Notification Bell with Green Dot + User Pill Chip */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => openBriefForEo(null)}
                  className="inline-flex h-9 items-center gap-1 rounded-full bg-white px-3.5 text-[11px] font-medium text-[#161311] sm:hidden"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Brief
                </button>

                <Link
                  href={dashboardHref}
                  aria-label="Notifikasi dan Dashboard"
                  className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/14 bg-white/10 text-white/80 transition-colors hover:bg-white/18 hover:text-white"
                >
                  <Bell className="h-4 w-4 stroke-[1.7]" />
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-[#4A4038]" />
                </Link>

                <Link
                  href={dashboardHref}
                  className="inline-flex h-9 items-center gap-2.5 rounded-full border border-white/14 bg-white/10 py-1 pl-1.5 pr-3 transition-colors hover:bg-white/16"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/90 text-[11px] font-medium text-white">
                    {(currentUser?.full_name || "P").charAt(0)}
                  </span>
                  <span className="hidden text-left leading-tight sm:block">
                    <span className="block max-w-[110px] truncate text-[11px] font-medium text-white">
                      {currentUser?.full_name || "Masuk"}
                    </span>
                    <span className="block text-[9.5px] text-white/50">
                      {roleHandle}
                    </span>
                  </span>
                  <ChevronDown className="hidden h-3 w-3 text-white/50 sm:block" />
                </Link>
              </div>
            </header>

            {/* MAIN 2-COLUMN READING LIBRARY GRID (~248px Left Rail | Right Stage) */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[248px_minmax(0,1fr)]">
              {/* LEFT RAIL: 2 STACKED TRANSLUCENT GLASS SUB-CARDS */}
              <aside className="order-2 flex flex-col gap-4 lg:order-1">
                {/* Sub-card 1: Open Gig Terbaru (Exact Pageturn "New Releases" anatomy) */}
                <div className="rounded-[20px] border border-white/14 bg-[#63574D]/36 p-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[13px] font-medium text-white">
                      Open Gig Terbaru
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("events");
                        setEventSubTab("open_gig");
                      }}
                      className="inline-flex items-center gap-0.5 text-[10px] text-white/55 transition-colors hover:text-white cursor-pointer"
                    >
                      <span>Terbaru</span>
                      <ChevronDown className="h-3 w-3" />
                    </button>
                  </div>

                  <div className="mt-3.5 space-y-3">
                    {openGigsSidebar.map((gig) => {
                      const saved = savedIds.includes(gig.id);
                      return (
                        <div
                          key={gig.id}
                          className="group flex items-center gap-2.5"
                        >
                          <button
                            type="button"
                            onClick={() => setApplyingGig(gig)}
                            className="h-10 w-8 shrink-0 overflow-hidden rounded-[7px] bg-black/30 ring-1 ring-white/10 cursor-pointer"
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
                            <p className="truncate text-[12px] font-normal text-white/92 group-hover:text-white">
                              {gig.title.replace(/^(Dicari:|Open Call:|Open Gig:)\s*/i, "")}
                            </p>
                            <p className="truncate text-[10px] text-white/50">
                              {gig.area} · {formatShortIDR(gig.budget)}
                            </p>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleSaved(gig.id)}
                            aria-label={`Simpan ${gig.title}`}
                            className="shrink-0 p-1 text-white/45 transition-colors hover:text-white cursor-pointer"
                          >
                            <Bookmark
                              className={`h-3.5 w-3.5 stroke-[1.6] ${
                                saved ? "fill-white text-white" : ""
                              }`}
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Sub-card 2: Progres Escrow & Brief (Exact Pageturn "Continue Reading" progress bars) */}
                <div className="flex-1 rounded-[20px] border border-white/14 bg-[#63574D]/36 p-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[13px] font-medium text-white">
                      Progres Escrow
                    </h2>
                    <Link
                      href={dashboardHref}
                      className="text-[10px] text-white/55 transition-colors hover:text-white"
                    >
                      Dashboard
                    </Link>
                  </div>

                  <div className="mt-3.5 space-y-3.5">
                    {progressItems.map((item) => (
                      <Link
                        key={item.id}
                        href={dashboardHref}
                        className="group flex items-center gap-2.5"
                      >
                        <img
                          src={item.cover}
                          alt={item.title}
                          className="h-9 w-7 shrink-0 rounded-[6px] object-cover ring-1 ring-white/10"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="truncate text-[11.5px] font-normal text-white/90 group-hover:text-white">
                              {item.title}
                            </p>
                            <span className="shrink-0 text-[10px] tabular-nums text-white/50">
                              {item.pct}%
                            </span>
                          </div>
                          <p className="truncate text-[9.5px] text-white/45">
                            {item.sub}
                          </p>
                          <div className="mt-1.5 h-[2.5px] w-full overflow-hidden rounded-full bg-white/18">
                            <div
                              className="h-full rounded-full bg-white/85"
                              style={{ width: `${item.pct}%` }}
                            />
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>

              {/* RIGHT MAIN STAGE: FEATURED HERO BANNER + PORTRAIT CARD SHELF */}
              <main className="order-1 min-w-0 space-y-4 lg:order-2">
                {/* FEATURED EDITORIAL HERO (~2:1 Dark Cavern/Stage Banner — Exact Pageturn Spec) */}
                <section className="relative overflow-hidden rounded-[20px] border border-white/14 bg-[#101318] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide.id}
                      initial={{ opacity: 0.45 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0.35 }}
                      transition={{ duration: 0.35 }}
                      className="relative grid min-h-[268px] grid-cols-1 items-center gap-6 p-6 sm:px-7 sm:py-6 md:grid-cols-12"
                    >
                      {/* Moody Atmospheric Backdrop */}
                      <img
                        src={currentSlide.bgImage}
                        alt={currentSlide.title}
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50 brightness-[0.55] contrast-[1.08]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0C0F14]/95 via-[#10141B]/78 to-[#0C0F14]/35" />

                      {/* Left Text Stack */}
                      <div className="relative z-10 md:col-span-8">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {currentSlide.pills.map((pill) => (
                            <span
                              key={pill}
                              className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-normal text-white/82 backdrop-blur-md"
                            >
                              {pill}
                            </span>
                          ))}
                        </div>

                        <h1 className="mt-3 text-[26px] font-medium leading-[1.15] tracking-[-0.025em] text-white sm:text-[30px]">
                          {currentSlide.title}
                        </h1>
                        <p className="mt-0.5 text-[12px] font-normal text-white/62">
                          {currentSlide.author}
                        </p>
                        <p className="mt-2.5 max-w-[460px] text-[12px] leading-[1.55] font-normal text-white/70">
                          {currentSlide.synopsis}
                        </p>

                        {/* Exact Pageturn CTA Group: Solid White Pill + Dark Frosted Pill + Circle ••• */}
                        <div className="mt-5 flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={currentSlide.onPrimary}
                            className="inline-flex h-9 items-center gap-2 rounded-full bg-white px-5 text-[12px] font-medium text-[#141210] shadow-md transition-opacity hover:opacity-92 cursor-pointer"
                          >
                            <span>{currentSlide.primaryLabel}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openBriefForEo(null)}
                            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-4 text-[12px] font-normal text-white/90 backdrop-blur-md transition-colors hover:bg-white/15 cursor-pointer"
                          >
                            <Bookmark className="h-3.5 w-3.5 stroke-[1.6]" />
                            <span>{currentSlide.secondaryLabel}</span>
                          </button>
                          <Link
                            href={dashboardHref}
                            aria-label="Opsi lainnya"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white/80 backdrop-blur-md transition-colors hover:bg-white/15"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>

                      {/* Right Diegetic Hardcover / Stage Poster Artifact (Pageturn 3D Book Aesthetic) */}
                      <div className="relative z-10 hidden justify-end md:col-span-4 md:flex">
                        <div className="relative w-[166px] overflow-hidden rounded-[12px] border border-white/22 bg-[#14171D] shadow-[0_24px_44px_-8px_rgba(0,0,0,0.9),inset_2px_0_0_rgba(255,255,255,0.22)]">
                          <div className="relative aspect-[3/4] w-full">
                            <img
                              src={currentSlide.bgImage}
                              alt={currentSlide.posterTitle}
                              className="h-full w-full object-cover brightness-[0.72] contrast-[1.08]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/85" />
                            <div className="absolute inset-x-3 top-5 text-center">
                              <p
                                className="text-[17px] leading-[1.12] tracking-[0.06em] text-[#EAE4DC]"
                                style={{
                                  fontFamily:
                                    "var(--font-serif-display), var(--font-serif-editorial), Georgia, serif",
                                }}
                              >
                                {currentSlide.posterTitle}
                              </p>
                            </div>
                            <div className="absolute inset-x-3 bottom-3 text-center">
                              <p className="text-[8.5px] tracking-[0.22em] text-white/65 uppercase">
                                {currentSlide.posterSub}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Carousel Arrows Bottom-Right (Exact Pageturn Placement) */}
                  <div className="absolute bottom-3.5 right-4 z-20 flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Slide sebelumnya"
                      onClick={() =>
                        setHeroSlide(
                          (s) => (s - 1 + heroSlides.length) % heroSlides.length
                        )
                      }
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/18 bg-black/40 text-white/85 backdrop-blur-md transition-colors hover:bg-white hover:text-[#141210] cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Slide berikutnya"
                      onClick={() =>
                        setHeroSlide((s) => (s + 1) % heroSlides.length)
                      }
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/18 bg-black/40 text-white/85 backdrop-blur-md transition-colors hover:bg-white hover:text-[#141210] cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </section>

                {/* ===========================================================
                    TAB 1: HIRE TALENT (Exact Pageturn "You might like" Portrait Shelf)
                   =========================================================== */}
                {activeTab === "talent" && (
                  <section className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
                      <div className="flex items-center gap-2.5">
                        <h2 className="text-[15px] font-medium text-white">
                          {savedOnly
                            ? "Talent Tersimpan"
                            : "Rekomendasi Talent Bandung"}
                        </h2>
                        <span className="text-[11px] text-white/45">
                          ({filteredTalents.length})
                        </span>
                      </div>

                      {/* Subtle Glass Filter Pills — Zero Loud SaaS Chrome */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <select
                          aria-label="Filter kategori talent"
                          value={selectedCategory}
                          onChange={(e) =>
                            setSelectedCategory(
                              e.target.value as TalentCategory | "Semua"
                            )
                          }
                          className="rounded-full border border-white/14 bg-white/10 px-3 py-1 text-[11px] text-white/88 outline-none backdrop-blur-md cursor-pointer"
                        >
                          <option value="Semua" className="bg-[#231E1A]">
                            Semua Kategori
                          </option>
                          {TALENT_CATEGORIES.map((c) => (
                            <option key={c} value={c} className="bg-[#231E1A]">
                              {c}
                            </option>
                          ))}
                        </select>

                        <select
                          aria-label="Filter genre musik"
                          value={selectedGenre}
                          onChange={(e) =>
                            setSelectedGenre(
                              e.target.value as TalentGenre | "Semua"
                            )
                          }
                          className="rounded-full border border-white/14 bg-white/10 px-3 py-1 text-[11px] text-white/88 outline-none backdrop-blur-md cursor-pointer"
                        >
                          <option value="Semua" className="bg-[#231E1A]">
                            Semua Genre
                          </option>
                          {TALENT_GENRES.map((g) => (
                            <option key={g} value={g} className="bg-[#231E1A]">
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
                          className="rounded-full border border-white/14 bg-white/10 px-3 py-1 text-[11px] text-white/88 outline-none backdrop-blur-md cursor-pointer"
                        >
                          <option value="all" className="bg-[#231E1A]">
                            Semua Harga
                          </option>
                          <option value="under_2m" className="bg-[#231E1A]">
                            &lt; Rp 2 Jt
                          </option>
                          <option value="2m_to_4m" className="bg-[#231E1A]">
                            Rp 2–4 Jt
                          </option>
                          <option value="over_4m" className="bg-[#231E1A]">
                            &gt; Rp 4 Jt
                          </option>
                        </select>
                      </div>
                    </div>

                    {filteredTalents.length === 0 ? (
                      <div className="rounded-[18px] border border-white/14 bg-[#1B1714]/65 p-10 text-center">
                        <p className="text-[13px] text-white/80">
                          Tidak ada talent di filter ini.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedArea("Semua Area Bandung");
                            setSelectedCategory("Semua");
                            setSelectedGenre("Semua");
                            setPriceFilter("all");
                            setSavedOnly(false);
                            setSearchQuery("");
                          }}
                          className="mt-3 rounded-full bg-white px-4 py-1.5 text-[11px] font-medium text-[#161311] cursor-pointer"
                        >
                          Reset Filter
                        </button>
                      </div>
                    ) : (
                      /* PORTRAIT SHELF CARDS — Dark Charcoal-Espresso Glass + White Circle Action */
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                        {filteredTalents.map((talent) => {
                          const isSaved = savedIds.includes(talent.id);
                          return (
                            <article
                              key={talent.id}
                              onClick={() =>
                                router.push(`${talentBasePath}/${talent.slug}`)
                              }
                              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-[18px] border border-white/12 bg-[#1A1614]/84 shadow-[0_16px_32px_-16px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-1 hover:border-white/25"
                            >
                              {/* 3:4 Portrait Cover Image */}
                              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#12100E]">
                                <img
                                  src={talent.cover_image}
                                  alt={talent.stage_name}
                                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614] via-transparent to-black/25" />

                                {/* Top-right ••• Frosted Circle (Pageturn Detail) */}
                                <button
                                  type="button"
                                  aria-label={`Simpan ${talent.stage_name}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleSaved(talent.id);
                                  }}
                                  className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/45 text-white/80 backdrop-blur-md transition-colors hover:bg-white hover:text-[#141210] cursor-pointer"
                                >
                                  <Bookmark
                                    className={`h-3 w-3 ${
                                      isSaved ? "fill-current" : ""
                                    }`}
                                  />
                                </button>

                                {/* Bottom-left Overlapping Frosted Category + Band/Personal Pill */}
                                <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 text-[10px] font-normal text-white/90 backdrop-blur-md">
                                  {talent.category} ·{" "}
                                  {talent.entity_type === "band"
                                    ? "Band"
                                    : "Solo"}
                                </span>
                              </div>

                              {/* Compact Dark Footer (Title + Area + Rating/Price + White Action Circle) */}
                              <div className="flex flex-1 flex-col justify-between px-3 pb-3 pt-2">
                                <div>
                                  <h3 className="truncate text-[12.5px] font-medium text-white">
                                    {talent.stage_name}
                                  </h3>
                                  <p className="mt-0.5 truncate text-[10.5px] text-white/50">
                                    {talent.area}
                                  </p>
                                </div>

                                <div className="mt-2.5 flex items-end justify-between gap-1">
                                  <div>
                                    <div className="flex items-center gap-1 text-[10.5px] text-white/80">
                                      <span className="tabular-nums">
                                        {talent.rating.toFixed(1)}
                                      </span>
                                      <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                                    </div>
                                    <div className="text-[10.5px] font-medium text-white/90 tabular-nums">
                                      {formatShortIDR(talent.base_price)}
                                    </div>
                                  </div>

                                  {/* Signature Pageturn Solid White Circle CTA */}
                                  <span
                                    title="Detail & Booking"
                                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#151210] shadow-sm transition-transform group-hover:scale-105"
                                  >
                                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" />
                                  </span>
                                </div>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </section>
                )}

                {/* ===========================================================
                    TAB 2: REKRUT EO & WO (Matching Espresso Glass Cards)
                   =========================================================== */}
                {activeTab === "eo_wo" && (
                  <section className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
                      <div>
                        <h2 className="text-[15px] font-medium text-white">
                          Direktori EO & WO Bandung Raya
                        </h2>
                        <p className="text-[11px] text-white/50">
                          Partner terverifikasi lokal · ajukan brief langsung
                          atau buka tender mini.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openBriefForEo(null)}
                        className="rounded-full bg-white px-4 py-1.5 text-[11px] font-medium text-[#151210] transition-opacity hover:opacity-90 cursor-pointer"
                      >
                        + Buat Event Brief Terbuka
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {filteredEos.map((eo) => (
                        <article
                          key={eo.id}
                          className="flex flex-col overflow-hidden rounded-[18px] border border-white/12 bg-[#1A1614]/84 shadow-[0_16px_32px_-16px_rgba(0,0,0,0.75)]"
                        >
                          <div className="relative h-36 overflow-hidden">
                            <img
                              src={eo.cover_image}
                              alt={eo.company_name}
                              className="h-full w-full object-cover brightness-[0.82]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614] via-black/20 to-transparent" />
                            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-950/75 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300 backdrop-blur-md">
                              <ShieldCheck className="h-3 w-3" />
                              Verified Partner
                            </span>
                            <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between">
                              <div>
                                <h3 className="text-[14px] font-medium text-white">
                                  {eo.company_name}
                                </h3>
                                <p className="text-[10.5px] text-white/60">
                                  {eo.area} · {eo.completed_events}+ event
                                </p>
                              </div>
                              <span className="inline-flex items-center gap-1 text-[11px] text-white/85">
                                {eo.rating.toFixed(1)}
                                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-1 flex-col justify-between p-3.5">
                            <div>
                              <div className="flex flex-wrap gap-1.5">
                                {eo.specialties.map((spec) => (
                                  <span
                                    key={spec}
                                    className="rounded-full border border-white/12 bg-white/8 px-2.5 py-0.5 text-[10px] text-white/75"
                                  >
                                    {spec}
                                  </span>
                                ))}
                              </div>
                              <p className="mt-2.5 text-[11.5px] leading-relaxed text-white/62">
                                {eo.portfolio_summary}
                              </p>
                            </div>

                            <div className="mt-3.5 flex items-center justify-between border-t border-white/10 pt-3">
                              <div>
                                <span className="block text-[9.5px] text-white/45">
                                  Estimasi Bujet
                                </span>
                                <span className="text-[12.5px] font-medium text-white tabular-nums">
                                  Mulai {formatShortIDR(eo.min_budget)}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => openBriefForEo(eo)}
                                className="rounded-full bg-white px-4 py-1.5 text-[11px] font-medium text-[#151210] transition-opacity hover:opacity-90 cursor-pointer"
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

                {/* ===========================================================
                    TAB 3: LIST EVENT & OPEN GIG
                   =========================================================== */}
                {activeTab === "events" && (
                  <section className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
                      <h2 className="text-[15px] font-medium text-white">
                        {eventSubTab === "public_event"
                          ? "Acara Publik Bandung Raya"
                          : "Lowongan Manggung (Open Gig)"}
                      </h2>

                      <div className="inline-flex rounded-full border border-white/14 bg-black/25 p-0.5">
                        <button
                          type="button"
                          onClick={() => setEventSubTab("public_event")}
                          className={`rounded-full px-3.5 py-1 text-[11px] transition-all cursor-pointer ${
                            eventSubTab === "public_event"
                              ? "bg-white font-medium text-[#151210]"
                              : "text-white/65 hover:text-white"
                          }`}
                        >
                          Acara Publik (
                          {
                            events.filter((e) => e.type === "public_event")
                              .length
                          }
                          )
                        </button>
                        <button
                          type="button"
                          onClick={() => setEventSubTab("open_gig")}
                          className={`rounded-full px-3.5 py-1 text-[11px] transition-all cursor-pointer ${
                            eventSubTab === "open_gig"
                              ? "bg-white font-medium text-[#151210]"
                              : "text-white/65 hover:text-white"
                          }`}
                        >
                          Open Gig (
                          {events.filter((e) => e.type === "open_gig").length})
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {filteredEvents.map((ev) => (
                        <article
                          key={ev.id}
                          className="flex flex-col overflow-hidden rounded-[18px] border border-white/12 bg-[#1A1614]/84 shadow-[0_16px_32px_-16px_rgba(0,0,0,0.75)]"
                        >
                          <div className="relative h-32 overflow-hidden">
                            <img
                              src={ev.cover_image}
                              alt={ev.title}
                              className="h-full w-full object-cover brightness-[0.78]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614] via-black/20 to-transparent" />
                            <span
                              className={`absolute left-3 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium backdrop-blur-md ${
                                ev.type === "open_gig"
                                  ? "border border-amber-300/30 bg-amber-950/75 text-amber-200"
                                  : "border border-white/18 bg-black/55 text-white/90"
                              }`}
                            >
                              {ev.type === "open_gig"
                                ? `Open Gig · ${ev.needed_category || "Talent"}`
                                : "Acara Publik"}
                            </span>
                            <div className="absolute bottom-2 left-3 right-3">
                              <h3 className="truncate text-[13.5px] font-medium text-white">
                                {ev.title}
                              </h3>
                              <p className="truncate text-[10.5px] text-white/60">
                                {ev.venue} · {ev.area}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-1 flex-col justify-between p-3.5">
                            <p className="text-[11.5px] leading-relaxed text-white/62">
                              {ev.description}
                            </p>
                            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
                              <div>
                                <span className="block text-[9.5px] text-white/45">
                                  {ev.event_date} · {ev.event_time}
                                </span>
                                <span className="text-[12.5px] font-medium text-white tabular-nums">
                                  {ev.budget === 0
                                    ? "Gratis Masuk"
                                    : formatIDR(ev.budget)}
                                </span>
                              </div>
                              {ev.type === "open_gig" ? (
                                <button
                                  type="button"
                                  onClick={() => setApplyingGig(ev)}
                                  className="rounded-full bg-white px-4 py-1.5 text-[11px] font-medium text-[#151210] transition-opacity hover:opacity-90 cursor-pointer"
                                >
                                  Lamar Gig
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => toggleSaved(ev.id)}
                                  className={`rounded-full border px-3.5 py-1.5 text-[11px] transition-colors cursor-pointer ${
                                    savedIds.includes(ev.id)
                                      ? "border-white bg-white text-[#151210] font-medium"
                                      : "border-white/20 bg-white/8 text-white/85 hover:bg-white/15"
                                  }`}
                                >
                                  {savedIds.includes(ev.id)
                                    ? "Tersimpan"
                                    : "Simpan"}
                                </button>
                              )}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                )}
              </main>
            </div>
          </div>
        </div>
      </div>

      {/* MODALS */}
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
